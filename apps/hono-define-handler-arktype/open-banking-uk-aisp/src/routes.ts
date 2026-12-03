import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OBInternalAccountIdentification4CodeSchema = type('string').describe(
  'Name of the identification scheme, in a coded form as published in an external list. <br /> For a full list of enumeration values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalAccountIdentification4Code =
  typeof OBInternalAccountIdentification4CodeSchema.infer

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
  'Identifies the nature of the postal address. <br /> For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
)

export type OBAddressType2Code = typeof OBAddressType2CodeSchema.infer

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

export const OBPostalAddress7Schema = type({
  'AddressType?': OBAddressType2CodeSchema,
  'Department?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Identification of a division of a large organisation or building.'),
  'SubDepartment?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Identification of a sub-division of a large organisation or building.'),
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
  'CountrySubDivision?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identifies a subdivision of a country such as state, region, county.'),
  'Country?': type('string')
    .and(/^[A-Z]{2,2}$/)
    .describe('Nation with its own government.'),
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
}).describe(
  'Information that locates and identifies a specific address, as defined by postal services.',
)

export type OBPostalAddress7 = typeof OBPostalAddress7Schema.infer

export const OBIntermediaryAgentSchema = type({
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Name by which an agent is known and which is usually used to identify that agent.'),
  'SchemeName?': OBInternalAccountIdentification4CodeSchema,
  'Identification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
    ),
  'LEI?': LEISchema,
  'PostalAddress?': OBPostalAddress7Schema,
  'ProcessingStatus?': type(
    "'PDNG' | 'RCVD' | 'ACSP' | 'ACSC' | 'RJCT' | 'UNKN' | 'CANC'",
  ).describe(
    'Status of the payment at the Intermediary Agent. For a full list of enumeration values refer to `OBIntermediaryAgentStatus1Code` in `OB_Internal_CodeSet` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
}).describe('The intermediary agent associated with this transaction.')

export type OBIntermediaryAgent = typeof OBIntermediaryAgentSchema.infer

export const ExternalCreditorReferenceType1CodeSchema = type(
  "'DISP' | 'FXDR' | 'PUOR' | 'RPIN' | 'RADM' | 'SCOR'",
).describe(
  'Specifies the type of creditor reference as published in an external creditor reference type code set. For more information see `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type ExternalCreditorReferenceType1Code =
  typeof ExternalCreditorReferenceType1CodeSchema.infer

export const ExternalDocumentType1CodeSchema = type
  .enumerated(
    'AROI',
    'BOLD',
    'CINV',
    'CMCN',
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
    'SOAC',
    'SPRR',
    'TISH',
    'TSUT',
    'USAR',
    'VCHR',
  )
  .describe(
    'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )

export type ExternalDocumentType1Code = typeof ExternalDocumentType1CodeSchema.infer

export const OBReferredDocumentInformationSchema = type({
  'Code?': ExternalDocumentType1CodeSchema,
  'Issuer?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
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
})

export type OBReferredDocumentInformation = typeof OBReferredDocumentInformationSchema.infer

export const OBActiveCurrencyAndAmountSimpleTypeSchema = type('string')
  .and(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .describe(
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  )

export type OBActiveCurrencyAndAmountSimpleType =
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema.infer

export const Identification3Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
  )

export type Identification3 = typeof Identification3Schema.infer

export const Identification4Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
  )

export type Identification4 = typeof Identification4Schema.infer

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

export type OBFrequency6Code = typeof OBFrequency6CodeSchema.infer

export const Frequency1Schema = type('string')
  .and(
    /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  )
  .describe(
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  )

export type Frequency1 = typeof Frequency1Schema.infer

export const PointInTimeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
  .describe(
    'Exact2NumericText - Further information on the exact point in time the event should take place. Specifies a frequency in terms of an exact point in time or moment within a specified frequency type. Note: should not be used alongside `CountPerPeriod`.',
  )

export type PointInTime = typeof PointInTimeSchema.infer

export const OBFrequency6Schema = type({
  Type: type(OBFrequency6CodeSchema).or(Frequency1Schema),
  'CountPerPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of instructions to be created and processed during the specified period. Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
  ),
  'PointInTime?': PointInTimeSchema,
}).describe('Regularity with which credit transfer instructions are to be created and processed')

export type OBFrequency6 = typeof OBFrequency6Schema.infer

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
    'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For more information and a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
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

export const AccountIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
  )

export type AccountId = typeof AccountIdSchema.infer

export const ActiveOrHistoricCurrencyCode0Schema = type('string')
  .and(/^[A-Z]{3,3}$/)
  .describe(
    'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
  )

export type ActiveOrHistoricCurrencyCode0 = typeof ActiveOrHistoricCurrencyCode0Schema.infer

export const ActiveOrHistoricCurrencyCode1Schema = type('string')
  .and(/^[A-Z]{3,3}$/)
  .describe(
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  )

export type ActiveOrHistoricCurrencyCode1 = typeof ActiveOrHistoricCurrencyCode1Schema.infer

export const AddressLineSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe(
    'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
  )

export type AddressLine = typeof AddressLineSchema.infer

export const BeneficiaryIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
  )

export type BeneficiaryId = typeof BeneficiaryIdSchema.infer

export const BookingDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
)

export type BookingDateTime = typeof BookingDateTimeSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2,2}$/)
  .describe('Nation with its own government, occupying a particular territory.')

export type CountryCode = typeof CountryCodeSchema.infer

export const CountrySubDivisionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Identifies a subdivision of a country eg, state, region, county.')

export type CountrySubDivision = typeof CountrySubDivisionSchema.infer

export const CreationDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type CreationDateTime = typeof CreationDateTimeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
)

export type Date = typeof DateSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type DateTime = typeof DateTimeSchema.infer

export const DebtorReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
  )

export type DebtorReference = typeof DebtorReferenceSchema.infer

export const Description0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Specifies the description of the account type.')

export type Description0 = typeof Description0Schema.infer

export const Description1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('Description that may be available for the statement fee.')

export type Description1 = typeof Description1Schema.infer

export const Description2Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('Description that may be available for the statement interest.')

export type Description2 = typeof Description2Schema.infer

export const Description3Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .describe('Description to describe the purpose of the code')

export type Description3 = typeof Description3Schema.infer

export const DirectDebitIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
  )

export type DirectDebitId = typeof DirectDebitIdSchema.infer

export const EmailAddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('Address for electronic mail (e-mail).')

export type EmailAddress = typeof EmailAddressSchema.infer

export const EndDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which the statement period ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type EndDateTime = typeof EndDateTimeSchema.infer

export const FileSchema = type({})

export type File = typeof FileSchema.infer

export const FinalPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the final payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type FinalPaymentDateTime = typeof FinalPaymentDateTimeSchema.infer

export const FirstPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the first payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type FirstPaymentDateTime = typeof FirstPaymentDateTimeSchema.infer

export const FullLegalNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .describe('The full legal name of the party.')

export type FullLegalName = typeof FullLegalNameSchema.infer

export const ISODateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type ISODateTime = typeof ISODateTimeSchema.infer

export const Identification0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  )

export type Identification0 = typeof Identification0Schema.infer

export const Identification1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Unique and unambiguous identification of the servicing institution.')

export type Identification1 = typeof Identification1Schema.infer

export const Identification2Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
  )

export type Identification2 = typeof Identification2Schema.infer

export const LastPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the last (most recent) payment for a Standing Order schedule was made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type LastPaymentDateTime = typeof LastPaymentDateTimeSchema.infer

export const LinksSchema = type({
  Self: 'string.url',
  'First?': 'string.url',
  'Prev?': 'string.url',
  'Next?': 'string.url',
  'Last?': 'string.url',
  '+': 'reject',
}).describe('Links relevant to the payload')

export type Links = typeof LinksSchema.infer

export const MandateIdentificationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
  )

export type MandateIdentification = typeof MandateIdentificationSchema.infer

export const MaturityDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Maturity date of the account. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type MaturityDate = typeof MaturityDateSchema.infer

export const MetaSchema = type({
  'TotalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'FirstAvailableDateTime?': ISODateTimeSchema,
  'LastAvailableDateTime?': ISODateTimeSchema,
  '+': 'reject',
}).describe('Meta Data relevant to the payload')

export type Meta = typeof MetaSchema.infer

export const Name0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .describe(
    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
  )

export type Name0 = typeof Name0Schema.infer

export const Name1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name by which an agent is known and which is usually used to identify that agent.')

export type Name1 = typeof Name1Schema.infer

export const Name2Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Name of Service User.')

export type Name2 = typeof Name2Schema.infer

export const Name3Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .describe('Name by which a party is known and which is usually used to identify that party.')

export type Name3 = typeof Name3Schema.infer

export const Name4Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Long name associated with the code')

export type Name4 = typeof Name4Schema.infer

export const NextPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the next payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type NextPaymentDateTime = typeof NextPaymentDateTimeSchema.infer

export const NicknameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe(
    'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
  )

export type Nickname = typeof NicknameSchema.infer

export const NumberOfPaymentsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
  )

export type NumberOfPayments = typeof NumberOfPaymentsSchema.infer

export const Number0Schema = type('number.integer').describe(
  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
)

export type Number0 = typeof Number0Schema.infer

export const Number1Schema = type('number.integer').describe(
  'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
)

export type Number1 = typeof Number1Schema.infer

export const OBInternalAccountStatus1CodeSchema = type(
  "'Deleted' | 'Disabled' | 'Enabled' | 'Pending' | 'ProForma'",
).describe(
  'Specifies the status of account resource in code form. <br />\nFor a full list of enumeration values refer to `OBInternalAccountStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalAccountStatus1Code = typeof OBInternalAccountStatus1CodeSchema.infer

export const StatusUpdateDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type StatusUpdateDateTime = typeof StatusUpdateDateTimeSchema.infer

export const OBInternalAccountType1CodeSchema = type("'Business' | 'Personal'").describe(
  "Specifies the type of account (personal or business). <br /> For a full list of enumeration values refer to 'OBInternalAccountType1Code' in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
)

export type OBInternalAccountType1Code = typeof OBInternalAccountType1CodeSchema.infer

export const OBExternalAccountSubType1CodeSchema = type
  .enumerated(
    'CACC',
    'CARD',
    'CASH',
    'CHAR',
    'CISH',
    'COMM',
    'CPAC',
    'LLSV',
    'LOAN',
    'MGLD',
    'MOMA',
    'NREX',
    'ODFT',
    'ONDP',
    'OTHR',
    'SACC',
    'SLRY',
    'SVGS',
    'TAXE',
    'TRAN',
    'TRAS',
    'VACC',
    'NFCA',
    'MORT',
    'WALT',
  )
  .describe(
    'Specifies the sub type of account (product family group) <br /> For a full list of enumeration values refer to `OBExternalCashAccountType1Code` *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )

export type OBExternalAccountSubType1Code = typeof OBExternalAccountSubType1CodeSchema.infer

export const OpeningDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date on which the account and related basic services are effectively operational for the account owner. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type OpeningDate = typeof OpeningDateSchema.infer

export const OBInternalSwitchStatusCodeSchema = type('string').describe(
  'Specifies the switch status for the account, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalSwitchStatusCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalSwitchStatusCode = typeof OBInternalSwitchStatusCodeSchema.infer

export const SecondaryIdentificationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
  .describe(
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  )

export type SecondaryIdentification = typeof SecondaryIdentificationSchema.infer

export const OBFrequency2Schema = type(
  "'YEAR' | 'DAIL' | 'INDA' | 'MNTH' | 'QURT' | 'MIAN' | 'TEND' | 'MOVE' | 'WEEK' | 'NONE' | 'SLCT'",
).describe(
  'For a full list of enumeration values refer to `OBFrequency2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
)

export type OBFrequency2 = typeof OBFrequency2Schema.infer

export const OBCommunicationMethodSchema = type(
  "'EMAL' | 'FAXI' | 'FILE' | 'ONLI' | 'POST'",
).describe(
  'For a full list of enumeration values see `OBExternalCommunicationMethod2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets) ',
)

export type OBCommunicationMethod = typeof OBCommunicationMethodSchema.infer

export const OBFileFormatSchema = type(
  "'DPDF' | 'DXML' | 'SDSH' | 'WORD' | 'XSLT' | 'DCSV'",
).describe(
  'For a full list of enumeration values refer to `ExternalDocumentFormat1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
)

export type OBFileFormat = typeof OBFileFormatSchema.infer

export const StatementFrequencyAndFormatSchema = type(
  type({
    'Frequency?': OBFrequency2Schema,
    'CommunicationMethod?': OBCommunicationMethodSchema,
    'Format?': OBFileFormatSchema,
    'DeliveryAddress?': OBPostalAddress7Schema,
  }).describe('Frequency and format of statements for an account'),
).array()

export type StatementFrequencyAndFormat = typeof StatementFrequencyAndFormatSchema.infer

export const OBInternalFinancialInstitutionIdentification4CodeSchema = type('string').describe(
  'Name of the identification scheme, in a coded form as published in an external list.<br/> For a full list of enumeration values refer to `OBInternalFinancialInstitutionIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalFinancialInstitutionIdentification4Code =
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema.infer

export const OBBranchAndFinancialInstitutionIdentification50Schema = type({
  SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
  Identification: Identification1Schema,
  'Name?': Name1Schema,
}).describe(
  'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
)

export type OBBranchAndFinancialInstitutionIdentification50 =
  typeof OBBranchAndFinancialInstitutionIdentification50Schema.infer

export const OBAccount6Schema = type({
  AccountId: AccountIdSchema,
  'Status?': OBInternalAccountStatus1CodeSchema,
  'StatusUpdateDateTime?': StatusUpdateDateTimeSchema,
  'Currency?': ActiveOrHistoricCurrencyCode0Schema,
  'AccountCategory?': OBInternalAccountType1CodeSchema,
  'AccountTypeCode?': OBExternalAccountSubType1CodeSchema,
  'Description?': Description0Schema,
  'Nickname?': NicknameSchema,
  'OpeningDate?': OpeningDateSchema,
  'MaturityDate?': MaturityDateSchema,
  'SwitchStatus?': OBInternalSwitchStatusCodeSchema,
  'Account?': type(
    type({
      SchemeName: OBInternalAccountIdentification4CodeSchema,
      Identification: Identification0Schema,
      'Name?': Name0Schema,
      'LEI?': LEISchema,
      'SecondaryIdentification?': SecondaryIdentificationSchema,
    }).describe('Provides the details to identify an account.'),
  ).array(),
  'StatementFrequencyAndFormat?': StatementFrequencyAndFormatSchema,
  'Servicer?': OBBranchAndFinancialInstitutionIdentification50Schema,
  '+': 'reject',
}).describe(
  'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountCategory  \n  * Data.AccountTypeCode\n\nFor all other accounts, the fields must be populated by the ASPSP.',
)

export type OBAccount6 = typeof OBAccount6Schema.infer

export const OBAccount6BasicSchema = type({
  AccountId: AccountIdSchema,
  'Status?': OBInternalAccountStatus1CodeSchema,
  'StatusUpdateDateTime?': StatusUpdateDateTimeSchema,
  'Currency?': ActiveOrHistoricCurrencyCode0Schema,
  'AccountCategory?': OBInternalAccountType1CodeSchema,
  'AccountTypeCode?': OBExternalAccountSubType1CodeSchema,
  'Description?': Description0Schema,
  'Nickname?': NicknameSchema,
  'OpeningDate?': OpeningDateSchema,
  'MaturityDate?': MaturityDateSchema,
  'SwitchStatus?': OBInternalSwitchStatusCodeSchema,
  '+': 'reject',
}).describe('Unambiguous identification of the account to which credit and debit entries are made.')

export type OBAccount6Basic = typeof OBAccount6BasicSchema.infer

export const OBAccount6DetailSchema = type({
  AccountId: AccountIdSchema,
  'Status?': OBInternalAccountStatus1CodeSchema,
  'StatusUpdateDateTime?': StatusUpdateDateTimeSchema,
  'Currency?': ActiveOrHistoricCurrencyCode0Schema,
  'AccountCategory?': OBInternalAccountType1CodeSchema,
  'AccountTypeCode?': OBExternalAccountSubType1CodeSchema,
  'Description?': Description0Schema,
  'Nickname?': NicknameSchema,
  'OpeningDate?': OpeningDateSchema,
  'MaturityDate?': MaturityDateSchema,
  'SwitchStatus?': OBInternalSwitchStatusCodeSchema,
  Account: type(
    type({
      SchemeName: OBInternalAccountIdentification4CodeSchema,
      Identification: Identification0Schema,
      'Name?': Name0Schema,
      'LEI?': LEISchema,
      'SecondaryIdentification?': SecondaryIdentificationSchema,
    }).describe('Provides the details to identify an account.'),
  ).array(),
  'StatementFrequencyAndFormat?': StatementFrequencyAndFormatSchema,
  'Servicer?': OBBranchAndFinancialInstitutionIdentification50Schema,
  '+': 'reject',
}).describe('Unambiguous identification of the account to which credit and debit entries are made.')

export type OBAccount6Detail = typeof OBAccount6DetailSchema.infer

export const OBActiveOrHistoricCurrencyAndAmount0Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the most recent direct debit collection.')

export type OBActiveOrHistoricCurrencyAndAmount0 =
  typeof OBActiveOrHistoricCurrencyAndAmount0Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount1Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe(
  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
)

export type OBActiveOrHistoricCurrencyAndAmount1 =
  typeof OBActiveOrHistoricCurrencyAndAmount1Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount10Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Transaction charges to be paid by the charge bearer.')

export type OBActiveOrHistoricCurrencyAndAmount10 =
  typeof OBActiveOrHistoricCurrencyAndAmount10Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount11Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the last (most recent) Standing Order instruction.')

export type OBActiveOrHistoricCurrencyAndAmount11 =
  typeof OBActiveOrHistoricCurrencyAndAmount11Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount2Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the first Standing Order')

export type OBActiveOrHistoricCurrencyAndAmount2 =
  typeof OBActiveOrHistoricCurrencyAndAmount2Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount3Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the next Standing Order.')

export type OBActiveOrHistoricCurrencyAndAmount3 =
  typeof OBActiveOrHistoricCurrencyAndAmount3Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount4Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the final Standing Order')

export type OBActiveOrHistoricCurrencyAndAmount4 =
  typeof OBActiveOrHistoricCurrencyAndAmount4Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount5Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Amount of money associated with the statement benefit type.')

export type OBActiveOrHistoricCurrencyAndAmount5 =
  typeof OBActiveOrHistoricCurrencyAndAmount5Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount6Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Amount of money associated with the statement fee type.')

export type OBActiveOrHistoricCurrencyAndAmount6 =
  typeof OBActiveOrHistoricCurrencyAndAmount6Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount7Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Amount of money associated with the statement interest amount type.')

export type OBActiveOrHistoricCurrencyAndAmount7 =
  typeof OBActiveOrHistoricCurrencyAndAmount7Schema.infer

export const OBExternalBalanceSubType1CodeSchema = type("'BCUR' | 'LCUR'").describe(
  'Amount sub type, in a coded form. Default if not specified is BCUR of the account.',
)

export type OBExternalBalanceSubType1Code = typeof OBExternalBalanceSubType1CodeSchema.infer

export const OBActiveOrHistoricCurrencyAndAmount8Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
  'SubType?': OBExternalBalanceSubType1CodeSchema,
}).describe('Amount of money associated with the amount type.')

export type OBActiveOrHistoricCurrencyAndAmount8 =
  typeof OBActiveOrHistoricCurrencyAndAmount8Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount9Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Amount of money in the cash transaction entry.')

export type OBActiveOrHistoricCurrencyAndAmount9 =
  typeof OBActiveOrHistoricCurrencyAndAmount9Schema.infer

export const OBBCAData1Schema = type({
  'ProductDetails?': type({
    'Segment?': type(
      type(
        "'ClientAccount' | 'Standard' | 'NonCommercialChaitiesClbSoc' | 'NonCommercialPublicAuthGovt' | 'Religious' | 'SectorSpecific' | 'Startup' | 'Switcher'",
      ).describe(
        'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
      ),
    )
      .array()
      .describe(
        'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
      ),
    'FeeFreeLength?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('The length/duration of the fee free period'),
    'FeeFreeLengthPeriod?': type(
      "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
    ).describe('The unit of period (days, weeks, months etc.) of the promotional length'),
    'Notes?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('maxLength 2000 text'),
    )
      .array()
      .describe('Optional additional notes to supplement the Core product details'),
    '+': 'reject',
  }),
  'CreditInterest?': type({
    TierBandSet: type(
      type(
        type({
          TierBandMethod: type("'Banded' | 'Tiered' | 'Whole'").describe(
            'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
          ),
          'CalculationMethod?': type("'Compound' | 'SimpleInterest'").describe(
            'Methods of calculating interest',
          ),
          Destination: type("'PayAway' | 'SelfCredit'").describe(
            'Describes whether accrued interest is payable only to the BCA or to another bank account',
          ),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe('Optional additional notes to supplement the Tier Band Set details'),
          TierBand: type(
            type(
              type({
                'Identification?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Unique and unambiguous identification of a  Tier Band for a BCA.'),
                TierValueMinimum: type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Minimum deposit value for which the credit interest tier applies.'),
                'TierValueMaximum?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Maximum deposit value for which the credit interest tier applies.'),
                'CalculationFrequency?': type(
                  "'Daily' | 'HalfYearly' | 'Monthly' | 'Other' | 'Quarterly' | 'PerStatementDate' | 'Weekly' | 'Yearly'",
                ).describe('How often is credit interest calculated for the account.'),
                ApplicationFrequency: type(
                  "'Daily' | 'HalfYearly' | 'Monthly' | 'Other' | 'Quarterly' | 'PerStatementDate' | 'Weekly' | 'Yearly'",
                ).describe(
                  "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                ),
                'DepositInterestAppliedCoverage?': type("'Banded' | 'Tiered' | 'Whole'").describe(
                  'Amount on which Interest applied.',
                ),
                FixedVariableInterestRateType: type("'Fixed' | 'Variable'").describe(
                  'Type of interest rate, Fixed or Variable',
                ),
                AER: type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                  ),
                'BankInterestRateType?': type("'Gross' | 'Other'").describe(
                  'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                ),
                'BankInterestRate?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Bank Interest for the BCA product'),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Optional additional notes to supplement the Tier Band details'),
                'OtherBankInterestType?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  '+': 'reject',
                }).describe(
                  'Other interest rate types which are not available in the standard code list',
                ),
                'OtherApplicationFrequency?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  '+': 'reject',
                }).describe(
                  'Other application frequencies that are not available in the standard code list',
                ),
                'OtherCalculationFrequency?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  '+': 'reject',
                }).describe(
                  'Other calculation frequency which is not available in the standard code set.',
                ),
              }).describe('Tier Band Details'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Tier Band Details'),
        }).describe('The group of tiers or bands for which credit interest can be applied.'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('The group of tiers or bands for which credit interest can be applied.'),
    '+': 'reject',
  }).describe('Details about the interest that may be payable to the BCA account holders'),
  'Overdraft?': type({
    'Notes?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('maxLength 2000 text'),
    )
      .array()
      .describe('Associated Notes about the overdraft rates'),
    OverdraftTierBandSet: type(
      type(
        type({
          TierBandMethod: type("'Banded' | 'Tiered' | 'Whole'").describe(
            "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
          ),
          'OverdraftType?': type("'Committed' | 'OnDemand'").describe(
            "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
          ),
          'Identification?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe(
              'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
            ),
          'AuthorisedIndicator?': type('boolean').describe(
            'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
          ),
          'BufferAmount?': type('string')
            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
            ),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe(
              'Optional additional notes to supplement the overdraft Tier Band Set details',
            ),
          OverdraftTierBand: type(
            type(
              type({
                'Identification?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe(
                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                  ),
                TierValueMin: type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Minimum value of Overdraft Tier/Band'),
                'TierValueMax?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Maximum value of Overdraft Tier/Band'),
                'EAR?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                  ),
                'RepresentativeAPR?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                  ),
                'AgreementLengthMin?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe(
                    'Specifies the minimum length of a band for a fixed overdraft agreement',
                  ),
                'AgreementLengthMax?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe(
                    'Specifies the maximum length of a band for a fixed overdraft agreement',
                  ),
                'AgreementPeriod?': type(
                  "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                ).describe('Specifies the period of a fixed length overdraft agreement'),
                'OverdraftInterestChargingCoverage?': type(
                  "'Banded' | 'Tiered' | 'Whole'",
                ).describe(
                  'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                ),
                'BankGuaranteedIndicator?': type('boolean').describe(
                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                ),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Optional additional notes to supplement the Tier/band details'),
                'OverdraftFeesCharges?': type(
                  type({
                    'OverdraftFeeChargeCap?': type(
                      type({
                        FeeType: type(
                          type(
                            type(
                              "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                            ).describe('Overdraft fee type'),
                          ).array(),
                        )
                          .and(type('unknown[] >= 1'))
                          .describe('Fee/charge type which is being capped'),
                        MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                        'FeeCapOccurrence?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe(
                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                          ),
                        'FeeCapAmount?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Cap amount charged for a fee/charge'),
                        'CappingPeriod?': type(
                          "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                        ).describe(
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        ),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe('maxLength 2000 text'),
                        )
                          .array()
                          .describe('Notes related to Overdraft fee charge cap'),
                        'OtherFeeType?': type(
                          type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                          }).describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                        )
                          .array()
                          .describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                      }).describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                      ),
                    )
                      .array()
                      .describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                      ),
                    OverdraftFeeChargeDetail: type(
                      type(
                        type({
                          FeeType: type(
                            "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                          ).describe('Overdraft fee type'),
                          'NegotiableIndicator?': type('boolean').describe(
                            'Indicates whether fee and charges are negotiable',
                          ),
                          'OverdraftControlIndicator?': type('boolean').describe(
                            "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                          ),
                          'IncrementalBorrowingAmount?': type('string')
                            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                            ),
                          'FeeAmount?': type('string')
                            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                            ),
                          'FeeRate?': type('string')
                            .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                            ),
                          'FeeRateType?': type("'Gross' | 'Other'").describe(
                            'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                          ),
                          ApplicationFrequency: type
                            .enumerated(
                              'OnClosing',
                              'OnOpening',
                              'ChargingPeriod',
                              'Daily',
                              'PerItem',
                              'Monthly',
                              'OnAnniversary',
                              'Other',
                              'PerHundredPounds',
                              'PerHour',
                              'PerOccurrence',
                              'PerSheet',
                              'PerTransaction',
                              'PerTransactionAmount',
                              'PerTransactionPercentage',
                              'Quarterly',
                              'SixMonthly',
                              'StatementMonthly',
                              'Weekly',
                              'Yearly',
                            )
                            .describe(
                              'Frequency at which the overdraft charge is applied to the account',
                            ),
                          'CalculationFrequency?': type
                            .enumerated(
                              'OnClosing',
                              'OnOpening',
                              'ChargingPeriod',
                              'Daily',
                              'PerItem',
                              'Monthly',
                              'OnAnniversary',
                              'Other',
                              'PerHundredPounds',
                              'PerHour',
                              'PerOccurrence',
                              'PerSheet',
                              'PerTransaction',
                              'PerTransactionAmount',
                              'PerTransactionPercentage',
                              'Quarterly',
                              'SixMonthly',
                              'StatementMonthly',
                              'Weekly',
                              'Yearly',
                            )
                            .describe(
                              'How often is the overdraft fee/charge calculated for the account.',
                            ),
                          'Notes?': type(
                            type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                              )
                              .describe('maxLength 2000 text'),
                          )
                            .array()
                            .describe(
                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                            ),
                          'OverdraftFeeChargeCap?': type(
                            type({
                              FeeType: type(
                                type(
                                  type(
                                    "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                                  ).describe('Overdraft fee type'),
                                ).array(),
                              )
                                .and(type('unknown[] >= 1'))
                                .describe('Fee/charge type which is being capped'),
                              MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                              'FeeCapOccurrence?': type('number')
                                .atLeast(-3.4028234663852886e38)
                                .atMost(3.4028234663852886e38)
                                .describe(
                                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                ),
                              'FeeCapAmount?': type('string')
                                .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                .describe('Cap amount charged for a fee/charge'),
                              'CappingPeriod?': type(
                                "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                              ).describe(
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              ),
                              'Notes?': type(
                                type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 2000 ||
                                      ctx.mustBe('at most 2000 characters'),
                                  )
                                  .describe('maxLength 2000 text'),
                              )
                                .array()
                                .describe('Notes related to Overdraft fee charge cap'),
                              'OtherFeeType?': type(
                                type({
                                  'Code?': type('string')
                                    .and(/^\w{0,4}$/)
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 0 ||
                                        ctx.mustBe('at least 0 characters'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                                    )
                                    .describe(
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                    ),
                                  Name: type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 70 ||
                                        ctx.mustBe('at most 70 characters'),
                                    )
                                    .describe('Long name associated with the code'),
                                  Description: type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 350 ||
                                        ctx.mustBe('at most 350 characters'),
                                    )
                                    .describe('Description to describe the purpose of the code'),
                                }).describe(
                                  'Other fee type code which is not available in the standard code set',
                                ),
                              )
                                .array()
                                .describe(
                                  'Other fee type code which is not available in the standard code set',
                                ),
                            }).describe(
                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            ),
                          )
                            .array()
                            .describe(
                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            ),
                          'OtherFeeType?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            '+': 'reject',
                          }).describe(
                            'Other Fee type which is not available in the standard code set',
                          ),
                          'OtherFeeRateType?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            '+': 'reject',
                          }).describe(
                            'Other fee rate type code which is not available in the standard code set',
                          ),
                          'OtherApplicationFrequency?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            '+': 'reject',
                          }).describe(
                            'Other application frequencies that are not available in the standard code list',
                          ),
                          'OtherCalculationFrequency?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            '+': 'reject',
                          }).describe(
                            'Other calculation frequency which is not available in the standard code set.',
                          ),
                        }).describe('Details about the fees/charges'),
                      ).array(),
                    )
                      .and(type('unknown[] >= 1'))
                      .describe('Details about the fees/charges'),
                  }).describe('Overdraft fees and charges'),
                )
                  .array()
                  .describe('Overdraft fees and charges'),
              }).describe('Provides overdraft details for a specific tier or band'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Provides overdraft details for a specific tier or band'),
          'OverdraftFeesCharges?': type(
            type({
              'OverdraftFeeChargeCap?': type(
                type({
                  FeeType: type(
                    type(
                      type(
                        "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                      ).describe('Overdraft fee type'),
                    ).array(),
                  )
                    .and(type('unknown[] >= 1'))
                    .describe('Fee/charge type which is being capped'),
                  MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                  'FeeCapOccurrence?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe(
                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                    ),
                  'FeeCapAmount?': type('string')
                    .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                    .describe('Cap amount charged for a fee/charge'),
                  'CappingPeriod?': type(
                    "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                  ).describe(
                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                  ),
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe('maxLength 2000 text'),
                  )
                    .array()
                    .describe('Notes related to Overdraft fee charge cap'),
                  'OtherFeeType?': type(
                    type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                    }).describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                  )
                    .array()
                    .describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                }).describe(
                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                ),
              )
                .array()
                .describe(
                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                ),
              OverdraftFeeChargeDetail: type(
                type(
                  type({
                    FeeType: type(
                      "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                    ).describe('Overdraft fee type'),
                    'NegotiableIndicator?': type('boolean').describe(
                      'Indicates whether fee and charges are negotiable',
                    ),
                    'OverdraftControlIndicator?': type('boolean').describe(
                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                    ),
                    'IncrementalBorrowingAmount?': type('string')
                      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                      ),
                    'FeeAmount?': type('string')
                      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                      ),
                    'FeeRate?': type('string')
                      .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                      ),
                    'FeeRateType?': type("'Gross' | 'Other'").describe(
                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                    ),
                    ApplicationFrequency: type
                      .enumerated(
                        'OnClosing',
                        'OnOpening',
                        'ChargingPeriod',
                        'Daily',
                        'PerItem',
                        'Monthly',
                        'OnAnniversary',
                        'Other',
                        'PerHundredPounds',
                        'PerHour',
                        'PerOccurrence',
                        'PerSheet',
                        'PerTransaction',
                        'PerTransactionAmount',
                        'PerTransactionPercentage',
                        'Quarterly',
                        'SixMonthly',
                        'StatementMonthly',
                        'Weekly',
                        'Yearly',
                      )
                      .describe(
                        'Frequency at which the overdraft charge is applied to the account',
                      ),
                    'CalculationFrequency?': type
                      .enumerated(
                        'OnClosing',
                        'OnOpening',
                        'ChargingPeriod',
                        'Daily',
                        'PerItem',
                        'Monthly',
                        'OnAnniversary',
                        'Other',
                        'PerHundredPounds',
                        'PerHour',
                        'PerOccurrence',
                        'PerSheet',
                        'PerTransaction',
                        'PerTransactionAmount',
                        'PerTransactionPercentage',
                        'Quarterly',
                        'SixMonthly',
                        'StatementMonthly',
                        'Weekly',
                        'Yearly',
                      )
                      .describe(
                        'How often is the overdraft fee/charge calculated for the account.',
                      ),
                    'Notes?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                        )
                        .describe('maxLength 2000 text'),
                    )
                      .array()
                      .describe(
                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                      ),
                    'OverdraftFeeChargeCap?': type(
                      type({
                        FeeType: type(
                          type(
                            type(
                              "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                            ).describe('Overdraft fee type'),
                          ).array(),
                        )
                          .and(type('unknown[] >= 1'))
                          .describe('Fee/charge type which is being capped'),
                        MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                        'FeeCapOccurrence?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe(
                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                          ),
                        'FeeCapAmount?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Cap amount charged for a fee/charge'),
                        'CappingPeriod?': type(
                          "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                        ).describe(
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        ),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe('maxLength 2000 text'),
                        )
                          .array()
                          .describe('Notes related to Overdraft fee charge cap'),
                        'OtherFeeType?': type(
                          type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                          }).describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                        )
                          .array()
                          .describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                      }).describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                      ),
                    )
                      .array()
                      .describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                      ),
                    'OtherFeeType?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      '+': 'reject',
                    }).describe('Other Fee type which is not available in the standard code set'),
                    'OtherFeeRateType?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      '+': 'reject',
                    }).describe(
                      'Other fee rate type code which is not available in the standard code set',
                    ),
                    'OtherApplicationFrequency?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      '+': 'reject',
                    }).describe(
                      'Other application frequencies that are not available in the standard code list',
                    ),
                    'OtherCalculationFrequency?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      '+': 'reject',
                    }).describe(
                      'Other calculation frequency which is not available in the standard code set.',
                    ),
                  }).describe('Details about the fees/charges'),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .describe('Details about the fees/charges'),
            }).describe('Overdraft fees and charges details'),
          )
            .array()
            .describe('Overdraft fees and charges details'),
        }).describe('Tier band set details'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('Tier band set details'),
    '+': 'reject',
  }).describe('Borrowing details'),
  'OtherFeesCharges?': type(
    type({
      'TariffType?': type("'Electronic' | 'Mixed' | 'Other'").describe(
        'TariffType which defines the fee and charges.',
      ),
      'TariffName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
        .describe('Name of the tariff'),
      'OtherTariffType?': type({
        'Code?': type('string')
          .and(/^\w{0,4}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
          .describe('The four letter Mnemonic used within an XML file to identify a code'),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
          .describe('Long name associated with the code'),
        Description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe('Description to describe the purpose of the code'),
        '+': 'reject',
      }).describe('Other tariff type which is not in the standard list.'),
      FeeChargeDetail: type(
        type(
          type({
            FeeCategory: type("'Other' | 'Servicing'").describe(
              'Categorisation of fees and charges into standard categories.',
            ),
            FeeType: type(
              "'Other' | 'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCAccountFeeQuarterly' | 'ServiceCFixedTariff' | 'ServiceCBusiDepAccBreakage' | 'ServiceCMinimumMonthlyFee' | 'ServiceCOther'",
            ).describe('Fee/Charge Type'),
            'NegotiableIndicator?': type('boolean').describe(
              'Fee/charge which is usually negotiable rather than a fixed amount',
            ),
            'FeeAmount?': type('string')
              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
              ),
            'FeeRate?': type('string')
              .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
              ),
            'FeeRateType?': type("'Gross' | 'Other'").describe(
              'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
            ),
            ApplicationFrequency: type
              .enumerated(
                'OnClosing',
                'OnOpening',
                'ChargingPeriod',
                'Daily',
                'PerItem',
                'Monthly',
                'OnAnniversary',
                'Other',
                'PerHundredPounds',
                'PerHour',
                'PerOccurrence',
                'PerSheet',
                'PerTransaction',
                'PerTransactionAmount',
                'PerTransactionPercentage',
                'Quarterly',
                'SixMonthly',
                'StatementMonthly',
                'Weekly',
                'Yearly',
              )
              .describe('How frequently the fee/charge is applied to the account'),
            'CalculationFrequency?': type
              .enumerated(
                'OnClosing',
                'OnOpening',
                'ChargingPeriod',
                'Daily',
                'PerItem',
                'Monthly',
                'OnAnniversary',
                'Other',
                'PerHundredPounds',
                'PerHour',
                'PerOccurrence',
                'PerSheet',
                'PerTransaction',
                'PerTransactionAmount',
                'PerTransactionPercentage',
                'Quarterly',
                'SixMonthly',
                'StatementMonthly',
                'Weekly',
                'Yearly',
              )
              .describe('How frequently the fee/charge is calculated'),
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('maxLength 2000 text'),
            )
              .array()
              .describe('Optional additional notes to supplement the fee/charge details.'),
            'FeeChargeCap?': type(
              type({
                FeeType: type(
                  type(
                    type(
                      "'Other' | 'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCAccountFeeQuarterly' | 'ServiceCFixedTariff' | 'ServiceCBusiDepAccBreakage' | 'ServiceCMinimumMonthlyFee' | 'ServiceCOther'",
                    ).describe('Fee/charge type which is being capped'),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .describe('Fee/charge type which is being capped'),
                MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                'FeeCapOccurrence?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe(
                    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                  ),
                'FeeCapAmount?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  ),
                'CappingPeriod?': type(
                  "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                ).describe('Period e.g. day, week, month etc. for which the fee/charge is capped'),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Free text for adding  extra details for fee charge cap'),
                'OtherFeeType?': type(
                  type({
                    'Code?': type('string')
                      .and(/^\w{0,4}$/)
                      .narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      )
                      .narrow(
                        (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                      )
                      .describe(
                        'The four letter Mnemonic used within an XML file to identify a code',
                      ),
                    Name: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                      )
                      .describe('Long name associated with the code'),
                    Description: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                      )
                      .describe('Description to describe the purpose of the code'),
                  }).describe(
                    'Other fee type code which is not available in the standard code set',
                  ),
                )
                  .array()
                  .describe('Other fee type code which is not available in the standard code set'),
              }).describe(
                'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
              ),
            )
              .array()
              .describe(
                'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
              ),
            'OtherFeeCategoryType?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              '+': 'reject',
            }),
            'OtherFeeType?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              FeeCategory: type("'Other' | 'Servicing'").describe(
                'Categorisation of fees and charges into standard categories.',
              ),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              '+': 'reject',
            }).describe('Other Fee/charge type which is not available in the standard code set'),
            'OtherFeeRateType?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              '+': 'reject',
            }).describe('Other fee rate type which is not available in the standard code set'),
            'OtherApplicationFrequency?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              '+': 'reject',
            }).describe('Other application frequencies not covered in the standard code list'),
            'OtherCalculationFrequency?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              '+': 'reject',
            }).describe('Other calculation frequency which is not available in standard code set.'),
            'FeeApplicableRange?': type({
              'MinimumAmount?': type('string')
                .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                ),
              'MaximumAmount?': type('string')
                .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                ),
              'MinimumRate?': type('string')
                .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                ),
              'MaximumRate?': type('string')
                .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                ),
              '+': 'reject',
            }).describe('Range or amounts or rates for which the fee/charge applies'),
          }).describe('Other fees/charges details'),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .describe('Other fees/charges details'),
      'FeeChargeCap?': type(
        type({
          FeeType: type(
            type(
              type(
                "'Other' | 'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCAccountFeeQuarterly' | 'ServiceCFixedTariff' | 'ServiceCBusiDepAccBreakage' | 'ServiceCMinimumMonthlyFee' | 'ServiceCOther'",
              ).describe('Fee/charge type which is being capped'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Fee/charge type which is being capped'),
          MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
          'FeeCapOccurrence?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
            ),
          'FeeCapAmount?': type('string')
            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
            ),
          'CappingPeriod?': type(
            "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
          ).describe('Period e.g. day, week, month etc. for which the fee/charge is capped'),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe('Free text for adding  extra details for fee charge cap'),
          'OtherFeeType?': type(
            type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
            }).describe('Other fee type code which is not available in the standard code set'),
          )
            .array()
            .describe('Other fee type code which is not available in the standard code set'),
        }).describe(
          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
        ),
      )
        .array()
        .describe(
          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
        ),
    }).describe(
      'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
    ),
  )
    .array()
    .describe(
      'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
    ),
  '+': 'reject',
})

export type OBBCAData1 = typeof OBBCAData1Schema.infer

export const OBBalanceType1CodeSchema = type(
  "'CLAV' | 'CLBD' | 'FWAV' | 'INFO' | 'ITAV' | 'ITBD' | 'OPAV' | 'OPBD' | 'PRCD' | 'XPCD'",
).describe(
  'Balance type, in a coded form. <br /> For a full list of enumeration values refer to `ExternalBalanceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
)

export type OBBalanceType1Code = typeof OBBalanceType1CodeSchema.infer

export const OBBankTransactionCodeStructure1Schema = type({
  Code: type('string').describe('Specifies the family within a domain.'),
  SubCode: type('string').describe('Specifies the sub-product family within a specific family.'),
}).describe(
  'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
)

export type OBBankTransactionCodeStructure1 = typeof OBBankTransactionCodeStructure1Schema.infer

export const OBInternalBeneficiaryType1CodeSchema = type("'Trusted' | 'Ordinary'").describe(
  'Specifies the Beneficiary Type.',
)

export type OBInternalBeneficiaryType1Code = typeof OBInternalBeneficiaryType1CodeSchema.infer

export const ReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
  )

export type Reference = typeof ReferenceSchema.infer

export const OBSupplementaryData1Schema = type({ '+': 'delete' }).describe(
  'Additional information that can not be captured in the structured fields and/or any other specific block.',
)

export type OBSupplementaryData1 = typeof OBSupplementaryData1Schema.infer

export const OBBranchAndFinancialInstitutionIdentification60Schema = type({
  'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
  'Identification?': Identification1Schema,
  'Name?': Name1Schema,
  'PostalAddress?': OBPostalAddress7Schema,
  'LEI?': LEISchema,
}).describe(
  'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
)

export type OBBranchAndFinancialInstitutionIdentification60 =
  typeof OBBranchAndFinancialInstitutionIdentification60Schema.infer

export const OBCashAccount50Schema = type({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: Identification0Schema,
  'Name?': Name0Schema,
  'SecondaryIdentification?': SecondaryIdentificationSchema,
  'Proxy?': OBProxy1Schema,
}).describe('Provides the details to identify the beneficiary account.')

export type OBCashAccount50 = typeof OBCashAccount50Schema.infer

export const OBBeneficiary5Schema = type({
  'AccountId?': AccountIdSchema,
  'BeneficiaryId?': BeneficiaryIdSchema,
  'BeneficiaryType?': OBInternalBeneficiaryType1CodeSchema,
  'Reference?': ReferenceSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification60Schema,
  'CreditorAccount?': OBCashAccount50Schema,
  '+': 'reject',
})

export type OBBeneficiary5 = typeof OBBeneficiary5Schema.infer

export const OBBeneficiary5BasicSchema = type({
  'AccountId?': AccountIdSchema,
  'BeneficiaryId?': BeneficiaryIdSchema,
  'BeneficiaryType?': OBInternalBeneficiaryType1CodeSchema,
  'Reference?': ReferenceSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  '+': 'reject',
})

export type OBBeneficiary5Basic = typeof OBBeneficiary5BasicSchema.infer

export const OBBeneficiary5DetailSchema = type({
  'AccountId?': AccountIdSchema,
  'BeneficiaryId?': BeneficiaryIdSchema,
  'BeneficiaryType?': OBInternalBeneficiaryType1CodeSchema,
  'Reference?': ReferenceSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification60Schema,
  CreditorAccount: OBCashAccount50Schema,
  '+': 'reject',
})

export type OBBeneficiary5Detail = typeof OBBeneficiary5DetailSchema.infer

export const OBBranchAndFinancialInstitutionIdentification51Schema = type({
  SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
  Identification: Identification1Schema,
  'Name?': Name1Schema,
  'PostalAddress?': OBPostalAddress7Schema,
  'LEI?': LEISchema,
}).describe(
  'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
)

export type OBBranchAndFinancialInstitutionIdentification51 =
  typeof OBBranchAndFinancialInstitutionIdentification51Schema.infer

export const OBBranchAndFinancialInstitutionIdentification61Schema = type({
  'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
  'Identification?': Identification2Schema,
  'Name?': Name1Schema,
  'LEI?': LEISchema,
  'PostalAddress?': OBPostalAddress7Schema,
}).describe('Financial institution servicing an account for the creditor.')

export type OBBranchAndFinancialInstitutionIdentification61 =
  typeof OBBranchAndFinancialInstitutionIdentification61Schema.infer

export const OBBranchAndFinancialInstitutionIdentification62Schema = type({
  'SchemeName?': OBInternalFinancialInstitutionIdentification4CodeSchema,
  'Identification?': Identification2Schema,
  'Name?': Name1Schema,
  'LEI?': LEISchema,
  'PostalAddress?': OBPostalAddress7Schema,
}).describe('Financial institution servicing an account for the debtor.')

export type OBBranchAndFinancialInstitutionIdentification62 =
  typeof OBBranchAndFinancialInstitutionIdentification62Schema.infer

export const OBCashAccount51Schema = type({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Beneficiary account identification.'),
  'Name?': Name0Schema,
  'SecondaryIdentification?': SecondaryIdentificationSchema,
  'Proxy?': OBProxy1Schema,
}).describe('Provides the details to identify the beneficiary account.')

export type OBCashAccount51 = typeof OBCashAccount51Schema.infer

export const OBCashAccount60Schema = type({
  'SchemeName?': OBInternalAccountIdentification4CodeSchema,
  'Identification?': Identification0Schema,
  'Name?': Name0Schema,
  'SecondaryIdentification?': SecondaryIdentificationSchema,
  'Proxy?': OBProxy1Schema,
}).describe(
  'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
)

export type OBCashAccount60 = typeof OBCashAccount60Schema.infer

export const OBCashAccount61Schema = type({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: Identification0Schema,
  'Name?': Name0Schema,
  'SecondaryIdentification?': SecondaryIdentificationSchema,
  'Proxy?': OBProxy1Schema,
}).describe(
  'Unambiguous identification of the account of the debtor, in the case of a credit transaction.',
)

export type OBCashAccount61 = typeof OBCashAccount61Schema.infer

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
    'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk.  For all enum values see `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )

export type ExternalCategoryPurpose1Code = typeof ExternalCategoryPurpose1CodeSchema.infer

export const OBExternalMandateClassification1CodeSchema = type("'FIXE' | 'USGB' | 'VARI'").describe(
  'Type of mandate instruction. For a full list of values see `OBExternalClassification1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBExternalMandateClassification1Code =
  typeof OBExternalMandateClassification1CodeSchema.infer

export const OBCreditDebitCode0Schema = type("'Credit' | 'Debit'").describe(
  'Indicates whether the amount is a credit or a debit. For a full list of values see `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br />\nUsage: A zero amount is considered to be a credit amount.',
)

export type OBCreditDebitCode0 = typeof OBCreditDebitCode0Schema.infer

export const OBCreditDebitCode1Schema = type("'Credit' | 'Debit'").describe(
  'Indicates whether the transaction is a credit or a debit entry. <br />\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBCreditDebitCode1 = typeof OBCreditDebitCode1Schema.infer

export const OBCreditDebitCode2Schema = type("'Credit' | 'Debit'").describe(
  'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBCreditDebitCode2 = typeof OBCreditDebitCode2Schema.infer

export const OBCurrencyExchange5Schema = type({
  SourceCurrency: type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency from which an amount is to be converted in a currency conversion.'),
  'TargetCurrency?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency into which an amount is to be converted in a currency conversion.'),
  'UnitCurrency?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe(
      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
    ),
  ExchangeRate: type('number').describe(
    'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
  ),
  'ContractIdentification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Unique identification to unambiguously identify the foreign exchange contract.'),
  'QuotationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time at which an exchange rate is quoted. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  ),
  'InstructedAmount?': type({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  }).describe(
    'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
  ),
}).describe('Set of elements used to provide details on the currency exchange.')

export type OBCurrencyExchange5 = typeof OBCurrencyExchange5Schema.infer

export const ExternalEntryStatus1CodeSchema = type(
  "'BOOK' | 'FUTR' | 'INFO' | 'PDNG' | 'RJCT'",
).describe(
  'Status of a transaction entry on the books of the account servicer. <br />\nFor a full list of enumeration values refer to `ExternalEntryStatus1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type ExternalEntryStatus1Code = typeof ExternalEntryStatus1CodeSchema.infer

export const OBInternalTransactionMutability1CodeSchema = type("'Mutable' | 'Immutable'").describe(
  'Specifies the Mutability of the Transaction record. <br />\nFor a full list of enumeration values refer to `OBInternalTransactionMutability1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalTransactionMutability1Code =
  typeof OBInternalTransactionMutability1CodeSchema.infer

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
    .describe('Deprecated <br />High level textual error code, to help categorise the errors.'),
  'Message?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Deprecated <br />Brief Error message'),
  Errors: type(type(OBError1Schema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).describe(
  'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
)

export type OBErrorResponse1 = typeof OBErrorResponse1Schema.infer

export const OBInternalAccountRole1CodeSchema = type('string').describe(
  'A party’s role with respect to the related account. For a full list refer to `OBInternalAccountRole1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalAccountRole1Code = typeof OBInternalAccountRole1CodeSchema.infer

export const OBInternalLegalStructureType1CodeSchema = type('string').describe(
  'Legal standing of the party. For a full list refer to `OBInternalLegalStructureType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalLegalStructureType1Code = typeof OBInternalLegalStructureType1CodeSchema.infer

export const OBInternalPartyType1CodeSchema = type("'Delegate' | 'Joint' | 'Sole'").describe(
  'Party type, in a coded form. For a full list see `OBInternalPartyType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalPartyType1Code = typeof OBInternalPartyType1CodeSchema.infer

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
    'For a full list of enumeration values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  )

export type OBExternalPurpose1Code = typeof OBExternalPurpose1CodeSchema.infer

export const OBInternalScheduleType1CodeSchema = type("'Arrival' | 'Execution'").describe(
  'Specifies the scheduled payment date type requested. For a full list of enumeration values refer to `OBInternalScheduleType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalScheduleType1Code = typeof OBInternalScheduleType1CodeSchema.infer

export const ExternalMandateStatus1CodeSchema = type("'ACTV' | 'CANC' | 'EXPI' | 'SUSP'").describe(
  "Specifies the status of the standing order in code form. For a full list of enumeration values refer to 'ExternalMandateStatus1Code' in *ISO_External_Codeset* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
)

export type ExternalMandateStatus1Code = typeof ExternalMandateStatus1CodeSchema.infer

export const OBInternalStatementAmountType1CodeSchema = type('string').describe(
  'Amount type, in a coded form.',
)

export type OBInternalStatementAmountType1Code =
  typeof OBInternalStatementAmountType1CodeSchema.infer

export const OBInternalStatementBenefitType1CodeSchema = type('string').describe(
  'Benefit type, in a coded form. For a full list of values see `OBInternalStatementBenefitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementBenefitType1Code =
  typeof OBInternalStatementBenefitType1CodeSchema.infer

export const OBInternalStatementDateTimeType1CodeSchema = type('string').describe(
  'Date time type, in a coded form. For a full list of values see `OBInternalStatementDateTimeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementDateTimeType1Code =
  typeof OBInternalStatementDateTimeType1CodeSchema.infer

export const OBInternalStatementFeeFrequency1CodeSchema = type('string').describe(
  'How frequently the fee is applied to the Account. For a full list of values see `OBInternalStatementFeeFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementFeeFrequency1Code =
  typeof OBInternalStatementFeeFrequency1CodeSchema.infer

export const OBInternalStatementFeeRateType1CodeSchema = type('string').describe(
  'This code indicates the specific type of fee rate (e.g., AER, EAR). For a full list of values see `OBInternalStatementFeeRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementFeeRateType1Code =
  typeof OBInternalStatementFeeRateType1CodeSchema.infer

export const OBInternalStatementFeeType1CodeSchema = type('string').describe(
  'Fee type, in a coded form. For a full list of values see `OBInternalStatementFeeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementFeeType1Code = typeof OBInternalStatementFeeType1CodeSchema.infer

export const OBInternalStatementInterestFrequency1CodeSchema = type('string').describe(
  'Specifies the statement fee type requested. For a full list of values see `OBInternalStatementInterestFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementInterestFrequency1Code =
  typeof OBInternalStatementInterestFrequency1CodeSchema.infer

export const OBInternalStatementInterestRateType1CodeSchema = type('string').describe(
  'This code specifies the type of interest (e.g., BOE Base Rate, Fixed Rate, Gross).',
)

export type OBInternalStatementInterestRateType1Code =
  typeof OBInternalStatementInterestRateType1CodeSchema.infer

export const OBInternalStatementInterestType1CodeSchema = type('string').describe(
  'Interest amount type, in a coded form. For a full list of values see `OBInternalStatementInterestType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementInterestType1Code =
  typeof OBInternalStatementInterestType1CodeSchema.infer

export const OBInternalStatementRateType1CodeSchema = type('string').describe(
  'Statement rate type, in a coded form. For a full list of values see `OBInternalStatementRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementRateType1Code = typeof OBInternalStatementRateType1CodeSchema.infer

export const OBInternalStatementType1CodeSchema = type(
  "'AccountClosure' | 'AccountOpening' | 'Annual' | 'Interim' | 'RegularPeriodic'",
).describe(
  'Statement type, in a coded form. For a full list of values see `OBInternalStatementType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementType1Code = typeof OBInternalStatementType1CodeSchema.infer

export const OBInternalStatementValueType1CodeSchema = type('string').describe(
  'Statement value type, in a coded form. For a full list of values see `OBInternalStatementValueType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBInternalStatementValueType1Code = typeof OBInternalStatementValueType1CodeSchema.infer

export const OBFrequencyPeriodTypeSchema = type(
  "'ADHO' | 'YEAR' | 'DAIL' | 'INDA' | 'MNTH' | 'QURT' | 'MIAN' | 'WEEK'",
).describe(
  'Individual Definitions:\n ADHO - Adhoc \n YEAR - Annual\nDAIL - Daily\nINDA - Intra Day\nMNTH - Monthly\nQURT - Quarterly\nWEEK - Weekly ',
)

export type OBFrequencyPeriodType = typeof OBFrequencyPeriodTypeSchema.infer

export const OBMandateRelatedInformation1Schema = type({
  'MandateIdentification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
    ),
  'Classification?': OBExternalMandateClassification1CodeSchema,
  'CategoryPurposeCode?': ExternalCategoryPurpose1CodeSchema,
  'FirstPaymentDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which the first payment for a recurrent credit transfer will be made.'),
  'RecurringPaymentDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  ),
  'FinalPaymentDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which the final payment for a recurrent credit transfer will be made.'),
  Frequency: OBFrequency6Schema,
  'Reason?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Reason for the setup of the credit transfer mandate.'),
}).describe('Provides further details of the mandate signed between the creditor and the debtor.')

export type OBMandateRelatedInformation1 = typeof OBMandateRelatedInformation1Schema.infer

export const OBMerchantDetails1Schema = type({
  'MerchantName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
    .describe('Name by which the merchant is known.'),
  'MerchantCategoryCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
    ),
}).describe('Details of the merchant involved in the transaction.')

export type OBMerchantDetails1 = typeof OBMerchantDetails1Schema.infer

export const OBPCAData1Schema = type({
  'ProductDetails?': type({
    'Segment?': type(
      type(
        "'Basic' | 'BenefitAndReward' | 'CreditInterest' | 'Cashback' | 'General' | 'Graduate' | 'Other' | 'Overdraft' | 'Packaged' | 'Premium' | 'Reward' | 'Student' | 'YoungAdult' | 'Youth'",
      ).describe(
        'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
      ),
    )
      .array()
      .describe(
        'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
      ),
    'MonthlyMaximumCharge?': type('string')
      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
      .describe(
        'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
      ),
    'Notes?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('maxLength 2000 text'),
    )
      .array()
      .describe('Optional additional notes to supplement the Core product details'),
    '+': 'reject',
  }),
  'CreditInterest?': type({
    TierBandSet: type(
      type(
        type({
          TierBandMethod: type("'Tiered' | 'Whole'").describe(
            'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
          ),
          'CalculationMethod?': type("'Compound' | 'SimpleInterest'").describe(
            'Methods of calculating interest',
          ),
          'Destination?': type("'PayAway' | 'SelfCredit'").describe(
            'Describes whether accrued interest is payable only to the PCA or to another bank account',
          ),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe('Optional additional notes to supplement the Tier Band Set details'),
          TierBand: type(
            type(
              type({
                'Identification?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Unique and unambiguous identification of a  Tier Band for a PCA.'),
                TierValueMinimum: type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Minimum deposit value for which the credit interest tier applies.'),
                'TierValueMaximum?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Maximum deposit value for which the credit interest tier applies.'),
                'CalculationFrequency?': type(
                  "'PerAcademicTerm' | 'Daily' | 'HalfYearly' | 'Monthly' | 'Other' | 'Quarterly' | 'PerStatementDate' | 'Weekly' | 'Yearly'",
                ).describe('How often is credit interest calculated for the account.'),
                ApplicationFrequency: type(
                  "'PerAcademicTerm' | 'Daily' | 'HalfYearly' | 'Monthly' | 'Other' | 'Quarterly' | 'PerStatementDate' | 'Weekly' | 'Yearly'",
                ).describe(
                  "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                ),
                'DepositInterestAppliedCoverage?': type("'Tiered' | 'Whole'").describe(
                  'Amount on which Interest applied.',
                ),
                FixedVariableInterestRateType: type("'Fixed' | 'Variable'").describe(
                  'Type of interest rate, Fixed or Variable',
                ),
                AER: type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                  ),
                'BankInterestRateType?': type(
                  "'LinkedBaseRate' | 'Gross' | 'Net' | 'Other'",
                ).describe(
                  'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                ),
                'BankInterestRate?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Bank Interest for the PCA product'),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Optional additional notes to supplement the Tier Band details'),
                'OtherBankInterestType?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  '+': 'reject',
                }).describe(
                  'Other interest rate types which are not available in the standard code list',
                ),
                'OtherApplicationFrequency?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  '+': 'reject',
                }).describe(
                  'Other application frequencies that are not available in the standard code list',
                ),
                'OtherCalculationFrequency?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  '+': 'reject',
                }).describe(
                  'Other calculation frequency which is not available in the standard code set.',
                ),
              }).describe('Tier Band Details'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Tier Band Details'),
        }).describe('The group of tiers or bands for which credit interest can be applied.'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('The group of tiers or bands for which credit interest can be applied.'),
    '+': 'reject',
  }).describe('Details about the interest that may be payable to the PCA account holders'),
  'Overdraft?': type({
    'Notes?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('maxLength 2000 text'),
    )
      .array()
      .describe('Associated Notes about the overdraft rates'),
    OverdraftTierBandSet: type(
      type(
        type({
          TierBandMethod: type("'Tiered' | 'Whole' | 'Banded'").describe(
            "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
          ),
          'OverdraftType?': type("'Committed' | 'OnDemand' | 'Other'").describe(
            "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
          ),
          'Identification?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe(
              'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
            ),
          'AuthorisedIndicator?': type('boolean').describe(
            'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
          ),
          'BufferAmount?': type('string')
            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
            ),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe(
              'Optional additional notes to supplement the overdraft Tier Band Set details',
            ),
          OverdraftTierBand: type(
            type(
              type({
                'Identification?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe(
                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                  ),
                TierValueMin: type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Minimum value of Overdraft Tier/Band'),
                'TierValueMax?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Maximum value of Overdraft Tier/Band'),
                'OverdraftInterestChargingCoverage?': type("'Tiered' | 'Whole'").describe(
                  'Interest charged on whole amount or tiered/banded',
                ),
                'BankGuaranteedIndicator?': type('boolean').describe(
                  'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                ),
                'EAR?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                  ),
                'RepresentativeAPR?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                  ),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Optional additional notes to supplement the Tier/band details'),
                'OverdraftFeesCharges?': type(
                  type({
                    'OverdraftFeeChargeCap?': type(
                      type({
                        FeeType: type(
                          type(
                            type(
                              "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                            ).describe('Overdraft fee type'),
                          ).array(),
                        )
                          .and(type('unknown[] >= 1'))
                          .describe('Fee/charge type which is being capped'),
                        'OverdraftControlIndicator?': type('boolean').describe(
                          'Specifies for the overdraft control feature/benefit',
                        ),
                        MinMaxType: type("'Minimum' | 'Maximum'").describe(
                          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                        ),
                        'FeeCapOccurrence?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe(
                            'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                          ),
                        'FeeCapAmount?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Cap amount charged for a fee/charge'),
                        'CappingPeriod?': type(
                          "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                        ).describe(
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        ),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe('maxLength 2000 text'),
                        )
                          .array()
                          .describe('Notes related to Overdraft fee charge cap'),
                        'OtherFeeType?': type(
                          type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                          }).describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                        )
                          .array()
                          .describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                      }).describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      ),
                    )
                      .array()
                      .describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      ),
                    OverdraftFeeChargeDetail: type(
                      type(
                        type({
                          FeeType: type(
                            "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                          ).describe('Overdraft fee type'),
                          'OverdraftControlIndicator?': type('boolean').describe(
                            'Specifies for the overdraft control feature/benefit',
                          ),
                          'IncrementalBorrowingAmount?': type('string')
                            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                            ),
                          'FeeAmount?': type('string')
                            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                            ),
                          'FeeRate?': type('string')
                            .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                            ),
                          'FeeRateType?': type(
                            "'LinkedBaseRate' | 'Gross' | 'Net' | 'Other'",
                          ).describe(
                            'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                          ),
                          ApplicationFrequency: type
                            .enumerated(
                              'AccountClosing',
                              'AccountOpening',
                              'AcademicTerm',
                              'ChargingPeriod',
                              'Daily',
                              'PerItem',
                              'Monthly',
                              'OnAccountAnniversary',
                              'Other',
                              'PerHour',
                              'PerOccurrence',
                              'PerSheet',
                              'PerTransaction',
                              'PerTransactionAmount',
                              'PerTransactionPercentage',
                              'Quarterly',
                              'SixMonthly',
                              'StatementMonthly',
                              'Weekly',
                              'Yearly',
                            )
                            .describe(
                              'Frequency at which the overdraft charge is applied to the account',
                            ),
                          'CalculationFrequency?': type
                            .enumerated(
                              'AccountClosing',
                              'AccountOpening',
                              'AcademicTerm',
                              'ChargingPeriod',
                              'Daily',
                              'PerItem',
                              'Monthly',
                              'OnAccountAnniversary',
                              'Other',
                              'PerHour',
                              'PerOccurrence',
                              'PerSheet',
                              'PerTransaction',
                              'PerTransactionAmount',
                              'PerTransactionPercentage',
                              'Quarterly',
                              'SixMonthly',
                              'StatementMonthly',
                              'Weekly',
                              'Yearly',
                            )
                            .describe(
                              'How often is the overdraft fee/charge calculated for the account.',
                            ),
                          'Notes?': type(
                            type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                              )
                              .describe('maxLength 2000 text'),
                          )
                            .array()
                            .describe(
                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                            ),
                          'OtherFeeType?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            '+': 'reject',
                          }).describe(
                            'Other Fee type which is not available in the standard code set',
                          ),
                          'OtherFeeRateType?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            '+': 'reject',
                          }).describe(
                            'Other fee rate type code which is not available in the standard code set',
                          ),
                          'OtherApplicationFrequency?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            '+': 'reject',
                          }).describe(
                            'Other application frequencies that are not available in the standard code list',
                          ),
                          'OtherCalculationFrequency?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            '+': 'reject',
                          }).describe(
                            'Other calculation frequency which is not available in the standard code set.',
                          ),
                          'OverdraftFeeChargeCap?': type({
                            FeeType: type(
                              type(
                                type(
                                  "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                                ).describe('Overdraft fee type'),
                              ).array(),
                            )
                              .and(type('unknown[] >= 1'))
                              .describe('Fee/charge type which is being capped'),
                            'OverdraftControlIndicator?': type('boolean').describe(
                              'Specifies for the overdraft control feature/benefit',
                            ),
                            MinMaxType: type("'Minimum' | 'Maximum'").describe(
                              'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                            ),
                            'FeeCapOccurrence?': type('number')
                              .atLeast(-3.4028234663852886e38)
                              .atMost(3.4028234663852886e38)
                              .describe(
                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                              ),
                            'FeeCapAmount?': type('string')
                              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                              .describe('Cap amount charged for a fee/charge'),
                            'CappingPeriod?': type(
                              "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                            ).describe(
                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                            ),
                            'Notes?': type(
                              type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 2000 ||
                                    ctx.mustBe('at most 2000 characters'),
                                )
                                .describe('maxLength 2000 text'),
                            )
                              .array()
                              .describe('Notes related to Overdraft fee charge cap'),
                            'OtherFeeType?': type(
                              type({
                                'Code?': type('string')
                                  .and(/^\w{0,4}$/)
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                                  )
                                  .describe(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                Name: type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                                  )
                                  .describe('Long name associated with the code'),
                                Description: type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 350 ||
                                      ctx.mustBe('at most 350 characters'),
                                  )
                                  .describe('Description to describe the purpose of the code'),
                              }).describe(
                                'Other fee type code which is not available in the standard code set',
                              ),
                            )
                              .array()
                              .describe(
                                'Other fee type code which is not available in the standard code set',
                              ),
                            '+': 'reject',
                          }).describe(
                            'Details about any caps (maximum charges) that apply to a particular fee/charge',
                          ),
                        }).describe('Details about the fees/charges'),
                      ).array(),
                    )
                      .and(type('unknown[] >= 1'))
                      .describe('Details about the fees/charges'),
                  }).describe('Overdraft fees and charges'),
                )
                  .array()
                  .describe('Overdraft fees and charges'),
              }).describe('Provides overdraft details for a specific tier or band'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Provides overdraft details for a specific tier or band'),
          'OverdraftFeesCharges?': type(
            type({
              'OverdraftFeeChargeCap?': type(
                type({
                  FeeType: type(
                    type(
                      type(
                        "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                      ).describe('Overdraft fee type'),
                    ).array(),
                  )
                    .and(type('unknown[] >= 1'))
                    .describe('Fee/charge type which is being capped'),
                  'OverdraftControlIndicator?': type('boolean').describe(
                    'Specifies for the overdraft control feature/benefit',
                  ),
                  MinMaxType: type("'Minimum' | 'Maximum'").describe(
                    'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                  ),
                  'FeeCapOccurrence?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe(
                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                    ),
                  'FeeCapAmount?': type('string')
                    .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                    .describe('Cap amount charged for a fee/charge'),
                  'CappingPeriod?': type(
                    "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                  ).describe(
                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                  ),
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe('maxLength 2000 text'),
                  )
                    .array()
                    .describe('Notes related to Overdraft fee charge cap'),
                  'OtherFeeType?': type(
                    type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                    }).describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                  )
                    .array()
                    .describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                }).describe(
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                ),
              )
                .array()
                .describe(
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                ),
              OverdraftFeeChargeDetail: type(
                type(
                  type({
                    FeeType: type(
                      "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                    ).describe('Overdraft fee type'),
                    'OverdraftControlIndicator?': type('boolean').describe(
                      'Specifies for the overdraft control feature/benefit',
                    ),
                    'IncrementalBorrowingAmount?': type('string')
                      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                      ),
                    'FeeAmount?': type('string')
                      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                      ),
                    'FeeRate?': type('string')
                      .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                      ),
                    'FeeRateType?': type("'LinkedBaseRate' | 'Gross' | 'Net' | 'Other'").describe(
                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                    ),
                    ApplicationFrequency: type
                      .enumerated(
                        'AccountClosing',
                        'AccountOpening',
                        'AcademicTerm',
                        'ChargingPeriod',
                        'Daily',
                        'PerItem',
                        'Monthly',
                        'OnAccountAnniversary',
                        'Other',
                        'PerHour',
                        'PerOccurrence',
                        'PerSheet',
                        'PerTransaction',
                        'PerTransactionAmount',
                        'PerTransactionPercentage',
                        'Quarterly',
                        'SixMonthly',
                        'StatementMonthly',
                        'Weekly',
                        'Yearly',
                      )
                      .describe(
                        'Frequency at which the overdraft charge is applied to the account',
                      ),
                    'CalculationFrequency?': type
                      .enumerated(
                        'AccountClosing',
                        'AccountOpening',
                        'AcademicTerm',
                        'ChargingPeriod',
                        'Daily',
                        'PerItem',
                        'Monthly',
                        'OnAccountAnniversary',
                        'Other',
                        'PerHour',
                        'PerOccurrence',
                        'PerSheet',
                        'PerTransaction',
                        'PerTransactionAmount',
                        'PerTransactionPercentage',
                        'Quarterly',
                        'SixMonthly',
                        'StatementMonthly',
                        'Weekly',
                        'Yearly',
                      )
                      .describe(
                        'How often is the overdraft fee/charge calculated for the account.',
                      ),
                    'Notes?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                        )
                        .describe('maxLength 2000 text'),
                    )
                      .array()
                      .describe(
                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                      ),
                    'OtherFeeType?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      '+': 'reject',
                    }).describe('Other Fee type which is not available in the standard code set'),
                    'OtherFeeRateType?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      '+': 'reject',
                    }).describe(
                      'Other fee rate type code which is not available in the standard code set',
                    ),
                    'OtherApplicationFrequency?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      '+': 'reject',
                    }).describe(
                      'Other application frequencies that are not available in the standard code list',
                    ),
                    'OtherCalculationFrequency?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      '+': 'reject',
                    }).describe(
                      'Other calculation frequency which is not available in the standard code set.',
                    ),
                    'OverdraftFeeChargeCap?': type({
                      FeeType: type(
                        type(
                          type(
                            "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                          ).describe('Overdraft fee type'),
                        ).array(),
                      )
                        .and(type('unknown[] >= 1'))
                        .describe('Fee/charge type which is being capped'),
                      'OverdraftControlIndicator?': type('boolean').describe(
                        'Specifies for the overdraft control feature/benefit',
                      ),
                      MinMaxType: type("'Minimum' | 'Maximum'").describe(
                        'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                      ),
                      'FeeCapOccurrence?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe(
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                        ),
                      'FeeCapAmount?': type('string')
                        .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                        .describe('Cap amount charged for a fee/charge'),
                      'CappingPeriod?': type(
                        "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                      ).describe(
                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                      ),
                      'Notes?': type(
                        type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                          )
                          .describe('maxLength 2000 text'),
                      )
                        .array()
                        .describe('Notes related to Overdraft fee charge cap'),
                      'OtherFeeType?': type(
                        type({
                          'Code?': type('string')
                            .and(/^\w{0,4}$/)
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                            )
                            .describe(
                              'The four letter Mnemonic used within an XML file to identify a code',
                            ),
                          Name: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                            )
                            .describe('Long name associated with the code'),
                          Description: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                            )
                            .describe('Description to describe the purpose of the code'),
                        }).describe(
                          'Other fee type code which is not available in the standard code set',
                        ),
                      )
                        .array()
                        .describe(
                          'Other fee type code which is not available in the standard code set',
                        ),
                      '+': 'reject',
                    }).describe(
                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                    ),
                  }).describe('Details about the fees/charges'),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .describe('Details about the fees/charges'),
            }).describe('Overdraft fees and charges details'),
          )
            .array()
            .describe('Overdraft fees and charges details'),
        }).describe('Tier band set details'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('Tier band set details'),
    '+': 'reject',
  }).describe('Details about Overdraft rates, fees & charges'),
  'OtherFeesCharges?': type({
    FeeChargeDetail: type(
      type(
        type({
          FeeCategory: type("'Other' | 'Servicing'").describe(
            'Categorisation of fees and charges into standard categories.',
          ),
          FeeType: type(
            "'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCOther' | 'Other'",
          ).describe('Fee/Charge Type'),
          'FeeAmount?': type('string')
            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
            ),
          'FeeRate?': type('string')
            .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
            ),
          'FeeRateType?': type("'LinkedBaseRate' | 'Gross' | 'Net' | 'Other'").describe(
            'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
          ),
          ApplicationFrequency: type
            .enumerated(
              'AccountClosing',
              'AccountOpening',
              'AcademicTerm',
              'ChargingPeriod',
              'Daily',
              'PerItem',
              'Monthly',
              'OnAccountAnniversary',
              'Other',
              'PerHour',
              'PerOccurrence',
              'PerSheet',
              'PerTransaction',
              'PerTransactionAmount',
              'PerTransactionPercentage',
              'Quarterly',
              'SixMonthly',
              'StatementMonthly',
              'Weekly',
              'Yearly',
            )
            .describe('How frequently the fee/charge is applied to the account'),
          'CalculationFrequency?': type
            .enumerated(
              'AccountClosing',
              'AccountOpening',
              'AcademicTerm',
              'ChargingPeriod',
              'Daily',
              'PerItem',
              'Monthly',
              'OnAccountAnniversary',
              'Other',
              'PerHour',
              'PerOccurrence',
              'PerSheet',
              'PerTransaction',
              'PerTransactionAmount',
              'PerTransactionPercentage',
              'Quarterly',
              'SixMonthly',
              'StatementMonthly',
              'Weekly',
              'Yearly',
            )
            .describe('How frequently the fee/charge is calculated'),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe('Optional additional notes to supplement the fee/charge details.'),
          'OtherFeeCategoryType?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            '+': 'reject',
          }),
          'OtherFeeType?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            FeeCategory: type("'Other' | 'Servicing'").describe(
              'Categorisation of fees and charges into standard categories.',
            ),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            '+': 'reject',
          }).describe('Other Fee/charge type which is not available in the standard code set'),
          'OtherFeeRateType?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            '+': 'reject',
          }).describe('Other fee rate type which is not available in the standard code set'),
          'OtherApplicationFrequency?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            '+': 'reject',
          }).describe('Other application frequencies not covered in the standard code list'),
          'OtherCalculationFrequency?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            '+': 'reject',
          }).describe('Other calculation frequency which is not available in standard code set.'),
          'FeeChargeCap?': type(
            type({
              FeeType: type(
                type(
                  type(
                    "'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCOther' | 'Other'",
                  ).describe('Fee/charge type which is being capped'),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .describe('Fee/charge type which is being capped'),
              MinMaxType: type("'Minimum' | 'Maximum'").describe(
                'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
              ),
              'FeeCapOccurrence?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                ),
              'FeeCapAmount?': type('string')
                .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                ),
              'CappingPeriod?': type(
                "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
              ).describe('Period e.g. day, week, month etc. for which the fee/charge is capped'),
              'Notes?': type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                  )
                  .describe('maxLength 2000 text'),
              )
                .array()
                .describe('Free text for adding  extra details for fee charge cap'),
              'OtherFeeType?': type(
                type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                }).describe('Other fee type code which is not available in the standard code set'),
              )
                .array()
                .describe('Other fee type code which is not available in the standard code set'),
            }).describe(
              'Details about any caps (maximum charges) that apply to a particular fee/charge',
            ),
          )
            .array()
            .describe(
              'Details about any caps (maximum charges) that apply to a particular fee/charge',
            ),
          'FeeApplicableRange?': type({
            'MinimumAmount?': type('string')
              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
              ),
            'MaximumAmount?': type('string')
              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
              ),
            'MinimumRate?': type('string')
              .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
              ),
            'MaximumRate?': type('string')
              .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
              ),
            '+': 'reject',
          }).describe('Range or amounts or rates for which the fee/charge applies'),
        }).describe('Other fees/charges details'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('Other fees/charges details'),
    'FeeChargeCap?': type(
      type({
        FeeType: type(
          type(
            type(
              "'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCOther' | 'Other'",
            ).describe('Fee/charge type which is being capped'),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('Fee/charge type which is being capped'),
        MinMaxType: type("'Minimum' | 'Maximum'").describe(
          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
        ),
        'FeeCapOccurrence?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
          ),
        'FeeCapAmount?': type('string')
          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
          .describe(
            'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
          ),
        'CappingPeriod?': type(
          "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
        ).describe('Period e.g. day, week, month etc. for which the fee/charge is capped'),
        'Notes?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            )
            .describe('maxLength 2000 text'),
        )
          .array()
          .describe('Free text for adding  extra details for fee charge cap'),
        'OtherFeeType?': type(
          type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
          }).describe('Other fee type code which is not available in the standard code set'),
        )
          .array()
          .describe('Other fee type code which is not available in the standard code set'),
      }).describe('Details about any caps (maximum charges) that apply to a particular fee/charge'),
    )
      .array()
      .describe('Details about any caps (maximum charges) that apply to a particular fee/charge'),
    '+': 'reject',
  }).describe(
    'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
  ),
  '+': 'reject',
})

export type OBPCAData1 = typeof OBPCAData1Schema.infer

export const PartyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
  )

export type PartyId = typeof PartyIdSchema.infer

export const PartyNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Number assigned by an agent to identify its customer.')

export type PartyNumber = typeof PartyNumberSchema.infer

export const PhoneNumber0Schema = type('string')
  .and(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)
  .describe(
    'Collection of information that identifies a phone number, as defined by telecom services.',
  )

export type PhoneNumber0 = typeof PhoneNumber0Schema.infer

export const PhoneNumber1Schema = type('string')
  .and(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)
  .describe(
    'Collection of information that identifies a mobile phone number, as defined by telecom services.',
  )

export type PhoneNumber1 = typeof PhoneNumber1Schema.infer

export const OBPartyRelationships1Schema = type({
  'Account?': type({
    Related: type('string.url').describe('Absolute URI to the related resource.'),
    Id: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
      ),
  }).describe('Relationship to the Account resource.'),
}).describe("The Party's relationships with other resources.")

export type OBPartyRelationships1 = typeof OBPartyRelationships1Schema.infer

export const OBParty2Schema = type({
  PartyId: PartyIdSchema,
  'PartyNumber?': PartyNumberSchema,
  'PartyType?': OBInternalPartyType1CodeSchema,
  'Name?': Name3Schema,
  'FullLegalName?': FullLegalNameSchema,
  'LegalStructure?': OBInternalLegalStructureType1CodeSchema,
  'LEI?': LEISchema,
  'BeneficialOwnership?': type('boolean').describe(
    "A flag to indicate a party's beneficial ownership of the related account",
  ),
  'AccountRole?': OBInternalAccountRole1CodeSchema,
  'EmailAddress?': EmailAddressSchema,
  'Phone?': PhoneNumber0Schema,
  'Mobile?': PhoneNumber1Schema,
  'Relationships?': OBPartyRelationships1Schema,
  'Address?': type(OBPostalAddress7Schema).array(),
  '+': 'reject',
})

export type OBParty2 = typeof OBParty2Schema.infer

export const OBRate10Schema = type('number').describe(
  'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
)

export type OBRate10 = typeof OBRate10Schema.infer

export const OBRate11Schema = type('number').describe(
  'Rate for Statement Interest (where it is applicable in terms of a rate rather than an amount)',
)

export type OBRate11 = typeof OBRate11Schema.infer

export const OBReadAccount6Schema = type({
  Data: type({ 'Account?': type(OBAccount6Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadAccount6 = typeof OBReadAccount6Schema.infer

export const OBReadBalance1Schema = type({
  Data: type({
    Balance: type(
      type(
        type({
          AccountId: AccountIdSchema,
          CreditDebitIndicator: OBCreditDebitCode2Schema,
          Type: OBBalanceType1CodeSchema,
          DateTime: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Indicates the date (and time) of the balance. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
          Amount: type({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
            'SubType?': type("'BCUR' | 'LCUR'").describe(
              'Balance sub type, in a coded form. Default if not specified is BCUR of the account',
            ),
          }).describe('Amount of money of the cash balance.'),
          'CreditLine?': type(
            type({
              Included: type('boolean').describe(
                'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
              ),
              'Type?': type(
                "'Available' | 'Credit' | 'Emergency' | 'Pre-Agreed' | 'Temporary'",
              ).describe(
                'Limit type, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalLimitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
              ),
              'Amount?': type({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              }).describe('Amount of money of the credit line.'),
            }).describe('Set of elements used to provide details on the credit line.'),
          ).array(),
          'LocalAmount?': type({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
            'SubType?': type("'BCUR' | 'LCUR'").describe(
              'Balance sub type, in a coded form. Default if not specified is LCUR of the account',
            ),
          }).describe(
            'Optional component providing the equivalent of Amount in local currency. Default is Local Currency (LCUR) if not specified',
          ),
        }).describe('Set of elements used to define the balance details.'),
      ).array(),
    ).and(type('unknown[] >= 1')),
    'TotalValue?': type({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }).describe('Combined sum of all Amounts in the accounts base currency'),
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadBalance1 = typeof OBReadBalance1Schema.infer

export const OBReadBeneficiary5Schema = type({
  Data: type({ 'Beneficiary?': type(OBBeneficiary5Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
})

export type OBReadBeneficiary5 = typeof OBReadBeneficiary5Schema.infer

export const OBRisk2Schema = type({ '+': 'reject' }).describe(
  'The Risk section is sent by the initiating party to the ASPSP. <br />\nIt is used to specify additional details for risk scoring for Account Info.',
)

export type OBRisk2 = typeof OBRisk2Schema.infer

export const OBReadConsent1Schema = type({
  Data: type({
    Permissions: type(
      type(
        type
          .enumerated(
            'ReadAccountsBasic',
            'ReadAccountsDetail',
            'ReadBalances',
            'ReadBeneficiariesBasic',
            'ReadBeneficiariesDetail',
            'ReadDirectDebits',
            'ReadOffers',
            'ReadPAN',
            'ReadParty',
            'ReadPartyPSU',
            'ReadProducts',
            'ReadScheduledPaymentsBasic',
            'ReadScheduledPaymentsDetail',
            'ReadStandingOrdersBasic',
            'ReadStandingOrdersDetail',
            'ReadStatementsBasic',
            'ReadStatementsDetail',
            'ReadTransactionsBasic',
            'ReadTransactionsCredits',
            'ReadTransactionsDebits',
            'ReadTransactionsDetail',
          )
          .describe(
            'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
          ),
      ).array(),
    ).and(type('unknown[] >= 1')),
    'ExpirationDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'TransactionFromDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'TransactionToDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  }),
  Risk: OBRisk2Schema,
})

export type OBReadConsent1 = typeof OBReadConsent1Schema.infer

export const OBInternalConsentStatus1CodeSchema = type(
  "'AWAU' | 'RJCT' | 'AUTH' | 'CANC' | 'EXPD'",
).describe('Specifies the status of consent resource in code form.')

export type OBInternalConsentStatus1Code = typeof OBInternalConsentStatus1CodeSchema.infer

export const OBStatusReasonSchema = type({
  'StatusReasonCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Specifies the status reason in a code form. \n For a full description see `OBExternalStatusReason1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  'StatusReasonDescription?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Description supporting the StatusReasonCode.'),
  'Path?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Recommended but optional reference to JSON path if relevant to the StatusReasonCode.',
    ),
})

export type OBStatusReason = typeof OBStatusReasonSchema.infer

export const OBReadConsentResponse1Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'Unique identification as assigned to identify the account access consent resource.',
      ),
    CreationDateTime: CreationDateTimeSchema,
    Status: OBInternalConsentStatus1CodeSchema,
    'StatusReason?': type(OBStatusReasonSchema).array().describe('Specifies the status reason.'),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema,
    Permissions: type(
      type(
        type
          .enumerated(
            'ReadAccountsBasic',
            'ReadAccountsDetail',
            'ReadBalances',
            'ReadBeneficiariesBasic',
            'ReadBeneficiariesDetail',
            'ReadDirectDebits',
            'ReadOffers',
            'ReadPAN',
            'ReadParty',
            'ReadPartyPSU',
            'ReadProducts',
            'ReadScheduledPaymentsBasic',
            'ReadScheduledPaymentsDetail',
            'ReadStandingOrdersBasic',
            'ReadStandingOrdersDetail',
            'ReadStatementsBasic',
            'ReadStatementsDetail',
            'ReadTransactionsBasic',
            'ReadTransactionsCredits',
            'ReadTransactionsDebits',
            'ReadTransactionsDetail',
          )
          .describe(
            'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
          ),
      ).array(),
    ).and(type('unknown[] >= 1')),
    'ExpirationDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'TransactionFromDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'TransactionToDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  }),
  Risk: OBRisk2Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadConsentResponse1 = typeof OBReadConsentResponse1Schema.infer

export const StatementIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'Unique identifier for the statement resource within a servicing institution. This identifier is both unique and immutable.',
  )

export type StatementId = typeof StatementIdSchema.infer

export const StatementReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Unique reference for the statement. This reference may be optionally populated if available.',
  )

export type StatementReference = typeof StatementReferenceSchema.infer

export const StartDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which the statement period starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type StartDateTime = typeof StartDateTimeSchema.infer

export const RateSchema = type('string')
  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe('Rate associated with the statement rate type.')

export type Rate = typeof RateSchema.infer

export const ValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe('Value associated with the statement value type.')

export type Value = typeof ValueSchema.infer

export const OBStatement2Schema = type({
  AccountId: AccountIdSchema,
  'StatementId?': StatementIdSchema,
  'StatementReference?': StatementReferenceSchema,
  Type: OBInternalStatementType1CodeSchema,
  StartDateTime: StartDateTimeSchema,
  EndDateTime: EndDateTimeSchema,
  CreationDateTime: CreationDateTimeSchema,
  'StatementDescription?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
      .describe('Other descriptions that may be available for the statement resource.'),
  ).array(),
  'StatementBenefit?': type(
    type({
      Type: OBInternalStatementBenefitType1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
    }).describe(
      'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
    ),
  ).array(),
  'StatementFee?': type(
    type({
      'Description?': Description1Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBInternalStatementFeeType1CodeSchema,
      'Rate?': OBRate10Schema,
      'RateType?': OBInternalStatementFeeRateType1CodeSchema,
      'Frequency?': OBInternalStatementFeeFrequency1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
    }).describe('Set of elements used to provide details of a fee for the statement resource.'),
  ).array(),
  'StatementInterest?': type(
    type({
      'Description?': Description2Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBInternalStatementInterestType1CodeSchema,
      'Rate?': OBRate11Schema,
      'RateType?': OBInternalStatementInterestRateType1CodeSchema,
      'Frequency?': OBInternalStatementInterestFrequency1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
    }).describe(
      'Set of elements used to provide details of a generic interest amount related to the statement resource.',
    ),
  ).array(),
  'StatementAmount?': type(
    type({
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBInternalStatementAmountType1CodeSchema,
      Amount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
        'SubType?': type("'BCUR' | 'LCUR'").describe(
          'The amount in the domestic or base accounting currency. Default is Base Currency (BCUR) if not specified',
        ),
      }).describe('Amount of money of the cash balance.'),
      'LocalAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
        'SubType?': type("'BCUR' | 'LCUR'").describe(
          'The amount in the local market currency for which the asset is held. Default is Local Currency (LCUR) if not specified',
        ),
      }).describe('Optional component providing the equivalent of Amount in local currency.'),
    }).describe(
      'Set of elements used to provide details of a generic amount for the statement resource.',
    ),
  ).array(),
  'StatementDateTime?': type(
    type({ DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic date time for the statement resource.',
    ),
  ).array(),
  'StatementRate?': type(
    type({ Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic rate related to the statement resource.',
    ),
  ).array(),
  'StatementValue?': type(
    type({ Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic number value related to the statement resource.',
    ),
  ).array(),
  'TotalValue?': type({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  }).describe('Combined sum of all Amounts in the accounts base currency'),
  '+': 'reject',
}).describe('Provides further details on a statement resource.')

export type OBStatement2 = typeof OBStatement2Schema.infer

export const OBReadDataStatement2Schema = type({
  'Statement?': type(OBStatement2Schema).array(),
  '+': 'reject',
})

export type OBReadDataStatement2 = typeof OBReadDataStatement2Schema.infer

export const TransactionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 210 || ctx.mustBe('at most 210 characters'))
  .describe(
    'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
  )

export type TransactionId = typeof TransactionIdSchema.infer

export const TransactionReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 210 || ctx.mustBe('at most 210 characters'))
  .describe(
    'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
  )

export type TransactionReference = typeof TransactionReferenceSchema.infer

export const ValueDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type ValueDateTime = typeof ValueDateTimeSchema.infer

export const TransactionInformationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe(
    'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
  )

export type TransactionInformation = typeof TransactionInformationSchema.infer

export const ProprietaryBankTransactionCodeStructure1Schema = type({
  Code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Proprietary bank transaction code to identify the underlying transaction.'),
  'Issuer?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of the issuer of the proprietary bank transaction code.'),
  '+': 'reject',
}).describe('Set of elements to fully identify a proprietary bank transaction code.')

export type ProprietaryBankTransactionCodeStructure1 =
  typeof ProprietaryBankTransactionCodeStructure1Schema.infer

export const OBExtendedProprietaryBankTransactionCodeSchema = type({
  Code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Proprietary bank transaction code to identify the underlying transaction.'),
  'Issuer?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of the issuer of the proprietary bank transaction code.'),
  'Description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Description of the code and its usage on the ASPSP channel'),
}).describe(
  'Additional proprietary bank transaction codes used by the ASPSP for the underlying transaction',
)

export type OBExtendedProprietaryBankTransactionCode =
  typeof OBExtendedProprietaryBankTransactionCodeSchema.infer

export const OBTransactionCashBalanceSchema = type({
  CreditDebitIndicator: OBCreditDebitCode2Schema,
  Type: OBBalanceType1CodeSchema,
  Amount: type({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  }).describe(
    'Amount of money of the cash balance after a transaction entry is applied to the account..',
  ),
  '+': 'reject',
}).describe(
  'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
)

export type OBTransactionCashBalance = typeof OBTransactionCashBalanceSchema.infer

export const OBTransactionCardInstrument1Schema = type({
  CardSchemeName: type(
    "'AmericanExpress' | 'Diners' | 'Discover' | 'MasterCard' | 'VISA'",
  ).describe(
    'Name of the card scheme. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
  'AuthorisationType?': type("'ConsumerDevice' | 'Contactless' | 'None' | 'PIN'").describe(
    'The card authorisation type. <br />\nFor a full list of enumeration values refer to `OBInternalCardAuthorisationType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Name of the cardholder using the card instrument.'),
  'Identification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe(
      'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
    ),
  '+': 'reject',
}).describe(
  'Set of elements to describe the card instrument used in the transaction. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
)

export type OBTransactionCardInstrument1 = typeof OBTransactionCardInstrument1Schema.infer

export const OBTransaction6Schema = type({
  AccountId: AccountIdSchema,
  'TransactionId?': TransactionIdSchema,
  'TransactionReference?': TransactionReferenceSchema,
  'StatementReference?': type(StatementReferenceSchema).array(),
  CreditDebitIndicator: OBCreditDebitCode1Schema,
  Status: ExternalEntryStatus1CodeSchema,
  'TransactionMutability?': OBInternalTransactionMutability1CodeSchema,
  BookingDateTime: BookingDateTimeSchema,
  'ValueDateTime?': ValueDateTimeSchema,
  'TransactionInformation?': TransactionInformationSchema,
  'AddressLine?': AddressLineSchema,
  Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
  'ChargeAmount?': OBActiveOrHistoricCurrencyAndAmount10Schema,
  'CurrencyExchange?': OBCurrencyExchange5Schema,
  'BankTransactionCode?': OBBankTransactionCodeStructure1Schema,
  'ProprietaryBankTransactionCode?': ProprietaryBankTransactionCodeStructure1Schema,
  'ExtendedProprietaryBankTransactionCodes?': type(
    OBExtendedProprietaryBankTransactionCodeSchema,
  ).array(),
  'Balance?': OBTransactionCashBalanceSchema,
  'MerchantDetails?': OBMerchantDetails1Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification61Schema,
  'CreditorAccount?': OBCashAccount60Schema,
  'DebtorAgent?': OBBranchAndFinancialInstitutionIdentification62Schema,
  'DebtorAccount?': OBCashAccount61Schema,
  'CardInstrument?': OBTransactionCardInstrument1Schema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'CategoryPurposeCode?': ExternalCategoryPurpose1CodeSchema,
  'PaymentPurposeCode?': OBExternalPurpose1CodeSchema,
  'UltimateCreditor?': OBUltimateCreditor1Schema,
  'UltimateDebtor?': OBUltimateDebtor1Schema,
  'IntermediaryAgent1?': OBIntermediaryAgentSchema,
  'IntermediaryAgent2?': OBIntermediaryAgentSchema,
  'IntermediaryAgent3?': OBIntermediaryAgentSchema,
  '+': 'reject',
}).describe('Provides further details on an entry in the report.')

export type OBTransaction6 = typeof OBTransaction6Schema.infer

export const OBReadDataTransaction6Schema = type({
  'Transaction?': type(OBTransaction6Schema).array(),
  '+': 'reject',
})

export type OBReadDataTransaction6 = typeof OBReadDataTransaction6Schema.infer

export const PreviousPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date of most recent direct debit collection. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type PreviousPaymentDateTime = typeof PreviousPaymentDateTimeSchema.infer

export const OBReadDirectDebit2Schema = type({
  Data: type({
    'DirectDebit?': type(
      type({
        AccountId: AccountIdSchema,
        'DirectDebitId?': DirectDebitIdSchema,
        'DirectDebitStatusCode?': ExternalMandateStatus1CodeSchema,
        'MandateRelatedInformation?': OBMandateRelatedInformation1Schema,
        Name: Name2Schema,
        'PreviousPaymentDateTime?': PreviousPaymentDateTimeSchema,
        'PreviousPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount0Schema,
      }).describe('Account to or from which a cash entry is made.'),
    ).array(),
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadDirectDebit2 = typeof OBReadDirectDebit2Schema.infer

export const OBReadOffer1Schema = type({
  Data: type({
    'Offer?': type(
      type({
        AccountId: AccountIdSchema,
        'OfferId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
          ),
        'OfferType?': type(
          "'BalanceTransfer' | 'LimitIncrease' | 'MoneyTransfer' | 'Other' | 'PromotionalRate'",
        ).describe(
          'Offer type, in a coded form. For a full list of values refer to `OBExternalOfferType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Further details of the offer.'),
        'StartDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time at which the offer starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
        'EndDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time at which the offer ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
        'Rate?': type('string')
          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
          .describe('Rate associated with the offer type.'),
        'Value?': type('number.integer').describe('Value associated with the offer type.'),
        'Term?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Further details of the term of the offer.'),
        'URL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('URL (Uniform Resource Locator) where documentation on the offer can be found'),
        'Amount?': type({
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        }).describe('Amount of money associated with the offer type.'),
        'Fee?': type({
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        }).describe('Fee associated with the offer type.'),
      }),
    ).array(),
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadOffer1 = typeof OBReadOffer1Schema.infer

export const OBReadParty2Schema = type({
  Data: type({ 'Party?': OBParty2Schema }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadParty2 = typeof OBReadParty2Schema.infer

export const OBReadParty3Schema = type({
  Data: type({ 'Party?': type(OBParty2Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadParty3 = typeof OBReadParty3Schema.infer

export const OBCodeMnemonicSchema = type('string')
  .and(/^\w{0,4}$/)
  .describe('The four letter Mnemonic used within an XML file to identify a code')

export type OBCodeMnemonic = typeof OBCodeMnemonicSchema.infer

export const OBOtherCodeType10Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
})

export type OBOtherCodeType10 = typeof OBOtherCodeType10Schema.infer

export const OBInterestCalculationMethod1CodeSchema = type("'ITCO' | 'ITOT' | 'ITSI'").describe(
  'Methods of calculating interest',
)

export type OBInterestCalculationMethod1Code = typeof OBInterestCalculationMethod1CodeSchema.infer

export const OBInterestFixedVariableType1CodeSchema = type("'INFI' | 'INVA'").describe(
  'Type of interest rate, Fixed or Variable',
)

export type OBInterestFixedVariableType1Code = typeof OBInterestFixedVariableType1CodeSchema.infer

export const OBOtherCodeType11Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
}).describe('Other application frequencies that are not available in the standard code list')

export type OBOtherCodeType11 = typeof OBOtherCodeType11Schema.infer

export const OBOtherCodeType12Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
}).describe('Other calculation frequency which is not available in the standard code set.')

export type OBOtherCodeType12 = typeof OBOtherCodeType12Schema.infer

export const OBMinMaxType1CodeSchema = type("'FMMN' | 'FMMX'").describe('Min Max type')

export type OBMinMaxType1Code = typeof OBMinMaxType1CodeSchema.infer

export const OBAmount10Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe('Cap amount charged for a fee/charge')

export type OBAmount10 = typeof OBAmount10Schema.infer

export const OBPeriod1CodeSchema = type(
  "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
).describe('Period e.g. day, week, month etc. for which the fee/charge is capped')

export type OBPeriod1Code = typeof OBPeriod1CodeSchema.infer

export const OBOverdraftFeeType1CodeSchema = type(
  "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
).describe('Overdraft fee type')

export type OBOverdraftFeeType1Code = typeof OBOverdraftFeeType1CodeSchema.infer

export const OBAmount11Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe('Every additional tranche of an overdraft balance to which an overdraft fee is applied')

export type OBAmount11 = typeof OBAmount11Schema.infer

export const OBAmount12Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
  )

export type OBAmount12 = typeof OBAmount12Schema.infer

export const OBRate102Schema = type('string')
  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
  )

export type OBRate102 = typeof OBRate102Schema.infer

export const OBInterestRateType1Code0Schema = type(
  "'INBB' | 'INFR' | 'INGR' | 'INLR' | 'INNE' | 'INOT'",
).describe(
  'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
)

export type OBInterestRateType1Code0 = typeof OBInterestRateType1Code0Schema.infer

export const OBFeeFrequency1Code0Schema = type
  .enumerated(
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  )
  .describe('Frequency at which the overdraft charge is applied to the account')

export type OBFeeFrequency1Code0 = typeof OBFeeFrequency1Code0Schema.infer

export const OBFeeFrequency1Code1Schema = type
  .enumerated(
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  )
  .describe('How often is the overdraft fee/charge calculated for the account.')

export type OBFeeFrequency1Code1 = typeof OBFeeFrequency1Code1Schema.infer

export const OBOtherCodeType13Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
}).describe('Other Fee type which is not available in the standard code set')

export type OBOtherCodeType13 = typeof OBOtherCodeType13Schema.infer

export const OBOtherCodeType14Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
}).describe('Other fee rate type code which is not available in the standard code set')

export type OBOtherCodeType14 = typeof OBOtherCodeType14Schema.infer

export const OBFeeType1CodeSchema = type(
  "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
).describe('Fee/Charge Type')

export type OBFeeType1Code = typeof OBFeeType1CodeSchema.infer

export const OBAmount13Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
  )

export type OBAmount13 = typeof OBAmount13Schema.infer

export const OBRate112Schema = type('string')
  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
  )

export type OBRate112 = typeof OBRate112Schema.infer

export const OBInterestRateType1Code1Schema = type(
  "'INBB' | 'INFR' | 'INGR' | 'INLR' | 'INNE' | 'INOT'",
).describe(
  'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
)

export type OBInterestRateType1Code1 = typeof OBInterestRateType1Code1Schema.infer

export const OBFeeFrequency1Code2Schema = type
  .enumerated(
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  )
  .describe('How frequently the fee/charge is applied to the account')

export type OBFeeFrequency1Code2 = typeof OBFeeFrequency1Code2Schema.infer

export const OBFeeFrequency1Code3Schema = type
  .enumerated(
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  )
  .describe('How frequently the fee/charge is calculated')

export type OBFeeFrequency1Code3 = typeof OBFeeFrequency1Code3Schema.infer

export const OBFeeCategory1CodeSchema = type("'FCOT' | 'FCRE' | 'FCSV'").describe(
  'Categorisation of fees and charges into standard categories.',
)

export type OBFeeCategory1Code = typeof OBFeeCategory1CodeSchema.infer

export const OBOtherFeeChargeDetailTypeSchema = type({
  'Code?': OBCodeMnemonicSchema,
  FeeCategory: OBFeeCategory1CodeSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
}).describe('Other Fee/charge type which is not available in the standard code set')

export type OBOtherFeeChargeDetailType = typeof OBOtherFeeChargeDetailTypeSchema.infer

export const OBOtherCodeType15Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
}).describe('Other fee rate type which is not in the standard rate type list')

export type OBOtherCodeType15 = typeof OBOtherCodeType15Schema.infer

export const OBOtherCodeType16Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
}).describe('Other application frequencies not covered in the standard code list')

export type OBOtherCodeType16 = typeof OBOtherCodeType16Schema.infer

export const OBOtherCodeType17Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
}).describe('Other calculation frequency which is not available in standard code set.')

export type OBOtherCodeType17 = typeof OBOtherCodeType17Schema.infer

export const OBAmount14Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
  )

export type OBAmount14 = typeof OBAmount14Schema.infer

export const OBFeeFrequency1Code4Schema = type
  .enumerated(
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  )
  .describe('Period e.g. day, week, month etc. for which the fee/charge is capped')

export type OBFeeFrequency1Code4 = typeof OBFeeFrequency1Code4Schema.infer

export const OBOtherCodeType18Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Name: Name4Schema,
  Description: Description3Schema,
  '+': 'reject',
}).describe('Other fee rate type which is not available in the standard code set')

export type OBOtherCodeType18 = typeof OBOtherCodeType18Schema.infer

export const OBReadProduct2Schema = type({
  Data: type({
    'Product?': type(
      type({
        'ProductName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
          ),
        'ProductId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'Identifier within the parent organisation for the product. Must be unique in the organisation',
          ),
        AccountId: AccountIdSchema,
        'SecondaryProductId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
          .describe(
            'Any secondary Identification which supports Product Identifier to uniquely identify the current account banking products.',
          ),
        ProductType: type(
          "'BusinessCurrentAccount' | 'CommercialCreditCard' | 'Other' | 'PersonalCurrentAccount' | 'SMELoan'",
        ).describe(
          'Descriptive code for the product category.  For a full list refer to `OBInternalProductType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br /><br /> If ProductType - "Other" is chosen, the object OtherProductType must be populated with name, and description.',
        ),
        'MarketingStateId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of a Product Marketing State.'),
        'OtherProductType?': type({
          Name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
            .describe('Name of "Other" product type.'),
          Description: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
            .describe('Description of "Other" product type'),
          'ProductDetails?': type({
            'Segment?': type(
              type
                .enumerated(
                  'GEAS',
                  'GEBA',
                  'GEBR',
                  'GEBU',
                  'GECI',
                  'GECS',
                  'GEFB',
                  'GEFG',
                  'GEG',
                  'GEGR',
                  'GEGS',
                  'GEOT',
                  'GEOV',
                  'GEPA',
                  'GEPR',
                  'GERE',
                  'GEST',
                  'GEYA',
                  'GEYO',
                  'PSCA',
                  'PSES',
                  'PSNC',
                  'PSNP',
                  'PSRG',
                  'PSSS',
                  'PSST',
                  'PSSW',
                )
                .describe(
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                ),
            ).array(),
            'FeeFreeLength?': type('number.integer').describe(
              'The length/duration of the fee free period',
            ),
            'FeeFreeLengthPeriod?': type(
              "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
            ).describe('The unit of period (days, weeks, months etc.) of the promotional length'),
            'MonthlyMaximumCharge?': type('string')
              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
              ),
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('Optional additional notes to supplement the Core product details'),
            ).array(),
            'OtherSegment?': OBOtherCodeType10Schema,
          }),
          'CreditInterest?': type({
            TierBandSet: type(
              type(
                type({
                  TierBandMethod: type("'INBA' | 'INTI' | 'INWH'").describe(
                    "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                  ),
                  'CalculationMethod?': OBInterestCalculationMethod1CodeSchema,
                  Destination: type("'INOT' | 'INPA' | 'INSC'").describe(
                    'Describes whether accrued interest is payable only to the BCA or to another bank account',
                  ),
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe(
                        'Optional additional notes to supplement the Tier Band Set details',
                      ),
                  ).array(),
                  'OtherCalculationMethod?': OBOtherCodeType10Schema,
                  'OtherDestination?': OBOtherCodeType10Schema,
                  TierBand: type(
                    type(
                      type({
                        'Identification?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                          )
                          .describe(
                            'Unique and unambiguous identification of a  Tier Band for the Product.',
                          ),
                        TierValueMinimum: type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'Minimum deposit value for which the credit interest tier applies.',
                          ),
                        'TierValueMaximum?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'Maximum deposit value for which the credit interest tier applies.',
                          ),
                        'CalculationFrequency?': type(
                          "'FQAT' | 'FQDY' | 'FQHY' | 'FQMY' | 'FQOT' | 'FQQY' | 'FQSD' | 'FQWY' | 'FQYY'",
                        ).describe('How often is credit interest calculated for the account.'),
                        ApplicationFrequency: type(
                          "'FQAT' | 'FQDY' | 'FQHY' | 'FQMY' | 'FQOT' | 'FQQY' | 'FQSD' | 'FQWY' | 'FQYY'",
                        ).describe(
                          "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                        ),
                        'DepositInterestAppliedCoverage?': type(
                          "'INBA' | 'INTI' | 'INWH'",
                        ).describe('Amount on which Interest applied.'),
                        FixedVariableInterestRateType: OBInterestFixedVariableType1CodeSchema,
                        AER: type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                          ),
                        'BankInterestRateType?': type(
                          "'INBB' | 'INFR' | 'INGR' | 'INLR' | 'INNE' | 'INOT'",
                        ).describe(
                          "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                        ),
                        'BankInterestRate?': type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Bank Interest for the product'),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe(
                              'Optional additional notes to supplement the Tier Band details',
                            ),
                        ).array(),
                        'OtherBankInterestType?': type({
                          'Code?': OBCodeMnemonicSchema,
                          Name: Name4Schema,
                          Description: Description3Schema,
                        }).describe(
                          'Other interest rate types which are not available in the standard code list',
                        ),
                        'OtherApplicationFrequency?': OBOtherCodeType11Schema,
                        'OtherCalculationFrequency?': OBOtherCodeType12Schema,
                      }).describe('Tier Band Details'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                }).describe(
                  'The group of tiers or bands for which credit interest can be applied.',
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
          }).describe('Details about the interest that may be payable to the Account holders'),
          'Overdraft?': type({
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('Associated Notes about the overdraft rates'),
            ).array(),
            OverdraftTierBandSet: type(
              type(
                type({
                  TierBandMethod: type("'INBA' | 'INTI' | 'INWH'").describe(
                    "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  ),
                  'OverdraftType?': type("'OVCO' | 'OVOD' | 'OVOT'").describe(
                    "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                  ),
                  'Identification?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                    )
                    .describe(
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                    ),
                  'AuthorisedIndicator?': type('boolean').describe(
                    'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  ),
                  'BufferAmount?': type('string')
                    .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                    .describe(
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                    ),
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe(
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                      ),
                  ).array(),
                  OverdraftTierBand: type(
                    type(
                      type({
                        'Identification?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                          )
                          .describe(
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                          ),
                        TierValueMin: type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Minimum value of Overdraft Tier/Band'),
                        'TierValueMax?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Maximum value of Overdraft Tier/Band'),
                        'EAR?': type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                          ),
                        'AgreementLengthMin?': type('number.integer').describe(
                          'Specifies the minimum length of a band for a fixed overdraft agreement',
                        ),
                        'AgreementLengthMax?': type('number.integer').describe(
                          'Specifies the maximum length of a band for a fixed overdraft agreement',
                        ),
                        'AgreementPeriod?': type(
                          "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
                        ).describe('Specifies the period of a fixed length overdraft agreement'),
                        'OverdraftInterestChargingCoverage?': type(
                          "'INBA' | 'INTI' | 'INWH'",
                        ).describe(
                          'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is  2k and the interest tiers are:- 0- 500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the  Whole  of the account balance,  and in the 2nd that it is  Tiered .',
                        ),
                        'BankGuaranteedIndicator?': type('boolean').describe(
                          'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
                        ),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe(
                              'Optional additional notes to supplement the Tier/band details',
                            ),
                        ).array(),
                        'OverdraftFeesCharges?': type(
                          type({
                            'OverdraftFeeChargeCap?': type(
                              type({
                                FeeType: type(
                                  type(
                                    type(
                                      "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
                                    ).describe('Fee/charge type which is being capped'),
                                  ).array(),
                                ).and(type('unknown[] >= 1')),
                                MinMaxType: OBMinMaxType1CodeSchema,
                                'FeeCapOccurrence?': Number0Schema,
                                'FeeCapAmount?': OBAmount10Schema,
                                'CappingPeriod?': OBPeriod1CodeSchema,
                                'Notes?': type(
                                  type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 2000 ||
                                        ctx.mustBe('at most 2000 characters'),
                                    )
                                    .describe('Notes related to Overdraft fee charge cap'),
                                ).array(),
                                'OtherFeeType?': type(
                                  type({
                                    'Code?': OBCodeMnemonicSchema,
                                    Name: Name4Schema,
                                    Description: Description3Schema,
                                  }).describe(
                                    'Other fee type code which is not available in the standard code set',
                                  ),
                                ).array(),
                              }).describe(
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              ),
                            ).array(),
                            OverdraftFeeChargeDetail: type(
                              type(
                                type({
                                  FeeType: OBOverdraftFeeType1CodeSchema,
                                  'NegotiableIndicator?': type('boolean').describe(
                                    'Indicates whether fee and charges are negotiable',
                                  ),
                                  'OverdraftControlIndicator?': type('boolean').describe(
                                    "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                  ),
                                  'IncrementalBorrowingAmount?': OBAmount11Schema,
                                  'FeeAmount?': OBAmount12Schema,
                                  'FeeRate?': OBRate102Schema,
                                  'FeeRateType?': OBInterestRateType1Code0Schema,
                                  ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                  'CalculationFrequency?': OBFeeFrequency1Code1Schema,
                                  'Notes?': type(
                                    type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 2000 ||
                                          ctx.mustBe('at most 2000 characters'),
                                      )
                                      .describe(
                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                      ),
                                  ).array(),
                                  'OverdraftFeeChargeCap?': type(
                                    type({
                                      FeeType: type(
                                        type(
                                          type(
                                            "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
                                          ).describe('Fee/charge type which is being capped'),
                                        ).array(),
                                      ).and(type('unknown[] >= 1')),
                                      MinMaxType: OBMinMaxType1CodeSchema,
                                      'FeeCapOccurrence?': Number0Schema,
                                      'FeeCapAmount?': OBAmount10Schema,
                                      'CappingPeriod?': OBPeriod1CodeSchema,
                                      'Notes?': type(
                                        type('string')
                                          .narrow(
                                            (data, ctx) =>
                                              [...data].length >= 1 ||
                                              ctx.mustBe('at least 1 character'),
                                          )
                                          .narrow(
                                            (data, ctx) =>
                                              [...data].length <= 2000 ||
                                              ctx.mustBe('at most 2000 characters'),
                                          )
                                          .describe('Notes related to Overdraft fee charge cap'),
                                      ).array(),
                                      'OtherFeeType?': type(
                                        type({
                                          'Code?': OBCodeMnemonicSchema,
                                          Name: Name4Schema,
                                          Description: Description3Schema,
                                        }).describe(
                                          'Other fee type code which is not available in the standard code set',
                                        ),
                                      ).array(),
                                    }).describe(
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                    ),
                                  ).array(),
                                  'OtherFeeType?': OBOtherCodeType13Schema,
                                  'OtherFeeRateType?': OBOtherCodeType14Schema,
                                  'OtherApplicationFrequency?': OBOtherCodeType11Schema,
                                  'OtherCalculationFrequency?': OBOtherCodeType12Schema,
                                }).describe('Details about the fees/charges'),
                              ).array(),
                            ).and(type('unknown[] >= 1')),
                          }).describe('Overdraft fees and charges'),
                        ).array(),
                      }).describe('Provides overdraft details for a specific tier or band'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  'OverdraftFeesCharges?': type(
                    type({
                      'OverdraftFeeChargeCap?': type(
                        type({
                          FeeType: type(
                            type(
                              type(
                                "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
                              ).describe('Fee/charge type which is being capped'),
                            ).array(),
                          ).and(type('unknown[] >= 1')),
                          MinMaxType: OBMinMaxType1CodeSchema,
                          'FeeCapOccurrence?': Number0Schema,
                          'FeeCapAmount?': OBAmount10Schema,
                          'CappingPeriod?': OBPeriod1CodeSchema,
                          'Notes?': type(
                            type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                              )
                              .describe('Notes related to Overdraft fee charge cap'),
                          ).array(),
                          'OtherFeeType?': type(
                            type({
                              'Code?': OBCodeMnemonicSchema,
                              Name: Name4Schema,
                              Description: Description3Schema,
                            }).describe(
                              'Other fee type code which is not available in the standard code set',
                            ),
                          ).array(),
                        }).describe(
                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                        ),
                      ).array(),
                      OverdraftFeeChargeDetail: type(
                        type(
                          type({
                            FeeType: OBOverdraftFeeType1CodeSchema,
                            'NegotiableIndicator?': type('boolean').describe(
                              'Indicates whether fee and charges are negotiable',
                            ),
                            'OverdraftControlIndicator?': type('boolean').describe(
                              "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                            ),
                            'IncrementalBorrowingAmount?': OBAmount11Schema,
                            'FeeAmount?': OBAmount12Schema,
                            'FeeRate?': OBRate102Schema,
                            'FeeRateType?': OBInterestRateType1Code0Schema,
                            ApplicationFrequency: OBFeeFrequency1Code0Schema,
                            'CalculationFrequency?': OBFeeFrequency1Code1Schema,
                            'Notes?': type(
                              type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 2000 ||
                                    ctx.mustBe('at most 2000 characters'),
                                )
                                .describe(
                                  'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                ),
                            ).array(),
                            'OverdraftFeeChargeCap?': type(
                              type({
                                FeeType: type(
                                  type(
                                    type(
                                      "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
                                    ).describe('Fee/charge type which is being capped'),
                                  ).array(),
                                ).and(type('unknown[] >= 1')),
                                MinMaxType: OBMinMaxType1CodeSchema,
                                'FeeCapOccurrence?': Number0Schema,
                                'FeeCapAmount?': OBAmount10Schema,
                                'CappingPeriod?': OBPeriod1CodeSchema,
                                'Notes?': type(
                                  type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 2000 ||
                                        ctx.mustBe('at most 2000 characters'),
                                    )
                                    .describe('Notes related to Overdraft fee charge cap'),
                                ).array(),
                                'OtherFeeType?': type(
                                  type({
                                    'Code?': OBCodeMnemonicSchema,
                                    Name: Name4Schema,
                                    Description: Description3Schema,
                                  }).describe(
                                    'Other fee type code which is not available in the standard code set',
                                  ),
                                ).array(),
                              }).describe(
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              ),
                            ).array(),
                            'OtherFeeType?': OBOtherCodeType13Schema,
                            'OtherFeeRateType?': OBOtherCodeType14Schema,
                            'OtherApplicationFrequency?': OBOtherCodeType11Schema,
                            'OtherCalculationFrequency?': OBOtherCodeType12Schema,
                          }).describe('Details about the fees/charges'),
                        ).array(),
                      ).and(type('unknown[] >= 1')),
                    }).describe('Overdraft fees and charges details'),
                  ).array(),
                }).describe('Tier band set details'),
              ).array(),
            ).and(type('unknown[] >= 1')),
          }).describe('Borrowing details'),
          'LoanInterest?': type({
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('Optional additional notes to supplement the LoanInterest'),
            ).array(),
            LoanInterestTierBandSet: type(
              type(
                type({
                  TierBandMethod: type("'INBA' | 'INTI' | 'INWH'").describe(
                    'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                  ),
                  'Identification?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                    )
                    .describe(
                      'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                    ),
                  CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe(
                        'Optional additional notes to supplement the Tier Band Set details',
                      ),
                  ).array(),
                  'OtherCalculationMethod?': OBOtherCodeType10Schema,
                  LoanInterestTierBand: type(
                    type(
                      type({
                        'Identification?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                          )
                          .describe(
                            'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                          ),
                        TierValueMinimum: type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Minimum loan value for which the loan interest tier applies.'),
                        'TierValueMaximum?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Maximum loan value for which the loan interest tier applies.'),
                        TierValueMinTerm: type('number.integer').describe(
                          'Minimum loan term for which the loan interest tier applies.',
                        ),
                        MinTermPeriod: type(
                          "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
                        ).describe(
                          'The unit of period (days, weeks, months etc.) of the Minimum Term',
                        ),
                        'TierValueMaxTerm?': type('number.integer').describe(
                          'Maximum loan term for which the loan interest tier applies.',
                        ),
                        'MaxTermPeriod?': type(
                          "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
                        ).describe(
                          'The unit of period (days, weeks, months etc.) of the Maximum Term',
                        ),
                        FixedVariableInterestRateType: OBInterestFixedVariableType1CodeSchema,
                        RepAPR: type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                          ),
                        'LoanProviderInterestRateType?': type(
                          "'INBB' | 'INFR' | 'INGR' | 'INLR' | 'INNE' | 'INOT'",
                        ).describe(
                          'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                        ),
                        'LoanProviderInterestRate?': type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Loan provider Interest for the SME Loan product'),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe(
                              'Optional additional notes to supplement the Tier Band details',
                            ),
                        ).array(),
                        'OtherLoanProviderInterestRateType?': type({
                          'Code?': OBCodeMnemonicSchema,
                          Name: Name4Schema,
                          Description: Description3Schema,
                        }).describe(
                          'Other loan interest rate types which are not available in the standard code list',
                        ),
                        'LoanInterestFeesCharges?': type(
                          type({
                            LoanInterestFeeChargeDetail: type(
                              type(
                                type({
                                  FeeType: OBFeeType1CodeSchema,
                                  'NegotiableIndicator?': type('boolean').describe(
                                    'Fee/charge which is usually negotiable rather than a fixed amount',
                                  ),
                                  'FeeAmount?': OBAmount13Schema,
                                  'FeeRate?': OBRate112Schema,
                                  'FeeRateType?': OBInterestRateType1Code1Schema,
                                  ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                  CalculationFrequency: OBFeeFrequency1Code3Schema,
                                  'Notes?': type(
                                    type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 2000 ||
                                          ctx.mustBe('at most 2000 characters'),
                                      )
                                      .describe(
                                        'Optional additional notes to supplement the fee/charge details.',
                                      ),
                                  ).array(),
                                  'OtherFeeType?': OBOtherFeeChargeDetailTypeSchema,
                                  'OtherFeeRateType?': OBOtherCodeType15Schema,
                                  'OtherApplicationFrequency?': OBOtherCodeType16Schema,
                                  'OtherCalculationFrequency?': OBOtherCodeType17Schema,
                                }).describe('Other fees/charges details'),
                              ).array(),
                            ).and(type('unknown[] >= 1')),
                            'LoanInterestFeeChargeCap?': type(
                              type({
                                FeeType: type(
                                  type(
                                    type(
                                      "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                                    ).describe('Fee/charge type which is being capped'),
                                  ).array(),
                                ).and(type('unknown[] >= 1')),
                                MinMaxType: OBMinMaxType1CodeSchema,
                                'FeeCapOccurrence?': Number1Schema,
                                'FeeCapAmount?': OBAmount14Schema,
                                'CappingPeriod?': OBFeeFrequency1Code4Schema,
                                'Notes?': type(
                                  type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 2000 ||
                                        ctx.mustBe('at most 2000 characters'),
                                    )
                                    .describe(
                                      'Free text for adding  extra details for fee charge cap',
                                    ),
                                ).array(),
                                'OtherFeeType?': type(
                                  type({
                                    'Code?': OBCodeMnemonicSchema,
                                    Name: Name4Schema,
                                    Description: Description3Schema,
                                  }).describe(
                                    'Other fee type code which is not available in the standard code set',
                                  ),
                                ).array(),
                              }).describe(
                                'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                              ),
                            ).array(),
                          }).describe(
                            'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                          ),
                        ).array(),
                      }).describe('Tier Band Details'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  'LoanInterestFeesCharges?': type(
                    type({
                      LoanInterestFeeChargeDetail: type(
                        type(
                          type({
                            FeeType: OBFeeType1CodeSchema,
                            'NegotiableIndicator?': type('boolean').describe(
                              'Fee/charge which is usually negotiable rather than a fixed amount',
                            ),
                            'FeeAmount?': OBAmount13Schema,
                            'FeeRate?': OBRate112Schema,
                            'FeeRateType?': OBInterestRateType1Code1Schema,
                            ApplicationFrequency: OBFeeFrequency1Code2Schema,
                            CalculationFrequency: OBFeeFrequency1Code3Schema,
                            'Notes?': type(
                              type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 2000 ||
                                    ctx.mustBe('at most 2000 characters'),
                                )
                                .describe(
                                  'Optional additional notes to supplement the fee/charge details.',
                                ),
                            ).array(),
                            'OtherFeeType?': OBOtherFeeChargeDetailTypeSchema,
                            'OtherFeeRateType?': OBOtherCodeType15Schema,
                            'OtherApplicationFrequency?': OBOtherCodeType16Schema,
                            'OtherCalculationFrequency?': OBOtherCodeType17Schema,
                          }).describe('Other fees/charges details'),
                        ).array(),
                      ).and(type('unknown[] >= 1')),
                      'LoanInterestFeeChargeCap?': type(
                        type({
                          FeeType: type(
                            type(
                              type(
                                "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                              ).describe('Fee/charge type which is being capped'),
                            ).array(),
                          ).and(type('unknown[] >= 1')),
                          MinMaxType: OBMinMaxType1CodeSchema,
                          'FeeCapOccurrence?': Number1Schema,
                          'FeeCapAmount?': OBAmount14Schema,
                          'CappingPeriod?': OBFeeFrequency1Code4Schema,
                          'Notes?': type(
                            type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                              )
                              .describe('Free text for adding  extra details for fee charge cap'),
                          ).array(),
                          'OtherFeeType?': type(
                            type({
                              'Code?': OBCodeMnemonicSchema,
                              Name: Name4Schema,
                              Description: Description3Schema,
                            }).describe(
                              'Other fee type code which is not available in the standard code set',
                            ),
                          ).array(),
                        }).describe(
                          'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                        ),
                      ).array(),
                    }).describe(
                      'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                    ),
                  ).array(),
                }).describe('The group of tiers or bands for which debit interest can be applied.'),
              ).array(),
            ).and(type('unknown[] >= 1')),
          }).describe('Details about the interest that may be payable to the SME Loan holders'),
          'Repayment?': type({
            'RepaymentType?': type(
              "'USBA' | 'USBU' | 'USCI' | 'USCS' | 'USER' | 'USFA' | 'USFB' | 'USFI' | 'USIO' | 'USOT' | 'USPF' | 'USRW' | 'USSL'",
            ).describe('Repayment type'),
            'RepaymentFrequency?': type(
              "'SMDA' | 'SMFL' | 'SMFO' | 'SMHY' | 'SMMO' | 'SMOT' | 'SMQU' | 'SMWE' | 'SMYE'",
            ).describe('Repayment frequency'),
            'AmountType?': type(
              "'RABD' | 'RABL' | 'RACI' | 'RAFC' | 'RAIO' | 'RALT' | 'USOT'",
            ).describe(
              'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
            ),
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('Optional additional notes to supplement the Repayment'),
            ).array(),
            'OtherRepaymentType?': type({
              'Code?': OBCodeMnemonicSchema,
              Name: Name4Schema,
              Description: Description3Schema,
            }).describe('Other repayment type which is not in the standard code list'),
            'OtherRepaymentFrequency?': type({
              'Code?': OBCodeMnemonicSchema,
              Name: Name4Schema,
              Description: Description3Schema,
            }).describe('Other repayment frequency which is not in the standard code list'),
            'OtherAmountType?': type({
              'Code?': OBCodeMnemonicSchema,
              Name: Name4Schema,
              Description: Description3Schema,
            }).describe('Other amount type which is not in the standard code list'),
            'RepaymentFeeCharges?': type({
              RepaymentFeeChargeDetail: type(
                type(
                  type({
                    FeeType: OBFeeType1CodeSchema,
                    'NegotiableIndicator?': type('boolean').describe(
                      'Fee/charge which is usually negotiable rather than a fixed amount',
                    ),
                    'FeeAmount?': OBAmount13Schema,
                    'FeeRate?': OBRate112Schema,
                    'FeeRateType?': OBInterestRateType1Code1Schema,
                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                    CalculationFrequency: OBFeeFrequency1Code3Schema,
                    'Notes?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                        )
                        .describe(
                          'Optional additional notes to supplement the fee/charge details.',
                        ),
                    ).array(),
                    'OtherFeeType?': OBOtherFeeChargeDetailTypeSchema,
                    'OtherFeeRateType?': OBOtherCodeType18Schema,
                    'OtherApplicationFrequency?': OBOtherCodeType16Schema,
                    'OtherCalculationFrequency?': OBOtherCodeType17Schema,
                  }).describe('Details about specific fees/charges that are applied for repayment'),
                ).array(),
              ).and(type('unknown[] >= 1')),
              'RepaymentFeeChargeCap?': type(
                type({
                  FeeType: type(
                    type(
                      type(
                        "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                      ).describe('Fee/charge type which is being capped'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  MinMaxType: OBMinMaxType1CodeSchema,
                  'FeeCapOccurrence?': Number1Schema,
                  'FeeCapAmount?': OBAmount14Schema,
                  'CappingPeriod?': OBPeriod1CodeSchema,
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe('Free text for adding  extra details for fee charge cap'),
                  ).array(),
                  'OtherFeeType?': type(
                    type({
                      'Code?': OBCodeMnemonicSchema,
                      Name: Name4Schema,
                      Description: Description3Schema,
                    }).describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                  ).array(),
                }).describe(
                  'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                ),
              ).array(),
            }).describe(
              'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
            ),
            'RepaymentHoliday?': type(
              type({
                'MaxHolidayLength?': type('number.integer').describe(
                  'The maximum length/duration of a Repayment Holiday',
                ),
                'MaxHolidayPeriod?': type(
                  "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
                ).describe(
                  'The unit of period (days, weeks, months etc.) of the repayment holiday',
                ),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('Free text for adding details for repayment holiday'),
                ).array(),
              }).describe('Details of capital repayment holiday if any'),
            ).array(),
          }).describe('Repayment details of the Loan product'),
          'OtherFeesCharges?': type(
            type({
              'TariffType?': type("'TTEL' | 'TTMX' | 'TTOT'").describe(
                'TariffType which defines the fee and charges.',
              ),
              'TariffName?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Name of the tariff'),
              'OtherTariffType?': type({
                'Code?': OBCodeMnemonicSchema,
                Name: Name4Schema,
                Description: Description3Schema,
              }).describe('Other tariff type which is not in the standard list.'),
              FeeChargeDetail: type(
                type(
                  type({
                    FeeCategory: OBFeeCategory1CodeSchema,
                    FeeType: OBFeeType1CodeSchema,
                    'NegotiableIndicator?': type('boolean').describe(
                      'Fee/charge which is usually negotiable rather than a fixed amount',
                    ),
                    'FeeAmount?': OBAmount13Schema,
                    'FeeRate?': OBRate112Schema,
                    'FeeRateType?': OBInterestRateType1Code1Schema,
                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                    'CalculationFrequency?': OBFeeFrequency1Code3Schema,
                    'Notes?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                        )
                        .describe(
                          'Optional additional notes to supplement the fee/charge details.',
                        ),
                    ).array(),
                    'FeeChargeCap?': type(
                      type({
                        FeeType: type(
                          type(
                            type(
                              "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                            ).describe('Fee/charge type which is being capped'),
                          ).array(),
                        ).and(type('unknown[] >= 1')),
                        MinMaxType: OBMinMaxType1CodeSchema,
                        'FeeCapOccurrence?': Number1Schema,
                        'FeeCapAmount?': OBAmount14Schema,
                        'CappingPeriod?': OBPeriod1CodeSchema,
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe('Free text for adding  extra details for fee charge cap'),
                        ).array(),
                        'OtherFeeType?': type(
                          type({
                            'Code?': OBCodeMnemonicSchema,
                            Name: Name4Schema,
                            Description: Description3Schema,
                          }).describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                        ).array(),
                      }).describe(
                        'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      ),
                    ).array(),
                    'OtherFeeCategoryType?': OBOtherCodeType10Schema,
                    'OtherFeeType?': OBOtherFeeChargeDetailTypeSchema,
                    'OtherFeeRateType?': OBOtherCodeType18Schema,
                    'OtherApplicationFrequency?': OBOtherCodeType16Schema,
                    'OtherCalculationFrequency?': OBOtherCodeType17Schema,
                    'FeeApplicableRange?': type({
                      'MinimumAmount?': type('string')
                        .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                        .describe(
                          'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                        ),
                      'MaximumAmount?': type('string')
                        .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                        .describe(
                          'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                        ),
                      'MinimumRate?': type('string')
                        .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                        .describe(
                          'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                        ),
                      'MaximumRate?': type('string')
                        .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                        .describe(
                          'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                        ),
                    }).describe('Range or amounts or rates for which the fee/charge applies'),
                  }).describe('Other fees/charges details'),
                ).array(),
              ).and(type('unknown[] >= 1')),
              'FeeChargeCap?': type(
                type({
                  FeeType: type(
                    type(
                      type(
                        "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                      ).describe('Fee/charge type which is being capped'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  MinMaxType: OBMinMaxType1CodeSchema,
                  'FeeCapOccurrence?': Number1Schema,
                  'FeeCapAmount?': OBAmount14Schema,
                  'CappingPeriod?': OBPeriod1CodeSchema,
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe('Free text for adding  extra details for fee charge cap'),
                  ).array(),
                  'OtherFeeType?': type(
                    type({
                      'Code?': OBCodeMnemonicSchema,
                      Name: Name4Schema,
                      Description: Description3Schema,
                    }).describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                  ).array(),
                }).describe(
                  'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                ),
              ).array(),
            }).describe(
              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
            ),
          ).array(),
          'SupplementaryData?': OBSupplementaryData1Schema,
        }).describe(
          'This field provides extension to the ProductType enumeration. If ProductType - "Other" is chosen, this field must be populated with name, and description for ASPSP specific product type.',
        ),
        'BCA?': OBBCAData1Schema,
        'PCA?': OBPCAData1Schema,
      }).describe('Product details associated with the Account'),
    ).array(),
  }).describe('Aligning with the read write specs structure.'),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('Product details of Other Product which is not available in the standard list')

export type OBReadProduct2 = typeof OBReadProduct2Schema.infer

export const ScheduledPaymentIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
  )

export type ScheduledPaymentId = typeof ScheduledPaymentIdSchema.infer

export const ScheduledPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the scheduled payment will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type ScheduledPaymentDateTime = typeof ScheduledPaymentDateTimeSchema.infer

export const OBScheduledPayment3Schema = type({
  AccountId: AccountIdSchema,
  'ScheduledPaymentId?': ScheduledPaymentIdSchema,
  ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
  ScheduledType: OBInternalScheduleType1CodeSchema,
  'Reference?': ReferenceSchema,
  'DebtorReference?': DebtorReferenceSchema,
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification51Schema,
  'CreditorAccount?': OBCashAccount51Schema,
  '+': 'reject',
})

export type OBScheduledPayment3 = typeof OBScheduledPayment3Schema.infer

export const OBReadScheduledPayment3Schema = type({
  Data: type({ 'ScheduledPayment?': type(OBScheduledPayment3Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadScheduledPayment3 = typeof OBReadScheduledPayment3Schema.infer

export const StandingOrderIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
  )

export type StandingOrderId = typeof StandingOrderIdSchema.infer

export const OBStandingOrder6Schema = type({
  AccountId: AccountIdSchema,
  'StandingOrderId?': StandingOrderIdSchema,
  'NextPaymentDateTime?': NextPaymentDateTimeSchema,
  'LastPaymentDateTime?': LastPaymentDateTimeSchema,
  'NumberOfPayments?': NumberOfPaymentsSchema,
  'StandingOrderStatusCode?': ExternalMandateStatus1CodeSchema,
  'FirstPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount2Schema,
  'NextPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount3Schema,
  'LastPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount11Schema,
  'FinalPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount4Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification51Schema,
  'CreditorAccount?': OBCashAccount51Schema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'MandateRelatedInformation?': OBMandateRelatedInformation1Schema,
  'RemittanceInformation?': OBRemittanceInformation2Schema,
  '+': 'reject',
})

export type OBStandingOrder6 = typeof OBStandingOrder6Schema.infer

export const OBReadStandingOrder6Schema = type({
  Data: type({ 'StandingOrder?': type(OBStandingOrder6Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadStandingOrder6 = typeof OBReadStandingOrder6Schema.infer

export const OBReadStatement2Schema = type({
  Data: OBReadDataStatement2Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadStatement2 = typeof OBReadStatement2Schema.infer

export const OBReadTransaction6Schema = type({
  Data: OBReadDataTransaction6Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadTransaction6 = typeof OBReadTransaction6Schema.infer

export const OBScheduledPayment3BasicSchema = type({
  AccountId: AccountIdSchema,
  'ScheduledPaymentId?': ScheduledPaymentIdSchema,
  ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
  ScheduledType: OBInternalScheduleType1CodeSchema,
  'Reference?': ReferenceSchema,
  'DebtorReference?': DebtorReferenceSchema,
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  '+': 'reject',
})

export type OBScheduledPayment3Basic = typeof OBScheduledPayment3BasicSchema.infer

export const OBScheduledPayment3DetailSchema = type({
  AccountId: AccountIdSchema,
  'ScheduledPaymentId?': ScheduledPaymentIdSchema,
  ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
  ScheduledType: OBInternalScheduleType1CodeSchema,
  'Reference?': ReferenceSchema,
  'DebtorReference?': DebtorReferenceSchema,
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification51Schema,
  CreditorAccount: OBCashAccount51Schema,
  '+': 'reject',
})

export type OBScheduledPayment3Detail = typeof OBScheduledPayment3DetailSchema.infer

export const OBStandingOrder6BasicSchema = type({
  AccountId: AccountIdSchema,
  'StandingOrderId?': StandingOrderIdSchema,
  'NextPaymentDateTime?': NextPaymentDateTimeSchema,
  'LastPaymentDateTime?': LastPaymentDateTimeSchema,
  'NumberOfPayments?': NumberOfPaymentsSchema,
  'StandingOrderStatusCode?': ExternalMandateStatus1CodeSchema,
  'FirstPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount2Schema,
  'NextPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount3Schema,
  'LastPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount11Schema,
  'FinalPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount4Schema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'MandateRelatedInformation?': OBMandateRelatedInformation1Schema,
  'RemittanceInformation?': OBRemittanceInformation2Schema,
  '+': 'reject',
})

export type OBStandingOrder6Basic = typeof OBStandingOrder6BasicSchema.infer

export const OBStandingOrder6DetailSchema = type({
  AccountId: AccountIdSchema,
  'StandingOrderId?': StandingOrderIdSchema,
  'NextPaymentDateTime?': NextPaymentDateTimeSchema,
  'LastPaymentDateTime?': LastPaymentDateTimeSchema,
  'NumberOfPayments?': NumberOfPaymentsSchema,
  'StandingOrderStatusCode?': ExternalMandateStatus1CodeSchema,
  'FirstPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount2Schema,
  'NextPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount3Schema,
  'LastPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount11Schema,
  'FinalPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount4Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification51Schema,
  CreditorAccount: OBCashAccount51Schema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'MandateRelatedInformation?': OBMandateRelatedInformation1Schema,
  'RemittanceInformation?': OBRemittanceInformation2Schema,
  '+': 'reject',
})

export type OBStandingOrder6Detail = typeof OBStandingOrder6DetailSchema.infer

export const OBStatement2BasicSchema = type({
  AccountId: AccountIdSchema,
  'StatementId?': StatementIdSchema,
  'StatementReference?': StatementReferenceSchema,
  Type: OBInternalStatementType1CodeSchema,
  StartDateTime: StartDateTimeSchema,
  EndDateTime: EndDateTimeSchema,
  CreationDateTime: CreationDateTimeSchema,
  'StatementDescription?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
      .describe('Other descriptions that may be available for the statement resource.'),
  ).array(),
  'StatementBenefit?': type(
    type({
      Type: OBInternalStatementBenefitType1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
    }).describe(
      'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
    ),
  ).array(),
  'StatementFee?': type(
    type({
      'Description?': Description1Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBInternalStatementFeeType1CodeSchema,
      'Rate?': OBRate10Schema,
      'RateType?': OBInternalStatementFeeRateType1CodeSchema,
      'Frequency?': OBInternalStatementFeeFrequency1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
    }).describe('Set of elements used to provide details of a fee for the statement resource.'),
  ).array(),
  'StatementInterest?': type(
    type({
      'Description?': Description2Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBInternalStatementInterestType1CodeSchema,
      'Rate?': OBRate11Schema,
      'RateType?': OBInternalStatementInterestRateType1CodeSchema,
      'Frequency?': OBInternalStatementInterestFrequency1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
    }).describe(
      'Set of elements used to provide details of a generic interest amount related to the statement resource.',
    ),
  ).array(),
  'StatementDateTime?': type(
    type({ DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic date time for the statement resource.',
    ),
  ).array(),
  'StatementRate?': type(
    type({ Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic rate related to the statement resource.',
    ),
  ).array(),
  'StatementValue?': type(
    type({ Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic number value related to the statement resource.',
    ),
  ).array(),
  'TotalValue?': type({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  }).describe('Combined sum of all Amounts in the accounts base currency'),
  '+': 'reject',
}).describe('Provides further details on a statement resource.')

export type OBStatement2Basic = typeof OBStatement2BasicSchema.infer

export const OBStatement2DetailSchema = type({
  AccountId: AccountIdSchema,
  'StatementId?': StatementIdSchema,
  'StatementReference?': StatementReferenceSchema,
  Type: OBInternalStatementType1CodeSchema,
  StartDateTime: StartDateTimeSchema,
  EndDateTime: EndDateTimeSchema,
  CreationDateTime: CreationDateTimeSchema,
  'StatementDescription?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
      .describe('Other descriptions that may be available for the statement resource.'),
  ).array(),
  'StatementBenefit?': type(
    type({
      Type: OBInternalStatementBenefitType1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
    }).describe(
      'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
    ),
  ).array(),
  'StatementFee?': type(
    type({
      'Description?': Description1Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBInternalStatementFeeType1CodeSchema,
      'Rate?': OBRate10Schema,
      'RateType?': OBInternalStatementFeeRateType1CodeSchema,
      'Frequency?': OBInternalStatementFeeFrequency1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
    }).describe('Set of elements used to provide details of a fee for the statement resource.'),
  ).array(),
  'StatementInterest?': type(
    type({
      'Description?': Description2Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBInternalStatementInterestType1CodeSchema,
      'Rate?': OBRate11Schema,
      'RateType?': OBInternalStatementInterestRateType1CodeSchema,
      'Frequency?': OBInternalStatementInterestFrequency1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
    }).describe(
      'Set of elements used to provide details of a generic interest amount related to the statement resource.',
    ),
  ).array(),
  'StatementAmount?': type(
    type({
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBInternalStatementAmountType1CodeSchema,
      Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
      'LocalAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
        'SubType?': type("'BCUR' | 'LCUR'").describe(
          'The amount in the local market currency for which the asset is held. Default is Local Currency (LCUR) if not specified',
        ),
      }).describe('Optional component providing the equivalent of Amount in local currency.'),
    }).describe(
      'Set of elements used to provide details of a generic amount for the statement resource.',
    ),
  ).array(),
  'StatementDateTime?': type(
    type({ DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic date time for the statement resource.',
    ),
  ).array(),
  'StatementRate?': type(
    type({ Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic rate related to the statement resource.',
    ),
  ).array(),
  'StatementValue?': type(
    type({ Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic number value related to the statement resource.',
    ),
  ).array(),
  'TotalValue?': type({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  }).describe('Combined sum of all Amounts in the accounts base currency'),
  '+': 'reject',
}).describe('Provides further details on a statement resource.')

export type OBStatement2Detail = typeof OBStatement2DetailSchema.infer

export const OBTransaction6BasicSchema = type({
  AccountId: AccountIdSchema,
  'TransactionId?': TransactionIdSchema,
  'TransactionReference?': TransactionReferenceSchema,
  'StatementReference?': type(StatementReferenceSchema).array(),
  CreditDebitIndicator: OBCreditDebitCode1Schema,
  Status: ExternalEntryStatus1CodeSchema,
  'TransactionMutability?': OBInternalTransactionMutability1CodeSchema,
  BookingDateTime: BookingDateTimeSchema,
  'ValueDateTime?': ValueDateTimeSchema,
  'AddressLine?': AddressLineSchema,
  Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
  'ChargeAmount?': OBActiveOrHistoricCurrencyAndAmount10Schema,
  'CurrencyExchange?': OBCurrencyExchange5Schema,
  'BankTransactionCode?': OBBankTransactionCodeStructure1Schema,
  'ProprietaryBankTransactionCode?': ProprietaryBankTransactionCodeStructure1Schema,
  'ExtendedProprietaryBankTransactionCodes?': type(
    OBExtendedProprietaryBankTransactionCodeSchema,
  ).array(),
  'CardInstrument?': OBTransactionCardInstrument1Schema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'CategoryPurposeCode?': ExternalCategoryPurpose1CodeSchema,
  'PaymentPurposeCode?': OBExternalPurpose1CodeSchema,
  '+': 'reject',
}).describe('Provides further details on an entry in the report.')

export type OBTransaction6Basic = typeof OBTransaction6BasicSchema.infer

export const OBTransaction6DetailSchema = type({
  AccountId: AccountIdSchema,
  'TransactionId?': TransactionIdSchema,
  'TransactionReference?': TransactionReferenceSchema,
  'StatementReference?': type(StatementReferenceSchema).array(),
  CreditDebitIndicator: OBCreditDebitCode1Schema,
  Status: ExternalEntryStatus1CodeSchema,
  'TransactionMutability?': OBInternalTransactionMutability1CodeSchema,
  BookingDateTime: BookingDateTimeSchema,
  'ValueDateTime?': ValueDateTimeSchema,
  'TransactionInformation?': TransactionInformationSchema,
  'AddressLine?': AddressLineSchema,
  Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
  'ChargeAmount?': OBActiveOrHistoricCurrencyAndAmount10Schema,
  'CurrencyExchange?': OBCurrencyExchange5Schema,
  'BankTransactionCode?': OBBankTransactionCodeStructure1Schema,
  'ProprietaryBankTransactionCode?': ProprietaryBankTransactionCodeStructure1Schema,
  'ExtendedProprietaryBankTransactionCodes?': type(
    OBExtendedProprietaryBankTransactionCodeSchema,
  ).array(),
  'Balance?': OBTransactionCashBalanceSchema,
  'MerchantDetails?': OBMerchantDetails1Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification61Schema,
  'CreditorAccount?': OBCashAccount60Schema,
  'DebtorAgent?': OBBranchAndFinancialInstitutionIdentification62Schema,
  'DebtorAccount?': OBCashAccount61Schema,
  'CardInstrument?': OBTransactionCardInstrument1Schema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'CategoryPurposeCode?': ExternalCategoryPurpose1CodeSchema,
  'PaymentPurposeCode?': OBExternalPurpose1CodeSchema,
  'UltimateCreditor?': OBUltimateCreditor1Schema,
  'UltimateDebtor?': OBUltimateDebtor1Schema,
  '+': 'reject',
}).describe('Provides further details on an entry in the report.')

export type OBTransaction6Detail = typeof OBTransaction6DetailSchema.infer

export const TimeSchema = type(
  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
).describe(
  'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
)

export type Time = typeof TimeSchema.infer

export const ModelSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Model = typeof ModelSchema.infer

export const FromBookingDateTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const ToBookingDateTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const FromStatementDateTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const ToStatementDateTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const ConsentIdParamsSchema = type('string')
export const AccountIdParamsSchema = type('string')
export const StatementIdParamsSchema = type('string')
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
export const XClientIdParamsSchema = type('string')

export const RateLimitPolicyHeaderSchema = type('string')
export const RateLimitHeaderSchema = type('string')

export const TPPOAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://authserver.example/token',
      scopes: { accounts: 'Ability to read Accounts information' },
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
      scopes: { accounts: 'Ability to read Accounts information' },
    },
  },
}

export const _201AccountAccessConsentsCreatedResponse = {
  description: 'Account Access Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadConsentResponse1Schema },
    'application/json': { schema: OBReadConsentResponse1Schema },
    'application/jose+jwe': { schema: OBReadConsentResponse1Schema },
  },
}
export const _200AccountAccessConsentsConsentIdReadResponse = {
  description: 'Account Access Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadConsentResponse1Schema },
    'application/json': { schema: OBReadConsentResponse1Schema },
    'application/jose+jwe': { schema: OBReadConsentResponse1Schema },
  },
}
export const _204AccountAccessConsentsConsentIdDeletedResponse = {
  description: 'Account Access Consents Deleted',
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
export const _200AccountsReadResponse = {
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadAccount6Schema },
    'application/json': { schema: OBReadAccount6Schema },
    'application/jose+jwe': { schema: OBReadAccount6Schema },
  },
}
export const _200AccountsAccountIdReadResponse = {
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadAccount6Schema },
    'application/json': { schema: OBReadAccount6Schema },
    'application/jose+jwe': { schema: OBReadAccount6Schema },
  },
}
export const _200AccountsAccountIdBalancesReadResponse = {
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadBalance1Schema },
    'application/json': { schema: OBReadBalance1Schema },
    'application/jose+jwe': { schema: OBReadBalance1Schema },
  },
}
export const _200BalancesReadResponse = {
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadBalance1Schema },
    'application/json': { schema: OBReadBalance1Schema },
    'application/jose+jwe': { schema: OBReadBalance1Schema },
  },
}
export const _200AccountsAccountIdBeneficiariesReadResponse = {
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadBeneficiary5Schema },
    'application/json': { schema: OBReadBeneficiary5Schema },
    'application/jose+jwe': { schema: OBReadBeneficiary5Schema },
  },
}
export const _200BeneficiariesReadResponse = {
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadBeneficiary5Schema },
    'application/json': { schema: OBReadBeneficiary5Schema },
    'application/jose+jwe': { schema: OBReadBeneficiary5Schema },
  },
}
export const _200AccountsAccountIdDirectDebitsReadResponse = {
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadDirectDebit2Schema },
    'application/json': { schema: OBReadDirectDebit2Schema },
    'application/jose+jwe': { schema: OBReadDirectDebit2Schema },
  },
}
export const _200DirectDebitsReadResponse = {
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadDirectDebit2Schema },
    'application/json': { schema: OBReadDirectDebit2Schema },
    'application/jose+jwe': { schema: OBReadDirectDebit2Schema },
  },
}
export const _200AccountsAccountIdOffersReadResponse = {
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadOffer1Schema },
    'application/json': { schema: OBReadOffer1Schema },
    'application/jose+jwe': { schema: OBReadOffer1Schema },
  },
}
export const _200OffersReadResponse = {
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadOffer1Schema },
    'application/json': { schema: OBReadOffer1Schema },
    'application/jose+jwe': { schema: OBReadOffer1Schema },
  },
}
export const _200AccountsAccountIdPartiesReadResponse = {
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadParty3Schema },
    'application/json': { schema: OBReadParty3Schema },
    'application/jose+jwe': { schema: OBReadParty3Schema },
  },
}
export const _200AccountsAccountIdPartyReadResponse = {
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadParty2Schema },
    'application/json': { schema: OBReadParty2Schema },
    'application/jose+jwe': { schema: OBReadParty2Schema },
  },
}
export const _200PartyReadResponse = {
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadParty2Schema },
    'application/json': { schema: OBReadParty2Schema },
    'application/jose+jwe': { schema: OBReadParty2Schema },
  },
}
export const _200AccountsAccountIdProductReadResponse = {
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadProduct2Schema },
    'application/json': { schema: OBReadProduct2Schema },
    'application/jose+jwe': { schema: OBReadProduct2Schema },
  },
}
export const _200ProductsReadResponse = {
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadProduct2Schema },
    'application/json': { schema: OBReadProduct2Schema },
    'application/jose+jwe': { schema: OBReadProduct2Schema },
  },
}
export const _200AccountsAccountIdScheduledPaymentsReadResponse = {
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadScheduledPayment3Schema },
    'application/json': { schema: OBReadScheduledPayment3Schema },
    'application/jose+jwe': { schema: OBReadScheduledPayment3Schema },
  },
}
export const _200ScheduledPaymentsReadResponse = {
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadScheduledPayment3Schema },
    'application/json': { schema: OBReadScheduledPayment3Schema },
    'application/jose+jwe': { schema: OBReadScheduledPayment3Schema },
  },
}
export const _200AccountsAccountIdStandingOrdersReadResponse = {
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadStandingOrder6Schema },
    'application/json': { schema: OBReadStandingOrder6Schema },
    'application/jose+jwe': { schema: OBReadStandingOrder6Schema },
  },
}
export const _200StandingOrdersReadResponse = {
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadStandingOrder6Schema },
    'application/json': { schema: OBReadStandingOrder6Schema },
    'application/jose+jwe': { schema: OBReadStandingOrder6Schema },
  },
}
export const _200AccountsAccountIdStatementsReadResponse = {
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadStatement2Schema },
    'application/json': { schema: OBReadStatement2Schema },
    'application/jose+jwe': { schema: OBReadStatement2Schema },
  },
}
export const _200AccountsAccountIdStatementsStatementIdReadResponse = {
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadStatement2Schema },
    'application/json': { schema: OBReadStatement2Schema },
    'application/jose+jwe': { schema: OBReadStatement2Schema },
  },
}
export const _200AccountsAccountIdStatementsStatementIdFileReadResponse = {
  description: 'Statements Read\n\nASPSP will specify all available content types\n',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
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
export const _200AccountsAccountIdStatementsStatementIdTransactionsReadResponse = {
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadTransaction6Schema },
    'application/json': { schema: OBReadTransaction6Schema },
    'application/jose+jwe': { schema: OBReadTransaction6Schema },
  },
}
export const _200StatementsReadResponse = {
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadStatement2Schema },
    'application/json': { schema: OBReadStatement2Schema },
    'application/jose+jwe': { schema: OBReadStatement2Schema },
  },
}
export const _200AccountsAccountIdTransactionsReadResponse = {
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadTransaction6Schema },
    'application/json': { schema: OBReadTransaction6Schema },
    'application/jose+jwe': { schema: OBReadTransaction6Schema },
  },
}
export const _200TransactionsReadResponse = {
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: type('string'),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBReadTransaction6Schema },
    'application/json': { schema: OBReadTransaction6Schema },
    'application/jose+jwe': { schema: OBReadTransaction6Schema },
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
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': { description: 'Number in seconds to wait', schema: type('number.integer') },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: type('string'),
    },
  },
}
export const _500ErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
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

export const postAccountAccessConsentsHandler = defineHandler({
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
  json: { '~standard': OBReadConsent1Schema['~standard'] },
  response: { '~standard': OBReadConsentResponse1Schema['~standard'] },
})

export const getAccountAccessConsentsConsentIdHandler = defineHandler({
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
  response: { '~standard': OBReadConsentResponse1Schema['~standard'] },
})

export const deleteAccountAccessConsentsConsentIdHandler = defineHandler({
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

export const getAccountsHandler = defineHandler({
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
  response: { '~standard': OBReadAccount6Schema['~standard'] },
})

export const getAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadAccount6Schema['~standard'] },
})

export const getAccountsAccountIdBalancesHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadBalance1Schema['~standard'] },
})

export const getAccountsAccountIdBeneficiariesHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadBeneficiary5Schema['~standard'] },
})

export const getAccountsAccountIdDirectDebitsHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadDirectDebit2Schema['~standard'] },
})

export const getAccountsAccountIdOffersHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadOffer1Schema['~standard'] },
})

export const getAccountsAccountIdPartiesHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadParty3Schema['~standard'] },
})

export const getAccountsAccountIdPartyHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadParty2Schema['~standard'] },
})

export const getAccountsAccountIdProductHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadProduct2Schema['~standard'] },
})

export const getAccountsAccountIdScheduledPaymentsHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadScheduledPayment3Schema['~standard'] },
})

export const getAccountsAccountIdStandingOrdersHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadStandingOrder6Schema['~standard'] },
})

export const getAccountsAccountIdStatementsHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromStatementDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toStatementDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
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
  response: { '~standard': OBReadStatement2Schema['~standard'] },
})

export const getAccountsAccountIdStatementsStatementIdHandler = defineHandler({
  param: { '~standard': type({ StatementId: 'string', AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadStatement2Schema['~standard'] },
})

export const getAccountsAccountIdStatementsStatementIdFileHandler = defineHandler({
  param: { '~standard': type({ StatementId: 'string', AccountId: 'string' })['~standard'] },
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
  response: { '~standard': FileSchema['~standard'] },
})

export const getAccountsAccountIdStatementsStatementIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ StatementId: 'string', AccountId: 'string' })['~standard'] },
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
  response: { '~standard': OBReadTransaction6Schema['~standard'] },
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromBookingDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toBookingDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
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
  response: { '~standard': OBReadTransaction6Schema['~standard'] },
})

export const getBalancesHandler = defineHandler({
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
  response: { '~standard': OBReadBalance1Schema['~standard'] },
})

export const getBeneficiariesHandler = defineHandler({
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
  response: { '~standard': OBReadBeneficiary5Schema['~standard'] },
})

export const getDirectDebitsHandler = defineHandler({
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
  response: { '~standard': OBReadDirectDebit2Schema['~standard'] },
})

export const getOffersHandler = defineHandler({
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
  response: { '~standard': OBReadOffer1Schema['~standard'] },
})

export const getPartyHandler = defineHandler({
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
  response: { '~standard': OBReadParty2Schema['~standard'] },
})

export const getProductsHandler = defineHandler({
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
  response: { '~standard': OBReadProduct2Schema['~standard'] },
})

export const getScheduledPaymentsHandler = defineHandler({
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
  response: { '~standard': OBReadScheduledPayment3Schema['~standard'] },
})

export const getStandingOrdersHandler = defineHandler({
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
  response: { '~standard': OBReadStandingOrder6Schema['~standard'] },
})

export const getStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      'fromStatementDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toStatementDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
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
  response: { '~standard': OBReadStatement2Schema['~standard'] },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fromBookingDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toBookingDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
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
  response: { '~standard': OBReadTransaction6Schema['~standard'] },
})
