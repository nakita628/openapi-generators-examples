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
    'Name of the identification scheme, in a coded form as published in an external list. <br /> For a full list of enumeration values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalAccountIdentification4Code = Static<
  typeof OBInternalAccountIdentification4CodeSchema
>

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
      'Identifies the nature of the postal address. <br /> For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
    examples: ['BIZZ'],
  },
)

export type OBAddressType2Code = Static<typeof OBAddressType2CodeSchema>

export const StreetNameSchema = Type.String({
  ref: 'StreetName',
  minLength: 1,
  maxLength: 140,
  description: 'Name of a street or thoroughfare.',
  examples: ['Bank Street'],
})

export type StreetName = Static<typeof StreetNameSchema>

export const BuildingNumberSchema = Type.String({
  ref: 'BuildingNumber',
  minLength: 1,
  maxLength: 16,
  description: 'Number that identifies the position of a building on a street.',
  examples: ['11'],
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
  examples: ['11'],
})

export type Floor = Static<typeof FloorSchema>

export const UnitNumberSchema = Type.String({
  ref: 'UnitNumber',
  minLength: 1,
  maxLength: 16,
  description: 'Number that identifies the unit of a specific address .',
  examples: ['A88'],
})

export type UnitNumber = Static<typeof UnitNumberSchema>

export const RoomSchema = Type.String({
  ref: 'Room',
  minLength: 1,
  maxLength: 70,
  description: 'Information that locates and identifies a room to form part of an address',
  examples: ['Basement 03'],
})

export type Room = Static<typeof RoomSchema>

export const PostBoxSchema = Type.String({
  ref: 'PostBox',
  minLength: 1,
  maxLength: 16,
  description:
    'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
  examples: ['PO Box 123456'],
})

export type PostBox = Static<typeof PostBoxSchema>

export const TownNameSchema = Type.String({
  ref: 'TownName',
  minLength: 1,
  maxLength: 140,
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
  examples: ['London'],
})

export type TownName = Static<typeof TownNameSchema>

export const DistrictNameSchema = Type.String({
  ref: 'DistrictName',
  minLength: 1,
  maxLength: 140,
  description:
    'Number that of the regional area, known as a district, which forms part of an address',
  examples: ['Greater London'],
})

export type DistrictName = Static<typeof DistrictNameSchema>

export const CareOfSchema = Type.String({
  ref: 'CareOf',
  minLength: 1,
  maxLength: 140,
  description:
    "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
  examples: ['Jane Smith'],
})

export type CareOf = Static<typeof CareOfSchema>

export const PostCodeSchema = Type.String({
  ref: 'PostCode',
  minLength: 1,
  maxLength: 16,
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  examples: ['EC2N 4AG'],
})

export type PostCode = Static<typeof PostCodeSchema>

export const OBPostalAddress7Schema = Type.Object(
  {
    AddressType: Type.Optional(OBAddressType2CodeSchema),
    Department: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 70,
        description: 'Identification of a division of a large organisation or building.',
        examples: ['Finance'],
      }),
    ),
    SubDepartment: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 70,
        description: 'Identification of a sub-division of a large organisation or building.',
        examples: ['Payroll'],
      }),
    ),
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
    CountrySubDivision: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identifies a subdivision of a country such as state, region, county.',
      }),
    ),
    Country: Type.Optional(
      Type.String({ pattern: '^[A-Z]{2,2}$', description: 'Nation with its own government.' }),
    ),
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
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  },
)

export type OBPostalAddress7 = Static<typeof OBPostalAddress7Schema>

export const OBIntermediaryAgentSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 140,
        description:
          'Name by which an agent is known and which is usually used to identify that agent.',
      }),
    ),
    SchemeName: Type.Optional(OBInternalAccountIdentification4CodeSchema),
    Identification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
      }),
    ),
    LEI: Type.Optional(LEISchema),
    PostalAddress: Type.Optional(OBPostalAddress7Schema),
    ProcessingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('PDNG'),
          Type.Literal('RCVD'),
          Type.Literal('ACSP'),
          Type.Literal('ACSC'),
          Type.Literal('RJCT'),
          Type.Literal('UNKN'),
          Type.Literal('CANC'),
        ],
        {
          description:
            'Status of the payment at the Intermediary Agent. For a full list of enumeration values refer to `OBIntermediaryAgentStatus1Code` in `OB_Internal_CodeSet` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        },
      ),
    ),
  },
  {
    ref: 'OBIntermediaryAgent',
    description: 'The intermediary agent associated with this transaction.',
  },
)

export type OBIntermediaryAgent = Static<typeof OBIntermediaryAgentSchema>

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
    Type.Literal('AROI'),
    Type.Literal('BOLD'),
    Type.Literal('CINV'),
    Type.Literal('CMCN'),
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
    Type.Literal('SOAC'),
    Type.Literal('SPRR'),
    Type.Literal('TISH'),
    Type.Literal('TSUT'),
    Type.Literal('USAR'),
    Type.Literal('VCHR'),
  ],
  {
    ref: 'ExternalDocumentType1Code',
    description:
      'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalDocumentType1Code = Static<typeof ExternalDocumentType1CodeSchema>

export const OBReferredDocumentInformationSchema = Type.Object(
  {
    Code: Type.Optional(ExternalDocumentType1CodeSchema),
    Issuer: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 140,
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

export const OBActiveCurrencyAndAmountSimpleTypeSchema = Type.String({
  ref: 'OBActiveCurrencyAndAmount_SimpleType',
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  examples: ['1209.06'],
})

export type OBActiveCurrencyAndAmountSimpleType = Static<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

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
    examples: ['MNTH'],
  },
)

export type OBFrequency6Code = Static<typeof OBFrequency6CodeSchema>

export const Frequency1Schema = Type.String({
  ref: 'Frequency_1',
  pattern:
    '^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  description:
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export type Frequency1 = Static<typeof Frequency1Schema>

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
          'Number of instructions to be created and processed during the specified period. Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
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
      'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For more information and a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['TELE'],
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
      examples: ['2360549017905188'],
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

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
  examples: ['22289'],
})

export type AccountId = Static<typeof AccountIdSchema>

export const ActiveOrHistoricCurrencyCode0Schema = Type.String({
  ref: 'ActiveOrHistoricCurrencyCode_0',
  pattern: '^[A-Z]{3,3}$',
  description:
    'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
})

export type ActiveOrHistoricCurrencyCode0 = Static<typeof ActiveOrHistoricCurrencyCode0Schema>

export const ActiveOrHistoricCurrencyCode1Schema = Type.String({
  ref: 'ActiveOrHistoricCurrencyCode_1',
  pattern: '^[A-Z]{3,3}$',
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  examples: ['GBP'],
})

export type ActiveOrHistoricCurrencyCode1 = Static<typeof ActiveOrHistoricCurrencyCode1Schema>

export const AddressLineSchema = Type.String({
  ref: 'AddressLine',
  minLength: 1,
  maxLength: 70,
  description:
    'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
})

export type AddressLine = Static<typeof AddressLineSchema>

export const BeneficiaryIdSchema = Type.String({
  ref: 'BeneficiaryId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
  examples: ['Ben1'],
})

export type BeneficiaryId = Static<typeof BeneficiaryIdSchema>

export const BookingDateTimeSchema = Type.String({
  ref: 'BookingDateTime',
  format: 'date-time',
  description:
    "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
})

export type BookingDateTime = Static<typeof BookingDateTimeSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2,2}$',
  description: 'Nation with its own government, occupying a particular territory.',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = Type.String({
  ref: 'CountrySubDivision',
  minLength: 1,
  maxLength: 35,
  description: 'Identifies a subdivision of a country eg, state, region, county.',
})

export type CountrySubDivision = Static<typeof CountrySubDivisionSchema>

export const CreationDateTimeSchema = Type.String({
  ref: 'CreationDateTime',
  format: 'date-time',
  description:
    'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  examples: ['2024-05-29T00:00:00Z'],
})

export type CreationDateTime = Static<typeof CreationDateTimeSchema>

export const DateSchema = Type.String({
  ref: 'Date',
  format: 'date',
  description:
    'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
})

export type Date = Static<typeof DateSchema>

export const DateTimeSchema = Type.String({
  ref: 'DateTime',
  format: 'date-time',
  description:
    'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  examples: ['2024-05-29T00:00:00Z'],
})

export type DateTime = Static<typeof DateTimeSchema>

export const DebtorReferenceSchema = Type.String({
  ref: 'DebtorReference',
  minLength: 1,
  maxLength: 35,
  description:
    'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
  examples: ['REF51561806'],
})

export type DebtorReference = Static<typeof DebtorReferenceSchema>

export const Description0Schema = Type.String({
  ref: 'Description_0',
  minLength: 1,
  maxLength: 35,
  description: 'Specifies the description of the account type.',
})

export type Description0 = Static<typeof Description0Schema>

export const Description1Schema = Type.String({
  ref: 'Description_1',
  minLength: 1,
  maxLength: 128,
  description: 'Description that may be available for the statement fee.',
  examples: ['International usage charge'],
})

export type Description1 = Static<typeof Description1Schema>

export const Description2Schema = Type.String({
  ref: 'Description_2',
  minLength: 1,
  maxLength: 128,
  description: 'Description that may be available for the statement interest.',
  examples: ['Interest occurred over statement duration'],
})

export type Description2 = Static<typeof Description2Schema>

export const Description3Schema = Type.String({
  ref: 'Description_3',
  minLength: 1,
  maxLength: 350,
  description: 'Description to describe the purpose of the code',
})

export type Description3 = Static<typeof Description3Schema>

export const DirectDebitIdSchema = Type.String({
  ref: 'DirectDebitId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
})

export type DirectDebitId = Static<typeof DirectDebitIdSchema>

export const EmailAddressSchema = Type.String({
  ref: 'EmailAddress',
  minLength: 1,
  maxLength: 256,
  description: 'Address for electronic mail (e-mail).',
  examples: ['d.user@semiotec.co.jp'],
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const EndDateTimeSchema = Type.String({
  ref: 'EndDateTime',
  format: 'date-time',
  description:
    'Date and time at which the statement period ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  examples: ['2017-07-12T00:00:00+00:00'],
})

export type EndDateTime = Static<typeof EndDateTimeSchema>

export const FileSchema = Type.Object({}, { ref: 'File' })

export type File = Static<typeof FileSchema>

export const FinalPaymentDateTimeSchema = Type.String({
  ref: 'FinalPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the final payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type FinalPaymentDateTime = Static<typeof FinalPaymentDateTimeSchema>

export const FirstPaymentDateTimeSchema = Type.String({
  ref: 'FirstPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the first payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type FirstPaymentDateTime = Static<typeof FirstPaymentDateTimeSchema>

export const FullLegalNameSchema = Type.String({
  ref: 'FullLegalName',
  minLength: 1,
  maxLength: 350,
  description: 'The full legal name of the party.',
  examples: ['Jane Smith'],
})

export type FullLegalName = Static<typeof FullLegalNameSchema>

export const ISODateTimeSchema = Type.String({
  ref: 'ISODateTime',
  format: 'date-time',
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Static<typeof ISODateTimeSchema>

export const Identification0Schema = Type.String({
  ref: 'Identification_0',
  minLength: 1,
  maxLength: 256,
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  examples: ['80200112344562'],
})

export type Identification0 = Static<typeof Identification0Schema>

export const Identification1Schema = Type.String({
  ref: 'Identification_1',
  minLength: 1,
  maxLength: 35,
  description: 'Unique and unambiguous identification of the servicing institution.',
  examples: ['80200112344562'],
})

export type Identification1 = Static<typeof Identification1Schema>

export const Identification2Schema = Type.String({
  ref: 'Identification_2',
  minLength: 1,
  maxLength: 35,
  description:
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
})

export type Identification2 = Static<typeof Identification2Schema>

export const LastPaymentDateTimeSchema = Type.String({
  ref: 'LastPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the last (most recent) payment for a Standing Order schedule was made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  examples: ['2017-07-12T00:00:00+00:00'],
})

export type LastPaymentDateTime = Static<typeof LastPaymentDateTimeSchema>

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

export const MandateIdentificationSchema = Type.String({
  ref: 'MandateIdentification',
  minLength: 1,
  maxLength: 35,
  description:
    'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
})

export type MandateIdentification = Static<typeof MandateIdentificationSchema>

export const MaturityDateSchema = Type.String({
  ref: 'MaturityDate',
  format: 'date-time',
  description:
    'Maturity date of the account. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type MaturityDate = Static<typeof MaturityDateSchema>

export const MetaSchema = Type.Object(
  {
    TotalPages: Type.Optional(Type.Integer()),
    FirstAvailableDateTime: Type.Optional(ISODateTimeSchema),
    LastAvailableDateTime: Type.Optional(ISODateTimeSchema),
  },
  { ref: 'Meta', additionalProperties: false, description: 'Meta Data relevant to the payload' },
)

export type Meta = Static<typeof MetaSchema>

export const Name0Schema = Type.String({
  ref: 'Name_0',
  minLength: 1,
  maxLength: 350,
  description:
    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
  examples: ['Jane Smith'],
})

export type Name0 = Static<typeof Name0Schema>

export const Name1Schema = Type.String({
  ref: 'Name_1',
  minLength: 1,
  maxLength: 140,
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
  examples: ['Agent Name'],
})

export type Name1 = Static<typeof Name1Schema>

export const Name2Schema = Type.String({
  ref: 'Name_2',
  minLength: 1,
  maxLength: 70,
  description: 'Name of Service User.',
})

export type Name2 = Static<typeof Name2Schema>

export const Name3Schema = Type.String({
  ref: 'Name_3',
  minLength: 1,
  maxLength: 350,
  description: 'Name by which a party is known and which is usually used to identify that party.',
  examples: ['Mx Jane Smith'],
})

export type Name3 = Static<typeof Name3Schema>

export const Name4Schema = Type.String({
  ref: 'Name_4',
  minLength: 1,
  maxLength: 70,
  description: 'Long name associated with the code',
})

export type Name4 = Static<typeof Name4Schema>

export const NextPaymentDateTimeSchema = Type.String({
  ref: 'NextPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the next payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  examples: ['2017-07-12T00:00:00+00:00'],
})

export type NextPaymentDateTime = Static<typeof NextPaymentDateTimeSchema>

export const NicknameSchema = Type.String({
  ref: 'Nickname',
  minLength: 1,
  maxLength: 70,
  description:
    'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
})

export type Nickname = Static<typeof NicknameSchema>

export const NumberOfPaymentsSchema = Type.String({
  ref: 'NumberOfPayments',
  minLength: 1,
  maxLength: 35,
  description:
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
})

export type NumberOfPayments = Static<typeof NumberOfPaymentsSchema>

export const Number0Schema = Type.Integer({
  ref: 'Number_0',
  description:
    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
})

export type Number0 = Static<typeof Number0Schema>

export const Number1Schema = Type.Integer({
  ref: 'Number_1',
  description:
    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
})

export type Number1 = Static<typeof Number1Schema>

export const OBInternalAccountStatus1CodeSchema = Type.Union(
  [
    Type.Literal('Deleted'),
    Type.Literal('Disabled'),
    Type.Literal('Enabled'),
    Type.Literal('Pending'),
    Type.Literal('ProForma'),
  ],
  {
    ref: 'OBInternalAccountStatus1Code',
    description:
      'Specifies the status of account resource in code form. <br />\nFor a full list of enumeration values refer to `OBInternalAccountStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['Enabled'],
  },
)

export type OBInternalAccountStatus1Code = Static<typeof OBInternalAccountStatus1CodeSchema>

export const StatusUpdateDateTimeSchema = Type.String({
  ref: 'StatusUpdateDateTime',
  format: 'date-time',
  description:
    'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type StatusUpdateDateTime = Static<typeof StatusUpdateDateTimeSchema>

export const OBInternalAccountType1CodeSchema = Type.Union(
  [Type.Literal('Business'), Type.Literal('Personal')],
  {
    ref: 'OBInternalAccountType1Code',
    description:
      "Specifies the type of account (personal or business). <br /> For a full list of enumeration values refer to 'OBInternalAccountType1Code' in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
  },
)

export type OBInternalAccountType1Code = Static<typeof OBInternalAccountType1CodeSchema>

export const OBExternalAccountSubType1CodeSchema = Type.Union(
  [
    Type.Literal('CACC'),
    Type.Literal('CARD'),
    Type.Literal('CASH'),
    Type.Literal('CHAR'),
    Type.Literal('CISH'),
    Type.Literal('COMM'),
    Type.Literal('CPAC'),
    Type.Literal('LLSV'),
    Type.Literal('LOAN'),
    Type.Literal('MGLD'),
    Type.Literal('MOMA'),
    Type.Literal('NREX'),
    Type.Literal('ODFT'),
    Type.Literal('ONDP'),
    Type.Literal('OTHR'),
    Type.Literal('SACC'),
    Type.Literal('SLRY'),
    Type.Literal('SVGS'),
    Type.Literal('TAXE'),
    Type.Literal('TRAN'),
    Type.Literal('TRAS'),
    Type.Literal('VACC'),
    Type.Literal('NFCA'),
    Type.Literal('MORT'),
    Type.Literal('WALT'),
  ],
  {
    ref: 'OBExternalAccountSubType1Code',
    description:
      'Specifies the sub type of account (product family group) <br /> For a full list of enumeration values refer to `OBExternalCashAccountType1Code` *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBExternalAccountSubType1Code = Static<typeof OBExternalAccountSubType1CodeSchema>

export const OpeningDateSchema = Type.String({
  ref: 'OpeningDate',
  format: 'date-time',
  description:
    'Date on which the account and related basic services are effectively operational for the account owner. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type OpeningDate = Static<typeof OpeningDateSchema>

export const OBInternalSwitchStatusCodeSchema = Type.String({
  ref: 'OBInternalSwitchStatusCode',
  description:
    'Specifies the switch status for the account, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalSwitchStatusCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalSwitchStatusCode = Static<typeof OBInternalSwitchStatusCodeSchema>

export const SecondaryIdentificationSchema = Type.String({
  ref: 'SecondaryIdentification',
  minLength: 1,
  maxLength: 34,
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  examples: ['87562298675897'],
})

export type SecondaryIdentification = Static<typeof SecondaryIdentificationSchema>

export const OBFrequency2Schema = Type.Union(
  [
    Type.Literal('YEAR'),
    Type.Literal('DAIL'),
    Type.Literal('INDA'),
    Type.Literal('MNTH'),
    Type.Literal('QURT'),
    Type.Literal('MIAN'),
    Type.Literal('TEND'),
    Type.Literal('MOVE'),
    Type.Literal('WEEK'),
    Type.Literal('NONE'),
    Type.Literal('SLCT'),
  ],
  {
    ref: 'OBFrequency2',
    description:
      'For a full list of enumeration values refer to `OBFrequency2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
  },
)

export type OBFrequency2 = Static<typeof OBFrequency2Schema>

export const OBCommunicationMethodSchema = Type.Union(
  [
    Type.Literal('EMAL'),
    Type.Literal('FAXI'),
    Type.Literal('FILE'),
    Type.Literal('ONLI'),
    Type.Literal('POST'),
  ],
  {
    ref: 'OBCommunicationMethod',
    description:
      'For a full list of enumeration values see `OBExternalCommunicationMethod2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets) ',
  },
)

export type OBCommunicationMethod = Static<typeof OBCommunicationMethodSchema>

export const OBFileFormatSchema = Type.Union(
  [
    Type.Literal('DPDF'),
    Type.Literal('DXML'),
    Type.Literal('SDSH'),
    Type.Literal('WORD'),
    Type.Literal('XSLT'),
    Type.Literal('DCSV'),
  ],
  {
    ref: 'OBFileFormat',
    description:
      'For a full list of enumeration values refer to `ExternalDocumentFormat1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
  },
)

export type OBFileFormat = Static<typeof OBFileFormatSchema>

export const StatementFrequencyAndFormatSchema = Type.Array(
  Type.Object(
    {
      Frequency: Type.Optional(OBFrequency2Schema),
      CommunicationMethod: Type.Optional(OBCommunicationMethodSchema),
      Format: Type.Optional(OBFileFormatSchema),
      DeliveryAddress: Type.Optional(OBPostalAddress7Schema),
    },
    { description: 'Frequency and format of statements for an account' },
  ),
  { ref: 'StatementFrequencyAndFormat' },
)

export type StatementFrequencyAndFormat = Static<typeof StatementFrequencyAndFormatSchema>

export const OBInternalFinancialInstitutionIdentification4CodeSchema = Type.String({
  ref: 'OBInternalFinancialInstitutionIdentification4Code',
  description:
    'Name of the identification scheme, in a coded form as published in an external list.<br/> For a full list of enumeration values refer to `OBInternalFinancialInstitutionIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.BICFI'],
})

export type OBInternalFinancialInstitutionIdentification4Code = Static<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification50Schema = Type.Object(
  {
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
    Identification: Identification1Schema,
    Name: Type.Optional(Name1Schema),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification5_0',
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification50 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification50Schema
>

export const OBAccount6Schema = Type.Object(
  {
    AccountId: AccountIdSchema,
    Status: Type.Optional(OBInternalAccountStatus1CodeSchema),
    StatusUpdateDateTime: Type.Optional(StatusUpdateDateTimeSchema),
    Currency: Type.Optional(ActiveOrHistoricCurrencyCode0Schema),
    AccountCategory: Type.Optional(OBInternalAccountType1CodeSchema),
    AccountTypeCode: Type.Optional(OBExternalAccountSubType1CodeSchema),
    Description: Type.Optional(Description0Schema),
    Nickname: Type.Optional(NicknameSchema),
    OpeningDate: Type.Optional(OpeningDateSchema),
    MaturityDate: Type.Optional(MaturityDateSchema),
    SwitchStatus: Type.Optional(OBInternalSwitchStatusCodeSchema),
    Account: Type.Optional(
      Type.Array(
        Type.Object(
          {
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: Type.Optional(Name0Schema),
            LEI: Type.Optional(LEISchema),
            SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
          },
          { description: 'Provides the details to identify an account.' },
        ),
      ),
    ),
    StatementFrequencyAndFormat: Type.Optional(StatementFrequencyAndFormatSchema),
    Servicer: Type.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
  },
  {
    ref: 'OBAccount6',
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountCategory  \n  * Data.AccountTypeCode\n\nFor all other accounts, the fields must be populated by the ASPSP.',
  },
)

export type OBAccount6 = Static<typeof OBAccount6Schema>

export const OBAccount6BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    Status: Type.Optional(OBInternalAccountStatus1CodeSchema),
    StatusUpdateDateTime: Type.Optional(StatusUpdateDateTimeSchema),
    Currency: Type.Optional(ActiveOrHistoricCurrencyCode0Schema),
    AccountCategory: Type.Optional(OBInternalAccountType1CodeSchema),
    AccountTypeCode: Type.Optional(OBExternalAccountSubType1CodeSchema),
    Description: Type.Optional(Description0Schema),
    Nickname: Type.Optional(NicknameSchema),
    OpeningDate: Type.Optional(OpeningDateSchema),
    MaturityDate: Type.Optional(MaturityDateSchema),
    SwitchStatus: Type.Optional(OBInternalSwitchStatusCodeSchema),
  },
  {
    ref: 'OBAccount6Basic',
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export type OBAccount6Basic = Static<typeof OBAccount6BasicSchema>

export const OBAccount6DetailSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    Status: Type.Optional(OBInternalAccountStatus1CodeSchema),
    StatusUpdateDateTime: Type.Optional(StatusUpdateDateTimeSchema),
    Currency: Type.Optional(ActiveOrHistoricCurrencyCode0Schema),
    AccountCategory: Type.Optional(OBInternalAccountType1CodeSchema),
    AccountTypeCode: Type.Optional(OBExternalAccountSubType1CodeSchema),
    Description: Type.Optional(Description0Schema),
    Nickname: Type.Optional(NicknameSchema),
    OpeningDate: Type.Optional(OpeningDateSchema),
    MaturityDate: Type.Optional(MaturityDateSchema),
    SwitchStatus: Type.Optional(OBInternalSwitchStatusCodeSchema),
    Account: Type.Array(
      Type.Object(
        {
          SchemeName: OBInternalAccountIdentification4CodeSchema,
          Identification: Identification0Schema,
          Name: Type.Optional(Name0Schema),
          LEI: Type.Optional(LEISchema),
          SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
        },
        { description: 'Provides the details to identify an account.' },
      ),
    ),
    StatementFrequencyAndFormat: Type.Optional(StatementFrequencyAndFormatSchema),
    Servicer: Type.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
  },
  {
    ref: 'OBAccount6Detail',
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export type OBAccount6Detail = Static<typeof OBAccount6DetailSchema>

export const OBActiveOrHistoricCurrencyAndAmount0Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_0',
    description: 'The amount of the most recent direct debit collection.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount0 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount0Schema
>

export const OBActiveOrHistoricCurrencyAndAmount1Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_1',
    description:
      'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount1 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount1Schema
>

export const OBActiveOrHistoricCurrencyAndAmount10Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_10',
    description: 'Transaction charges to be paid by the charge bearer.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount10 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount10Schema
>

export const OBActiveOrHistoricCurrencyAndAmount11Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_11',
    description: 'The amount of the last (most recent) Standing Order instruction.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount11 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount11Schema
>

export const OBActiveOrHistoricCurrencyAndAmount2Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_2',
    description: 'The amount of the first Standing Order',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount2 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount2Schema
>

export const OBActiveOrHistoricCurrencyAndAmount3Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_3',
    description: 'The amount of the next Standing Order.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount3 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount3Schema
>

export const OBActiveOrHistoricCurrencyAndAmount4Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_4',
    description: 'The amount of the final Standing Order',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount4 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount4Schema
>

export const OBActiveOrHistoricCurrencyAndAmount5Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_5',
    description: 'Amount of money associated with the statement benefit type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount5 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount5Schema
>

export const OBActiveOrHistoricCurrencyAndAmount6Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_6',
    description: 'Amount of money associated with the statement fee type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount6 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount6Schema
>

export const OBActiveOrHistoricCurrencyAndAmount7Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_7',
    description: 'Amount of money associated with the statement interest amount type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount7 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount7Schema
>

export const OBExternalBalanceSubType1CodeSchema = Type.Union(
  [Type.Literal('BCUR'), Type.Literal('LCUR')],
  {
    ref: 'OBExternalBalanceSubType1Code',
    description:
      'Amount sub type, in a coded form. Default if not specified is BCUR of the account.',
  },
)

export type OBExternalBalanceSubType1Code = Static<typeof OBExternalBalanceSubType1CodeSchema>

export const OBActiveOrHistoricCurrencyAndAmount8Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
    SubType: Type.Optional(OBExternalBalanceSubType1CodeSchema),
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_8',
    description: 'Amount of money associated with the amount type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount8 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount8Schema
>

export const OBActiveOrHistoricCurrencyAndAmount9Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_9',
    description: 'Amount of money in the cash transaction entry.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount9 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount9Schema
>

export const OBBCAData1Schema = Type.Object(
  {
    ProductDetails: Type.Optional(
      Type.Object(
        {
          Segment: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('ClientAccount'),
                  Type.Literal('Standard'),
                  Type.Literal('NonCommercialChaitiesClbSoc'),
                  Type.Literal('NonCommercialPublicAuthGovt'),
                  Type.Literal('Religious'),
                  Type.Literal('SectorSpecific'),
                  Type.Literal('Startup'),
                  Type.Literal('Switcher'),
                ],
                {
                  description:
                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
                },
              ),
              {
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
              },
            ),
          ),
          FeeFreeLength: Type.Optional(
            Type.Number({ description: 'The length/duration of the fee free period' }),
          ),
          FeeFreeLengthPeriod: Type.Optional(
            Type.Union(
              [
                Type.Literal('Day'),
                Type.Literal('Half Year'),
                Type.Literal('Month'),
                Type.Literal('Quarter'),
                Type.Literal('Week'),
                Type.Literal('Year'),
              ],
              {
                description:
                  'The unit of period (days, weeks, months etc.) of the promotional length',
              },
            ),
          ),
          Notes: Type.Optional(
            Type.Array(
              Type.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { description: 'Optional additional notes to supplement the Core product details' },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    CreditInterest: Type.Optional(
      Type.Object(
        {
          TierBandSet: Type.Array(
            Type.Object(
              {
                TierBandMethod: Type.Union(
                  [Type.Literal('Banded'), Type.Literal('Tiered'), Type.Literal('Whole')],
                  {
                    description:
                      'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
                  },
                ),
                CalculationMethod: Type.Optional(
                  Type.Union([Type.Literal('Compound'), Type.Literal('SimpleInterest')], {
                    description: 'Methods of calculating interest',
                  }),
                ),
                Destination: Type.Union([Type.Literal('PayAway'), Type.Literal('SelfCredit')], {
                  description:
                    'Describes whether accrued interest is payable only to the BCA or to another bank account',
                }),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the Tier Band Set details',
                    },
                  ),
                ),
                TierBand: Type.Array(
                  Type.Object(
                    {
                      Identification: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 35,
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a BCA.',
                        }),
                      ),
                      TierValueMinimum: Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'Minimum deposit value for which the credit interest tier applies.',
                      }),
                      TierValueMaximum: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Maximum deposit value for which the credit interest tier applies.',
                        }),
                      ),
                      CalculationFrequency: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('Daily'),
                            Type.Literal('HalfYearly'),
                            Type.Literal('Monthly'),
                            Type.Literal('Other'),
                            Type.Literal('Quarterly'),
                            Type.Literal('PerStatementDate'),
                            Type.Literal('Weekly'),
                            Type.Literal('Yearly'),
                          ],
                          {
                            description: 'How often is credit interest calculated for the account.',
                          },
                        ),
                      ),
                      ApplicationFrequency: Type.Union(
                        [
                          Type.Literal('Daily'),
                          Type.Literal('HalfYearly'),
                          Type.Literal('Monthly'),
                          Type.Literal('Other'),
                          Type.Literal('Quarterly'),
                          Type.Literal('PerStatementDate'),
                          Type.Literal('Weekly'),
                          Type.Literal('Yearly'),
                        ],
                        {
                          description:
                            "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                        },
                      ),
                      DepositInterestAppliedCoverage: Type.Optional(
                        Type.Union(
                          [Type.Literal('Banded'), Type.Literal('Tiered'), Type.Literal('Whole')],
                          { description: 'Amount on which Interest applied.' },
                        ),
                      ),
                      FixedVariableInterestRateType: Type.Union(
                        [Type.Literal('Fixed'), Type.Literal('Variable')],
                        { description: 'Type of interest rate, Fixed or Variable' },
                      ),
                      AER: Type.String({
                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                      }),
                      BankInterestRateType: Type.Optional(
                        Type.Union([Type.Literal('Gross'), Type.Literal('Other')], {
                          description:
                            'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                        }),
                      ),
                      BankInterestRate: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description: 'Bank Interest for the BCA product',
                        }),
                      ),
                      Notes: Type.Optional(
                        Type.Array(
                          Type.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          },
                        ),
                      ),
                      OtherBankInterestType: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherApplicationFrequency: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherCalculationFrequency: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          },
                        ),
                      ),
                    },
                    { description: 'Tier Band Details' },
                  ),
                  { minItems: 1, description: 'Tier Band Details' },
                ),
              },
              {
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              },
            ),
            {
              minItems: 1,
              description: 'The group of tiers or bands for which credit interest can be applied.',
            },
          ),
        },
        {
          additionalProperties: false,
          description: 'Details about the interest that may be payable to the BCA account holders',
        },
      ),
    ),
    Overdraft: Type.Optional(
      Type.Object(
        {
          Notes: Type.Optional(
            Type.Array(
              Type.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { description: 'Associated Notes about the overdraft rates' },
            ),
          ),
          OverdraftTierBandSet: Type.Array(
            Type.Object(
              {
                TierBandMethod: Type.Union(
                  [Type.Literal('Banded'), Type.Literal('Tiered'), Type.Literal('Whole')],
                  {
                    description:
                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  },
                ),
                OverdraftType: Type.Optional(
                  Type.Union([Type.Literal('Committed'), Type.Literal('OnDemand')], {
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                  }),
                ),
                Identification: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 35,
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  }),
                ),
                AuthorisedIndicator: Type.Optional(
                  Type.Boolean({
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  }),
                ),
                BufferAmount: Type.Optional(
                  Type.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  }),
                ),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                    },
                  ),
                ),
                OverdraftTierBand: Type.Array(
                  Type.Object(
                    {
                      Identification: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 35,
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                        }),
                      ),
                      TierValueMin: Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description: 'Minimum value of Overdraft Tier/Band',
                      }),
                      TierValueMax: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description: 'Maximum value of Overdraft Tier/Band',
                        }),
                      ),
                      EAR: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                        }),
                      ),
                      RepresentativeAPR: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                        }),
                      ),
                      AgreementLengthMin: Type.Optional(
                        Type.Number({
                          description:
                            'Specifies the minimum length of a band for a fixed overdraft agreement',
                        }),
                      ),
                      AgreementLengthMax: Type.Optional(
                        Type.Number({
                          description:
                            'Specifies the maximum length of a band for a fixed overdraft agreement',
                        }),
                      ),
                      AgreementPeriod: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('Day'),
                            Type.Literal('Half Year'),
                            Type.Literal('Month'),
                            Type.Literal('Quarter'),
                            Type.Literal('Week'),
                            Type.Literal('Year'),
                          ],
                          {
                            description:
                              'Specifies the period of a fixed length overdraft agreement',
                          },
                        ),
                      ),
                      OverdraftInterestChargingCoverage: Type.Optional(
                        Type.Union(
                          [Type.Literal('Banded'), Type.Literal('Tiered'), Type.Literal('Whole')],
                          {
                            description:
                              'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                          },
                        ),
                      ),
                      BankGuaranteedIndicator: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                        }),
                      ),
                      Notes: Type.Optional(
                        Type.Array(
                          Type.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          },
                        ),
                      ),
                      OverdraftFeesCharges: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              OverdraftFeeChargeCap: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      FeeType: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('ArrangedOverdraft'),
                                            Type.Literal('AnnualReview'),
                                            Type.Literal('EmergencyBorrowing'),
                                            Type.Literal('BorrowingItem'),
                                            Type.Literal('OverdraftRenewal'),
                                            Type.Literal('OverdraftSetup'),
                                            Type.Literal('Surcharge'),
                                            Type.Literal('TempOverdraft'),
                                            Type.Literal('UnauthorisedBorrowing'),
                                            Type.Literal('UnauthorisedPaidTrans'),
                                            Type.Literal('Other'),
                                            Type.Literal('UnauthorisedUnpaidTrans'),
                                          ],
                                          { description: 'Overdraft fee type' },
                                        ),
                                        {
                                          minItems: 1,
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: Type.Union(
                                        [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                        { description: 'Min Max type' },
                                      ),
                                      FeeCapOccurrence: Type.Optional(
                                        Type.Number({
                                          description:
                                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                        }),
                                      ),
                                      FeeCapAmount: Type.Optional(
                                        Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      CappingPeriod: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('Day'),
                                            Type.Literal('Half Year'),
                                            Type.Literal('Month'),
                                            Type.Literal('Quarter'),
                                            Type.Literal('Week'),
                                            Type.Literal('Year'),
                                          ],
                                          {
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          },
                                        ),
                                      ),
                                      Notes: Type.Optional(
                                        Type.Array(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(
                                                Type.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Name: Type.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                description: 'Long name associated with the code',
                                              }),
                                              Description: Type.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                          {
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                    },
                                  ),
                                  {
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeDetail: Type.Array(
                                Type.Object(
                                  {
                                    FeeType: Type.Union(
                                      [
                                        Type.Literal('ArrangedOverdraft'),
                                        Type.Literal('AnnualReview'),
                                        Type.Literal('EmergencyBorrowing'),
                                        Type.Literal('BorrowingItem'),
                                        Type.Literal('OverdraftRenewal'),
                                        Type.Literal('OverdraftSetup'),
                                        Type.Literal('Surcharge'),
                                        Type.Literal('TempOverdraft'),
                                        Type.Literal('UnauthorisedBorrowing'),
                                        Type.Literal('UnauthorisedPaidTrans'),
                                        Type.Literal('Other'),
                                        Type.Literal('UnauthorisedUnpaidTrans'),
                                      ],
                                      { description: 'Overdraft fee type' },
                                    ),
                                    NegotiableIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether fee and charges are negotiable',
                                      }),
                                    ),
                                    OverdraftControlIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                      }),
                                    ),
                                    IncrementalBorrowingAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                      }),
                                    ),
                                    FeeAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      }),
                                    ),
                                    FeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    FeeRateType: Type.Optional(
                                      Type.Union([Type.Literal('Gross'), Type.Literal('Other')], {
                                        description:
                                          'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    ApplicationFrequency: Type.Union(
                                      [
                                        Type.Literal('OnClosing'),
                                        Type.Literal('OnOpening'),
                                        Type.Literal('ChargingPeriod'),
                                        Type.Literal('Daily'),
                                        Type.Literal('PerItem'),
                                        Type.Literal('Monthly'),
                                        Type.Literal('OnAnniversary'),
                                        Type.Literal('Other'),
                                        Type.Literal('PerHundredPounds'),
                                        Type.Literal('PerHour'),
                                        Type.Literal('PerOccurrence'),
                                        Type.Literal('PerSheet'),
                                        Type.Literal('PerTransaction'),
                                        Type.Literal('PerTransactionAmount'),
                                        Type.Literal('PerTransactionPercentage'),
                                        Type.Literal('Quarterly'),
                                        Type.Literal('SixMonthly'),
                                        Type.Literal('StatementMonthly'),
                                        Type.Literal('Weekly'),
                                        Type.Literal('Yearly'),
                                      ],
                                      {
                                        description:
                                          'Frequency at which the overdraft charge is applied to the account',
                                      },
                                    ),
                                    CalculationFrequency: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('OnClosing'),
                                          Type.Literal('OnOpening'),
                                          Type.Literal('ChargingPeriod'),
                                          Type.Literal('Daily'),
                                          Type.Literal('PerItem'),
                                          Type.Literal('Monthly'),
                                          Type.Literal('OnAnniversary'),
                                          Type.Literal('Other'),
                                          Type.Literal('PerHundredPounds'),
                                          Type.Literal('PerHour'),
                                          Type.Literal('PerOccurrence'),
                                          Type.Literal('PerSheet'),
                                          Type.Literal('PerTransaction'),
                                          Type.Literal('PerTransactionAmount'),
                                          Type.Literal('PerTransactionPercentage'),
                                          Type.Literal('Quarterly'),
                                          Type.Literal('SixMonthly'),
                                          Type.Literal('StatementMonthly'),
                                          Type.Literal('Weekly'),
                                          Type.Literal('Yearly'),
                                        ],
                                        {
                                          description:
                                            'How often is the overdraft fee/charge calculated for the account.',
                                        },
                                      ),
                                    ),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          description:
                                            'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                        },
                                      ),
                                    ),
                                    OverdraftFeeChargeCap: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            FeeType: Type.Array(
                                              Type.Union(
                                                [
                                                  Type.Literal('ArrangedOverdraft'),
                                                  Type.Literal('AnnualReview'),
                                                  Type.Literal('EmergencyBorrowing'),
                                                  Type.Literal('BorrowingItem'),
                                                  Type.Literal('OverdraftRenewal'),
                                                  Type.Literal('OverdraftSetup'),
                                                  Type.Literal('Surcharge'),
                                                  Type.Literal('TempOverdraft'),
                                                  Type.Literal('UnauthorisedBorrowing'),
                                                  Type.Literal('UnauthorisedPaidTrans'),
                                                  Type.Literal('Other'),
                                                  Type.Literal('UnauthorisedUnpaidTrans'),
                                                ],
                                                { description: 'Overdraft fee type' },
                                              ),
                                              {
                                                minItems: 1,
                                                description:
                                                  'Fee/charge type which is being capped',
                                              },
                                            ),
                                            MinMaxType: Type.Union(
                                              [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                              { description: 'Min Max type' },
                                            ),
                                            FeeCapOccurrence: Type.Optional(
                                              Type.Number({
                                                description:
                                                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                              }),
                                            ),
                                            FeeCapAmount: Type.Optional(
                                              Type.String({
                                                pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                                description: 'Cap amount charged for a fee/charge',
                                              }),
                                            ),
                                            CappingPeriod: Type.Optional(
                                              Type.Union(
                                                [
                                                  Type.Literal('Day'),
                                                  Type.Literal('Half Year'),
                                                  Type.Literal('Month'),
                                                  Type.Literal('Quarter'),
                                                  Type.Literal('Week'),
                                                  Type.Literal('Year'),
                                                ],
                                                {
                                                  description:
                                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                },
                                              ),
                                            ),
                                            Notes: Type.Optional(
                                              Type.Array(
                                                Type.String({
                                                  minLength: 1,
                                                  maxLength: 2000,
                                                  description: 'maxLength 2000 text',
                                                }),
                                                {
                                                  description:
                                                    'Notes related to Overdraft fee charge cap',
                                                },
                                              ),
                                            ),
                                            OtherFeeType: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    Code: Type.Optional(
                                                      Type.String({
                                                        pattern: '^\\w{0,4}$',
                                                        minLength: 0,
                                                        maxLength: 4,
                                                        description:
                                                          'The four letter Mnemonic used within an XML file to identify a code',
                                                      }),
                                                    ),
                                                    Name: Type.String({
                                                      minLength: 1,
                                                      maxLength: 70,
                                                      description:
                                                        'Long name associated with the code',
                                                    }),
                                                    Description: Type.String({
                                                      minLength: 1,
                                                      maxLength: 350,
                                                      description:
                                                        'Description to describe the purpose of the code',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  },
                                                ),
                                                {
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                          },
                                        ),
                                        {
                                          description:
                                            'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other Fee type which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherFeeRateType: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other fee rate type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherApplicationFrequency: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other application frequencies that are not available in the standard code list',
                                        },
                                      ),
                                    ),
                                    OtherCalculationFrequency: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other calculation frequency which is not available in the standard code set.',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Details about the fees/charges' },
                                ),
                                { minItems: 1, description: 'Details about the fees/charges' },
                              ),
                            },
                            { description: 'Overdraft fees and charges' },
                          ),
                          { description: 'Overdraft fees and charges' },
                        ),
                      ),
                    },
                    { description: 'Provides overdraft details for a specific tier or band' },
                  ),
                  {
                    minItems: 1,
                    description: 'Provides overdraft details for a specific tier or band',
                  },
                ),
                OverdraftFeesCharges: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        OverdraftFeeChargeCap: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                FeeType: Type.Array(
                                  Type.Union(
                                    [
                                      Type.Literal('ArrangedOverdraft'),
                                      Type.Literal('AnnualReview'),
                                      Type.Literal('EmergencyBorrowing'),
                                      Type.Literal('BorrowingItem'),
                                      Type.Literal('OverdraftRenewal'),
                                      Type.Literal('OverdraftSetup'),
                                      Type.Literal('Surcharge'),
                                      Type.Literal('TempOverdraft'),
                                      Type.Literal('UnauthorisedBorrowing'),
                                      Type.Literal('UnauthorisedPaidTrans'),
                                      Type.Literal('Other'),
                                      Type.Literal('UnauthorisedUnpaidTrans'),
                                    ],
                                    { description: 'Overdraft fee type' },
                                  ),
                                  {
                                    minItems: 1,
                                    description: 'Fee/charge type which is being capped',
                                  },
                                ),
                                MinMaxType: Type.Union(
                                  [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                  { description: 'Min Max type' },
                                ),
                                FeeCapOccurrence: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                  }),
                                ),
                                FeeCapAmount: Type.Optional(
                                  Type.String({
                                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                    description: 'Cap amount charged for a fee/charge',
                                  }),
                                ),
                                CappingPeriod: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('Day'),
                                      Type.Literal('Half Year'),
                                      Type.Literal('Month'),
                                      Type.Literal('Quarter'),
                                      Type.Literal('Week'),
                                      Type.Literal('Year'),
                                    ],
                                    {
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                    },
                                  ),
                                ),
                                Notes: Type.Optional(
                                  Type.Array(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 2000,
                                      description: 'maxLength 2000 text',
                                    }),
                                    { description: 'Notes related to Overdraft fee charge cap' },
                                  ),
                                ),
                                OtherFeeType: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        Code: Type.Optional(
                                          Type.String({
                                            pattern: '^\\w{0,4}$',
                                            minLength: 0,
                                            maxLength: 4,
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Name: Type.String({
                                          minLength: 1,
                                          maxLength: 70,
                                          description: 'Long name associated with the code',
                                        }),
                                        Description: Type.String({
                                          minLength: 1,
                                          maxLength: 350,
                                          description:
                                            'Description to describe the purpose of the code',
                                        }),
                                      },
                                      {
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      },
                                    ),
                                    {
                                      description:
                                        'Other fee type code which is not available in the standard code set',
                                    },
                                  ),
                                ),
                              },
                              {
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              },
                            ),
                            {
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            },
                          ),
                        ),
                        OverdraftFeeChargeDetail: Type.Array(
                          Type.Object(
                            {
                              FeeType: Type.Union(
                                [
                                  Type.Literal('ArrangedOverdraft'),
                                  Type.Literal('AnnualReview'),
                                  Type.Literal('EmergencyBorrowing'),
                                  Type.Literal('BorrowingItem'),
                                  Type.Literal('OverdraftRenewal'),
                                  Type.Literal('OverdraftSetup'),
                                  Type.Literal('Surcharge'),
                                  Type.Literal('TempOverdraft'),
                                  Type.Literal('UnauthorisedBorrowing'),
                                  Type.Literal('UnauthorisedPaidTrans'),
                                  Type.Literal('Other'),
                                  Type.Literal('UnauthorisedUnpaidTrans'),
                                ],
                                { description: 'Overdraft fee type' },
                              ),
                              NegotiableIndicator: Type.Optional(
                                Type.Boolean({
                                  description: 'Indicates whether fee and charges are negotiable',
                                }),
                              ),
                              OverdraftControlIndicator: Type.Optional(
                                Type.Boolean({
                                  description:
                                    "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                }),
                              ),
                              IncrementalBorrowingAmount: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                }),
                              ),
                              FeeAmount: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                }),
                              ),
                              FeeRate: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              FeeRateType: Type.Optional(
                                Type.Union([Type.Literal('Gross'), Type.Literal('Other')], {
                                  description:
                                    'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              ApplicationFrequency: Type.Union(
                                [
                                  Type.Literal('OnClosing'),
                                  Type.Literal('OnOpening'),
                                  Type.Literal('ChargingPeriod'),
                                  Type.Literal('Daily'),
                                  Type.Literal('PerItem'),
                                  Type.Literal('Monthly'),
                                  Type.Literal('OnAnniversary'),
                                  Type.Literal('Other'),
                                  Type.Literal('PerHundredPounds'),
                                  Type.Literal('PerHour'),
                                  Type.Literal('PerOccurrence'),
                                  Type.Literal('PerSheet'),
                                  Type.Literal('PerTransaction'),
                                  Type.Literal('PerTransactionAmount'),
                                  Type.Literal('PerTransactionPercentage'),
                                  Type.Literal('Quarterly'),
                                  Type.Literal('SixMonthly'),
                                  Type.Literal('StatementMonthly'),
                                  Type.Literal('Weekly'),
                                  Type.Literal('Yearly'),
                                ],
                                {
                                  description:
                                    'Frequency at which the overdraft charge is applied to the account',
                                },
                              ),
                              CalculationFrequency: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('OnClosing'),
                                    Type.Literal('OnOpening'),
                                    Type.Literal('ChargingPeriod'),
                                    Type.Literal('Daily'),
                                    Type.Literal('PerItem'),
                                    Type.Literal('Monthly'),
                                    Type.Literal('OnAnniversary'),
                                    Type.Literal('Other'),
                                    Type.Literal('PerHundredPounds'),
                                    Type.Literal('PerHour'),
                                    Type.Literal('PerOccurrence'),
                                    Type.Literal('PerSheet'),
                                    Type.Literal('PerTransaction'),
                                    Type.Literal('PerTransactionAmount'),
                                    Type.Literal('PerTransactionPercentage'),
                                    Type.Literal('Quarterly'),
                                    Type.Literal('SixMonthly'),
                                    Type.Literal('StatementMonthly'),
                                    Type.Literal('Weekly'),
                                    Type.Literal('Yearly'),
                                  ],
                                  {
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                  },
                                ),
                              ),
                              Notes: Type.Optional(
                                Type.Array(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 2000,
                                    description: 'maxLength 2000 text',
                                  }),
                                  {
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeCap: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      FeeType: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('ArrangedOverdraft'),
                                            Type.Literal('AnnualReview'),
                                            Type.Literal('EmergencyBorrowing'),
                                            Type.Literal('BorrowingItem'),
                                            Type.Literal('OverdraftRenewal'),
                                            Type.Literal('OverdraftSetup'),
                                            Type.Literal('Surcharge'),
                                            Type.Literal('TempOverdraft'),
                                            Type.Literal('UnauthorisedBorrowing'),
                                            Type.Literal('UnauthorisedPaidTrans'),
                                            Type.Literal('Other'),
                                            Type.Literal('UnauthorisedUnpaidTrans'),
                                          ],
                                          { description: 'Overdraft fee type' },
                                        ),
                                        {
                                          minItems: 1,
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: Type.Union(
                                        [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                        { description: 'Min Max type' },
                                      ),
                                      FeeCapOccurrence: Type.Optional(
                                        Type.Number({
                                          description:
                                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                        }),
                                      ),
                                      FeeCapAmount: Type.Optional(
                                        Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      CappingPeriod: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('Day'),
                                            Type.Literal('Half Year'),
                                            Type.Literal('Month'),
                                            Type.Literal('Quarter'),
                                            Type.Literal('Week'),
                                            Type.Literal('Year'),
                                          ],
                                          {
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          },
                                        ),
                                      ),
                                      Notes: Type.Optional(
                                        Type.Array(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(
                                                Type.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Name: Type.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                description: 'Long name associated with the code',
                                              }),
                                              Description: Type.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                          {
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                    },
                                  ),
                                  {
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  },
                                ),
                              ),
                              OtherFeeType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherFeeRateType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherApplicationFrequency: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  },
                                ),
                              ),
                              OtherCalculationFrequency: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  },
                                ),
                              ),
                            },
                            { description: 'Details about the fees/charges' },
                          ),
                          { minItems: 1, description: 'Details about the fees/charges' },
                        ),
                      },
                      { description: 'Overdraft fees and charges details' },
                    ),
                    { description: 'Overdraft fees and charges details' },
                  ),
                ),
              },
              { description: 'Tier band set details' },
            ),
            { minItems: 1, description: 'Tier band set details' },
          ),
        },
        { additionalProperties: false, description: 'Borrowing details' },
      ),
    ),
    OtherFeesCharges: Type.Optional(
      Type.Array(
        Type.Object(
          {
            TariffType: Type.Optional(
              Type.Union(
                [Type.Literal('Electronic'), Type.Literal('Mixed'), Type.Literal('Other')],
                { description: 'TariffType which defines the fee and charges.' },
              ),
            ),
            TariffName: Type.Optional(
              Type.String({ minLength: 1, maxLength: 350, description: 'Name of the tariff' }),
            ),
            OtherTariffType: Type.Optional(
              Type.Object(
                {
                  Code: Type.Optional(
                    Type.String({
                      pattern: '^\\w{0,4}$',
                      minLength: 0,
                      maxLength: 4,
                      description:
                        'The four letter Mnemonic used within an XML file to identify a code',
                    }),
                  ),
                  Name: Type.String({
                    minLength: 1,
                    maxLength: 70,
                    description: 'Long name associated with the code',
                  }),
                  Description: Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description: 'Description to describe the purpose of the code',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Other tariff type which is not in the standard list.',
                },
              ),
            ),
            FeeChargeDetail: Type.Array(
              Type.Object(
                {
                  FeeCategory: Type.Union([Type.Literal('Other'), Type.Literal('Servicing')], {
                    description: 'Categorisation of fees and charges into standard categories.',
                  }),
                  FeeType: Type.Union(
                    [
                      Type.Literal('Other'),
                      Type.Literal('ServiceCAccountFee'),
                      Type.Literal('ServiceCAccountFeeMonthly'),
                      Type.Literal('ServiceCAccountFeeQuarterly'),
                      Type.Literal('ServiceCFixedTariff'),
                      Type.Literal('ServiceCBusiDepAccBreakage'),
                      Type.Literal('ServiceCMinimumMonthlyFee'),
                      Type.Literal('ServiceCOther'),
                    ],
                    { description: 'Fee/Charge Type' },
                  ),
                  NegotiableIndicator: Type.Optional(
                    Type.Boolean({
                      description:
                        'Fee/charge which is usually negotiable rather than a fixed amount',
                    }),
                  ),
                  FeeAmount: Type.Optional(
                    Type.String({
                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                      description:
                        'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                    }),
                  ),
                  FeeRate: Type.Optional(
                    Type.String({
                      pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                      description:
                        'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    }),
                  ),
                  FeeRateType: Type.Optional(
                    Type.Union([Type.Literal('Gross'), Type.Literal('Other')], {
                      description:
                        'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    }),
                  ),
                  ApplicationFrequency: Type.Union(
                    [
                      Type.Literal('OnClosing'),
                      Type.Literal('OnOpening'),
                      Type.Literal('ChargingPeriod'),
                      Type.Literal('Daily'),
                      Type.Literal('PerItem'),
                      Type.Literal('Monthly'),
                      Type.Literal('OnAnniversary'),
                      Type.Literal('Other'),
                      Type.Literal('PerHundredPounds'),
                      Type.Literal('PerHour'),
                      Type.Literal('PerOccurrence'),
                      Type.Literal('PerSheet'),
                      Type.Literal('PerTransaction'),
                      Type.Literal('PerTransactionAmount'),
                      Type.Literal('PerTransactionPercentage'),
                      Type.Literal('Quarterly'),
                      Type.Literal('SixMonthly'),
                      Type.Literal('StatementMonthly'),
                      Type.Literal('Weekly'),
                      Type.Literal('Yearly'),
                    ],
                    { description: 'How frequently the fee/charge is applied to the account' },
                  ),
                  CalculationFrequency: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('OnClosing'),
                        Type.Literal('OnOpening'),
                        Type.Literal('ChargingPeriod'),
                        Type.Literal('Daily'),
                        Type.Literal('PerItem'),
                        Type.Literal('Monthly'),
                        Type.Literal('OnAnniversary'),
                        Type.Literal('Other'),
                        Type.Literal('PerHundredPounds'),
                        Type.Literal('PerHour'),
                        Type.Literal('PerOccurrence'),
                        Type.Literal('PerSheet'),
                        Type.Literal('PerTransaction'),
                        Type.Literal('PerTransactionAmount'),
                        Type.Literal('PerTransactionPercentage'),
                        Type.Literal('Quarterly'),
                        Type.Literal('SixMonthly'),
                        Type.Literal('StatementMonthly'),
                        Type.Literal('Weekly'),
                        Type.Literal('Yearly'),
                      ],
                      { description: 'How frequently the fee/charge is calculated' },
                    ),
                  ),
                  Notes: Type.Optional(
                    Type.Array(
                      Type.String({
                        minLength: 1,
                        maxLength: 2000,
                        description: 'maxLength 2000 text',
                      }),
                      {
                        description:
                          'Optional additional notes to supplement the fee/charge details.',
                      },
                    ),
                  ),
                  FeeChargeCap: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          FeeType: Type.Array(
                            Type.Union(
                              [
                                Type.Literal('Other'),
                                Type.Literal('ServiceCAccountFee'),
                                Type.Literal('ServiceCAccountFeeMonthly'),
                                Type.Literal('ServiceCAccountFeeQuarterly'),
                                Type.Literal('ServiceCFixedTariff'),
                                Type.Literal('ServiceCBusiDepAccBreakage'),
                                Type.Literal('ServiceCMinimumMonthlyFee'),
                                Type.Literal('ServiceCOther'),
                              ],
                              { description: 'Fee/charge type which is being capped' },
                            ),
                            { minItems: 1, description: 'Fee/charge type which is being capped' },
                          ),
                          MinMaxType: Type.Union(
                            [Type.Literal('Minimum'), Type.Literal('Maximum')],
                            { description: 'Min Max type' },
                          ),
                          FeeCapOccurrence: Type.Optional(
                            Type.Number({
                              description:
                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                            }),
                          ),
                          FeeCapAmount: Type.Optional(
                            Type.String({
                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                              description:
                                'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                            }),
                          ),
                          CappingPeriod: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('Day'),
                                Type.Literal('Half Year'),
                                Type.Literal('Month'),
                                Type.Literal('Quarter'),
                                Type.Literal('Week'),
                                Type.Literal('Year'),
                              ],
                              {
                                description:
                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              },
                            ),
                          ),
                          Notes: Type.Optional(
                            Type.Array(
                              Type.String({
                                minLength: 1,
                                maxLength: 2000,
                                description: 'maxLength 2000 text',
                              }),
                              {
                                description:
                                  'Free text for adding  extra details for fee charge cap',
                              },
                            ),
                          ),
                          OtherFeeType: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  Code: Type.Optional(
                                    Type.String({
                                      pattern: '^\\w{0,4}$',
                                      minLength: 0,
                                      maxLength: 4,
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Name: Type.String({
                                    minLength: 1,
                                    maxLength: 70,
                                    description: 'Long name associated with the code',
                                  }),
                                  Description: Type.String({
                                    minLength: 1,
                                    maxLength: 350,
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                },
                                {
                                  description:
                                    'Other fee type code which is not available in the standard code set',
                                },
                              ),
                              {
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                        },
                      ),
                      {
                        description:
                          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      },
                    ),
                  ),
                  OtherFeeCategoryType: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                  OtherFeeType: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        FeeCategory: Type.Union(
                          [Type.Literal('Other'), Type.Literal('Servicing')],
                          {
                            description:
                              'Categorisation of fees and charges into standard categories.',
                          },
                        ),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Other Fee/charge type which is not available in the standard code set',
                      },
                    ),
                  ),
                  OtherFeeRateType: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Other fee rate type which is not available in the standard code set',
                      },
                    ),
                  ),
                  OtherApplicationFrequency: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Other application frequencies not covered in the standard code list',
                      },
                    ),
                  ),
                  OtherCalculationFrequency: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Other calculation frequency which is not available in standard code set.',
                      },
                    ),
                  ),
                  FeeApplicableRange: Type.Optional(
                    Type.Object(
                      {
                        MinimumAmount: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                          }),
                        ),
                        MaximumAmount: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                          }),
                        ),
                        MinimumRate: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                          }),
                        ),
                        MaximumRate: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description: 'Range or amounts or rates for which the fee/charge applies',
                      },
                    ),
                  ),
                },
                { description: 'Other fees/charges details' },
              ),
              { minItems: 1, description: 'Other fees/charges details' },
            ),
            FeeChargeCap: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    FeeType: Type.Array(
                      Type.Union(
                        [
                          Type.Literal('Other'),
                          Type.Literal('ServiceCAccountFee'),
                          Type.Literal('ServiceCAccountFeeMonthly'),
                          Type.Literal('ServiceCAccountFeeQuarterly'),
                          Type.Literal('ServiceCFixedTariff'),
                          Type.Literal('ServiceCBusiDepAccBreakage'),
                          Type.Literal('ServiceCMinimumMonthlyFee'),
                          Type.Literal('ServiceCOther'),
                        ],
                        { description: 'Fee/charge type which is being capped' },
                      ),
                      { minItems: 1, description: 'Fee/charge type which is being capped' },
                    ),
                    MinMaxType: Type.Union([Type.Literal('Minimum'), Type.Literal('Maximum')], {
                      description: 'Min Max type',
                    }),
                    FeeCapOccurrence: Type.Optional(
                      Type.Number({
                        description:
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                      }),
                    ),
                    FeeCapAmount: Type.Optional(
                      Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      }),
                    ),
                    CappingPeriod: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('Day'),
                          Type.Literal('Half Year'),
                          Type.Literal('Month'),
                          Type.Literal('Quarter'),
                          Type.Literal('Week'),
                          Type.Literal('Year'),
                        ],
                        {
                          description:
                            'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        },
                      ),
                    ),
                    Notes: Type.Optional(
                      Type.Array(
                        Type.String({
                          minLength: 1,
                          maxLength: 2000,
                          description: 'maxLength 2000 text',
                        }),
                        { description: 'Free text for adding  extra details for fee charge cap' },
                      ),
                    ),
                    OtherFeeType: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            description:
                              'Other fee type code which is not available in the standard code set',
                          },
                        ),
                        {
                          description:
                            'Other fee type code which is not available in the standard code set',
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                  },
                ),
                {
                  description:
                    'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                },
              ),
            ),
          },
          {
            description:
              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
          },
        ),
        {
          description:
            'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
        },
      ),
    ),
  },
  { ref: 'OBBCAData1', additionalProperties: false },
)

export type OBBCAData1 = Static<typeof OBBCAData1Schema>

export const OBBalanceType1CodeSchema = Type.Union(
  [
    Type.Literal('CLAV'),
    Type.Literal('CLBD'),
    Type.Literal('FWAV'),
    Type.Literal('INFO'),
    Type.Literal('ITAV'),
    Type.Literal('ITBD'),
    Type.Literal('OPAV'),
    Type.Literal('OPBD'),
    Type.Literal('PRCD'),
    Type.Literal('XPCD'),
  ],
  {
    ref: 'OBBalanceType1Code',
    description:
      'Balance type, in a coded form. <br /> For a full list of enumeration values refer to `ExternalBalanceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
    examples: ['CLAV'],
  },
)

export type OBBalanceType1Code = Static<typeof OBBalanceType1CodeSchema>

export const OBBankTransactionCodeStructure1Schema = Type.Object(
  {
    Code: Type.String({ description: 'Specifies the family within a domain.' }),
    SubCode: Type.String({
      description: 'Specifies the sub-product family within a specific family.',
    }),
  },
  {
    ref: 'OBBankTransactionCodeStructure1',
    description:
      'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
  },
)

export type OBBankTransactionCodeStructure1 = Static<typeof OBBankTransactionCodeStructure1Schema>

export const OBInternalBeneficiaryType1CodeSchema = Type.Union(
  [Type.Literal('Trusted'), Type.Literal('Ordinary')],
  {
    ref: 'OBInternalBeneficiaryType1Code',
    description: 'Specifies the Beneficiary Type.',
    examples: ['Ordinary'],
  },
)

export type OBInternalBeneficiaryType1Code = Static<typeof OBInternalBeneficiaryType1CodeSchema>

export const ReferenceSchema = Type.String({
  ref: 'Reference',
  minLength: 1,
  maxLength: 35,
  description:
    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
  examples: ['Towbar Club'],
})

export type Reference = Static<typeof ReferenceSchema>

export const OBSupplementaryData1Schema = Type.Object(
  {},
  {
    ref: 'OBSupplementaryData1',
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  },
)

export type OBSupplementaryData1 = Static<typeof OBSupplementaryData1Schema>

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
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification60 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const OBCashAccount50Schema = Type.Object(
  {
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Identification0Schema,
    Name: Type.Optional(Name0Schema),
    SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
    Proxy: Type.Optional(OBProxy1Schema),
  },
  {
    ref: 'OBCashAccount5_0',
    description: 'Provides the details to identify the beneficiary account.',
  },
)

export type OBCashAccount50 = Static<typeof OBCashAccount50Schema>

export const OBBeneficiary5Schema = Type.Object(
  {
    AccountId: Type.Optional(AccountIdSchema),
    BeneficiaryId: Type.Optional(BeneficiaryIdSchema),
    BeneficiaryType: Type.Optional(OBInternalBeneficiaryType1CodeSchema),
    Reference: Type.Optional(ReferenceSchema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    CreditorAccount: Type.Optional(OBCashAccount50Schema),
  },
  { ref: 'OBBeneficiary5', additionalProperties: false },
)

export type OBBeneficiary5 = Static<typeof OBBeneficiary5Schema>

export const OBBeneficiary5BasicSchema = Type.Object(
  {
    AccountId: Type.Optional(AccountIdSchema),
    BeneficiaryId: Type.Optional(BeneficiaryIdSchema),
    BeneficiaryType: Type.Optional(OBInternalBeneficiaryType1CodeSchema),
    Reference: Type.Optional(ReferenceSchema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
  },
  { ref: 'OBBeneficiary5Basic', additionalProperties: false },
)

export type OBBeneficiary5Basic = Static<typeof OBBeneficiary5BasicSchema>

export const OBBeneficiary5DetailSchema = Type.Object(
  {
    AccountId: Type.Optional(AccountIdSchema),
    BeneficiaryId: Type.Optional(BeneficiaryIdSchema),
    BeneficiaryType: Type.Optional(OBInternalBeneficiaryType1CodeSchema),
    Reference: Type.Optional(ReferenceSchema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    CreditorAccount: OBCashAccount50Schema,
  },
  { ref: 'OBBeneficiary5Detail', additionalProperties: false },
)

export type OBBeneficiary5Detail = Static<typeof OBBeneficiary5DetailSchema>

export const OBBranchAndFinancialInstitutionIdentification51Schema = Type.Object(
  {
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
    Identification: Identification1Schema,
    Name: Type.Optional(Name1Schema),
    PostalAddress: Type.Optional(OBPostalAddress7Schema),
    LEI: Type.Optional(LEISchema),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification5_1',
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification51 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification51Schema
>

export const OBBranchAndFinancialInstitutionIdentification61Schema = Type.Object(
  {
    SchemeName: Type.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
    Identification: Type.Optional(Identification2Schema),
    Name: Type.Optional(Name1Schema),
    LEI: Type.Optional(LEISchema),
    PostalAddress: Type.Optional(OBPostalAddress7Schema),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification6_1',
    description: 'Financial institution servicing an account for the creditor.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification61 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification61Schema
>

export const OBBranchAndFinancialInstitutionIdentification62Schema = Type.Object(
  {
    SchemeName: Type.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
    Identification: Type.Optional(Identification2Schema),
    Name: Type.Optional(Name1Schema),
    LEI: Type.Optional(LEISchema),
    PostalAddress: Type.Optional(OBPostalAddress7Schema),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification6_2',
    description: 'Financial institution servicing an account for the debtor.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification62 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification62Schema
>

export const OBCashAccount51Schema = Type.Object(
  {
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Beneficiary account identification.',
    }),
    Name: Type.Optional(Name0Schema),
    SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
    Proxy: Type.Optional(OBProxy1Schema),
  },
  {
    ref: 'OBCashAccount5_1',
    description: 'Provides the details to identify the beneficiary account.',
  },
)

export type OBCashAccount51 = Static<typeof OBCashAccount51Schema>

export const OBCashAccount60Schema = Type.Object(
  {
    SchemeName: Type.Optional(OBInternalAccountIdentification4CodeSchema),
    Identification: Type.Optional(Identification0Schema),
    Name: Type.Optional(Name0Schema),
    SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
    Proxy: Type.Optional(OBProxy1Schema),
  },
  {
    ref: 'OBCashAccount6_0',
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  },
)

export type OBCashAccount60 = Static<typeof OBCashAccount60Schema>

export const OBCashAccount61Schema = Type.Object(
  {
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Identification0Schema,
    Name: Type.Optional(Name0Schema),
    SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
    Proxy: Type.Optional(OBProxy1Schema),
  },
  {
    ref: 'OBCashAccount6_1',
    description:
      'Unambiguous identification of the account of the debtor, in the case of a credit transaction.',
  },
)

export type OBCashAccount61 = Static<typeof OBCashAccount61Schema>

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
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk.  For all enum values see `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalCategoryPurpose1Code = Static<typeof ExternalCategoryPurpose1CodeSchema>

export const OBExternalMandateClassification1CodeSchema = Type.Union(
  [Type.Literal('FIXE'), Type.Literal('USGB'), Type.Literal('VARI')],
  {
    ref: 'OBExternalMandateClassification1Code',
    description:
      'Type of mandate instruction. For a full list of values see `OBExternalClassification1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['FIXE'],
  },
)

export type OBExternalMandateClassification1Code = Static<
  typeof OBExternalMandateClassification1CodeSchema
>

export const OBCreditDebitCode0Schema = Type.Union(
  [Type.Literal('Credit'), Type.Literal('Debit')],
  {
    ref: 'OBCreditDebitCode_0',
    description:
      'Indicates whether the amount is a credit or a debit. For a full list of values see `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br />\nUsage: A zero amount is considered to be a credit amount.',
    examples: ['Credit'],
  },
)

export type OBCreditDebitCode0 = Static<typeof OBCreditDebitCode0Schema>

export const OBCreditDebitCode1Schema = Type.Union(
  [Type.Literal('Credit'), Type.Literal('Debit')],
  {
    ref: 'OBCreditDebitCode_1',
    description:
      'Indicates whether the transaction is a credit or a debit entry. <br />\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBCreditDebitCode1 = Static<typeof OBCreditDebitCode1Schema>

export const OBCreditDebitCode2Schema = Type.Union(
  [Type.Literal('Credit'), Type.Literal('Debit')],
  {
    ref: 'OBCreditDebitCode_2',
    description:
      'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['Credit'],
  },
)

export type OBCreditDebitCode2 = Static<typeof OBCreditDebitCode2Schema>

export const OBCurrencyExchange5Schema = Type.Object(
  {
    SourceCurrency: Type.String({
      pattern: '^[A-Z]{3,3}$',
      description: 'Currency from which an amount is to be converted in a currency conversion.',
    }),
    TargetCurrency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3,3}$',
        description: 'Currency into which an amount is to be converted in a currency conversion.',
      }),
    ),
    UnitCurrency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3,3}$',
        description:
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
      }),
    ),
    ExchangeRate: Type.Number({
      description:
        'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
    }),
    ContractIdentification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique identification to unambiguously identify the foreign exchange contract.',
      }),
    ),
    QuotationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time at which an exchange rate is quoted. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    ),
    InstructedAmount: Type.Optional(
      Type.Object(
        {
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        },
        {
          description:
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
        },
      ),
    ),
  },
  {
    ref: 'OBCurrencyExchange5',
    description: 'Set of elements used to provide details on the currency exchange.',
  },
)

export type OBCurrencyExchange5 = Static<typeof OBCurrencyExchange5Schema>

export const ExternalEntryStatus1CodeSchema = Type.Union(
  [
    Type.Literal('BOOK'),
    Type.Literal('FUTR'),
    Type.Literal('INFO'),
    Type.Literal('PDNG'),
    Type.Literal('RJCT'),
  ],
  {
    ref: 'ExternalEntryStatus1Code',
    description:
      'Status of a transaction entry on the books of the account servicer. <br />\nFor a full list of enumeration values refer to `ExternalEntryStatus1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type ExternalEntryStatus1Code = Static<typeof ExternalEntryStatus1CodeSchema>

export const OBInternalTransactionMutability1CodeSchema = Type.Union(
  [Type.Literal('Mutable'), Type.Literal('Immutable')],
  {
    ref: 'OBInternalTransactionMutability1Code',
    description:
      'Specifies the Mutability of the Transaction record. <br />\nFor a full list of enumeration values refer to `OBInternalTransactionMutability1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBInternalTransactionMutability1Code = Static<
  typeof OBInternalTransactionMutability1CodeSchema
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
        description:
          'Deprecated <br />High level textual error code, to help categorise the errors.',
        examples: ['400 BadRequest'],
      }),
    ),
    Message: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description: 'Deprecated <br />Brief Error message',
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

export const OBInternalAccountRole1CodeSchema = Type.String({
  ref: 'OBInternalAccountRole1Code',
  description:
    'A party’s role with respect to the related account. For a full list refer to `OBInternalAccountRole1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export type OBInternalAccountRole1Code = Static<typeof OBInternalAccountRole1CodeSchema>

export const OBInternalLegalStructureType1CodeSchema = Type.String({
  ref: 'OBInternalLegalStructureType1Code',
  description:
    'Legal standing of the party. For a full list refer to `OBInternalLegalStructureType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.Individual'],
})

export type OBInternalLegalStructureType1Code = Static<
  typeof OBInternalLegalStructureType1CodeSchema
>

export const OBInternalPartyType1CodeSchema = Type.Union(
  [Type.Literal('Delegate'), Type.Literal('Joint'), Type.Literal('Sole')],
  {
    ref: 'OBInternalPartyType1Code',
    description:
      'Party type, in a coded form. For a full list see `OBInternalPartyType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['Joint'],
  },
)

export type OBInternalPartyType1Code = Static<typeof OBInternalPartyType1CodeSchema>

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
      'For a full list of enumeration values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBExternalPurpose1Code = Static<typeof OBExternalPurpose1CodeSchema>

export const OBInternalScheduleType1CodeSchema = Type.Union(
  [Type.Literal('Arrival'), Type.Literal('Execution')],
  {
    ref: 'OBInternalScheduleType1Code',
    description:
      'Specifies the scheduled payment date type requested. For a full list of enumeration values refer to `OBInternalScheduleType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['Arrival'],
  },
)

export type OBInternalScheduleType1Code = Static<typeof OBInternalScheduleType1CodeSchema>

export const ExternalMandateStatus1CodeSchema = Type.Union(
  [Type.Literal('ACTV'), Type.Literal('CANC'), Type.Literal('EXPI'), Type.Literal('SUSP')],
  {
    ref: 'ExternalMandateStatus1Code',
    description:
      "Specifies the status of the standing order in code form. For a full list of enumeration values refer to 'ExternalMandateStatus1Code' in *ISO_External_Codeset* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
    examples: ['ACTV'],
  },
)

export type ExternalMandateStatus1Code = Static<typeof ExternalMandateStatus1CodeSchema>

export const OBInternalStatementAmountType1CodeSchema = Type.String({
  ref: 'OBInternalStatementAmountType1Code',
  description: 'Amount type, in a coded form.',
  examples: ['UK.OBIE.CreditLimit'],
})

export type OBInternalStatementAmountType1Code = Static<
  typeof OBInternalStatementAmountType1CodeSchema
>

export const OBInternalStatementBenefitType1CodeSchema = Type.String({
  ref: 'OBInternalStatementBenefitType1Code',
  description:
    'Benefit type, in a coded form. For a full list of values see `OBInternalStatementBenefitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.Cashback'],
})

export type OBInternalStatementBenefitType1Code = Static<
  typeof OBInternalStatementBenefitType1CodeSchema
>

export const OBInternalStatementDateTimeType1CodeSchema = Type.String({
  ref: 'OBInternalStatementDateTimeType1Code',
  description:
    'Date time type, in a coded form. For a full list of values see `OBInternalStatementDateTimeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.NextStatement'],
})

export type OBInternalStatementDateTimeType1Code = Static<
  typeof OBInternalStatementDateTimeType1CodeSchema
>

export const OBInternalStatementFeeFrequency1CodeSchema = Type.String({
  ref: 'OBInternalStatementFeeFrequency1Code',
  description:
    'How frequently the fee is applied to the Account. For a full list of values see `OBInternalStatementFeeFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.StatementMonthly'],
})

export type OBInternalStatementFeeFrequency1Code = Static<
  typeof OBInternalStatementFeeFrequency1CodeSchema
>

export const OBInternalStatementFeeRateType1CodeSchema = Type.String({
  ref: 'OBInternalStatementFeeRateType1Code',
  description:
    'This code indicates the specific type of fee rate (e.g., AER, EAR). For a full list of values see `OBInternalStatementFeeRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.AER'],
})

export type OBInternalStatementFeeRateType1Code = Static<
  typeof OBInternalStatementFeeRateType1CodeSchema
>

export const OBInternalStatementFeeType1CodeSchema = Type.String({
  ref: 'OBInternalStatementFeeType1Code',
  description:
    'Fee type, in a coded form. For a full list of values see `OBInternalStatementFeeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.Annual'],
})

export type OBInternalStatementFeeType1Code = Static<typeof OBInternalStatementFeeType1CodeSchema>

export const OBInternalStatementInterestFrequency1CodeSchema = Type.String({
  ref: 'OBInternalStatementInterestFrequency1Code',
  description:
    'Specifies the statement fee type requested. For a full list of values see `OBInternalStatementInterestFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.Monthly'],
})

export type OBInternalStatementInterestFrequency1Code = Static<
  typeof OBInternalStatementInterestFrequency1CodeSchema
>

export const OBInternalStatementInterestRateType1CodeSchema = Type.String({
  ref: 'OBInternalStatementInterestRateType1Code',
  description: 'This code specifies the type of interest (e.g., BOE Base Rate, Fixed Rate, Gross).',
  examples: ['UK.OBIE.FixedRate'],
})

export type OBInternalStatementInterestRateType1Code = Static<
  typeof OBInternalStatementInterestRateType1CodeSchema
>

export const OBInternalStatementInterestType1CodeSchema = Type.String({
  ref: 'OBInternalStatementInterestType1Code',
  description:
    'Interest amount type, in a coded form. For a full list of values see `OBInternalStatementInterestType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.Total'],
})

export type OBInternalStatementInterestType1Code = Static<
  typeof OBInternalStatementInterestType1CodeSchema
>

export const OBInternalStatementRateType1CodeSchema = Type.String({
  ref: 'OBInternalStatementRateType1Code',
  description:
    'Statement rate type, in a coded form. For a full list of values see `OBInternalStatementRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.AnnualCash'],
})

export type OBInternalStatementRateType1Code = Static<typeof OBInternalStatementRateType1CodeSchema>

export const OBInternalStatementType1CodeSchema = Type.Union(
  [
    Type.Literal('AccountClosure'),
    Type.Literal('AccountOpening'),
    Type.Literal('Annual'),
    Type.Literal('Interim'),
    Type.Literal('RegularPeriodic'),
  ],
  {
    ref: 'OBInternalStatementType1Code',
    description:
      'Statement type, in a coded form. For a full list of values see `OBInternalStatementType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['RegularPeriodic'],
  },
)

export type OBInternalStatementType1Code = Static<typeof OBInternalStatementType1CodeSchema>

export const OBInternalStatementValueType1CodeSchema = Type.String({
  ref: 'OBInternalStatementValueType1Code',
  description:
    'Statement value type, in a coded form. For a full list of values see `OBInternalStatementValueType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  examples: ['UK.OBIE.Credit'],
})

export type OBInternalStatementValueType1Code = Static<
  typeof OBInternalStatementValueType1CodeSchema
>

export const OBFrequencyPeriodTypeSchema = Type.Union(
  [
    Type.Literal('ADHO'),
    Type.Literal('YEAR'),
    Type.Literal('DAIL'),
    Type.Literal('INDA'),
    Type.Literal('MNTH'),
    Type.Literal('QURT'),
    Type.Literal('MIAN'),
    Type.Literal('WEEK'),
  ],
  {
    ref: 'OBFrequencyPeriodType',
    description:
      'Individual Definitions:\n ADHO - Adhoc \n YEAR - Annual\nDAIL - Daily\nINDA - Intra Day\nMNTH - Monthly\nQURT - Quarterly\nWEEK - Weekly ',
  },
)

export type OBFrequencyPeriodType = Static<typeof OBFrequencyPeriodTypeSchema>

export const OBMandateRelatedInformation1Schema = Type.Object(
  {
    MandateIdentification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
        examples: ['Golfers'],
      }),
    ),
    Classification: Type.Optional(OBExternalMandateClassification1CodeSchema),
    CategoryPurposeCode: Type.Optional(ExternalCategoryPurpose1CodeSchema),
    FirstPaymentDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date on which the first payment for a recurrent credit transfer will be made.',
        examples: ['2024-04-25T12:46:49.425Z'],
      }),
    ),
    RecurringPaymentDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        examples: ['2024-04-25T12:46:49.425Z'],
      }),
    ),
    FinalPaymentDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date on which the final payment for a recurrent credit transfer will be made.',
        examples: ['2024-04-25T12:46:49.425Z'],
      }),
    ),
    Frequency: OBFrequency6Schema,
    Reason: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'Reason for the setup of the credit transfer mandate.',
        examples: ['To pay monthly membership'],
      }),
    ),
  },
  {
    ref: 'OBMandateRelatedInformation1',
    description:
      'Provides further details of the mandate signed between the creditor and the debtor.',
  },
)

export type OBMandateRelatedInformation1 = Static<typeof OBMandateRelatedInformation1Schema>

export const OBMerchantDetails1Schema = Type.Object(
  {
    MerchantName: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 350,
        description: 'Name by which the merchant is known.',
      }),
    ),
    MerchantCategoryCode: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 4,
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
  },
  {
    ref: 'OBMerchantDetails1',
    description: 'Details of the merchant involved in the transaction.',
  },
)

export type OBMerchantDetails1 = Static<typeof OBMerchantDetails1Schema>

export const OBPCAData1Schema = Type.Object(
  {
    ProductDetails: Type.Optional(
      Type.Object(
        {
          Segment: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('Basic'),
                  Type.Literal('BenefitAndReward'),
                  Type.Literal('CreditInterest'),
                  Type.Literal('Cashback'),
                  Type.Literal('General'),
                  Type.Literal('Graduate'),
                  Type.Literal('Other'),
                  Type.Literal('Overdraft'),
                  Type.Literal('Packaged'),
                  Type.Literal('Premium'),
                  Type.Literal('Reward'),
                  Type.Literal('Student'),
                  Type.Literal('YoungAdult'),
                  Type.Literal('Youth'),
                ],
                {
                  description:
                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
                },
              ),
              {
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
              },
            ),
          ),
          MonthlyMaximumCharge: Type.Optional(
            Type.String({
              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
              description:
                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
            }),
          ),
          Notes: Type.Optional(
            Type.Array(
              Type.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { description: 'Optional additional notes to supplement the Core product details' },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    CreditInterest: Type.Optional(
      Type.Object(
        {
          TierBandSet: Type.Array(
            Type.Object(
              {
                TierBandMethod: Type.Union([Type.Literal('Tiered'), Type.Literal('Whole')], {
                  description:
                    'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
                }),
                CalculationMethod: Type.Optional(
                  Type.Union([Type.Literal('Compound'), Type.Literal('SimpleInterest')], {
                    description: 'Methods of calculating interest',
                  }),
                ),
                Destination: Type.Optional(
                  Type.Union([Type.Literal('PayAway'), Type.Literal('SelfCredit')], {
                    description:
                      'Describes whether accrued interest is payable only to the PCA or to another bank account',
                  }),
                ),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the Tier Band Set details',
                    },
                  ),
                ),
                TierBand: Type.Array(
                  Type.Object(
                    {
                      Identification: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 35,
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a PCA.',
                        }),
                      ),
                      TierValueMinimum: Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'Minimum deposit value for which the credit interest tier applies.',
                      }),
                      TierValueMaximum: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Maximum deposit value for which the credit interest tier applies.',
                        }),
                      ),
                      CalculationFrequency: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('PerAcademicTerm'),
                            Type.Literal('Daily'),
                            Type.Literal('HalfYearly'),
                            Type.Literal('Monthly'),
                            Type.Literal('Other'),
                            Type.Literal('Quarterly'),
                            Type.Literal('PerStatementDate'),
                            Type.Literal('Weekly'),
                            Type.Literal('Yearly'),
                          ],
                          {
                            description: 'How often is credit interest calculated for the account.',
                          },
                        ),
                      ),
                      ApplicationFrequency: Type.Union(
                        [
                          Type.Literal('PerAcademicTerm'),
                          Type.Literal('Daily'),
                          Type.Literal('HalfYearly'),
                          Type.Literal('Monthly'),
                          Type.Literal('Other'),
                          Type.Literal('Quarterly'),
                          Type.Literal('PerStatementDate'),
                          Type.Literal('Weekly'),
                          Type.Literal('Yearly'),
                        ],
                        {
                          description:
                            "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                        },
                      ),
                      DepositInterestAppliedCoverage: Type.Optional(
                        Type.Union([Type.Literal('Tiered'), Type.Literal('Whole')], {
                          description: 'Amount on which Interest applied.',
                        }),
                      ),
                      FixedVariableInterestRateType: Type.Union(
                        [Type.Literal('Fixed'), Type.Literal('Variable')],
                        { description: 'Type of interest rate, Fixed or Variable' },
                      ),
                      AER: Type.String({
                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                      }),
                      BankInterestRateType: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('LinkedBaseRate'),
                            Type.Literal('Gross'),
                            Type.Literal('Net'),
                            Type.Literal('Other'),
                          ],
                          {
                            description:
                              'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                          },
                        ),
                      ),
                      BankInterestRate: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description: 'Bank Interest for the PCA product',
                        }),
                      ),
                      Notes: Type.Optional(
                        Type.Array(
                          Type.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          },
                        ),
                      ),
                      OtherBankInterestType: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherApplicationFrequency: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherCalculationFrequency: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          },
                        ),
                      ),
                    },
                    { description: 'Tier Band Details' },
                  ),
                  { minItems: 1, description: 'Tier Band Details' },
                ),
              },
              {
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              },
            ),
            {
              minItems: 1,
              description: 'The group of tiers or bands for which credit interest can be applied.',
            },
          ),
        },
        {
          additionalProperties: false,
          description: 'Details about the interest that may be payable to the PCA account holders',
        },
      ),
    ),
    Overdraft: Type.Optional(
      Type.Object(
        {
          Notes: Type.Optional(
            Type.Array(
              Type.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { description: 'Associated Notes about the overdraft rates' },
            ),
          ),
          OverdraftTierBandSet: Type.Array(
            Type.Object(
              {
                TierBandMethod: Type.Union(
                  [Type.Literal('Tiered'), Type.Literal('Whole'), Type.Literal('Banded')],
                  {
                    description:
                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  },
                ),
                OverdraftType: Type.Optional(
                  Type.Union(
                    [Type.Literal('Committed'), Type.Literal('OnDemand'), Type.Literal('Other')],
                    {
                      description:
                        "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                    },
                  ),
                ),
                Identification: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 35,
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  }),
                ),
                AuthorisedIndicator: Type.Optional(
                  Type.Boolean({
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  }),
                ),
                BufferAmount: Type.Optional(
                  Type.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  }),
                ),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                    },
                  ),
                ),
                OverdraftTierBand: Type.Array(
                  Type.Object(
                    {
                      Identification: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 35,
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                        }),
                      ),
                      TierValueMin: Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description: 'Minimum value of Overdraft Tier/Band',
                      }),
                      TierValueMax: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description: 'Maximum value of Overdraft Tier/Band',
                        }),
                      ),
                      OverdraftInterestChargingCoverage: Type.Optional(
                        Type.Union([Type.Literal('Tiered'), Type.Literal('Whole')], {
                          description: 'Interest charged on whole amount or tiered/banded',
                        }),
                      ),
                      BankGuaranteedIndicator: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                        }),
                      ),
                      EAR: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                        }),
                      ),
                      RepresentativeAPR: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                        }),
                      ),
                      Notes: Type.Optional(
                        Type.Array(
                          Type.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          },
                        ),
                      ),
                      OverdraftFeesCharges: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              OverdraftFeeChargeCap: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      FeeType: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('ArrangedOverdraft'),
                                            Type.Literal('EmergencyBorrowing'),
                                            Type.Literal('BorrowingItem'),
                                            Type.Literal('OverdraftRenewal'),
                                            Type.Literal('AnnualReview'),
                                            Type.Literal('OverdraftSetup'),
                                            Type.Literal('Surcharge'),
                                            Type.Literal('TempOverdraft'),
                                            Type.Literal('UnauthorisedBorrowing'),
                                            Type.Literal('UnauthorisedPaidTrans'),
                                            Type.Literal('Other'),
                                            Type.Literal('UnauthorisedUnpaidTrans'),
                                          ],
                                          { description: 'Overdraft fee type' },
                                        ),
                                        {
                                          minItems: 1,
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      OverdraftControlIndicator: Type.Optional(
                                        Type.Boolean({
                                          description:
                                            'Specifies for the overdraft control feature/benefit',
                                        }),
                                      ),
                                      MinMaxType: Type.Union(
                                        [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                        {
                                          description:
                                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                        },
                                      ),
                                      FeeCapOccurrence: Type.Optional(
                                        Type.Number({
                                          description:
                                            'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                        }),
                                      ),
                                      FeeCapAmount: Type.Optional(
                                        Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      CappingPeriod: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('AcademicTerm'),
                                            Type.Literal('Day'),
                                            Type.Literal('Half Year'),
                                            Type.Literal('Month'),
                                            Type.Literal('Quarter'),
                                            Type.Literal('Week'),
                                            Type.Literal('Year'),
                                          ],
                                          {
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          },
                                        ),
                                      ),
                                      Notes: Type.Optional(
                                        Type.Array(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(
                                                Type.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Name: Type.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                description: 'Long name associated with the code',
                                              }),
                                              Description: Type.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                          {
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                    },
                                  ),
                                  {
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeDetail: Type.Array(
                                Type.Object(
                                  {
                                    FeeType: Type.Union(
                                      [
                                        Type.Literal('ArrangedOverdraft'),
                                        Type.Literal('EmergencyBorrowing'),
                                        Type.Literal('BorrowingItem'),
                                        Type.Literal('OverdraftRenewal'),
                                        Type.Literal('AnnualReview'),
                                        Type.Literal('OverdraftSetup'),
                                        Type.Literal('Surcharge'),
                                        Type.Literal('TempOverdraft'),
                                        Type.Literal('UnauthorisedBorrowing'),
                                        Type.Literal('UnauthorisedPaidTrans'),
                                        Type.Literal('Other'),
                                        Type.Literal('UnauthorisedUnpaidTrans'),
                                      ],
                                      { description: 'Overdraft fee type' },
                                    ),
                                    OverdraftControlIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      }),
                                    ),
                                    IncrementalBorrowingAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                      }),
                                    ),
                                    FeeAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      }),
                                    ),
                                    FeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    FeeRateType: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('LinkedBaseRate'),
                                          Type.Literal('Gross'),
                                          Type.Literal('Net'),
                                          Type.Literal('Other'),
                                        ],
                                        {
                                          description:
                                            'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                        },
                                      ),
                                    ),
                                    ApplicationFrequency: Type.Union(
                                      [
                                        Type.Literal('AccountClosing'),
                                        Type.Literal('AccountOpening'),
                                        Type.Literal('AcademicTerm'),
                                        Type.Literal('ChargingPeriod'),
                                        Type.Literal('Daily'),
                                        Type.Literal('PerItem'),
                                        Type.Literal('Monthly'),
                                        Type.Literal('OnAccountAnniversary'),
                                        Type.Literal('Other'),
                                        Type.Literal('PerHour'),
                                        Type.Literal('PerOccurrence'),
                                        Type.Literal('PerSheet'),
                                        Type.Literal('PerTransaction'),
                                        Type.Literal('PerTransactionAmount'),
                                        Type.Literal('PerTransactionPercentage'),
                                        Type.Literal('Quarterly'),
                                        Type.Literal('SixMonthly'),
                                        Type.Literal('StatementMonthly'),
                                        Type.Literal('Weekly'),
                                        Type.Literal('Yearly'),
                                      ],
                                      {
                                        description:
                                          'Frequency at which the overdraft charge is applied to the account',
                                      },
                                    ),
                                    CalculationFrequency: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('AccountClosing'),
                                          Type.Literal('AccountOpening'),
                                          Type.Literal('AcademicTerm'),
                                          Type.Literal('ChargingPeriod'),
                                          Type.Literal('Daily'),
                                          Type.Literal('PerItem'),
                                          Type.Literal('Monthly'),
                                          Type.Literal('OnAccountAnniversary'),
                                          Type.Literal('Other'),
                                          Type.Literal('PerHour'),
                                          Type.Literal('PerOccurrence'),
                                          Type.Literal('PerSheet'),
                                          Type.Literal('PerTransaction'),
                                          Type.Literal('PerTransactionAmount'),
                                          Type.Literal('PerTransactionPercentage'),
                                          Type.Literal('Quarterly'),
                                          Type.Literal('SixMonthly'),
                                          Type.Literal('StatementMonthly'),
                                          Type.Literal('Weekly'),
                                          Type.Literal('Yearly'),
                                        ],
                                        {
                                          description:
                                            'How often is the overdraft fee/charge calculated for the account.',
                                        },
                                      ),
                                    ),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          description:
                                            'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other Fee type which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherFeeRateType: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other fee rate type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherApplicationFrequency: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other application frequencies that are not available in the standard code list',
                                        },
                                      ),
                                    ),
                                    OtherCalculationFrequency: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other calculation frequency which is not available in the standard code set.',
                                        },
                                      ),
                                    ),
                                    OverdraftFeeChargeCap: Type.Optional(
                                      Type.Object(
                                        {
                                          FeeType: Type.Array(
                                            Type.Union(
                                              [
                                                Type.Literal('ArrangedOverdraft'),
                                                Type.Literal('EmergencyBorrowing'),
                                                Type.Literal('BorrowingItem'),
                                                Type.Literal('OverdraftRenewal'),
                                                Type.Literal('AnnualReview'),
                                                Type.Literal('OverdraftSetup'),
                                                Type.Literal('Surcharge'),
                                                Type.Literal('TempOverdraft'),
                                                Type.Literal('UnauthorisedBorrowing'),
                                                Type.Literal('UnauthorisedPaidTrans'),
                                                Type.Literal('Other'),
                                                Type.Literal('UnauthorisedUnpaidTrans'),
                                              ],
                                              { description: 'Overdraft fee type' },
                                            ),
                                            {
                                              minItems: 1,
                                              description: 'Fee/charge type which is being capped',
                                            },
                                          ),
                                          OverdraftControlIndicator: Type.Optional(
                                            Type.Boolean({
                                              description:
                                                'Specifies for the overdraft control feature/benefit',
                                            }),
                                          ),
                                          MinMaxType: Type.Union(
                                            [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                            {
                                              description:
                                                'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                            },
                                          ),
                                          FeeCapOccurrence: Type.Optional(
                                            Type.Number({
                                              description:
                                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                            }),
                                          ),
                                          FeeCapAmount: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description: 'Cap amount charged for a fee/charge',
                                            }),
                                          ),
                                          CappingPeriod: Type.Optional(
                                            Type.Union(
                                              [
                                                Type.Literal('AcademicTerm'),
                                                Type.Literal('Day'),
                                                Type.Literal('Half Year'),
                                                Type.Literal('Month'),
                                                Type.Literal('Quarter'),
                                                Type.Literal('Week'),
                                                Type.Literal('Year'),
                                              ],
                                              {
                                                description:
                                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                              },
                                            ),
                                          ),
                                          Notes: Type.Optional(
                                            Type.Array(
                                              Type.String({
                                                minLength: 1,
                                                maxLength: 2000,
                                                description: 'maxLength 2000 text',
                                              }),
                                              {
                                                description:
                                                  'Notes related to Overdraft fee charge cap',
                                              },
                                            ),
                                          ),
                                          OtherFeeType: Type.Optional(
                                            Type.Array(
                                              Type.Object(
                                                {
                                                  Code: Type.Optional(
                                                    Type.String({
                                                      pattern: '^\\w{0,4}$',
                                                      minLength: 0,
                                                      maxLength: 4,
                                                      description:
                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                    }),
                                                  ),
                                                  Name: Type.String({
                                                    minLength: 1,
                                                    maxLength: 70,
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                                  Description: Type.String({
                                                    minLength: 1,
                                                    maxLength: 350,
                                                    description:
                                                      'Description to describe the purpose of the code',
                                                  }),
                                                },
                                                {
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                },
                                              ),
                                              {
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              },
                                            ),
                                          ),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Details about the fees/charges' },
                                ),
                                { minItems: 1, description: 'Details about the fees/charges' },
                              ),
                            },
                            { description: 'Overdraft fees and charges' },
                          ),
                          { description: 'Overdraft fees and charges' },
                        ),
                      ),
                    },
                    { description: 'Provides overdraft details for a specific tier or band' },
                  ),
                  {
                    minItems: 1,
                    description: 'Provides overdraft details for a specific tier or band',
                  },
                ),
                OverdraftFeesCharges: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        OverdraftFeeChargeCap: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                FeeType: Type.Array(
                                  Type.Union(
                                    [
                                      Type.Literal('ArrangedOverdraft'),
                                      Type.Literal('EmergencyBorrowing'),
                                      Type.Literal('BorrowingItem'),
                                      Type.Literal('OverdraftRenewal'),
                                      Type.Literal('AnnualReview'),
                                      Type.Literal('OverdraftSetup'),
                                      Type.Literal('Surcharge'),
                                      Type.Literal('TempOverdraft'),
                                      Type.Literal('UnauthorisedBorrowing'),
                                      Type.Literal('UnauthorisedPaidTrans'),
                                      Type.Literal('Other'),
                                      Type.Literal('UnauthorisedUnpaidTrans'),
                                    ],
                                    { description: 'Overdraft fee type' },
                                  ),
                                  {
                                    minItems: 1,
                                    description: 'Fee/charge type which is being capped',
                                  },
                                ),
                                OverdraftControlIndicator: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Specifies for the overdraft control feature/benefit',
                                  }),
                                ),
                                MinMaxType: Type.Union(
                                  [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                  {
                                    description:
                                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                  },
                                ),
                                FeeCapOccurrence: Type.Optional(
                                  Type.Number({
                                    description:
                                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                  }),
                                ),
                                FeeCapAmount: Type.Optional(
                                  Type.String({
                                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                    description: 'Cap amount charged for a fee/charge',
                                  }),
                                ),
                                CappingPeriod: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('AcademicTerm'),
                                      Type.Literal('Day'),
                                      Type.Literal('Half Year'),
                                      Type.Literal('Month'),
                                      Type.Literal('Quarter'),
                                      Type.Literal('Week'),
                                      Type.Literal('Year'),
                                    ],
                                    {
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                    },
                                  ),
                                ),
                                Notes: Type.Optional(
                                  Type.Array(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 2000,
                                      description: 'maxLength 2000 text',
                                    }),
                                    { description: 'Notes related to Overdraft fee charge cap' },
                                  ),
                                ),
                                OtherFeeType: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        Code: Type.Optional(
                                          Type.String({
                                            pattern: '^\\w{0,4}$',
                                            minLength: 0,
                                            maxLength: 4,
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Name: Type.String({
                                          minLength: 1,
                                          maxLength: 70,
                                          description: 'Long name associated with the code',
                                        }),
                                        Description: Type.String({
                                          minLength: 1,
                                          maxLength: 350,
                                          description:
                                            'Description to describe the purpose of the code',
                                        }),
                                      },
                                      {
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      },
                                    ),
                                    {
                                      description:
                                        'Other fee type code which is not available in the standard code set',
                                    },
                                  ),
                                ),
                              },
                              {
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                              },
                            ),
                            {
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge',
                            },
                          ),
                        ),
                        OverdraftFeeChargeDetail: Type.Array(
                          Type.Object(
                            {
                              FeeType: Type.Union(
                                [
                                  Type.Literal('ArrangedOverdraft'),
                                  Type.Literal('EmergencyBorrowing'),
                                  Type.Literal('BorrowingItem'),
                                  Type.Literal('OverdraftRenewal'),
                                  Type.Literal('AnnualReview'),
                                  Type.Literal('OverdraftSetup'),
                                  Type.Literal('Surcharge'),
                                  Type.Literal('TempOverdraft'),
                                  Type.Literal('UnauthorisedBorrowing'),
                                  Type.Literal('UnauthorisedPaidTrans'),
                                  Type.Literal('Other'),
                                  Type.Literal('UnauthorisedUnpaidTrans'),
                                ],
                                { description: 'Overdraft fee type' },
                              ),
                              OverdraftControlIndicator: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Specifies for the overdraft control feature/benefit',
                                }),
                              ),
                              IncrementalBorrowingAmount: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                }),
                              ),
                              FeeAmount: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                }),
                              ),
                              FeeRate: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              FeeRateType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('LinkedBaseRate'),
                                    Type.Literal('Gross'),
                                    Type.Literal('Net'),
                                    Type.Literal('Other'),
                                  ],
                                  {
                                    description:
                                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  },
                                ),
                              ),
                              ApplicationFrequency: Type.Union(
                                [
                                  Type.Literal('AccountClosing'),
                                  Type.Literal('AccountOpening'),
                                  Type.Literal('AcademicTerm'),
                                  Type.Literal('ChargingPeriod'),
                                  Type.Literal('Daily'),
                                  Type.Literal('PerItem'),
                                  Type.Literal('Monthly'),
                                  Type.Literal('OnAccountAnniversary'),
                                  Type.Literal('Other'),
                                  Type.Literal('PerHour'),
                                  Type.Literal('PerOccurrence'),
                                  Type.Literal('PerSheet'),
                                  Type.Literal('PerTransaction'),
                                  Type.Literal('PerTransactionAmount'),
                                  Type.Literal('PerTransactionPercentage'),
                                  Type.Literal('Quarterly'),
                                  Type.Literal('SixMonthly'),
                                  Type.Literal('StatementMonthly'),
                                  Type.Literal('Weekly'),
                                  Type.Literal('Yearly'),
                                ],
                                {
                                  description:
                                    'Frequency at which the overdraft charge is applied to the account',
                                },
                              ),
                              CalculationFrequency: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('AccountClosing'),
                                    Type.Literal('AccountOpening'),
                                    Type.Literal('AcademicTerm'),
                                    Type.Literal('ChargingPeriod'),
                                    Type.Literal('Daily'),
                                    Type.Literal('PerItem'),
                                    Type.Literal('Monthly'),
                                    Type.Literal('OnAccountAnniversary'),
                                    Type.Literal('Other'),
                                    Type.Literal('PerHour'),
                                    Type.Literal('PerOccurrence'),
                                    Type.Literal('PerSheet'),
                                    Type.Literal('PerTransaction'),
                                    Type.Literal('PerTransactionAmount'),
                                    Type.Literal('PerTransactionPercentage'),
                                    Type.Literal('Quarterly'),
                                    Type.Literal('SixMonthly'),
                                    Type.Literal('StatementMonthly'),
                                    Type.Literal('Weekly'),
                                    Type.Literal('Yearly'),
                                  ],
                                  {
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                  },
                                ),
                              ),
                              Notes: Type.Optional(
                                Type.Array(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 2000,
                                    description: 'maxLength 2000 text',
                                  }),
                                  {
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  },
                                ),
                              ),
                              OtherFeeType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherFeeRateType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherApplicationFrequency: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  },
                                ),
                              ),
                              OtherCalculationFrequency: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeCap: Type.Optional(
                                Type.Object(
                                  {
                                    FeeType: Type.Array(
                                      Type.Union(
                                        [
                                          Type.Literal('ArrangedOverdraft'),
                                          Type.Literal('EmergencyBorrowing'),
                                          Type.Literal('BorrowingItem'),
                                          Type.Literal('OverdraftRenewal'),
                                          Type.Literal('AnnualReview'),
                                          Type.Literal('OverdraftSetup'),
                                          Type.Literal('Surcharge'),
                                          Type.Literal('TempOverdraft'),
                                          Type.Literal('UnauthorisedBorrowing'),
                                          Type.Literal('UnauthorisedPaidTrans'),
                                          Type.Literal('Other'),
                                          Type.Literal('UnauthorisedUnpaidTrans'),
                                        ],
                                        { description: 'Overdraft fee type' },
                                      ),
                                      {
                                        minItems: 1,
                                        description: 'Fee/charge type which is being capped',
                                      },
                                    ),
                                    OverdraftControlIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      }),
                                    ),
                                    MinMaxType: Type.Union(
                                      [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                      {
                                        description:
                                          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                      },
                                    ),
                                    FeeCapOccurrence: Type.Optional(
                                      Type.Number({
                                        description:
                                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                      }),
                                    ),
                                    FeeCapAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description: 'Cap amount charged for a fee/charge',
                                      }),
                                    ),
                                    CappingPeriod: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('AcademicTerm'),
                                          Type.Literal('Day'),
                                          Type.Literal('Half Year'),
                                          Type.Literal('Month'),
                                          Type.Literal('Quarter'),
                                          Type.Literal('Week'),
                                          Type.Literal('Year'),
                                        ],
                                        {
                                          description:
                                            'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                        },
                                      ),
                                    ),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          description: 'Notes related to Overdraft fee charge cap',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            Code: Type.Optional(
                                              Type.String({
                                                pattern: '^\\w{0,4}$',
                                                minLength: 0,
                                                maxLength: 4,
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              }),
                                            ),
                                            Name: Type.String({
                                              minLength: 1,
                                              maxLength: 70,
                                              description: 'Long name associated with the code',
                                            }),
                                            Description: Type.String({
                                              minLength: 1,
                                              maxLength: 350,
                                              description:
                                                'Description to describe the purpose of the code',
                                            }),
                                          },
                                          {
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                        {
                                          description:
                                            'Other fee type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  },
                                ),
                              ),
                            },
                            { description: 'Details about the fees/charges' },
                          ),
                          { minItems: 1, description: 'Details about the fees/charges' },
                        ),
                      },
                      { description: 'Overdraft fees and charges details' },
                    ),
                    { description: 'Overdraft fees and charges details' },
                  ),
                ),
              },
              { description: 'Tier band set details' },
            ),
            { minItems: 1, description: 'Tier band set details' },
          ),
        },
        {
          additionalProperties: false,
          description: 'Details about Overdraft rates, fees & charges',
        },
      ),
    ),
    OtherFeesCharges: Type.Optional(
      Type.Object(
        {
          FeeChargeDetail: Type.Array(
            Type.Object(
              {
                FeeCategory: Type.Union([Type.Literal('Other'), Type.Literal('Servicing')], {
                  description: 'Categorisation of fees and charges into standard categories.',
                }),
                FeeType: Type.Union(
                  [
                    Type.Literal('ServiceCAccountFee'),
                    Type.Literal('ServiceCAccountFeeMonthly'),
                    Type.Literal('ServiceCOther'),
                    Type.Literal('Other'),
                  ],
                  { description: 'Fee/Charge Type' },
                ),
                FeeAmount: Type.Optional(
                  Type.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    description:
                      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  }),
                ),
                FeeRate: Type.Optional(
                  Type.String({
                    pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                    description:
                      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                  }),
                ),
                FeeRateType: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('LinkedBaseRate'),
                      Type.Literal('Gross'),
                      Type.Literal('Net'),
                      Type.Literal('Other'),
                    ],
                    {
                      description:
                        'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    },
                  ),
                ),
                ApplicationFrequency: Type.Union(
                  [
                    Type.Literal('AccountClosing'),
                    Type.Literal('AccountOpening'),
                    Type.Literal('AcademicTerm'),
                    Type.Literal('ChargingPeriod'),
                    Type.Literal('Daily'),
                    Type.Literal('PerItem'),
                    Type.Literal('Monthly'),
                    Type.Literal('OnAccountAnniversary'),
                    Type.Literal('Other'),
                    Type.Literal('PerHour'),
                    Type.Literal('PerOccurrence'),
                    Type.Literal('PerSheet'),
                    Type.Literal('PerTransaction'),
                    Type.Literal('PerTransactionAmount'),
                    Type.Literal('PerTransactionPercentage'),
                    Type.Literal('Quarterly'),
                    Type.Literal('SixMonthly'),
                    Type.Literal('StatementMonthly'),
                    Type.Literal('Weekly'),
                    Type.Literal('Yearly'),
                  ],
                  { description: 'How frequently the fee/charge is applied to the account' },
                ),
                CalculationFrequency: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('AccountClosing'),
                      Type.Literal('AccountOpening'),
                      Type.Literal('AcademicTerm'),
                      Type.Literal('ChargingPeriod'),
                      Type.Literal('Daily'),
                      Type.Literal('PerItem'),
                      Type.Literal('Monthly'),
                      Type.Literal('OnAccountAnniversary'),
                      Type.Literal('Other'),
                      Type.Literal('PerHour'),
                      Type.Literal('PerOccurrence'),
                      Type.Literal('PerSheet'),
                      Type.Literal('PerTransaction'),
                      Type.Literal('PerTransactionAmount'),
                      Type.Literal('PerTransactionPercentage'),
                      Type.Literal('Quarterly'),
                      Type.Literal('SixMonthly'),
                      Type.Literal('StatementMonthly'),
                      Type.Literal('Weekly'),
                      Type.Literal('Yearly'),
                    ],
                    { description: 'How frequently the fee/charge is calculated' },
                  ),
                ),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the fee/charge details.',
                    },
                  ),
                ),
                OtherFeeCategoryType: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
                OtherFeeType: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      FeeCategory: Type.Union([Type.Literal('Other'), Type.Literal('Servicing')], {
                        description: 'Categorisation of fees and charges into standard categories.',
                      }),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Other Fee/charge type which is not available in the standard code set',
                    },
                  ),
                ),
                OtherFeeRateType: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Other fee rate type which is not available in the standard code set',
                    },
                  ),
                ),
                OtherApplicationFrequency: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Other application frequencies not covered in the standard code list',
                    },
                  ),
                ),
                OtherCalculationFrequency: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Other calculation frequency which is not available in standard code set.',
                    },
                  ),
                ),
                FeeChargeCap: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        FeeType: Type.Array(
                          Type.Union(
                            [
                              Type.Literal('ServiceCAccountFee'),
                              Type.Literal('ServiceCAccountFeeMonthly'),
                              Type.Literal('ServiceCOther'),
                              Type.Literal('Other'),
                            ],
                            { description: 'Fee/charge type which is being capped' },
                          ),
                          { minItems: 1, description: 'Fee/charge type which is being capped' },
                        ),
                        MinMaxType: Type.Union([Type.Literal('Minimum'), Type.Literal('Maximum')], {
                          description:
                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                        }),
                        FeeCapOccurrence: Type.Optional(
                          Type.Number({
                            description:
                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                          }),
                        ),
                        FeeCapAmount: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                          }),
                        ),
                        CappingPeriod: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('AcademicTerm'),
                              Type.Literal('Day'),
                              Type.Literal('Half Year'),
                              Type.Literal('Month'),
                              Type.Literal('Quarter'),
                              Type.Literal('Week'),
                              Type.Literal('Year'),
                            ],
                            {
                              description:
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                            },
                          ),
                        ),
                        Notes: Type.Optional(
                          Type.Array(
                            Type.String({
                              minLength: 1,
                              maxLength: 2000,
                              description: 'maxLength 2000 text',
                            }),
                            {
                              description: 'Free text for adding  extra details for fee charge cap',
                            },
                          ),
                        ),
                        OtherFeeType: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                Code: Type.Optional(
                                  Type.String({
                                    pattern: '^\\w{0,4}$',
                                    minLength: 0,
                                    maxLength: 4,
                                    description:
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                  }),
                                ),
                                Name: Type.String({
                                  minLength: 1,
                                  maxLength: 70,
                                  description: 'Long name associated with the code',
                                }),
                                Description: Type.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'Description to describe the purpose of the code',
                                }),
                              },
                              {
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              },
                            ),
                            {
                              description:
                                'Other fee type code which is not available in the standard code set',
                            },
                          ),
                        ),
                      },
                      {
                        description:
                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      },
                    ),
                    {
                      description:
                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                    },
                  ),
                ),
                FeeApplicableRange: Type.Optional(
                  Type.Object(
                    {
                      MinimumAmount: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                        }),
                      ),
                      MaximumAmount: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                        }),
                      ),
                      MinimumRate: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                        }),
                      ),
                      MaximumRate: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'Range or amounts or rates for which the fee/charge applies',
                    },
                  ),
                ),
              },
              { description: 'Other fees/charges details' },
            ),
            { minItems: 1, description: 'Other fees/charges details' },
          ),
          FeeChargeCap: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  FeeType: Type.Array(
                    Type.Union(
                      [
                        Type.Literal('ServiceCAccountFee'),
                        Type.Literal('ServiceCAccountFeeMonthly'),
                        Type.Literal('ServiceCOther'),
                        Type.Literal('Other'),
                      ],
                      { description: 'Fee/charge type which is being capped' },
                    ),
                    { minItems: 1, description: 'Fee/charge type which is being capped' },
                  ),
                  MinMaxType: Type.Union([Type.Literal('Minimum'), Type.Literal('Maximum')], {
                    description:
                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                  }),
                  FeeCapOccurrence: Type.Optional(
                    Type.Number({
                      description:
                        'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                    }),
                  ),
                  FeeCapAmount: Type.Optional(
                    Type.String({
                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                      description:
                        'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                    }),
                  ),
                  CappingPeriod: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('AcademicTerm'),
                        Type.Literal('Day'),
                        Type.Literal('Half Year'),
                        Type.Literal('Month'),
                        Type.Literal('Quarter'),
                        Type.Literal('Week'),
                        Type.Literal('Year'),
                      ],
                      {
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                      },
                    ),
                  ),
                  Notes: Type.Optional(
                    Type.Array(
                      Type.String({
                        minLength: 1,
                        maxLength: 2000,
                        description: 'maxLength 2000 text',
                      }),
                      { description: 'Free text for adding  extra details for fee charge cap' },
                    ),
                  ),
                  OtherFeeType: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          Code: Type.Optional(
                            Type.String({
                              pattern: '^\\w{0,4}$',
                              minLength: 0,
                              maxLength: 4,
                              description:
                                'The four letter Mnemonic used within an XML file to identify a code',
                            }),
                          ),
                          Name: Type.String({
                            minLength: 1,
                            maxLength: 70,
                            description: 'Long name associated with the code',
                          }),
                          Description: Type.String({
                            minLength: 1,
                            maxLength: 350,
                            description: 'Description to describe the purpose of the code',
                          }),
                        },
                        {
                          description:
                            'Other fee type code which is not available in the standard code set',
                        },
                      ),
                      {
                        description:
                          'Other fee type code which is not available in the standard code set',
                      },
                    ),
                  ),
                },
                {
                  description:
                    'Details about any caps (maximum charges) that apply to a particular fee/charge',
                },
              ),
              {
                description:
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
              },
            ),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
        },
      ),
    ),
  },
  { ref: 'OBPCAData1', additionalProperties: false },
)

export type OBPCAData1 = Static<typeof OBPCAData1Schema>

export const PartyIdSchema = Type.String({
  ref: 'PartyId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
  examples: ['PXSIF023'],
})

export type PartyId = Static<typeof PartyIdSchema>

export const PartyNumberSchema = Type.String({
  ref: 'PartyNumber',
  minLength: 1,
  maxLength: 35,
  description: 'Number assigned by an agent to identify its customer.',
  examples: ['20202002'],
})

export type PartyNumber = Static<typeof PartyNumberSchema>

export const PhoneNumber0Schema = Type.String({
  ref: 'PhoneNumber_0',
  pattern: '\\+[0-9]{1,3}-[0-9()+\\-]{1,30}',
  description:
    'Collection of information that identifies a phone number, as defined by telecom services.',
  examples: ['+44-2079460000'],
})

export type PhoneNumber0 = Static<typeof PhoneNumber0Schema>

export const PhoneNumber1Schema = Type.String({
  ref: 'PhoneNumber_1',
  pattern: '\\+[0-9]{1,3}-[0-9()+\\-]{1,30}',
  description:
    'Collection of information that identifies a mobile phone number, as defined by telecom services.',
  examples: ['+44-7700900000'],
})

export type PhoneNumber1 = Static<typeof PhoneNumber1Schema>

export const OBPartyRelationships1Schema = Type.Object(
  {
    Account: Type.Optional(
      Type.Object(
        {
          Related: Type.String({
            format: 'uri',
            description: 'Absolute URI to the related resource.',
            examples: ['https://api.alphabank.com/open-banking/v4.0/aisp/accounts/89019'],
          }),
          Id: Type.String({
            minLength: 1,
            maxLength: 40,
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
            examples: ['89019'],
          }),
        },
        { description: 'Relationship to the Account resource.' },
      ),
    ),
  },
  { ref: 'OBPartyRelationships1', description: "The Party's relationships with other resources." },
)

export type OBPartyRelationships1 = Static<typeof OBPartyRelationships1Schema>

export const OBParty2Schema = Type.Object(
  {
    PartyId: PartyIdSchema,
    PartyNumber: Type.Optional(PartyNumberSchema),
    PartyType: Type.Optional(OBInternalPartyType1CodeSchema),
    Name: Type.Optional(Name3Schema),
    FullLegalName: Type.Optional(FullLegalNameSchema),
    LegalStructure: Type.Optional(OBInternalLegalStructureType1CodeSchema),
    LEI: Type.Optional(LEISchema),
    BeneficialOwnership: Type.Optional(
      Type.Boolean({
        description: "A flag to indicate a party's beneficial ownership of the related account",
      }),
    ),
    AccountRole: Type.Optional(OBInternalAccountRole1CodeSchema),
    EmailAddress: Type.Optional(EmailAddressSchema),
    Phone: Type.Optional(PhoneNumber0Schema),
    Mobile: Type.Optional(PhoneNumber1Schema),
    Relationships: Type.Optional(OBPartyRelationships1Schema),
    Address: Type.Optional(Type.Array(OBPostalAddress7Schema)),
  },
  { ref: 'OBParty2', additionalProperties: false },
)

export type OBParty2 = Static<typeof OBParty2Schema>

export const OBRate10Schema = Type.Number({
  ref: 'OBRate1_0',
  description:
    'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
  examples: [0.05],
})

export type OBRate10 = Static<typeof OBRate10Schema>

export const OBRate11Schema = Type.Number({
  ref: 'OBRate1_1',
  description:
    'Rate for Statement Interest (where it is applicable in terms of a rate rather than an amount)',
  examples: [0.05],
})

export type OBRate11 = Static<typeof OBRate11Schema>

export const OBReadAccount6Schema = Type.Object(
  {
    Data: Type.Object({ Account: Type.Optional(Type.Array(OBAccount6Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadAccount6', additionalProperties: false },
)

export type OBReadAccount6 = Static<typeof OBReadAccount6Schema>

export const OBReadBalance1Schema = Type.Object(
  {
    Data: Type.Object({
      Balance: Type.Array(
        Type.Object(
          {
            AccountId: AccountIdSchema,
            CreditDebitIndicator: OBCreditDebitCode2Schema,
            Type: OBBalanceType1CodeSchema,
            DateTime: Type.String({
              format: 'date-time',
              description:
                'Indicates the date (and time) of the balance. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Amount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
                SubType: Type.Optional(
                  Type.Union([Type.Literal('BCUR'), Type.Literal('LCUR')], {
                    description:
                      'Balance sub type, in a coded form. Default if not specified is BCUR of the account',
                    default: 'BCUR',
                  }),
                ),
              },
              { description: 'Amount of money of the cash balance.' },
            ),
            CreditLine: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    Included: Type.Boolean({
                      description:
                        'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
                    }),
                    Type: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('Available'),
                          Type.Literal('Credit'),
                          Type.Literal('Emergency'),
                          Type.Literal('Pre-Agreed'),
                          Type.Literal('Temporary'),
                        ],
                        {
                          description:
                            'Limit type, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalLimitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                        },
                      ),
                    ),
                    Amount: Type.Optional(
                      Type.Object(
                        {
                          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                          Currency: ActiveOrHistoricCurrencyCode1Schema,
                        },
                        { description: 'Amount of money of the credit line.' },
                      ),
                    ),
                  },
                  { description: 'Set of elements used to provide details on the credit line.' },
                ),
              ),
            ),
            LocalAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: Type.Optional(
                    Type.Union([Type.Literal('BCUR'), Type.Literal('LCUR')], {
                      description:
                        'Balance sub type, in a coded form. Default if not specified is LCUR of the account',
                      default: 'LCUR',
                    }),
                  ),
                },
                {
                  description:
                    'Optional component providing the equivalent of Amount in local currency. Default is Local Currency (LCUR) if not specified',
                },
              ),
            ),
          },
          { description: 'Set of elements used to define the balance details.' },
        ),
        { minItems: 1 },
      ),
      TotalValue: Type.Optional(
        Type.Object(
          {
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          },
          { description: 'Combined sum of all Amounts in the accounts base currency' },
        ),
      ),
    }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadBalance1', additionalProperties: false },
)

export type OBReadBalance1 = Static<typeof OBReadBalance1Schema>

export const OBReadBeneficiary5Schema = Type.Object(
  {
    Data: Type.Object({ Beneficiary: Type.Optional(Type.Array(OBBeneficiary5Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadBeneficiary5' },
)

export type OBReadBeneficiary5 = Static<typeof OBReadBeneficiary5Schema>

export const OBRisk2Schema = Type.Object(
  {},
  {
    ref: 'OBRisk2',
    additionalProperties: false,
    description:
      'The Risk section is sent by the initiating party to the ASPSP. <br />\nIt is used to specify additional details for risk scoring for Account Info.',
  },
)

export type OBRisk2 = Static<typeof OBRisk2Schema>

export const OBReadConsent1Schema = Type.Object(
  {
    Data: Type.Object({
      Permissions: Type.Array(
        Type.Union(
          [
            Type.Literal('ReadAccountsBasic'),
            Type.Literal('ReadAccountsDetail'),
            Type.Literal('ReadBalances'),
            Type.Literal('ReadBeneficiariesBasic'),
            Type.Literal('ReadBeneficiariesDetail'),
            Type.Literal('ReadDirectDebits'),
            Type.Literal('ReadOffers'),
            Type.Literal('ReadPAN'),
            Type.Literal('ReadParty'),
            Type.Literal('ReadPartyPSU'),
            Type.Literal('ReadProducts'),
            Type.Literal('ReadScheduledPaymentsBasic'),
            Type.Literal('ReadScheduledPaymentsDetail'),
            Type.Literal('ReadStandingOrdersBasic'),
            Type.Literal('ReadStandingOrdersDetail'),
            Type.Literal('ReadStatementsBasic'),
            Type.Literal('ReadStatementsDetail'),
            Type.Literal('ReadTransactionsBasic'),
            Type.Literal('ReadTransactionsCredits'),
            Type.Literal('ReadTransactionsDebits'),
            Type.Literal('ReadTransactionsDetail'),
          ],
          {
            description:
              'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
          },
        ),
        { minItems: 1 },
      ),
      ExpirationDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionFromDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionToDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
    Risk: OBRisk2Schema,
  },
  { ref: 'OBReadConsent1' },
)

export type OBReadConsent1 = Static<typeof OBReadConsent1Schema>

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
    description: 'Specifies the status of consent resource in code form.',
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
          'Specifies the status reason in a code form. \n For a full description see `OBExternalStatusReason1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        examples: ['U004'],
      }),
    ),
    StatusReasonDescription: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description: 'Description supporting the StatusReasonCode.',
        examples: ['Permissions field is missing'],
      }),
    ),
    Path: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Recommended but optional reference to JSON path if relevant to the StatusReasonCode.',
        examples: ['Data.Permissions'],
      }),
    ),
  },
  { ref: 'OBStatusReason' },
)

export type OBStatusReason = Static<typeof OBStatusReasonSchema>

export const OBReadConsentResponse1Schema = Type.Object(
  {
    Data: Type.Object({
      ConsentId: Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned to identify the account access consent resource.',
      }),
      CreationDateTime: CreationDateTimeSchema,
      Status: OBInternalConsentStatus1CodeSchema,
      StatusReason: Type.Optional(
        Type.Array(OBStatusReasonSchema, { description: 'Specifies the status reason.' }),
      ),
      StatusUpdateDateTime: StatusUpdateDateTimeSchema,
      Permissions: Type.Array(
        Type.Union(
          [
            Type.Literal('ReadAccountsBasic'),
            Type.Literal('ReadAccountsDetail'),
            Type.Literal('ReadBalances'),
            Type.Literal('ReadBeneficiariesBasic'),
            Type.Literal('ReadBeneficiariesDetail'),
            Type.Literal('ReadDirectDebits'),
            Type.Literal('ReadOffers'),
            Type.Literal('ReadPAN'),
            Type.Literal('ReadParty'),
            Type.Literal('ReadPartyPSU'),
            Type.Literal('ReadProducts'),
            Type.Literal('ReadScheduledPaymentsBasic'),
            Type.Literal('ReadScheduledPaymentsDetail'),
            Type.Literal('ReadStandingOrdersBasic'),
            Type.Literal('ReadStandingOrdersDetail'),
            Type.Literal('ReadStatementsBasic'),
            Type.Literal('ReadStatementsDetail'),
            Type.Literal('ReadTransactionsBasic'),
            Type.Literal('ReadTransactionsCredits'),
            Type.Literal('ReadTransactionsDebits'),
            Type.Literal('ReadTransactionsDetail'),
          ],
          {
            description:
              'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
          },
        ),
        { minItems: 1 },
      ),
      ExpirationDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionFromDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionToDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
    Risk: OBRisk2Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadConsentResponse1', additionalProperties: false },
)

export type OBReadConsentResponse1 = Static<typeof OBReadConsentResponse1Schema>

export const StatementIdSchema = Type.String({
  ref: 'StatementId',
  minLength: 1,
  maxLength: 40,
  description:
    'Unique identifier for the statement resource within a servicing institution. This identifier is both unique and immutable.',
  examples: ['8sfhke-sifhkeuf-97813'],
})

export type StatementId = Static<typeof StatementIdSchema>

export const StatementReferenceSchema = Type.String({
  ref: 'StatementReference',
  minLength: 1,
  maxLength: 35,
  description:
    'Unique reference for the statement. This reference may be optionally populated if available.',
  examples: ['002'],
})

export type StatementReference = Static<typeof StatementReferenceSchema>

export const StartDateTimeSchema = Type.String({
  ref: 'StartDateTime',
  format: 'date-time',
  description:
    'Date and time at which the statement period starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  examples: ['2017-07-12T00:00:00+00:00'],
})

export type StartDateTime = Static<typeof StartDateTimeSchema>

export const RateSchema = Type.String({
  ref: 'Rate',
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  maxLength: 40,
  description: 'Rate associated with the statement rate type.',
  examples: ['0.224'],
})

export type Rate = Static<typeof RateSchema>

export const ValueSchema = Type.String({
  ref: 'Value',
  minLength: 1,
  maxLength: 40,
  description: 'Value associated with the statement value type.',
})

export type Value = Static<typeof ValueSchema>

export const OBStatement2Schema = Type.Object(
  {
    AccountId: AccountIdSchema,
    StatementId: Type.Optional(StatementIdSchema),
    StatementReference: Type.Optional(StatementReferenceSchema),
    Type: OBInternalStatementType1CodeSchema,
    StartDateTime: StartDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    CreationDateTime: CreationDateTimeSchema,
    StatementDescription: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
          examples: ['August 2017 Statement'],
        }),
      ),
    ),
    StatementBenefit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Type: OBInternalStatementBenefitType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
          },
          {
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementFee: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Description: Type.Optional(Description1Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementFeeType1CodeSchema,
            Rate: Type.Optional(OBRate10Schema),
            RateType: Type.Optional(OBInternalStatementFeeRateType1CodeSchema),
            Frequency: Type.Optional(OBInternalStatementFeeFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementInterest: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Description: Type.Optional(Description2Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementInterestType1CodeSchema,
            Rate: Type.Optional(OBRate11Schema),
            RateType: Type.Optional(OBInternalStatementInterestRateType1CodeSchema),
            Frequency: Type.Optional(OBInternalStatementInterestFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementAmount: Type.Optional(
      Type.Array(
        Type.Object(
          {
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementAmountType1CodeSchema,
            Amount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
                SubType: Type.Optional(
                  Type.Union([Type.Literal('BCUR'), Type.Literal('LCUR')], {
                    description:
                      'The amount in the domestic or base accounting currency. Default is Base Currency (BCUR) if not specified',
                    default: 'BCUR',
                  }),
                ),
              },
              { description: 'Amount of money of the cash balance.' },
            ),
            LocalAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: Type.Optional(
                    Type.Union([Type.Literal('BCUR'), Type.Literal('LCUR')], {
                      description:
                        'The amount in the local market currency for which the asset is held. Default is Local Currency (LCUR) if not specified',
                      default: 'LCUR',
                    }),
                  ),
                },
                {
                  description:
                    'Optional component providing the equivalent of Amount in local currency.',
                },
              ),
            ),
          },
          {
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: Type.Optional(
      Type.Array(
        Type.Object(
          { DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: Type.Optional(
      Type.Array(
        Type.Object(
          { Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementValue: Type.Optional(
      Type.Array(
        Type.Object(
          { Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    TotalValue: Type.Optional(
      Type.Object(
        {
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        },
        { description: 'Combined sum of all Amounts in the accounts base currency' },
      ),
    ),
  },
  {
    ref: 'OBStatement2',
    additionalProperties: false,
    description: 'Provides further details on a statement resource.',
  },
)

export type OBStatement2 = Static<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = Type.Object(
  { Statement: Type.Optional(Type.Array(OBStatement2Schema)) },
  { ref: 'OBReadDataStatement2', additionalProperties: false },
)

export type OBReadDataStatement2 = Static<typeof OBReadDataStatement2Schema>

export const TransactionIdSchema = Type.String({
  ref: 'TransactionId',
  minLength: 1,
  maxLength: 210,
  description:
    'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
})

export type TransactionId = Static<typeof TransactionIdSchema>

export const TransactionReferenceSchema = Type.String({
  ref: 'TransactionReference',
  minLength: 1,
  maxLength: 210,
  description:
    'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
})

export type TransactionReference = Static<typeof TransactionReferenceSchema>

export const ValueDateTimeSchema = Type.String({
  ref: 'ValueDateTime',
  format: 'date-time',
  description:
    'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ValueDateTime = Static<typeof ValueDateTimeSchema>

export const TransactionInformationSchema = Type.String({
  ref: 'TransactionInformation',
  minLength: 1,
  maxLength: 500,
  description:
    'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
})

export type TransactionInformation = Static<typeof TransactionInformationSchema>

export const ProprietaryBankTransactionCodeStructure1Schema = Type.Object(
  {
    Code: Type.String({
      minLength: 1,
      maxLength: 35,
      description: 'Proprietary bank transaction code to identify the underlying transaction.',
    }),
    Issuer: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      }),
    ),
  },
  {
    ref: 'ProprietaryBankTransactionCodeStructure1',
    additionalProperties: false,
    description: 'Set of elements to fully identify a proprietary bank transaction code.',
  },
)

export type ProprietaryBankTransactionCodeStructure1 = Static<
  typeof ProprietaryBankTransactionCodeStructure1Schema
>

export const OBExtendedProprietaryBankTransactionCodeSchema = Type.Object(
  {
    Code: Type.String({
      minLength: 1,
      maxLength: 35,
      description: 'Proprietary bank transaction code to identify the underlying transaction.',
    }),
    Issuer: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      }),
    ),
    Description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description: 'Description of the code and its usage on the ASPSP channel',
      }),
    ),
  },
  {
    ref: 'OBExtendedProprietaryBankTransactionCode',
    description:
      'Additional proprietary bank transaction codes used by the ASPSP for the underlying transaction',
  },
)

export type OBExtendedProprietaryBankTransactionCode = Static<
  typeof OBExtendedProprietaryBankTransactionCodeSchema
>

export const OBTransactionCashBalanceSchema = Type.Object(
  {
    CreditDebitIndicator: OBCreditDebitCode2Schema,
    Type: OBBalanceType1CodeSchema,
    Amount: Type.Object(
      {
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      },
      {
        description:
          'Amount of money of the cash balance after a transaction entry is applied to the account..',
      },
    ),
  },
  {
    ref: 'OBTransactionCashBalance',
    additionalProperties: false,
    description:
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  },
)

export type OBTransactionCashBalance = Static<typeof OBTransactionCashBalanceSchema>

export const OBTransactionCardInstrument1Schema = Type.Object(
  {
    CardSchemeName: Type.Union(
      [
        Type.Literal('AmericanExpress'),
        Type.Literal('Diners'),
        Type.Literal('Discover'),
        Type.Literal('MasterCard'),
        Type.Literal('VISA'),
      ],
      {
        description:
          'Name of the card scheme. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      },
    ),
    AuthorisationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ConsumerDevice'),
          Type.Literal('Contactless'),
          Type.Literal('None'),
          Type.Literal('PIN'),
        ],
        {
          description:
            'The card authorisation type. <br />\nFor a full list of enumeration values refer to `OBInternalCardAuthorisationType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        },
      ),
    ),
    Name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 70,
        description: 'Name of the cardholder using the card instrument.',
      }),
    ),
    Identification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 34,
        description:
          'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
      }),
    ),
  },
  {
    ref: 'OBTransactionCardInstrument1',
    additionalProperties: false,
    description:
      'Set of elements to describe the card instrument used in the transaction. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export type OBTransactionCardInstrument1 = Static<typeof OBTransactionCardInstrument1Schema>

export const OBTransaction6Schema = Type.Object(
  {
    AccountId: AccountIdSchema,
    TransactionId: Type.Optional(TransactionIdSchema),
    TransactionReference: Type.Optional(TransactionReferenceSchema),
    StatementReference: Type.Optional(Type.Array(StatementReferenceSchema)),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    Status: ExternalEntryStatus1CodeSchema,
    TransactionMutability: Type.Optional(OBInternalTransactionMutability1CodeSchema),
    BookingDateTime: BookingDateTimeSchema,
    ValueDateTime: Type.Optional(ValueDateTimeSchema),
    TransactionInformation: Type.Optional(TransactionInformationSchema),
    AddressLine: Type.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    ChargeAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CurrencyExchange: Type.Optional(OBCurrencyExchange5Schema),
    BankTransactionCode: Type.Optional(OBBankTransactionCodeStructure1Schema),
    ProprietaryBankTransactionCode: Type.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    ExtendedProprietaryBankTransactionCodes: Type.Optional(
      Type.Array(OBExtendedProprietaryBankTransactionCodeSchema),
    ),
    Balance: Type.Optional(OBTransactionCashBalanceSchema),
    MerchantDetails: Type.Optional(OBMerchantDetails1Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification61Schema),
    CreditorAccount: Type.Optional(OBCashAccount60Schema),
    DebtorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification62Schema),
    DebtorAccount: Type.Optional(OBCashAccount61Schema),
    CardInstrument: Type.Optional(OBTransactionCardInstrument1Schema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    CategoryPurposeCode: Type.Optional(ExternalCategoryPurpose1CodeSchema),
    PaymentPurposeCode: Type.Optional(OBExternalPurpose1CodeSchema),
    UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
    UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
    IntermediaryAgent1: Type.Optional(OBIntermediaryAgentSchema),
    IntermediaryAgent2: Type.Optional(OBIntermediaryAgentSchema),
    IntermediaryAgent3: Type.Optional(OBIntermediaryAgentSchema),
  },
  {
    ref: 'OBTransaction6',
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export type OBTransaction6 = Static<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = Type.Object(
  { Transaction: Type.Optional(Type.Array(OBTransaction6Schema)) },
  { ref: 'OBReadDataTransaction6', additionalProperties: false },
)

export type OBReadDataTransaction6 = Static<typeof OBReadDataTransaction6Schema>

export const PreviousPaymentDateTimeSchema = Type.String({
  ref: 'PreviousPaymentDateTime',
  format: 'date-time',
  description:
    'Date of most recent direct debit collection. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type PreviousPaymentDateTime = Static<typeof PreviousPaymentDateTimeSchema>

export const OBReadDirectDebit2Schema = Type.Object(
  {
    Data: Type.Object({
      DirectDebit: Type.Optional(
        Type.Array(
          Type.Object(
            {
              AccountId: AccountIdSchema,
              DirectDebitId: Type.Optional(DirectDebitIdSchema),
              DirectDebitStatusCode: Type.Optional(ExternalMandateStatus1CodeSchema),
              MandateRelatedInformation: Type.Optional(OBMandateRelatedInformation1Schema),
              Name: Name2Schema,
              PreviousPaymentDateTime: Type.Optional(PreviousPaymentDateTimeSchema),
              PreviousPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount0Schema),
            },
            { description: 'Account to or from which a cash entry is made.' },
          ),
        ),
      ),
    }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadDirectDebit2', additionalProperties: false },
)

export type OBReadDirectDebit2 = Static<typeof OBReadDirectDebit2Schema>

export const OBReadOffer1Schema = Type.Object(
  {
    Data: Type.Object({
      Offer: Type.Optional(
        Type.Array(
          Type.Object({
            AccountId: AccountIdSchema,
            OfferId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 40,
                description:
                  'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
                examples: ['Offer1'],
              }),
            ),
            OfferType: Type.Optional(
              Type.Union(
                [
                  Type.Literal('BalanceTransfer'),
                  Type.Literal('LimitIncrease'),
                  Type.Literal('MoneyTransfer'),
                  Type.Literal('Other'),
                  Type.Literal('PromotionalRate'),
                ],
                {
                  description:
                    'Offer type, in a coded form. For a full list of values refer to `OBExternalOfferType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                  examples: ['LimitIncrease'],
                },
              ),
            ),
            Description: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 500,
                description: 'Further details of the offer.',
                examples: ['Credit limit increase for the account up to £10000.00'],
              }),
            ),
            StartDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'Date and time at which the offer starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                examples: ['2024-05-29T00:00:00Z'],
              }),
            ),
            EndDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'Date and time at which the offer ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                examples: ['2024-06-29T00:00:00Z'],
              }),
            ),
            Rate: Type.Optional(
              Type.String({
                pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                description: 'Rate associated with the offer type.',
                examples: ['100.00'],
              }),
            ),
            Value: Type.Optional(
              Type.Integer({
                description: 'Value associated with the offer type.',
                examples: [10],
              }),
            ),
            Term: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 500,
                description: 'Further details of the term of the offer.',
                examples: ['Starting first of the month and ending at the end of year'],
              }),
            ),
            URL: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 256,
                description:
                  'URL (Uniform Resource Locator) where documentation on the offer can be found',
                examples: ['http://modelbank.com/offer/offer1'],
              }),
            ),
            Amount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                },
                { description: 'Amount of money associated with the offer type.' },
              ),
            ),
            Fee: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                },
                { description: 'Fee associated with the offer type.' },
              ),
            ),
          }),
        ),
      ),
    }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadOffer1', additionalProperties: false },
)

export type OBReadOffer1 = Static<typeof OBReadOffer1Schema>

export const OBReadParty2Schema = Type.Object(
  {
    Data: Type.Object({ Party: Type.Optional(OBParty2Schema) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadParty2', additionalProperties: false },
)

export type OBReadParty2 = Static<typeof OBReadParty2Schema>

export const OBReadParty3Schema = Type.Object(
  {
    Data: Type.Object({ Party: Type.Optional(Type.Array(OBParty2Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadParty3', additionalProperties: false },
)

export type OBReadParty3 = Static<typeof OBReadParty3Schema>

export const OBCodeMnemonicSchema = Type.String({
  ref: 'OB_CodeMnemonic',
  pattern: '^\\w{0,4}$',
  description: 'The four letter Mnemonic used within an XML file to identify a code',
})

export type OBCodeMnemonic = Static<typeof OBCodeMnemonicSchema>

export const OBOtherCodeType10Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  { ref: 'OB_OtherCodeType1_0', additionalProperties: false },
)

export type OBOtherCodeType10 = Static<typeof OBOtherCodeType10Schema>

export const OBInterestCalculationMethod1CodeSchema = Type.Union(
  [Type.Literal('ITCO'), Type.Literal('ITOT'), Type.Literal('ITSI')],
  { ref: 'OB_InterestCalculationMethod1Code', description: 'Methods of calculating interest' },
)

export type OBInterestCalculationMethod1Code = Static<typeof OBInterestCalculationMethod1CodeSchema>

export const OBInterestFixedVariableType1CodeSchema = Type.Union(
  [Type.Literal('INFI'), Type.Literal('INVA')],
  {
    ref: 'OB_InterestFixedVariableType1Code',
    description: 'Type of interest rate, Fixed or Variable',
  },
)

export type OBInterestFixedVariableType1Code = Static<typeof OBInterestFixedVariableType1CodeSchema>

export const OBOtherCodeType11Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    ref: 'OB_OtherCodeType1_1',
    additionalProperties: false,
    description: 'Other application frequencies that are not available in the standard code list',
  },
)

export type OBOtherCodeType11 = Static<typeof OBOtherCodeType11Schema>

export const OBOtherCodeType12Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    ref: 'OB_OtherCodeType1_2',
    additionalProperties: false,
    description: 'Other calculation frequency which is not available in the standard code set.',
  },
)

export type OBOtherCodeType12 = Static<typeof OBOtherCodeType12Schema>

export const OBMinMaxType1CodeSchema = Type.Union([Type.Literal('FMMN'), Type.Literal('FMMX')], {
  ref: 'OB_MinMaxType1Code',
  description: 'Min Max type',
})

export type OBMinMaxType1Code = Static<typeof OBMinMaxType1CodeSchema>

export const OBAmount10Schema = Type.String({
  ref: 'OB_Amount1_0',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description: 'Cap amount charged for a fee/charge',
})

export type OBAmount10 = Static<typeof OBAmount10Schema>

export const OBPeriod1CodeSchema = Type.Union(
  [
    Type.Literal('PACT'),
    Type.Literal('PDAY'),
    Type.Literal('PHYR'),
    Type.Literal('PMTH'),
    Type.Literal('PQTR'),
    Type.Literal('PWEK'),
    Type.Literal('PYER'),
  ],
  {
    ref: 'OB_Period1Code',
    description: 'Period e.g. day, week, month etc. for which the fee/charge is capped',
  },
)

export type OBPeriod1Code = Static<typeof OBPeriod1CodeSchema>

export const OBOverdraftFeeType1CodeSchema = Type.Union(
  [
    Type.Literal('FBAO'),
    Type.Literal('FBAR'),
    Type.Literal('FBEB'),
    Type.Literal('FBIT'),
    Type.Literal('FBOR'),
    Type.Literal('FBOS'),
    Type.Literal('FBSC'),
    Type.Literal('FBTO'),
    Type.Literal('FBUB'),
    Type.Literal('FBUT'),
    Type.Literal('FTOT'),
    Type.Literal('FTUT'),
  ],
  { ref: 'OB_OverdraftFeeType1Code', description: 'Overdraft fee type' },
)

export type OBOverdraftFeeType1Code = Static<typeof OBOverdraftFeeType1CodeSchema>

export const OBAmount11Schema = Type.String({
  ref: 'OB_Amount1_1',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
})

export type OBAmount11 = Static<typeof OBAmount11Schema>

export const OBAmount12Schema = Type.String({
  ref: 'OB_Amount1_2',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export type OBAmount12 = Static<typeof OBAmount12Schema>

export const OBRate102Schema = Type.String({
  ref: 'OB_Rate1_0',
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
})

export type OBRate102 = Static<typeof OBRate102Schema>

export const OBInterestRateType1Code0Schema = Type.Union(
  [
    Type.Literal('INBB'),
    Type.Literal('INFR'),
    Type.Literal('INGR'),
    Type.Literal('INLR'),
    Type.Literal('INNE'),
    Type.Literal('INOT'),
  ],
  {
    ref: 'OB_InterestRateType1Code_0',
    description:
      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
  },
)

export type OBInterestRateType1Code0 = Static<typeof OBInterestRateType1Code0Schema>

export const OBFeeFrequency1Code0Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  {
    ref: 'OB_FeeFrequency1Code_0',
    description: 'Frequency at which the overdraft charge is applied to the account',
  },
)

export type OBFeeFrequency1Code0 = Static<typeof OBFeeFrequency1Code0Schema>

export const OBFeeFrequency1Code1Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  {
    ref: 'OB_FeeFrequency1Code_1',
    description: 'How often is the overdraft fee/charge calculated for the account.',
  },
)

export type OBFeeFrequency1Code1 = Static<typeof OBFeeFrequency1Code1Schema>

export const OBOtherCodeType13Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    ref: 'OB_OtherCodeType1_3',
    additionalProperties: false,
    description: 'Other Fee type which is not available in the standard code set',
  },
)

export type OBOtherCodeType13 = Static<typeof OBOtherCodeType13Schema>

export const OBOtherCodeType14Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    ref: 'OB_OtherCodeType1_4',
    additionalProperties: false,
    description: 'Other fee rate type code which is not available in the standard code set',
  },
)

export type OBOtherCodeType14 = Static<typeof OBOtherCodeType14Schema>

export const OBFeeType1CodeSchema = Type.Union(
  [
    Type.Literal('FEPF'),
    Type.Literal('FTOT'),
    Type.Literal('FYAF'),
    Type.Literal('FYAM'),
    Type.Literal('FYAQ'),
    Type.Literal('FYCP'),
    Type.Literal('FYDB'),
    Type.Literal('FYMI'),
    Type.Literal('FYXX'),
  ],
  { ref: 'OB_FeeType1Code', description: 'Fee/Charge Type' },
)

export type OBFeeType1Code = Static<typeof OBFeeType1CodeSchema>

export const OBAmount13Schema = Type.String({
  ref: 'OB_Amount1_3',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export type OBAmount13 = Static<typeof OBAmount13Schema>

export const OBRate112Schema = Type.String({
  ref: 'OB_Rate1_1',
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
})

export type OBRate112 = Static<typeof OBRate112Schema>

export const OBInterestRateType1Code1Schema = Type.Union(
  [
    Type.Literal('INBB'),
    Type.Literal('INFR'),
    Type.Literal('INGR'),
    Type.Literal('INLR'),
    Type.Literal('INNE'),
    Type.Literal('INOT'),
  ],
  {
    ref: 'OB_InterestRateType1Code_1',
    description:
      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
  },
)

export type OBInterestRateType1Code1 = Static<typeof OBInterestRateType1Code1Schema>

export const OBFeeFrequency1Code2Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  {
    ref: 'OB_FeeFrequency1Code_2',
    description: 'How frequently the fee/charge is applied to the account',
  },
)

export type OBFeeFrequency1Code2 = Static<typeof OBFeeFrequency1Code2Schema>

export const OBFeeFrequency1Code3Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  { ref: 'OB_FeeFrequency1Code_3', description: 'How frequently the fee/charge is calculated' },
)

export type OBFeeFrequency1Code3 = Static<typeof OBFeeFrequency1Code3Schema>

export const OBFeeCategory1CodeSchema = Type.Union(
  [Type.Literal('FCOT'), Type.Literal('FCRE'), Type.Literal('FCSV')],
  {
    ref: 'OB_FeeCategory1Code',
    description: 'Categorisation of fees and charges into standard categories.',
  },
)

export type OBFeeCategory1Code = Static<typeof OBFeeCategory1CodeSchema>

export const OBOtherFeeChargeDetailTypeSchema = Type.Object(
  {
    Code: Type.Optional(OBCodeMnemonicSchema),
    FeeCategory: OBFeeCategory1CodeSchema,
    Name: Name4Schema,
    Description: Description3Schema,
  },
  {
    ref: 'OB_OtherFeeChargeDetailType',
    additionalProperties: false,
    description: 'Other Fee/charge type which is not available in the standard code set',
  },
)

export type OBOtherFeeChargeDetailType = Static<typeof OBOtherFeeChargeDetailTypeSchema>

export const OBOtherCodeType15Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    ref: 'OB_OtherCodeType1_5',
    additionalProperties: false,
    description: 'Other fee rate type which is not in the standard rate type list',
  },
)

export type OBOtherCodeType15 = Static<typeof OBOtherCodeType15Schema>

export const OBOtherCodeType16Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    ref: 'OB_OtherCodeType1_6',
    additionalProperties: false,
    description: 'Other application frequencies not covered in the standard code list',
  },
)

export type OBOtherCodeType16 = Static<typeof OBOtherCodeType16Schema>

export const OBOtherCodeType17Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    ref: 'OB_OtherCodeType1_7',
    additionalProperties: false,
    description: 'Other calculation frequency which is not available in standard code set.',
  },
)

export type OBOtherCodeType17 = Static<typeof OBOtherCodeType17Schema>

export const OBAmount14Schema = Type.String({
  ref: 'OB_Amount1_4',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export type OBAmount14 = Static<typeof OBAmount14Schema>

export const OBFeeFrequency1Code4Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  {
    ref: 'OB_FeeFrequency1Code_4',
    description: 'Period e.g. day, week, month etc. for which the fee/charge is capped',
  },
)

export type OBFeeFrequency1Code4 = Static<typeof OBFeeFrequency1Code4Schema>

export const OBOtherCodeType18Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    ref: 'OB_OtherCodeType1_8',
    additionalProperties: false,
    description: 'Other fee rate type which is not available in the standard code set',
  },
)

export type OBOtherCodeType18 = Static<typeof OBOtherCodeType18Schema>

export const OBReadProduct2Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Product: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ProductName: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
                    examples: ['321 Product'],
                  }),
                ),
                ProductId: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 40,
                    description:
                      'Identifier within the parent organisation for the product. Must be unique in the organisation',
                    examples: ['51B'],
                  }),
                ),
                AccountId: AccountIdSchema,
                SecondaryProductId: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 70,
                    description:
                      'Any secondary Identification which supports Product Identifier to uniquely identify the current account banking products.',
                    examples: ['CA78'],
                  }),
                ),
                ProductType: Type.Union(
                  [
                    Type.Literal('BusinessCurrentAccount'),
                    Type.Literal('CommercialCreditCard'),
                    Type.Literal('Other'),
                    Type.Literal('PersonalCurrentAccount'),
                    Type.Literal('SMELoan'),
                  ],
                  {
                    description:
                      'Descriptive code for the product category.  For a full list refer to `OBInternalProductType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br /><br /> If ProductType - "Other" is chosen, the object OtherProductType must be populated with name, and description.',
                    examples: ['PersonalCurrentAccount'],
                  },
                ),
                MarketingStateId: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 35,
                    description:
                      'Unique and unambiguous identification of a Product Marketing State.',
                    examples: ['22878123'],
                  }),
                ),
                OtherProductType: Type.Optional(
                  Type.Object(
                    {
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Name of "Other" product type.',
                        examples: ['e-Wallet'],
                      }),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description of "Other" product type',
                        examples: ['Virtual wallet'],
                      }),
                      ProductDetails: Type.Optional(
                        Type.Object({
                          Segment: Type.Optional(
                            Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('GEAS'),
                                  Type.Literal('GEBA'),
                                  Type.Literal('GEBR'),
                                  Type.Literal('GEBU'),
                                  Type.Literal('GECI'),
                                  Type.Literal('GECS'),
                                  Type.Literal('GEFB'),
                                  Type.Literal('GEFG'),
                                  Type.Literal('GEG'),
                                  Type.Literal('GEGR'),
                                  Type.Literal('GEGS'),
                                  Type.Literal('GEOT'),
                                  Type.Literal('GEOV'),
                                  Type.Literal('GEPA'),
                                  Type.Literal('GEPR'),
                                  Type.Literal('GERE'),
                                  Type.Literal('GEST'),
                                  Type.Literal('GEYA'),
                                  Type.Literal('GEYO'),
                                  Type.Literal('PSCA'),
                                  Type.Literal('PSES'),
                                  Type.Literal('PSNC'),
                                  Type.Literal('PSNP'),
                                  Type.Literal('PSRG'),
                                  Type.Literal('PSSS'),
                                  Type.Literal('PSST'),
                                  Type.Literal('PSSW'),
                                ],
                                {
                                  description:
                                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                                },
                              ),
                            ),
                          ),
                          FeeFreeLength: Type.Optional(
                            Type.Integer({
                              description: 'The length/duration of the fee free period',
                            }),
                          ),
                          FeeFreeLengthPeriod: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('PACT'),
                                Type.Literal('PDAY'),
                                Type.Literal('PHYR'),
                                Type.Literal('PMTH'),
                                Type.Literal('PQTR'),
                                Type.Literal('PWEK'),
                                Type.Literal('PYER'),
                              ],
                              {
                                description:
                                  'The unit of period (days, weeks, months etc.) of the promotional length',
                              },
                            ),
                          ),
                          MonthlyMaximumCharge: Type.Optional(
                            Type.String({
                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                              description:
                                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
                            }),
                          ),
                          Notes: Type.Optional(
                            Type.Array(
                              Type.String({
                                minLength: 1,
                                maxLength: 2000,
                                description:
                                  'Optional additional notes to supplement the Core product details',
                              }),
                            ),
                          ),
                          OtherSegment: Type.Optional(OBOtherCodeType10Schema),
                        }),
                      ),
                      CreditInterest: Type.Optional(
                        Type.Object(
                          {
                            TierBandSet: Type.Array(
                              Type.Object(
                                {
                                  TierBandMethod: Type.Union(
                                    [
                                      Type.Literal('INBA'),
                                      Type.Literal('INTI'),
                                      Type.Literal('INWH'),
                                    ],
                                    {
                                      description:
                                        "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                                    },
                                  ),
                                  CalculationMethod: Type.Optional(
                                    OBInterestCalculationMethod1CodeSchema,
                                  ),
                                  Destination: Type.Union(
                                    [
                                      Type.Literal('INOT'),
                                      Type.Literal('INPA'),
                                      Type.Literal('INSC'),
                                    ],
                                    {
                                      description:
                                        'Describes whether accrued interest is payable only to the BCA or to another bank account',
                                    },
                                  ),
                                  Notes: Type.Optional(
                                    Type.Array(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OtherCalculationMethod: Type.Optional(OBOtherCodeType10Schema),
                                  OtherDestination: Type.Optional(OBOtherCodeType10Schema),
                                  TierBand: Type.Array(
                                    Type.Object(
                                      {
                                        Identification: Type.Optional(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for the Product.',
                                          }),
                                        ),
                                        TierValueMinimum: Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'Minimum deposit value for which the credit interest tier applies.',
                                        }),
                                        TierValueMaximum: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Maximum deposit value for which the credit interest tier applies.',
                                          }),
                                        ),
                                        CalculationFrequency: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('FQAT'),
                                              Type.Literal('FQDY'),
                                              Type.Literal('FQHY'),
                                              Type.Literal('FQMY'),
                                              Type.Literal('FQOT'),
                                              Type.Literal('FQQY'),
                                              Type.Literal('FQSD'),
                                              Type.Literal('FQWY'),
                                              Type.Literal('FQYY'),
                                            ],
                                            {
                                              description:
                                                'How often is credit interest calculated for the account.',
                                            },
                                          ),
                                        ),
                                        ApplicationFrequency: Type.Union(
                                          [
                                            Type.Literal('FQAT'),
                                            Type.Literal('FQDY'),
                                            Type.Literal('FQHY'),
                                            Type.Literal('FQMY'),
                                            Type.Literal('FQOT'),
                                            Type.Literal('FQQY'),
                                            Type.Literal('FQSD'),
                                            Type.Literal('FQWY'),
                                            Type.Literal('FQYY'),
                                          ],
                                          {
                                            description:
                                              "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                                          },
                                        ),
                                        DepositInterestAppliedCoverage: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('INBA'),
                                              Type.Literal('INTI'),
                                              Type.Literal('INWH'),
                                            ],
                                            { description: 'Amount on which Interest applied.' },
                                          ),
                                        ),
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        AER: Type.String({
                                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                        }),
                                        BankInterestRateType: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('INBB'),
                                              Type.Literal('INFR'),
                                              Type.Literal('INGR'),
                                              Type.Literal('INLR'),
                                              Type.Literal('INNE'),
                                              Type.Literal('INOT'),
                                            ],
                                            {
                                              description:
                                                "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                                            },
                                          ),
                                        ),
                                        BankInterestRate: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description: 'Bank Interest for the product',
                                          }),
                                        ),
                                        Notes: Type.Optional(
                                          Type.Array(
                                            Type.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier Band details',
                                            }),
                                          ),
                                        ),
                                        OtherBankInterestType: Type.Optional(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(OBCodeMnemonicSchema),
                                              Name: Name4Schema,
                                              Description: Description3Schema,
                                            },
                                            {
                                              description:
                                                'Other interest rate types which are not available in the standard code list',
                                            },
                                          ),
                                        ),
                                        OtherApplicationFrequency:
                                          Type.Optional(OBOtherCodeType11Schema),
                                        OtherCalculationFrequency:
                                          Type.Optional(OBOtherCodeType12Schema),
                                      },
                                      { description: 'Tier Band Details' },
                                    ),
                                    { minItems: 1 },
                                  ),
                                },
                                {
                                  description:
                                    'The group of tiers or bands for which credit interest can be applied.',
                                },
                              ),
                              { minItems: 1 },
                            ),
                          },
                          {
                            description:
                              'Details about the interest that may be payable to the Account holders',
                          },
                        ),
                      ),
                      Overdraft: Type.Optional(
                        Type.Object(
                          {
                            Notes: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description: 'Associated Notes about the overdraft rates',
                                }),
                              ),
                            ),
                            OverdraftTierBandSet: Type.Array(
                              Type.Object(
                                {
                                  TierBandMethod: Type.Union(
                                    [
                                      Type.Literal('INBA'),
                                      Type.Literal('INTI'),
                                      Type.Literal('INWH'),
                                    ],
                                    {
                                      description:
                                        "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                                    },
                                  ),
                                  OverdraftType: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('OVCO'),
                                        Type.Literal('OVOD'),
                                        Type.Literal('OVOT'),
                                      ],
                                      {
                                        description:
                                          "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                                      },
                                    ),
                                  ),
                                  Identification: Type.Optional(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                                    }),
                                  ),
                                  AuthorisedIndicator: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                                    }),
                                  ),
                                  BufferAmount: Type.Optional(
                                    Type.String({
                                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                      description:
                                        'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                                    }),
                                  ),
                                  Notes: Type.Optional(
                                    Type.Array(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OverdraftTierBand: Type.Array(
                                    Type.Object(
                                      {
                                        Identification: Type.Optional(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                          }),
                                        ),
                                        TierValueMin: Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Minimum value of Overdraft Tier/Band',
                                        }),
                                        TierValueMax: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description: 'Maximum value of Overdraft Tier/Band',
                                          }),
                                        ),
                                        EAR: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                          }),
                                        ),
                                        AgreementLengthMin: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'Specifies the minimum length of a band for a fixed overdraft agreement',
                                          }),
                                        ),
                                        AgreementLengthMax: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'Specifies the maximum length of a band for a fixed overdraft agreement',
                                          }),
                                        ),
                                        AgreementPeriod: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('PACT'),
                                              Type.Literal('PDAY'),
                                              Type.Literal('PHYR'),
                                              Type.Literal('PMTH'),
                                              Type.Literal('PQTR'),
                                              Type.Literal('PWEK'),
                                              Type.Literal('PYER'),
                                            ],
                                            {
                                              description:
                                                'Specifies the period of a fixed length overdraft agreement',
                                            },
                                          ),
                                        ),
                                        OverdraftInterestChargingCoverage: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('INBA'),
                                              Type.Literal('INTI'),
                                              Type.Literal('INWH'),
                                            ],
                                            {
                                              description:
                                                'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is  2k and the interest tiers are:- 0- 500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the  Whole  of the account balance,  and in the 2nd that it is  Tiered .',
                                            },
                                          ),
                                        ),
                                        BankGuaranteedIndicator: Type.Optional(
                                          Type.Boolean({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
                                          }),
                                        ),
                                        Notes: Type.Optional(
                                          Type.Array(
                                            Type.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier/band details',
                                            }),
                                          ),
                                        ),
                                        OverdraftFeesCharges: Type.Optional(
                                          Type.Array(
                                            Type.Object(
                                              {
                                                OverdraftFeeChargeCap: Type.Optional(
                                                  Type.Array(
                                                    Type.Object(
                                                      {
                                                        FeeType: Type.Array(
                                                          Type.Union(
                                                            [
                                                              Type.Literal('FBAO'),
                                                              Type.Literal('FBAR'),
                                                              Type.Literal('FBEB'),
                                                              Type.Literal('FBIT'),
                                                              Type.Literal('FBOR'),
                                                              Type.Literal('FBOS'),
                                                              Type.Literal('FBSC'),
                                                              Type.Literal('FBTO'),
                                                              Type.Literal('FBUB'),
                                                              Type.Literal('FBUT'),
                                                              Type.Literal('FTOT'),
                                                              Type.Literal('FTUT'),
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        FeeCapOccurrence:
                                                          Type.Optional(Number0Schema),
                                                        FeeCapAmount:
                                                          Type.Optional(OBAmount10Schema),
                                                        CappingPeriod:
                                                          Type.Optional(OBPeriod1CodeSchema),
                                                        Notes: Type.Optional(
                                                          Type.Array(
                                                            Type.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Notes related to Overdraft fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: Type.Optional(
                                                          Type.Array(
                                                            Type.Object(
                                                              {
                                                                Code: Type.Optional(
                                                                  OBCodeMnemonicSchema,
                                                                ),
                                                                Name: Name4Schema,
                                                                Description: Description3Schema,
                                                              },
                                                              {
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                OverdraftFeeChargeDetail: Type.Array(
                                                  Type.Object(
                                                    {
                                                      FeeType: OBOverdraftFeeType1CodeSchema,
                                                      NegotiableIndicator: Type.Optional(
                                                        Type.Boolean({
                                                          description:
                                                            'Indicates whether fee and charges are negotiable',
                                                        }),
                                                      ),
                                                      OverdraftControlIndicator: Type.Optional(
                                                        Type.Boolean({
                                                          description:
                                                            "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                        }),
                                                      ),
                                                      IncrementalBorrowingAmount:
                                                        Type.Optional(OBAmount11Schema),
                                                      FeeAmount: Type.Optional(OBAmount12Schema),
                                                      FeeRate: Type.Optional(OBRate102Schema),
                                                      FeeRateType: Type.Optional(
                                                        OBInterestRateType1Code0Schema,
                                                      ),
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code0Schema,
                                                      CalculationFrequency: Type.Optional(
                                                        OBFeeFrequency1Code1Schema,
                                                      ),
                                                      Notes: Type.Optional(
                                                        Type.Array(
                                                          Type.String({
                                                            minLength: 1,
                                                            maxLength: 2000,
                                                            description:
                                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                          }),
                                                        ),
                                                      ),
                                                      OverdraftFeeChargeCap: Type.Optional(
                                                        Type.Array(
                                                          Type.Object(
                                                            {
                                                              FeeType: Type.Array(
                                                                Type.Union(
                                                                  [
                                                                    Type.Literal('FBAO'),
                                                                    Type.Literal('FBAR'),
                                                                    Type.Literal('FBEB'),
                                                                    Type.Literal('FBIT'),
                                                                    Type.Literal('FBOR'),
                                                                    Type.Literal('FBOS'),
                                                                    Type.Literal('FBSC'),
                                                                    Type.Literal('FBTO'),
                                                                    Type.Literal('FBUB'),
                                                                    Type.Literal('FBUT'),
                                                                    Type.Literal('FTOT'),
                                                                    Type.Literal('FTUT'),
                                                                  ],
                                                                  {
                                                                    description:
                                                                      'Fee/charge type which is being capped',
                                                                  },
                                                                ),
                                                                { minItems: 1 },
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              FeeCapOccurrence:
                                                                Type.Optional(Number0Schema),
                                                              FeeCapAmount:
                                                                Type.Optional(OBAmount10Schema),
                                                              CappingPeriod:
                                                                Type.Optional(OBPeriod1CodeSchema),
                                                              Notes: Type.Optional(
                                                                Type.Array(
                                                                  Type.String({
                                                                    minLength: 1,
                                                                    maxLength: 2000,
                                                                    description:
                                                                      'Notes related to Overdraft fee charge cap',
                                                                  }),
                                                                ),
                                                              ),
                                                              OtherFeeType: Type.Optional(
                                                                Type.Array(
                                                                  Type.Object(
                                                                    {
                                                                      Code: Type.Optional(
                                                                        OBCodeMnemonicSchema,
                                                                      ),
                                                                      Name: Name4Schema,
                                                                      Description:
                                                                        Description3Schema,
                                                                    },
                                                                    {
                                                                      description:
                                                                        'Other fee type code which is not available in the standard code set',
                                                                    },
                                                                  ),
                                                                ),
                                                              ),
                                                            },
                                                            {
                                                              description:
                                                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      OtherFeeType:
                                                        Type.Optional(OBOtherCodeType13Schema),
                                                      OtherFeeRateType:
                                                        Type.Optional(OBOtherCodeType14Schema),
                                                      OtherApplicationFrequency:
                                                        Type.Optional(OBOtherCodeType11Schema),
                                                      OtherCalculationFrequency:
                                                        Type.Optional(OBOtherCodeType12Schema),
                                                    },
                                                    {
                                                      description: 'Details about the fees/charges',
                                                    },
                                                  ),
                                                  { minItems: 1 },
                                                ),
                                              },
                                              { description: 'Overdraft fees and charges' },
                                            ),
                                          ),
                                        ),
                                      },
                                      {
                                        description:
                                          'Provides overdraft details for a specific tier or band',
                                      },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  OverdraftFeesCharges: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          OverdraftFeeChargeCap: Type.Optional(
                                            Type.Array(
                                              Type.Object(
                                                {
                                                  FeeType: Type.Array(
                                                    Type.Union(
                                                      [
                                                        Type.Literal('FBAO'),
                                                        Type.Literal('FBAR'),
                                                        Type.Literal('FBEB'),
                                                        Type.Literal('FBIT'),
                                                        Type.Literal('FBOR'),
                                                        Type.Literal('FBOS'),
                                                        Type.Literal('FBSC'),
                                                        Type.Literal('FBTO'),
                                                        Type.Literal('FBUB'),
                                                        Type.Literal('FBUT'),
                                                        Type.Literal('FTOT'),
                                                        Type.Literal('FTUT'),
                                                      ],
                                                      {
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                      },
                                                    ),
                                                    { minItems: 1 },
                                                  ),
                                                  MinMaxType: OBMinMaxType1CodeSchema,
                                                  FeeCapOccurrence: Type.Optional(Number0Schema),
                                                  FeeCapAmount: Type.Optional(OBAmount10Schema),
                                                  CappingPeriod: Type.Optional(OBPeriod1CodeSchema),
                                                  Notes: Type.Optional(
                                                    Type.Array(
                                                      Type.String({
                                                        minLength: 1,
                                                        maxLength: 2000,
                                                        description:
                                                          'Notes related to Overdraft fee charge cap',
                                                      }),
                                                    ),
                                                  ),
                                                  OtherFeeType: Type.Optional(
                                                    Type.Array(
                                                      Type.Object(
                                                        {
                                                          Code: Type.Optional(OBCodeMnemonicSchema),
                                                          Name: Name4Schema,
                                                          Description: Description3Schema,
                                                        },
                                                        {
                                                          description:
                                                            'Other fee type code which is not available in the standard code set',
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                },
                                              ),
                                            ),
                                          ),
                                          OverdraftFeeChargeDetail: Type.Array(
                                            Type.Object(
                                              {
                                                FeeType: OBOverdraftFeeType1CodeSchema,
                                                NegotiableIndicator: Type.Optional(
                                                  Type.Boolean({
                                                    description:
                                                      'Indicates whether fee and charges are negotiable',
                                                  }),
                                                ),
                                                OverdraftControlIndicator: Type.Optional(
                                                  Type.Boolean({
                                                    description:
                                                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                  }),
                                                ),
                                                IncrementalBorrowingAmount:
                                                  Type.Optional(OBAmount11Schema),
                                                FeeAmount: Type.Optional(OBAmount12Schema),
                                                FeeRate: Type.Optional(OBRate102Schema),
                                                FeeRateType: Type.Optional(
                                                  OBInterestRateType1Code0Schema,
                                                ),
                                                ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                                CalculationFrequency: Type.Optional(
                                                  OBFeeFrequency1Code1Schema,
                                                ),
                                                Notes: Type.Optional(
                                                  Type.Array(
                                                    Type.String({
                                                      minLength: 1,
                                                      maxLength: 2000,
                                                      description:
                                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                    }),
                                                  ),
                                                ),
                                                OverdraftFeeChargeCap: Type.Optional(
                                                  Type.Array(
                                                    Type.Object(
                                                      {
                                                        FeeType: Type.Array(
                                                          Type.Union(
                                                            [
                                                              Type.Literal('FBAO'),
                                                              Type.Literal('FBAR'),
                                                              Type.Literal('FBEB'),
                                                              Type.Literal('FBIT'),
                                                              Type.Literal('FBOR'),
                                                              Type.Literal('FBOS'),
                                                              Type.Literal('FBSC'),
                                                              Type.Literal('FBTO'),
                                                              Type.Literal('FBUB'),
                                                              Type.Literal('FBUT'),
                                                              Type.Literal('FTOT'),
                                                              Type.Literal('FTUT'),
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        FeeCapOccurrence:
                                                          Type.Optional(Number0Schema),
                                                        FeeCapAmount:
                                                          Type.Optional(OBAmount10Schema),
                                                        CappingPeriod:
                                                          Type.Optional(OBPeriod1CodeSchema),
                                                        Notes: Type.Optional(
                                                          Type.Array(
                                                            Type.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Notes related to Overdraft fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: Type.Optional(
                                                          Type.Array(
                                                            Type.Object(
                                                              {
                                                                Code: Type.Optional(
                                                                  OBCodeMnemonicSchema,
                                                                ),
                                                                Name: Name4Schema,
                                                                Description: Description3Schema,
                                                              },
                                                              {
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                OtherFeeType:
                                                  Type.Optional(OBOtherCodeType13Schema),
                                                OtherFeeRateType:
                                                  Type.Optional(OBOtherCodeType14Schema),
                                                OtherApplicationFrequency:
                                                  Type.Optional(OBOtherCodeType11Schema),
                                                OtherCalculationFrequency:
                                                  Type.Optional(OBOtherCodeType12Schema),
                                              },
                                              { description: 'Details about the fees/charges' },
                                            ),
                                            { minItems: 1 },
                                          ),
                                        },
                                        { description: 'Overdraft fees and charges details' },
                                      ),
                                    ),
                                  ),
                                },
                                { description: 'Tier band set details' },
                              ),
                              { minItems: 1 },
                            ),
                          },
                          { description: 'Borrowing details' },
                        ),
                      ),
                      LoanInterest: Type.Optional(
                        Type.Object(
                          {
                            Notes: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description:
                                    'Optional additional notes to supplement the LoanInterest',
                                }),
                              ),
                            ),
                            LoanInterestTierBandSet: Type.Array(
                              Type.Object(
                                {
                                  TierBandMethod: Type.Union(
                                    [
                                      Type.Literal('INBA'),
                                      Type.Literal('INTI'),
                                      Type.Literal('INWH'),
                                    ],
                                    {
                                      description:
                                        'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                                    },
                                  ),
                                  Identification: Type.Optional(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                                    }),
                                  ),
                                  CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                                  Notes: Type.Optional(
                                    Type.Array(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OtherCalculationMethod: Type.Optional(OBOtherCodeType10Schema),
                                  LoanInterestTierBand: Type.Array(
                                    Type.Object(
                                      {
                                        Identification: Type.Optional(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                                          }),
                                        ),
                                        TierValueMinimum: Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'Minimum loan value for which the loan interest tier applies.',
                                        }),
                                        TierValueMaximum: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Maximum loan value for which the loan interest tier applies.',
                                          }),
                                        ),
                                        TierValueMinTerm: Type.Integer({
                                          description:
                                            'Minimum loan term for which the loan interest tier applies.',
                                        }),
                                        MinTermPeriod: Type.Union(
                                          [
                                            Type.Literal('PACT'),
                                            Type.Literal('PDAY'),
                                            Type.Literal('PHYR'),
                                            Type.Literal('PMTH'),
                                            Type.Literal('PQTR'),
                                            Type.Literal('PWEK'),
                                            Type.Literal('PYER'),
                                          ],
                                          {
                                            description:
                                              'The unit of period (days, weeks, months etc.) of the Minimum Term',
                                          },
                                        ),
                                        TierValueMaxTerm: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'Maximum loan term for which the loan interest tier applies.',
                                          }),
                                        ),
                                        MaxTermPeriod: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('PACT'),
                                              Type.Literal('PDAY'),
                                              Type.Literal('PHYR'),
                                              Type.Literal('PMTH'),
                                              Type.Literal('PQTR'),
                                              Type.Literal('PWEK'),
                                              Type.Literal('PYER'),
                                            ],
                                            {
                                              description:
                                                'The unit of period (days, weeks, months etc.) of the Maximum Term',
                                            },
                                          ),
                                        ),
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        RepAPR: Type.String({
                                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                                        }),
                                        LoanProviderInterestRateType: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('INBB'),
                                              Type.Literal('INFR'),
                                              Type.Literal('INGR'),
                                              Type.Literal('INLR'),
                                              Type.Literal('INNE'),
                                              Type.Literal('INOT'),
                                            ],
                                            {
                                              description:
                                                'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                                            },
                                          ),
                                        ),
                                        LoanProviderInterestRate: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Loan provider Interest for the SME Loan product',
                                          }),
                                        ),
                                        Notes: Type.Optional(
                                          Type.Array(
                                            Type.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier Band details',
                                            }),
                                          ),
                                        ),
                                        OtherLoanProviderInterestRateType: Type.Optional(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(OBCodeMnemonicSchema),
                                              Name: Name4Schema,
                                              Description: Description3Schema,
                                            },
                                            {
                                              description:
                                                'Other loan interest rate types which are not available in the standard code list',
                                            },
                                          ),
                                        ),
                                        LoanInterestFeesCharges: Type.Optional(
                                          Type.Array(
                                            Type.Object(
                                              {
                                                LoanInterestFeeChargeDetail: Type.Array(
                                                  Type.Object(
                                                    {
                                                      FeeType: OBFeeType1CodeSchema,
                                                      NegotiableIndicator: Type.Optional(
                                                        Type.Boolean({
                                                          description:
                                                            'Fee/charge which is usually negotiable rather than a fixed amount',
                                                        }),
                                                      ),
                                                      FeeAmount: Type.Optional(OBAmount13Schema),
                                                      FeeRate: Type.Optional(OBRate112Schema),
                                                      FeeRateType: Type.Optional(
                                                        OBInterestRateType1Code1Schema,
                                                      ),
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code2Schema,
                                                      CalculationFrequency:
                                                        OBFeeFrequency1Code3Schema,
                                                      Notes: Type.Optional(
                                                        Type.Array(
                                                          Type.String({
                                                            minLength: 1,
                                                            maxLength: 2000,
                                                            description:
                                                              'Optional additional notes to supplement the fee/charge details.',
                                                          }),
                                                        ),
                                                      ),
                                                      OtherFeeType: Type.Optional(
                                                        OBOtherFeeChargeDetailTypeSchema,
                                                      ),
                                                      OtherFeeRateType:
                                                        Type.Optional(OBOtherCodeType15Schema),
                                                      OtherApplicationFrequency:
                                                        Type.Optional(OBOtherCodeType16Schema),
                                                      OtherCalculationFrequency:
                                                        Type.Optional(OBOtherCodeType17Schema),
                                                    },
                                                    { description: 'Other fees/charges details' },
                                                  ),
                                                  { minItems: 1 },
                                                ),
                                                LoanInterestFeeChargeCap: Type.Optional(
                                                  Type.Array(
                                                    Type.Object(
                                                      {
                                                        FeeType: Type.Array(
                                                          Type.Union(
                                                            [
                                                              Type.Literal('FEPF'),
                                                              Type.Literal('FTOT'),
                                                              Type.Literal('FYAF'),
                                                              Type.Literal('FYAM'),
                                                              Type.Literal('FYAQ'),
                                                              Type.Literal('FYCP'),
                                                              Type.Literal('FYDB'),
                                                              Type.Literal('FYMI'),
                                                              Type.Literal('FYXX'),
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        FeeCapOccurrence:
                                                          Type.Optional(Number1Schema),
                                                        FeeCapAmount:
                                                          Type.Optional(OBAmount14Schema),
                                                        CappingPeriod: Type.Optional(
                                                          OBFeeFrequency1Code4Schema,
                                                        ),
                                                        Notes: Type.Optional(
                                                          Type.Array(
                                                            Type.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Free text for adding  extra details for fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: Type.Optional(
                                                          Type.Array(
                                                            Type.Object(
                                                              {
                                                                Code: Type.Optional(
                                                                  OBCodeMnemonicSchema,
                                                                ),
                                                                Name: Name4Schema,
                                                                Description: Description3Schema,
                                                              },
                                                              {
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              },
                                              {
                                                description:
                                                  'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                              },
                                            ),
                                          ),
                                        ),
                                      },
                                      { description: 'Tier Band Details' },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  LoanInterestFeesCharges: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          LoanInterestFeeChargeDetail: Type.Array(
                                            Type.Object(
                                              {
                                                FeeType: OBFeeType1CodeSchema,
                                                NegotiableIndicator: Type.Optional(
                                                  Type.Boolean({
                                                    description:
                                                      'Fee/charge which is usually negotiable rather than a fixed amount',
                                                  }),
                                                ),
                                                FeeAmount: Type.Optional(OBAmount13Schema),
                                                FeeRate: Type.Optional(OBRate112Schema),
                                                FeeRateType: Type.Optional(
                                                  OBInterestRateType1Code1Schema,
                                                ),
                                                ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                                CalculationFrequency: OBFeeFrequency1Code3Schema,
                                                Notes: Type.Optional(
                                                  Type.Array(
                                                    Type.String({
                                                      minLength: 1,
                                                      maxLength: 2000,
                                                      description:
                                                        'Optional additional notes to supplement the fee/charge details.',
                                                    }),
                                                  ),
                                                ),
                                                OtherFeeType: Type.Optional(
                                                  OBOtherFeeChargeDetailTypeSchema,
                                                ),
                                                OtherFeeRateType:
                                                  Type.Optional(OBOtherCodeType15Schema),
                                                OtherApplicationFrequency:
                                                  Type.Optional(OBOtherCodeType16Schema),
                                                OtherCalculationFrequency:
                                                  Type.Optional(OBOtherCodeType17Schema),
                                              },
                                              { description: 'Other fees/charges details' },
                                            ),
                                            { minItems: 1 },
                                          ),
                                          LoanInterestFeeChargeCap: Type.Optional(
                                            Type.Array(
                                              Type.Object(
                                                {
                                                  FeeType: Type.Array(
                                                    Type.Union(
                                                      [
                                                        Type.Literal('FEPF'),
                                                        Type.Literal('FTOT'),
                                                        Type.Literal('FYAF'),
                                                        Type.Literal('FYAM'),
                                                        Type.Literal('FYAQ'),
                                                        Type.Literal('FYCP'),
                                                        Type.Literal('FYDB'),
                                                        Type.Literal('FYMI'),
                                                        Type.Literal('FYXX'),
                                                      ],
                                                      {
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                      },
                                                    ),
                                                    { minItems: 1 },
                                                  ),
                                                  MinMaxType: OBMinMaxType1CodeSchema,
                                                  FeeCapOccurrence: Type.Optional(Number1Schema),
                                                  FeeCapAmount: Type.Optional(OBAmount14Schema),
                                                  CappingPeriod: Type.Optional(
                                                    OBFeeFrequency1Code4Schema,
                                                  ),
                                                  Notes: Type.Optional(
                                                    Type.Array(
                                                      Type.String({
                                                        minLength: 1,
                                                        maxLength: 2000,
                                                        description:
                                                          'Free text for adding  extra details for fee charge cap',
                                                      }),
                                                    ),
                                                  ),
                                                  OtherFeeType: Type.Optional(
                                                    Type.Array(
                                                      Type.Object(
                                                        {
                                                          Code: Type.Optional(OBCodeMnemonicSchema),
                                                          Name: Name4Schema,
                                                          Description: Description3Schema,
                                                        },
                                                        {
                                                          description:
                                                            'Other fee type code which is not available in the standard code set',
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                },
                                              ),
                                            ),
                                          ),
                                        },
                                        {
                                          description:
                                            'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                        },
                                      ),
                                    ),
                                  ),
                                },
                                {
                                  description:
                                    'The group of tiers or bands for which debit interest can be applied.',
                                },
                              ),
                              { minItems: 1 },
                            ),
                          },
                          {
                            description:
                              'Details about the interest that may be payable to the SME Loan holders',
                          },
                        ),
                      ),
                      Repayment: Type.Optional(
                        Type.Object(
                          {
                            RepaymentType: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('USBA'),
                                  Type.Literal('USBU'),
                                  Type.Literal('USCI'),
                                  Type.Literal('USCS'),
                                  Type.Literal('USER'),
                                  Type.Literal('USFA'),
                                  Type.Literal('USFB'),
                                  Type.Literal('USFI'),
                                  Type.Literal('USIO'),
                                  Type.Literal('USOT'),
                                  Type.Literal('USPF'),
                                  Type.Literal('USRW'),
                                  Type.Literal('USSL'),
                                ],
                                { description: 'Repayment type' },
                              ),
                            ),
                            RepaymentFrequency: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('SMDA'),
                                  Type.Literal('SMFL'),
                                  Type.Literal('SMFO'),
                                  Type.Literal('SMHY'),
                                  Type.Literal('SMMO'),
                                  Type.Literal('SMOT'),
                                  Type.Literal('SMQU'),
                                  Type.Literal('SMWE'),
                                  Type.Literal('SMYE'),
                                ],
                                { description: 'Repayment frequency' },
                              ),
                            ),
                            AmountType: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('RABD'),
                                  Type.Literal('RABL'),
                                  Type.Literal('RACI'),
                                  Type.Literal('RAFC'),
                                  Type.Literal('RAIO'),
                                  Type.Literal('RALT'),
                                  Type.Literal('USOT'),
                                ],
                                {
                                  description:
                                    'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
                                },
                              ),
                            ),
                            Notes: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description:
                                    'Optional additional notes to supplement the Repayment',
                                }),
                              ),
                            ),
                            OtherRepaymentType: Type.Optional(
                              Type.Object(
                                {
                                  Code: Type.Optional(OBCodeMnemonicSchema),
                                  Name: Name4Schema,
                                  Description: Description3Schema,
                                },
                                {
                                  description:
                                    'Other repayment type which is not in the standard code list',
                                },
                              ),
                            ),
                            OtherRepaymentFrequency: Type.Optional(
                              Type.Object(
                                {
                                  Code: Type.Optional(OBCodeMnemonicSchema),
                                  Name: Name4Schema,
                                  Description: Description3Schema,
                                },
                                {
                                  description:
                                    'Other repayment frequency which is not in the standard code list',
                                },
                              ),
                            ),
                            OtherAmountType: Type.Optional(
                              Type.Object(
                                {
                                  Code: Type.Optional(OBCodeMnemonicSchema),
                                  Name: Name4Schema,
                                  Description: Description3Schema,
                                },
                                {
                                  description:
                                    'Other amount type which is not in the standard code list',
                                },
                              ),
                            ),
                            RepaymentFeeCharges: Type.Optional(
                              Type.Object(
                                {
                                  RepaymentFeeChargeDetail: Type.Array(
                                    Type.Object(
                                      {
                                        FeeType: OBFeeType1CodeSchema,
                                        NegotiableIndicator: Type.Optional(
                                          Type.Boolean({
                                            description:
                                              'Fee/charge which is usually negotiable rather than a fixed amount',
                                          }),
                                        ),
                                        FeeAmount: Type.Optional(OBAmount13Schema),
                                        FeeRate: Type.Optional(OBRate112Schema),
                                        FeeRateType: Type.Optional(OBInterestRateType1Code1Schema),
                                        ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                        CalculationFrequency: OBFeeFrequency1Code3Schema,
                                        Notes: Type.Optional(
                                          Type.Array(
                                            Type.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the fee/charge details.',
                                            }),
                                          ),
                                        ),
                                        OtherFeeType: Type.Optional(
                                          OBOtherFeeChargeDetailTypeSchema,
                                        ),
                                        OtherFeeRateType: Type.Optional(OBOtherCodeType18Schema),
                                        OtherApplicationFrequency:
                                          Type.Optional(OBOtherCodeType16Schema),
                                        OtherCalculationFrequency:
                                          Type.Optional(OBOtherCodeType17Schema),
                                      },
                                      {
                                        description:
                                          'Details about specific fees/charges that are applied for repayment',
                                      },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  RepaymentFeeChargeCap: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          FeeType: Type.Array(
                                            Type.Union(
                                              [
                                                Type.Literal('FEPF'),
                                                Type.Literal('FTOT'),
                                                Type.Literal('FYAF'),
                                                Type.Literal('FYAM'),
                                                Type.Literal('FYAQ'),
                                                Type.Literal('FYCP'),
                                                Type.Literal('FYDB'),
                                                Type.Literal('FYMI'),
                                                Type.Literal('FYXX'),
                                              ],
                                              {
                                                description:
                                                  'Fee/charge type which is being capped',
                                              },
                                            ),
                                            { minItems: 1 },
                                          ),
                                          MinMaxType: OBMinMaxType1CodeSchema,
                                          FeeCapOccurrence: Type.Optional(Number1Schema),
                                          FeeCapAmount: Type.Optional(OBAmount14Schema),
                                          CappingPeriod: Type.Optional(OBPeriod1CodeSchema),
                                          Notes: Type.Optional(
                                            Type.Array(
                                              Type.String({
                                                minLength: 1,
                                                maxLength: 2000,
                                                description:
                                                  'Free text for adding  extra details for fee charge cap',
                                              }),
                                            ),
                                          ),
                                          OtherFeeType: Type.Optional(
                                            Type.Array(
                                              Type.Object(
                                                {
                                                  Code: Type.Optional(OBCodeMnemonicSchema),
                                                  Name: Name4Schema,
                                                  Description: Description3Schema,
                                                },
                                                {
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                },
                                              ),
                                            ),
                                          ),
                                        },
                                        {
                                          description:
                                            'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                                        },
                                      ),
                                    ),
                                  ),
                                },
                                {
                                  description:
                                    'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
                                },
                              ),
                            ),
                            RepaymentHoliday: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    MaxHolidayLength: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'The maximum length/duration of a Repayment Holiday',
                                      }),
                                    ),
                                    MaxHolidayPeriod: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('PACT'),
                                          Type.Literal('PDAY'),
                                          Type.Literal('PHYR'),
                                          Type.Literal('PMTH'),
                                          Type.Literal('PQTR'),
                                          Type.Literal('PWEK'),
                                          Type.Literal('PYER'),
                                        ],
                                        {
                                          description:
                                            'The unit of period (days, weeks, months etc.) of the repayment holiday',
                                        },
                                      ),
                                    ),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description:
                                            'Free text for adding details for repayment holiday',
                                        }),
                                      ),
                                    ),
                                  },
                                  { description: 'Details of capital repayment holiday if any' },
                                ),
                              ),
                            ),
                          },
                          { description: 'Repayment details of the Loan product' },
                        ),
                      ),
                      OtherFeesCharges: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              TariffType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('TTEL'),
                                    Type.Literal('TTMX'),
                                    Type.Literal('TTOT'),
                                  ],
                                  { description: 'TariffType which defines the fee and charges.' },
                                ),
                              ),
                              TariffName: Type.Optional(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'Name of the tariff',
                                }),
                              ),
                              OtherTariffType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(OBCodeMnemonicSchema),
                                    Name: Name4Schema,
                                    Description: Description3Schema,
                                  },
                                  {
                                    description:
                                      'Other tariff type which is not in the standard list.',
                                  },
                                ),
                              ),
                              FeeChargeDetail: Type.Array(
                                Type.Object(
                                  {
                                    FeeCategory: OBFeeCategory1CodeSchema,
                                    FeeType: OBFeeType1CodeSchema,
                                    NegotiableIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Fee/charge which is usually negotiable rather than a fixed amount',
                                      }),
                                    ),
                                    FeeAmount: Type.Optional(OBAmount13Schema),
                                    FeeRate: Type.Optional(OBRate112Schema),
                                    FeeRateType: Type.Optional(OBInterestRateType1Code1Schema),
                                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                    CalculationFrequency: Type.Optional(OBFeeFrequency1Code3Schema),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description:
                                            'Optional additional notes to supplement the fee/charge details.',
                                        }),
                                      ),
                                    ),
                                    FeeChargeCap: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            FeeType: Type.Array(
                                              Type.Union(
                                                [
                                                  Type.Literal('FEPF'),
                                                  Type.Literal('FTOT'),
                                                  Type.Literal('FYAF'),
                                                  Type.Literal('FYAM'),
                                                  Type.Literal('FYAQ'),
                                                  Type.Literal('FYCP'),
                                                  Type.Literal('FYDB'),
                                                  Type.Literal('FYMI'),
                                                  Type.Literal('FYXX'),
                                                ],
                                                {
                                                  description:
                                                    'Fee/charge type which is being capped',
                                                },
                                              ),
                                              { minItems: 1 },
                                            ),
                                            MinMaxType: OBMinMaxType1CodeSchema,
                                            FeeCapOccurrence: Type.Optional(Number1Schema),
                                            FeeCapAmount: Type.Optional(OBAmount14Schema),
                                            CappingPeriod: Type.Optional(OBPeriod1CodeSchema),
                                            Notes: Type.Optional(
                                              Type.Array(
                                                Type.String({
                                                  minLength: 1,
                                                  maxLength: 2000,
                                                  description:
                                                    'Free text for adding  extra details for fee charge cap',
                                                }),
                                              ),
                                            ),
                                            OtherFeeType: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    Code: Type.Optional(OBCodeMnemonicSchema),
                                                    Name: Name4Schema,
                                                    Description: Description3Schema,
                                                  },
                                                  {
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  },
                                                ),
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                          },
                                        ),
                                      ),
                                    ),
                                    OtherFeeCategoryType: Type.Optional(OBOtherCodeType10Schema),
                                    OtherFeeType: Type.Optional(OBOtherFeeChargeDetailTypeSchema),
                                    OtherFeeRateType: Type.Optional(OBOtherCodeType18Schema),
                                    OtherApplicationFrequency:
                                      Type.Optional(OBOtherCodeType16Schema),
                                    OtherCalculationFrequency:
                                      Type.Optional(OBOtherCodeType17Schema),
                                    FeeApplicableRange: Type.Optional(
                                      Type.Object(
                                        {
                                          MinimumAmount: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                            }),
                                          ),
                                          MaximumAmount: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                            }),
                                          ),
                                          MinimumRate: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                                            }),
                                          ),
                                          MaximumRate: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'Range or amounts or rates for which the fee/charge applies',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Other fees/charges details' },
                                ),
                                { minItems: 1 },
                              ),
                              FeeChargeCap: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      FeeType: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('FEPF'),
                                            Type.Literal('FTOT'),
                                            Type.Literal('FYAF'),
                                            Type.Literal('FYAM'),
                                            Type.Literal('FYAQ'),
                                            Type.Literal('FYCP'),
                                            Type.Literal('FYDB'),
                                            Type.Literal('FYMI'),
                                            Type.Literal('FYXX'),
                                          ],
                                          { description: 'Fee/charge type which is being capped' },
                                        ),
                                        { minItems: 1 },
                                      ),
                                      MinMaxType: OBMinMaxType1CodeSchema,
                                      FeeCapOccurrence: Type.Optional(Number1Schema),
                                      FeeCapAmount: Type.Optional(OBAmount14Schema),
                                      CappingPeriod: Type.Optional(OBPeriod1CodeSchema),
                                      Notes: Type.Optional(
                                        Type.Array(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description:
                                              'Free text for adding  extra details for fee charge cap',
                                          }),
                                        ),
                                      ),
                                      OtherFeeType: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(OBCodeMnemonicSchema),
                                              Name: Name4Schema,
                                              Description: Description3Schema,
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                    },
                                  ),
                                ),
                              ),
                            },
                            {
                              description:
                                'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
                            },
                          ),
                        ),
                      ),
                      SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
                    },
                    {
                      description:
                        'This field provides extension to the ProductType enumeration. If ProductType - "Other" is chosen, this field must be populated with name, and description for ASPSP specific product type.',
                    },
                  ),
                ),
                BCA: Type.Optional(OBBCAData1Schema),
                PCA: Type.Optional(OBPCAData1Schema),
              },
              { description: 'Product details associated with the Account' },
            ),
          ),
        ),
      },
      { description: 'Aligning with the read write specs structure.' },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  {
    ref: 'OBReadProduct2',
    additionalProperties: false,
    description: 'Product details of Other Product which is not available in the standard list',
  },
)

export type OBReadProduct2 = Static<typeof OBReadProduct2Schema>

export const ScheduledPaymentIdSchema = Type.String({
  ref: 'ScheduledPaymentId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
  examples: ['SP03'],
})

export type ScheduledPaymentId = Static<typeof ScheduledPaymentIdSchema>

export const ScheduledPaymentDateTimeSchema = Type.String({
  ref: 'ScheduledPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the scheduled payment will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  examples: ['2017-07-12T00:00:00+00:00'],
})

export type ScheduledPaymentDateTime = Static<typeof ScheduledPaymentDateTimeSchema>

export const OBScheduledPayment3Schema = Type.Object(
  {
    AccountId: AccountIdSchema,
    ScheduledPaymentId: Type.Optional(ScheduledPaymentIdSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: Type.Optional(ReferenceSchema),
    DebtorReference: Type.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: Type.Optional(OBCashAccount51Schema),
  },
  { ref: 'OBScheduledPayment3', additionalProperties: false },
)

export type OBScheduledPayment3 = Static<typeof OBScheduledPayment3Schema>

export const OBReadScheduledPayment3Schema = Type.Object(
  {
    Data: Type.Object({ ScheduledPayment: Type.Optional(Type.Array(OBScheduledPayment3Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadScheduledPayment3', additionalProperties: false },
)

export type OBReadScheduledPayment3 = Static<typeof OBReadScheduledPayment3Schema>

export const StandingOrderIdSchema = Type.String({
  ref: 'StandingOrderId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
  examples: ['Ben5'],
})

export type StandingOrderId = Static<typeof StandingOrderIdSchema>

export const OBStandingOrder6Schema = Type.Object(
  {
    AccountId: AccountIdSchema,
    StandingOrderId: Type.Optional(StandingOrderIdSchema),
    NextPaymentDateTime: Type.Optional(NextPaymentDateTimeSchema),
    LastPaymentDateTime: Type.Optional(LastPaymentDateTimeSchema),
    NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
    StandingOrderStatusCode: Type.Optional(ExternalMandateStatus1CodeSchema),
    FirstPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    NextPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    LastPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    FinalPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: Type.Optional(OBCashAccount51Schema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    MandateRelatedInformation: Type.Optional(OBMandateRelatedInformation1Schema),
    RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
  },
  { ref: 'OBStandingOrder6', additionalProperties: false },
)

export type OBStandingOrder6 = Static<typeof OBStandingOrder6Schema>

export const OBReadStandingOrder6Schema = Type.Object(
  {
    Data: Type.Object({ StandingOrder: Type.Optional(Type.Array(OBStandingOrder6Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadStandingOrder6', additionalProperties: false },
)

export type OBReadStandingOrder6 = Static<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = Type.Object(
  {
    Data: OBReadDataStatement2Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadStatement2', additionalProperties: false },
)

export type OBReadStatement2 = Static<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = Type.Object(
  {
    Data: OBReadDataTransaction6Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadTransaction6', additionalProperties: false },
)

export type OBReadTransaction6 = Static<typeof OBReadTransaction6Schema>

export const OBScheduledPayment3BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    ScheduledPaymentId: Type.Optional(ScheduledPaymentIdSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: Type.Optional(ReferenceSchema),
    DebtorReference: Type.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  },
  { ref: 'OBScheduledPayment3Basic', additionalProperties: false },
)

export type OBScheduledPayment3Basic = Static<typeof OBScheduledPayment3BasicSchema>

export const OBScheduledPayment3DetailSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    ScheduledPaymentId: Type.Optional(ScheduledPaymentIdSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: Type.Optional(ReferenceSchema),
    DebtorReference: Type.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: OBCashAccount51Schema,
  },
  { ref: 'OBScheduledPayment3Detail', additionalProperties: false },
)

export type OBScheduledPayment3Detail = Static<typeof OBScheduledPayment3DetailSchema>

export const OBStandingOrder6BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    StandingOrderId: Type.Optional(StandingOrderIdSchema),
    NextPaymentDateTime: Type.Optional(NextPaymentDateTimeSchema),
    LastPaymentDateTime: Type.Optional(LastPaymentDateTimeSchema),
    NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
    StandingOrderStatusCode: Type.Optional(ExternalMandateStatus1CodeSchema),
    FirstPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    NextPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    LastPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    FinalPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    MandateRelatedInformation: Type.Optional(OBMandateRelatedInformation1Schema),
    RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
  },
  { ref: 'OBStandingOrder6Basic', additionalProperties: false },
)

export type OBStandingOrder6Basic = Static<typeof OBStandingOrder6BasicSchema>

export const OBStandingOrder6DetailSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    StandingOrderId: Type.Optional(StandingOrderIdSchema),
    NextPaymentDateTime: Type.Optional(NextPaymentDateTimeSchema),
    LastPaymentDateTime: Type.Optional(LastPaymentDateTimeSchema),
    NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
    StandingOrderStatusCode: Type.Optional(ExternalMandateStatus1CodeSchema),
    FirstPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    NextPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    LastPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    FinalPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: OBCashAccount51Schema,
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    MandateRelatedInformation: Type.Optional(OBMandateRelatedInformation1Schema),
    RemittanceInformation: Type.Optional(OBRemittanceInformation2Schema),
  },
  { ref: 'OBStandingOrder6Detail', additionalProperties: false },
)

export type OBStandingOrder6Detail = Static<typeof OBStandingOrder6DetailSchema>

export const OBStatement2BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    StatementId: Type.Optional(StatementIdSchema),
    StatementReference: Type.Optional(StatementReferenceSchema),
    Type: OBInternalStatementType1CodeSchema,
    StartDateTime: StartDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    CreationDateTime: CreationDateTimeSchema,
    StatementDescription: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementBenefit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Type: OBInternalStatementBenefitType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
          },
          {
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementFee: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Description: Type.Optional(Description1Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementFeeType1CodeSchema,
            Rate: Type.Optional(OBRate10Schema),
            RateType: Type.Optional(OBInternalStatementFeeRateType1CodeSchema),
            Frequency: Type.Optional(OBInternalStatementFeeFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementInterest: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Description: Type.Optional(Description2Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementInterestType1CodeSchema,
            Rate: Type.Optional(OBRate11Schema),
            RateType: Type.Optional(OBInternalStatementInterestRateType1CodeSchema),
            Frequency: Type.Optional(OBInternalStatementInterestFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: Type.Optional(
      Type.Array(
        Type.Object(
          { DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: Type.Optional(
      Type.Array(
        Type.Object(
          { Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementValue: Type.Optional(
      Type.Array(
        Type.Object(
          { Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    TotalValue: Type.Optional(
      Type.Object(
        {
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        },
        { description: 'Combined sum of all Amounts in the accounts base currency' },
      ),
    ),
  },
  {
    ref: 'OBStatement2Basic',
    additionalProperties: false,
    description: 'Provides further details on a statement resource.',
  },
)

export type OBStatement2Basic = Static<typeof OBStatement2BasicSchema>

export const OBStatement2DetailSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    StatementId: Type.Optional(StatementIdSchema),
    StatementReference: Type.Optional(StatementReferenceSchema),
    Type: OBInternalStatementType1CodeSchema,
    StartDateTime: StartDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    CreationDateTime: CreationDateTimeSchema,
    StatementDescription: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementBenefit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Type: OBInternalStatementBenefitType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
          },
          {
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementFee: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Description: Type.Optional(Description1Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementFeeType1CodeSchema,
            Rate: Type.Optional(OBRate10Schema),
            RateType: Type.Optional(OBInternalStatementFeeRateType1CodeSchema),
            Frequency: Type.Optional(OBInternalStatementFeeFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementInterest: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Description: Type.Optional(Description2Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementInterestType1CodeSchema,
            Rate: Type.Optional(OBRate11Schema),
            RateType: Type.Optional(OBInternalStatementInterestRateType1CodeSchema),
            Frequency: Type.Optional(OBInternalStatementInterestFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementAmount: Type.Optional(
      Type.Array(
        Type.Object(
          {
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementAmountType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
            LocalAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: Type.Optional(
                    Type.Union([Type.Literal('BCUR'), Type.Literal('LCUR')], {
                      description:
                        'The amount in the local market currency for which the asset is held. Default is Local Currency (LCUR) if not specified',
                      default: 'LCUR',
                    }),
                  ),
                },
                {
                  description:
                    'Optional component providing the equivalent of Amount in local currency.',
                },
              ),
            ),
          },
          {
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: Type.Optional(
      Type.Array(
        Type.Object(
          { DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: Type.Optional(
      Type.Array(
        Type.Object(
          { Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementValue: Type.Optional(
      Type.Array(
        Type.Object(
          { Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    TotalValue: Type.Optional(
      Type.Object(
        {
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        },
        { description: 'Combined sum of all Amounts in the accounts base currency' },
      ),
    ),
  },
  {
    ref: 'OBStatement2Detail',
    additionalProperties: false,
    description: 'Provides further details on a statement resource.',
  },
)

export type OBStatement2Detail = Static<typeof OBStatement2DetailSchema>

export const OBTransaction6BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    TransactionId: Type.Optional(TransactionIdSchema),
    TransactionReference: Type.Optional(TransactionReferenceSchema),
    StatementReference: Type.Optional(Type.Array(StatementReferenceSchema)),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    Status: ExternalEntryStatus1CodeSchema,
    TransactionMutability: Type.Optional(OBInternalTransactionMutability1CodeSchema),
    BookingDateTime: BookingDateTimeSchema,
    ValueDateTime: Type.Optional(ValueDateTimeSchema),
    AddressLine: Type.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    ChargeAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CurrencyExchange: Type.Optional(OBCurrencyExchange5Schema),
    BankTransactionCode: Type.Optional(OBBankTransactionCodeStructure1Schema),
    ProprietaryBankTransactionCode: Type.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    ExtendedProprietaryBankTransactionCodes: Type.Optional(
      Type.Array(OBExtendedProprietaryBankTransactionCodeSchema),
    ),
    CardInstrument: Type.Optional(OBTransactionCardInstrument1Schema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    CategoryPurposeCode: Type.Optional(ExternalCategoryPurpose1CodeSchema),
    PaymentPurposeCode: Type.Optional(OBExternalPurpose1CodeSchema),
  },
  {
    ref: 'OBTransaction6Basic',
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export type OBTransaction6Basic = Static<typeof OBTransaction6BasicSchema>

export const OBTransaction6DetailSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    TransactionId: Type.Optional(TransactionIdSchema),
    TransactionReference: Type.Optional(TransactionReferenceSchema),
    StatementReference: Type.Optional(Type.Array(StatementReferenceSchema)),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    Status: ExternalEntryStatus1CodeSchema,
    TransactionMutability: Type.Optional(OBInternalTransactionMutability1CodeSchema),
    BookingDateTime: BookingDateTimeSchema,
    ValueDateTime: Type.Optional(ValueDateTimeSchema),
    TransactionInformation: Type.Optional(TransactionInformationSchema),
    AddressLine: Type.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    ChargeAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CurrencyExchange: Type.Optional(OBCurrencyExchange5Schema),
    BankTransactionCode: Type.Optional(OBBankTransactionCodeStructure1Schema),
    ProprietaryBankTransactionCode: Type.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    ExtendedProprietaryBankTransactionCodes: Type.Optional(
      Type.Array(OBExtendedProprietaryBankTransactionCodeSchema),
    ),
    Balance: Type.Optional(OBTransactionCashBalanceSchema),
    MerchantDetails: Type.Optional(OBMerchantDetails1Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification61Schema),
    CreditorAccount: Type.Optional(OBCashAccount60Schema),
    DebtorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification62Schema),
    DebtorAccount: Type.Optional(OBCashAccount61Schema),
    CardInstrument: Type.Optional(OBTransactionCardInstrument1Schema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    CategoryPurposeCode: Type.Optional(ExternalCategoryPurpose1CodeSchema),
    PaymentPurposeCode: Type.Optional(OBExternalPurpose1CodeSchema),
    UltimateCreditor: Type.Optional(OBUltimateCreditor1Schema),
    UltimateDebtor: Type.Optional(OBUltimateDebtor1Schema),
  },
  {
    ref: 'OBTransaction6Detail',
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export type OBTransaction6Detail = Static<typeof OBTransaction6DetailSchema>

export const TimeSchema = Type.String({
  ref: 'Time',
  format: 'time',
  description:
    'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
})

export type Time = Static<typeof TimeSchema>

export const ModelSchema = Type.Object({ id: Type.Optional(Type.Integer()) }, { ref: 'Model' })

export type Model = Static<typeof ModelSchema>

export const FromBookingDateTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2026-01-01T00:00:00'] })),
)
export const ToBookingDateTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2026-12-31T23:59:59'] })),
)
export const FromStatementDateTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2026-01-01T00:00:00'] })),
)
export const ToStatementDateTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2026-12-31T23:59:59'] })),
)
export const ConsentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AccountIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatementIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)) },
  },
}
export const _200AccountAccessConsentsConsentIdReadResponse = {
  description: 'Account Access Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)) },
  },
}
export const _204AccountAccessConsentsConsentIdDeletedResponse = {
  description: 'Account Access Consents Deleted',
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
export const _200AccountsReadResponse = {
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)) },
  },
}
export const _200AccountsAccountIdReadResponse = {
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)) },
  },
}
export const _200AccountsAccountIdBalancesReadResponse = {
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)) },
  },
}
export const _200BalancesReadResponse = {
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)) },
  },
}
export const _200AccountsAccountIdBeneficiariesReadResponse = {
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)) },
  },
}
export const _200BeneficiariesReadResponse = {
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)) },
  },
}
export const _200AccountsAccountIdDirectDebitsReadResponse = {
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)) },
  },
}
export const _200DirectDebitsReadResponse = {
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)) },
  },
}
export const _200AccountsAccountIdOffersReadResponse = {
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
  },
}
export const _200OffersReadResponse = {
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
  },
}
export const _200AccountsAccountIdPartiesReadResponse = {
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadParty3Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadParty3Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadParty3Schema)) },
  },
}
export const _200AccountsAccountIdPartyReadResponse = {
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
  },
}
export const _200PartyReadResponse = {
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
  },
}
export const _200AccountsAccountIdProductReadResponse = {
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)) },
  },
}
export const _200ProductsReadResponse = {
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)) },
  },
}
export const _200AccountsAccountIdScheduledPaymentsReadResponse = {
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)) },
  },
}
export const _200ScheduledPaymentsReadResponse = {
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)) },
  },
}
export const _200AccountsAccountIdStandingOrdersReadResponse = {
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)) },
  },
}
export const _200StandingOrdersReadResponse = {
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)) },
  },
}
export const _200AccountsAccountIdStatementsReadResponse = {
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
  },
}
export const _200AccountsAccountIdStatementsStatementIdReadResponse = {
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
  },
}
export const _200AccountsAccountIdStatementsStatementIdFileReadResponse = {
  description: 'Statements Read\n\nASPSP will specify all available content types\n',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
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
export const _200AccountsAccountIdStatementsStatementIdTransactionsReadResponse = {
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
  },
}
export const _200StatementsReadResponse = {
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
  },
}
export const _200AccountsAccountIdTransactionsReadResponse = {
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
  },
}
export const _200TransactionsReadResponse = {
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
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
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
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
  },
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
  },
}
