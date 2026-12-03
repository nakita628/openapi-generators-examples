import { t } from 'elysia'

export const OBInternalAccountIdentification4CodeSchema = t.String({
  description:
    'Name of the identification scheme, in a coded form as published in an external list. <br /> For a full list of enumeration values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const LEISchema = t.String({
  pattern: '^[A-Z0-9]{18,18}[0-9]{2,2}$',
  minLength: 1,
  maxLength: 20,
  example: 'IZ9Q00LZEVUKWCQY6X15',
  description:
    'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
})

export const OBAddressType2CodeSchema = t.UnionEnum(
  ['BIZZ', 'DLVY', 'MLTO', 'PBOX', 'ADDR', 'HOME', 'CORR', 'STAT'],
  {
    example: 'BIZZ',
    description:
      'Identifies the nature of the postal address. <br /> For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
    default: undefined,
  },
)

export const StreetNameSchema = t.String({
  minLength: 1,
  maxLength: 140,
  example: 'Bank Street',
  description: 'Name of a street or thoroughfare.',
})

export const BuildingNumberSchema = t.String({
  minLength: 1,
  maxLength: 16,
  example: '11',
  description: 'Number that identifies the position of a building on a street.',
})

export const BuildingNameSchema = t.String({
  minLength: 1,
  maxLength: 140,
  description: 'Name of a referenced building.',
})

export const FloorSchema = t.String({
  minLength: 1,
  maxLength: 70,
  example: '11',
  description: 'Number that identifies the level within a building',
})

export const UnitNumberSchema = t.String({
  minLength: 1,
  maxLength: 16,
  example: 'A88',
  description: 'Number that identifies the unit of a specific address .',
})

export const RoomSchema = t.String({
  minLength: 1,
  maxLength: 70,
  example: 'Basement 03',
  description: 'Information that locates and identifies a room to form part of an address',
})

export const PostBoxSchema = t.String({
  minLength: 1,
  maxLength: 16,
  example: 'PO Box 123456',
  description:
    'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
})

export const TownNameSchema = t.String({
  minLength: 1,
  maxLength: 140,
  example: 'London',
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export const DistrictNameSchema = t.String({
  minLength: 1,
  maxLength: 140,
  example: 'Greater London',
  description:
    'Number that of the regional area, known as a district, which forms part of an address',
})

export const CareOfSchema = t.String({
  minLength: 1,
  maxLength: 140,
  example: 'Jane Smith',
  description:
    "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
})

export const PostCodeSchema = t.String({
  minLength: 1,
  maxLength: 16,
  example: 'EC2N 4AG',
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export const OBPostalAddress7Schema = t.Object(
  {
    AddressType: t.Optional(OBAddressType2CodeSchema),
    Department: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 70,
        example: 'Finance',
        description: 'Identification of a division of a large organisation or building.',
      }),
    ),
    SubDepartment: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 70,
        example: 'Payroll',
        description: 'Identification of a sub-division of a large organisation or building.',
      }),
    ),
    StreetName: t.Optional(StreetNameSchema),
    BuildingNumber: t.Optional(BuildingNumberSchema),
    BuildingName: t.Optional(BuildingNameSchema),
    Floor: t.Optional(FloorSchema),
    UnitNumber: t.Optional(UnitNumberSchema),
    Room: t.Optional(RoomSchema),
    PostBox: t.Optional(PostBoxSchema),
    TownLocationName: t.Optional(TownNameSchema),
    DistrictName: t.Optional(DistrictNameSchema),
    CareOf: t.Optional(CareOfSchema),
    PostCode: t.Optional(PostCodeSchema),
    TownName: t.Optional(TownNameSchema),
    CountrySubDivision: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identifies a subdivision of a country such as state, region, county.',
      }),
    ),
    Country: t.Optional(
      t.String({ pattern: '^[A-Z]{2,2}$', description: 'Nation with its own government.' }),
    ),
    AddressLine: t.Optional(
      t.Array(
        t.String({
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
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  },
)

export const OBIntermediaryAgentSchema = t.Object(
  {
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 140,
        description:
          'Name by which an agent is known and which is usually used to identify that agent.',
      }),
    ),
    SchemeName: t.Optional(OBInternalAccountIdentification4CodeSchema),
    Identification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
      }),
    ),
    LEI: t.Optional(LEISchema),
    PostalAddress: t.Optional(OBPostalAddress7Schema),
    ProcessingStatus: t.Optional(
      t.UnionEnum(['PDNG', 'RCVD', 'ACSP', 'ACSC', 'RJCT', 'UNKN', 'CANC'], {
        description:
          'Status of the payment at the Intermediary Agent. For a full list of enumeration values refer to `OBIntermediaryAgentStatus1Code` in `OB_Internal_CodeSet` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        default: undefined,
      }),
    ),
  },
  { description: 'The intermediary agent associated with this transaction.' },
)

export const ExternalCreditorReferenceType1CodeSchema = t.UnionEnum(
  ['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR'],
  {
    description:
      'Specifies the type of creditor reference as published in an external creditor reference type code set. For more information see `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const ExternalDocumentType1CodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBReferredDocumentInformationSchema = t.Object({
  Code: t.Optional(ExternalDocumentType1CodeSchema),
  Issuer: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 140,
      description: 'Identification of the issuer of the reference document type.',
    }),
  ),
  Number: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 35,
      description: 'Identification of the type specified for the referred document line.',
    }),
  ),
  RelatedDate: t.Optional(
    t.Date({ description: 'Date associated with the referred document line.' }),
  ),
  LineDetails: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 2048 }), {
      description: 'Set of elements used to provide the content of the referred document line.',
    }),
  ),
})

export const OBActiveCurrencyAndAmountSimpleTypeSchema = t.String({
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  example: '1209.06',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export const Identification3Schema = t.String({
  minLength: 1,
  maxLength: 256,
  example: '80200112344562',
  description:
    'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
})

export const Identification4Schema = t.String({
  minLength: 1,
  maxLength: 256,
  example: '80200112344562',
  description:
    'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
})

export const OBRemittanceInformationStructuredSchema = t.Object({
  ReferredDocumentInformation: t.Optional(t.Array(OBReferredDocumentInformationSchema)),
  ReferredDocumentAmount: t.Optional(OBActiveCurrencyAndAmountSimpleTypeSchema),
  CreditorReferenceInformation: t.Optional(
    t.Object(
      {
        Code: t.Optional(ExternalCreditorReferenceType1CodeSchema),
        Issuer: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 35,
            description: 'Entity that assigns the identification.',
          }),
        ),
        Reference: t.Optional(
          t.String({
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
  Invoicer: t.Optional(Identification3Schema),
  Invoicee: t.Optional(Identification4Schema),
  TaxRemittance: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 140,
      description: 'Provides remittance information about a payment made for tax-related purposes.',
    }),
  ),
  AdditionalRemittanceInformation: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 140 }), {
      maxItems: 3,
      description:
        'Additional information, in free text form, to complement the structured remittance information.',
    }),
  ),
})

export const OBRemittanceInformation2Schema = t.Object(
  {
    Structured: t.Optional(t.Array(OBRemittanceInformationStructuredSchema)),
    Unstructured: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 140 }), {
        description:
          "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
      }),
    ),
  },
  {
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
  },
)

export const OBUltimateCreditor1Schema = t.Object(
  {
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 140,
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      }),
    ),
    Identification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description: 'Identification assigned by an institution.',
      }),
    ),
    LEI: t.Optional(LEISchema),
    SchemeName: t.Optional(OBInternalAccountIdentification4CodeSchema),
    PostalAddress: t.Optional(OBPostalAddress7Schema),
  },
  { description: 'Ultimate party to which an amount of money is due.' },
)

export const OBUltimateDebtor1Schema = t.Object(
  {
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 140,
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      }),
    ),
    Identification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description: 'Identification assigned by an institution.',
      }),
    ),
    LEI: t.Optional(LEISchema),
    SchemeName: t.Optional(OBInternalAccountIdentification4CodeSchema),
    PostalAddress: t.Optional(OBPostalAddress7Schema),
  },
  { description: 'Ultimate party that owes an amount of money to the (ultimate) creditor.' },
)

export const OBFrequency6CodeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'MNTH',
    description:
      'For a full list of values see `OBFrequency6Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const Frequency1Schema = t.String({
  pattern:
    '^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  description:
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export const PointInTimeSchema = t.String({
  maxLength: 2,
  example: '00',
  description:
    'Exact2NumericText - Further information on the exact point in time the event should take place. Specifies a frequency in terms of an exact point in time or moment within a specified frequency type. Note: should not be used alongside `CountPerPeriod`.',
})

export const OBFrequency6Schema = t.Object(
  {
    Type: t.Union([OBFrequency6CodeSchema, Frequency1Schema]),
    CountPerPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'Number of instructions to be created and processed during the specified period. Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
      }),
    ),
    PointInTime: t.Optional(PointInTimeSchema),
  },
  {
    description:
      'Regularity with which credit transfer instructions are to be created and processed',
  },
)

export const ExternalProxyAccountType1CodeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'TELE',
    description:
      'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For more information and a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBProxy1Schema = t.Object(
  {
    Identification: t.String({
      minLength: 1,
      maxLength: 2048,
      example: '2360549017905188',
      description:
        'Identification used to indicate the account identification under another specified name.',
    }),
    Code: ExternalProxyAccountType1CodeSchema,
    Type: t.Optional(
      t.String({ minLength: 1, maxLength: 35, description: 'Type of the proxy identification.' }),
    ),
  },
  { description: 'Specifies an alternate assumed name for the identification of the account.' },
)

export const AccountIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  example: '22289',
  description:
    'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
})

export const ActiveOrHistoricCurrencyCode0Schema = t.String({
  pattern: '^[A-Z]{3,3}$',
  description:
    'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
})

export const ActiveOrHistoricCurrencyCode1Schema = t.String({
  pattern: '^[A-Z]{3,3}$',
  example: 'GBP',
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export const AddressLineSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description:
    'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
})

export const BeneficiaryIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  example: 'Ben1',
  description:
    'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
})

export const BookingDateTimeSchema = t.Date({
  description:
    "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
})

export const CountryCodeSchema = t.String({
  pattern: '^[A-Z]{2,2}$',
  description: 'Nation with its own government, occupying a particular territory.',
})

export const CountrySubDivisionSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Identifies a subdivision of a country eg, state, region, county.',
})

export const CreationDateTimeSchema = t.Date({
  example: '2024-05-29T00:00:00Z',
  description:
    'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const DateSchema = t.Date({
  description:
    'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
})

export const DateTimeSchema = t.Date({
  example: '2024-05-29T00:00:00Z',
  description:
    'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const DebtorReferenceSchema = t.String({
  minLength: 1,
  maxLength: 35,
  example: 'REF51561806',
  description:
    'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
})

export const Description0Schema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Specifies the description of the account type.',
})

export const Description1Schema = t.String({
  minLength: 1,
  maxLength: 128,
  example: 'International usage charge',
  description: 'Description that may be available for the statement fee.',
})

export const Description2Schema = t.String({
  minLength: 1,
  maxLength: 128,
  example: 'Interest occurred over statement duration',
  description: 'Description that may be available for the statement interest.',
})

export const Description3Schema = t.String({
  minLength: 1,
  maxLength: 350,
  description: 'Description to describe the purpose of the code',
})

export const DirectDebitIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
})

export const EmailAddressSchema = t.String({
  minLength: 1,
  maxLength: 256,
  example: 'd.user@semiotec.co.jp',
  description: 'Address for electronic mail (e-mail).',
})

export const EndDateTimeSchema = t.Date({
  example: '2017-07-12T00:00:00+00:00',
  description:
    'Date and time at which the statement period ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const FileSchema = t.Object({})

export const FinalPaymentDateTimeSchema = t.Date({
  description:
    'The date on which the final payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const FirstPaymentDateTimeSchema = t.Date({
  description:
    'The date on which the first payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const FullLegalNameSchema = t.String({
  minLength: 1,
  maxLength: 350,
  example: 'Jane Smith',
  description: 'The full legal name of the party.',
})

export const ISODateTimeSchema = t.Date({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const Identification0Schema = t.String({
  minLength: 1,
  maxLength: 256,
  example: '80200112344562',
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export const Identification1Schema = t.String({
  minLength: 1,
  maxLength: 35,
  example: '80200112344562',
  description: 'Unique and unambiguous identification of the servicing institution.',
})

export const Identification2Schema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
})

export const LastPaymentDateTimeSchema = t.Date({
  example: '2017-07-12T00:00:00+00:00',
  description:
    'The date on which the last (most recent) payment for a Standing Order schedule was made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const LinksSchema = t.Object(
  {
    Self: t.String({ format: 'uri' }),
    First: t.Optional(t.String({ format: 'uri' })),
    Prev: t.Optional(t.String({ format: 'uri' })),
    Next: t.Optional(t.String({ format: 'uri' })),
    Last: t.Optional(t.String({ format: 'uri' })),
  },
  { additionalProperties: false, description: 'Links relevant to the payload' },
)

export const MandateIdentificationSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
})

export const MaturityDateSchema = t.Date({
  description:
    'Maturity date of the account. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const MetaSchema = t.Object(
  {
    TotalPages: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    FirstAvailableDateTime: t.Optional(ISODateTimeSchema),
    LastAvailableDateTime: t.Optional(ISODateTimeSchema),
  },
  {
    additionalProperties: false,
    title: 'MetaData',
    description: 'Meta Data relevant to the payload',
  },
)

export const Name0Schema = t.String({
  minLength: 1,
  maxLength: 350,
  example: 'Jane Smith',
  description:
    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
})

export const Name1Schema = t.String({
  minLength: 1,
  maxLength: 140,
  example: 'Agent Name',
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export const Name2Schema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Name of Service User.',
})

export const Name3Schema = t.String({
  minLength: 1,
  maxLength: 350,
  example: 'Mx Jane Smith',
  description: 'Name by which a party is known and which is usually used to identify that party.',
})

export const Name4Schema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Long name associated with the code',
})

export const NextPaymentDateTimeSchema = t.Date({
  example: '2017-07-12T00:00:00+00:00',
  description:
    'The date on which the next payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const NicknameSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description:
    'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
})

export const NumberOfPaymentsSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
})

export const Number0Schema = t.Integer({
  maximum: 9007199254740991,
  description:
    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
})

export const Number1Schema = t.Integer({
  maximum: 9007199254740991,
  description:
    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
})

export const OBInternalAccountStatus1CodeSchema = t.UnionEnum(
  ['Deleted', 'Disabled', 'Enabled', 'Pending', 'ProForma'],
  {
    example: 'Enabled',
    description:
      'Specifies the status of account resource in code form. <br />\nFor a full list of enumeration values refer to `OBInternalAccountStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const StatusUpdateDateTimeSchema = t.Date({
  description:
    'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const OBInternalAccountType1CodeSchema = t.UnionEnum(['Business', 'Personal'], {
  description:
    "Specifies the type of account (personal or business). <br /> For a full list of enumeration values refer to 'OBInternalAccountType1Code' in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
  default: undefined,
})

export const OBExternalAccountSubType1CodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Specifies the sub type of account (product family group) <br /> For a full list of enumeration values refer to `OBExternalCashAccountType1Code` *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OpeningDateSchema = t.Date({
  description:
    'Date on which the account and related basic services are effectively operational for the account owner. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const OBInternalSwitchStatusCodeSchema = t.String({
  description:
    'Specifies the switch status for the account, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalSwitchStatusCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const SecondaryIdentificationSchema = t.String({
  minLength: 1,
  maxLength: 34,
  example: '87562298675897',
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export const OBFrequency2Schema = t.UnionEnum(
  ['YEAR', 'DAIL', 'INDA', 'MNTH', 'QURT', 'MIAN', 'TEND', 'MOVE', 'WEEK', 'NONE', 'SLCT'],
  {
    description:
      'For a full list of enumeration values refer to `OBFrequency2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
    default: undefined,
  },
)

export const OBCommunicationMethodSchema = t.UnionEnum(['EMAL', 'FAXI', 'FILE', 'ONLI', 'POST'], {
  description:
    'For a full list of enumeration values see `OBExternalCommunicationMethod2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets) ',
  default: undefined,
})

export const OBFileFormatSchema = t.UnionEnum(['DPDF', 'DXML', 'SDSH', 'WORD', 'XSLT', 'DCSV'], {
  description:
    'For a full list of enumeration values refer to `ExternalDocumentFormat1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
  default: undefined,
})

export const StatementFrequencyAndFormatSchema = t.Array(
  t.Object(
    {
      Frequency: t.Optional(OBFrequency2Schema),
      CommunicationMethod: t.Optional(OBCommunicationMethodSchema),
      Format: t.Optional(OBFileFormatSchema),
      DeliveryAddress: t.Optional(OBPostalAddress7Schema),
    },
    { description: 'Frequency and format of statements for an account' },
  ),
)

export const OBInternalFinancialInstitutionIdentification4CodeSchema = t.String({
  example: 'UK.OBIE.BICFI',
  description:
    'Name of the identification scheme, in a coded form as published in an external list.<br/> For a full list of enumeration values refer to `OBInternalFinancialInstitutionIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBBranchAndFinancialInstitutionIdentification50Schema = t.Object(
  {
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
    Identification: Identification1Schema,
    Name: t.Optional(Name1Schema),
  },
  {
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
  },
)

export const OBAccount6Schema = t.Object(
  {
    AccountId: AccountIdSchema,
    Status: t.Optional(OBInternalAccountStatus1CodeSchema),
    StatusUpdateDateTime: t.Optional(StatusUpdateDateTimeSchema),
    Currency: t.Optional(ActiveOrHistoricCurrencyCode0Schema),
    AccountCategory: t.Optional(OBInternalAccountType1CodeSchema),
    AccountTypeCode: t.Optional(OBExternalAccountSubType1CodeSchema),
    Description: t.Optional(Description0Schema),
    Nickname: t.Optional(NicknameSchema),
    OpeningDate: t.Optional(OpeningDateSchema),
    MaturityDate: t.Optional(MaturityDateSchema),
    SwitchStatus: t.Optional(OBInternalSwitchStatusCodeSchema),
    Account: t.Optional(
      t.Array(
        t.Object(
          {
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: t.Optional(Name0Schema),
            LEI: t.Optional(LEISchema),
            SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
          },
          { description: 'Provides the details to identify an account.' },
        ),
      ),
    ),
    StatementFrequencyAndFormat: t.Optional(StatementFrequencyAndFormatSchema),
    Servicer: t.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
  },
  {
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountCategory  \n  * Data.AccountTypeCode\n\nFor all other accounts, the fields must be populated by the ASPSP.',
  },
)

export const OBAccount6BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    Status: t.Optional(OBInternalAccountStatus1CodeSchema),
    StatusUpdateDateTime: t.Optional(StatusUpdateDateTimeSchema),
    Currency: t.Optional(ActiveOrHistoricCurrencyCode0Schema),
    AccountCategory: t.Optional(OBInternalAccountType1CodeSchema),
    AccountTypeCode: t.Optional(OBExternalAccountSubType1CodeSchema),
    Description: t.Optional(Description0Schema),
    Nickname: t.Optional(NicknameSchema),
    OpeningDate: t.Optional(OpeningDateSchema),
    MaturityDate: t.Optional(MaturityDateSchema),
    SwitchStatus: t.Optional(OBInternalSwitchStatusCodeSchema),
  },
  {
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export const OBAccount6DetailSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    Status: t.Optional(OBInternalAccountStatus1CodeSchema),
    StatusUpdateDateTime: t.Optional(StatusUpdateDateTimeSchema),
    Currency: t.Optional(ActiveOrHistoricCurrencyCode0Schema),
    AccountCategory: t.Optional(OBInternalAccountType1CodeSchema),
    AccountTypeCode: t.Optional(OBExternalAccountSubType1CodeSchema),
    Description: t.Optional(Description0Schema),
    Nickname: t.Optional(NicknameSchema),
    OpeningDate: t.Optional(OpeningDateSchema),
    MaturityDate: t.Optional(MaturityDateSchema),
    SwitchStatus: t.Optional(OBInternalSwitchStatusCodeSchema),
    Account: t.Array(
      t.Object(
        {
          SchemeName: OBInternalAccountIdentification4CodeSchema,
          Identification: Identification0Schema,
          Name: t.Optional(Name0Schema),
          LEI: t.Optional(LEISchema),
          SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
        },
        { description: 'Provides the details to identify an account.' },
      ),
    ),
    StatementFrequencyAndFormat: t.Optional(StatementFrequencyAndFormatSchema),
    Servicer: t.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
  },
  {
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export const OBActiveOrHistoricCurrencyAndAmount0Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the most recent direct debit collection.' },
)

export const OBActiveOrHistoricCurrencyAndAmount1Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    description:
      'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
  },
)

export const OBActiveOrHistoricCurrencyAndAmount10Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Transaction charges to be paid by the charge bearer.' },
)

export const OBActiveOrHistoricCurrencyAndAmount11Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the last (most recent) Standing Order instruction.' },
)

export const OBActiveOrHistoricCurrencyAndAmount2Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the first Standing Order' },
)

export const OBActiveOrHistoricCurrencyAndAmount3Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the next Standing Order.' },
)

export const OBActiveOrHistoricCurrencyAndAmount4Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'The amount of the final Standing Order' },
)

export const OBActiveOrHistoricCurrencyAndAmount5Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Amount of money associated with the statement benefit type.' },
)

export const OBActiveOrHistoricCurrencyAndAmount6Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Amount of money associated with the statement fee type.' },
)

export const OBActiveOrHistoricCurrencyAndAmount7Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Amount of money associated with the statement interest amount type.' },
)

export const OBExternalBalanceSubType1CodeSchema = t.UnionEnum(['BCUR', 'LCUR'], {
  description: 'Amount sub type, in a coded form. Default if not specified is BCUR of the account.',
  default: undefined,
})

export const OBActiveOrHistoricCurrencyAndAmount8Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
    SubType: t.Optional(OBExternalBalanceSubType1CodeSchema),
  },
  { description: 'Amount of money associated with the amount type.' },
)

export const OBActiveOrHistoricCurrencyAndAmount9Schema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  { description: 'Amount of money in the cash transaction entry.' },
)

export const OBBCAData1Schema = t.Object(
  {
    ProductDetails: t.Optional(
      t.Object(
        {
          Segment: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'ClientAccount',
                  'Standard',
                  'NonCommercialChaitiesClbSoc',
                  'NonCommercialPublicAuthGovt',
                  'Religious',
                  'SectorSpecific',
                  'Startup',
                  'Switcher',
                ],
                {
                  description:
                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
                  default: undefined,
                },
              ),
              {
                title: 'Segment',
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
              },
            ),
          ),
          FeeFreeLength: t.Optional(
            t.Number({
              format: 'float',
              title: 'FeeFreeLength',
              description: 'The length/duration of the fee free period',
            }),
          ),
          FeeFreeLengthPeriod: t.Optional(
            t.UnionEnum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'], {
              title: 'FeeFreeLengthPeriod',
              description:
                'The unit of period (days, weeks, months etc.) of the promotional length',
              default: undefined,
            }),
          ),
          Notes: t.Optional(
            t.Array(
              t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              {
                title: 'Notes',
                description: 'Optional additional notes to supplement the Core product details',
              },
            ),
          ),
        },
        { additionalProperties: false, title: 'ProductDetails' },
      ),
    ),
    CreditInterest: t.Optional(
      t.Object(
        {
          TierBandSet: t.Array(
            t.Object(
              {
                TierBandMethod: t.UnionEnum(['Banded', 'Tiered', 'Whole'], {
                  title: 'TierBandMethod',
                  description:
                    'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
                  default: undefined,
                }),
                CalculationMethod: t.Optional(
                  t.UnionEnum(['Compound', 'SimpleInterest'], {
                    title: 'CalculationMethod',
                    description: 'Methods of calculating interest',
                    default: undefined,
                  }),
                ),
                Destination: t.UnionEnum(['PayAway', 'SelfCredit'], {
                  title: 'Destination',
                  description:
                    'Describes whether accrued interest is payable only to the BCA or to another bank account',
                  default: undefined,
                }),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the Tier Band Set details',
                    },
                  ),
                ),
                TierBand: t.Array(
                  t.Object(
                    {
                      Identification: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 35,
                          title: 'Identification',
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a BCA.',
                        }),
                      ),
                      TierValueMinimum: t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'TierValueMinimum',
                        description:
                          'Minimum deposit value for which the credit interest tier applies.',
                      }),
                      TierValueMaximum: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'TierValueMaximum',
                          description:
                            'Maximum deposit value for which the credit interest tier applies.',
                        }),
                      ),
                      CalculationFrequency: t.Optional(
                        t.UnionEnum(
                          [
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ],
                          {
                            title: 'CalculationFrequency',
                            description: 'How often is credit interest calculated for the account.',
                            default: undefined,
                          },
                        ),
                      ),
                      ApplicationFrequency: t.UnionEnum(
                        [
                          'Daily',
                          'HalfYearly',
                          'Monthly',
                          'Other',
                          'Quarterly',
                          'PerStatementDate',
                          'Weekly',
                          'Yearly',
                        ],
                        {
                          title: 'ApplicationFrequency',
                          description:
                            "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                          default: undefined,
                        },
                      ),
                      DepositInterestAppliedCoverage: t.Optional(
                        t.UnionEnum(['Banded', 'Tiered', 'Whole'], {
                          title: 'DepositInterestAppliedCoverage',
                          description: 'Amount on which Interest applied.',
                          default: undefined,
                        }),
                      ),
                      FixedVariableInterestRateType: t.UnionEnum(['Fixed', 'Variable'], {
                        title: 'FixedVariableInterestRateType',
                        description: 'Type of interest rate, Fixed or Variable',
                        default: undefined,
                      }),
                      AER: t.String({
                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'AER',
                        description:
                          'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                      }),
                      BankInterestRateType: t.Optional(
                        t.UnionEnum(['Gross', 'Other'], {
                          title: 'BankInterestRateType',
                          description:
                            'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                          default: undefined,
                        }),
                      ),
                      BankInterestRate: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'BankInterestRate',
                          description: 'Bank Interest for the BCA product',
                        }),
                      ),
                      Notes: t.Optional(
                        t.Array(
                          t.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            title: 'Notes',
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          },
                        ),
                      ),
                      OtherBankInterestType: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherBankInterestType',
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherApplicationFrequency: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherApplicationFrequency',
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherCalculationFrequency: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherCalculationFrequency',
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          },
                        ),
                      ),
                    },
                    { description: 'Tier Band Details' },
                  ),
                  { minItems: 1, title: 'TierBand', description: 'Tier Band Details' },
                ),
              },
              {
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              },
            ),
            {
              minItems: 1,
              title: 'TierBandSet',
              description: 'The group of tiers or bands for which credit interest can be applied.',
            },
          ),
        },
        {
          additionalProperties: false,
          title: 'CreditInterest',
          description: 'Details about the interest that may be payable to the BCA account holders',
        },
      ),
    ),
    Overdraft: t.Optional(
      t.Object(
        {
          Notes: t.Optional(
            t.Array(
              t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { title: 'Notes', description: 'Associated Notes about the overdraft rates' },
            ),
          ),
          OverdraftTierBandSet: t.Array(
            t.Object(
              {
                TierBandMethod: t.UnionEnum(['Banded', 'Tiered', 'Whole'], {
                  title: 'TierBandMethod',
                  description:
                    "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  default: undefined,
                }),
                OverdraftType: t.Optional(
                  t.UnionEnum(['Committed', 'OnDemand'], {
                    title: 'OverdraftType',
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                    default: undefined,
                  }),
                ),
                Identification: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 35,
                    title: 'Identification',
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  }),
                ),
                AuthorisedIndicator: t.Optional(
                  t.Boolean({
                    title: 'AuthorisedIndicator',
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  }),
                ),
                BufferAmount: t.Optional(
                  t.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    title: 'BufferAmount',
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  }),
                ),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                    },
                  ),
                ),
                OverdraftTierBand: t.Array(
                  t.Object(
                    {
                      Identification: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 35,
                          title: 'Identification',
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                        }),
                      ),
                      TierValueMin: t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'TierValueMin',
                        description: 'Minimum value of Overdraft Tier/Band',
                      }),
                      TierValueMax: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'TierValueMax',
                          description: 'Maximum value of Overdraft Tier/Band',
                        }),
                      ),
                      EAR: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'EAR',
                          description:
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                        }),
                      ),
                      RepresentativeAPR: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'RepresentativeAPR',
                          description:
                            'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                        }),
                      ),
                      AgreementLengthMin: t.Optional(
                        t.Number({
                          format: 'float',
                          title: 'AgreementLengthMin',
                          description:
                            'Specifies the minimum length of a band for a fixed overdraft agreement',
                        }),
                      ),
                      AgreementLengthMax: t.Optional(
                        t.Number({
                          format: 'float',
                          title: 'AgreementLengthMax',
                          description:
                            'Specifies the maximum length of a band for a fixed overdraft agreement',
                        }),
                      ),
                      AgreementPeriod: t.Optional(
                        t.UnionEnum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'], {
                          title: 'AgreementPeriod',
                          description: 'Specifies the period of a fixed length overdraft agreement',
                          default: undefined,
                        }),
                      ),
                      OverdraftInterestChargingCoverage: t.Optional(
                        t.UnionEnum(['Banded', 'Tiered', 'Whole'], {
                          title: 'OverdraftInterestChargingCoverage',
                          description:
                            'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                          default: undefined,
                        }),
                      ),
                      BankGuaranteedIndicator: t.Optional(
                        t.Boolean({
                          title: 'BankGuaranteedIndicator',
                          description:
                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                        }),
                      ),
                      Notes: t.Optional(
                        t.Array(
                          t.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            title: 'Notes',
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          },
                        ),
                      ),
                      OverdraftFeesCharges: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              OverdraftFeeChargeCap: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      FeeType: t.Array(
                                        t.UnionEnum(
                                          [
                                            'ArrangedOverdraft',
                                            'AnnualReview',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ],
                                          { description: 'Overdraft fee type', default: undefined },
                                        ),
                                        {
                                          minItems: 1,
                                          title: 'FeeType',
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                        title: 'MinMaxType',
                                        description: 'Min Max type',
                                        default: undefined,
                                      }),
                                      FeeCapOccurrence: t.Optional(
                                        t.Number({
                                          format: 'float',
                                          title: 'FeeCapOccurrence',
                                          description:
                                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                        }),
                                      ),
                                      FeeCapAmount: t.Optional(
                                        t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          title: 'FeeCapAmount',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      CappingPeriod: t.Optional(
                                        t.UnionEnum(
                                          ['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'],
                                          {
                                            title: 'CappingPeriod',
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            default: undefined,
                                          },
                                        ),
                                      ),
                                      Notes: t.Optional(
                                        t.Array(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            title: 'Notes',
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: t.Optional(
                                        t.Array(
                                          t.Object(
                                            {
                                              Code: t.Optional(
                                                t.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  title: 'Code',
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Name: t.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                title: 'Name',
                                                description: 'Long name associated with the code',
                                              }),
                                              Description: t.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                title: 'Description',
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
                                            title: 'OtherFeeType',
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
                                    title: 'OverdraftFeeChargeCap',
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeDetail: t.Array(
                                t.Object(
                                  {
                                    FeeType: t.UnionEnum(
                                      [
                                        'ArrangedOverdraft',
                                        'AnnualReview',
                                        'EmergencyBorrowing',
                                        'BorrowingItem',
                                        'OverdraftRenewal',
                                        'OverdraftSetup',
                                        'Surcharge',
                                        'TempOverdraft',
                                        'UnauthorisedBorrowing',
                                        'UnauthorisedPaidTrans',
                                        'Other',
                                        'UnauthorisedUnpaidTrans',
                                      ],
                                      {
                                        title: 'FeeType',
                                        description: 'Overdraft fee type',
                                        default: undefined,
                                      },
                                    ),
                                    NegotiableIndicator: t.Optional(
                                      t.Boolean({
                                        title: 'NegotiableIndicator',
                                        description:
                                          'Indicates whether fee and charges are negotiable',
                                      }),
                                    ),
                                    OverdraftControlIndicator: t.Optional(
                                      t.Boolean({
                                        title: 'OverdraftControlIndicator',
                                        description:
                                          "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                      }),
                                    ),
                                    IncrementalBorrowingAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'IncrementalBorrowingAmount',
                                        description:
                                          'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                      }),
                                    ),
                                    FeeAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeAmount',
                                        description:
                                          'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      }),
                                    ),
                                    FeeRate: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeRate',
                                        description:
                                          'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    FeeRateType: t.Optional(
                                      t.UnionEnum(['Gross', 'Other'], {
                                        title: 'FeeRateType',
                                        description:
                                          'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                        default: undefined,
                                      }),
                                    ),
                                    ApplicationFrequency: t.UnionEnum(
                                      [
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
                                      ],
                                      {
                                        title: 'ApplicationFrequency',
                                        description:
                                          'Frequency at which the overdraft charge is applied to the account',
                                        default: undefined,
                                      },
                                    ),
                                    CalculationFrequency: t.Optional(
                                      t.UnionEnum(
                                        [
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
                                        ],
                                        {
                                          title: 'CalculationFrequency',
                                          description:
                                            'How often is the overdraft fee/charge calculated for the account.',
                                          default: undefined,
                                        },
                                      ),
                                    ),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          title: 'Notes',
                                          description:
                                            'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                        },
                                      ),
                                    ),
                                    OverdraftFeeChargeCap: t.Optional(
                                      t.Array(
                                        t.Object(
                                          {
                                            FeeType: t.Array(
                                              t.UnionEnum(
                                                [
                                                  'ArrangedOverdraft',
                                                  'AnnualReview',
                                                  'EmergencyBorrowing',
                                                  'BorrowingItem',
                                                  'OverdraftRenewal',
                                                  'OverdraftSetup',
                                                  'Surcharge',
                                                  'TempOverdraft',
                                                  'UnauthorisedBorrowing',
                                                  'UnauthorisedPaidTrans',
                                                  'Other',
                                                  'UnauthorisedUnpaidTrans',
                                                ],
                                                {
                                                  description: 'Overdraft fee type',
                                                  default: undefined,
                                                },
                                              ),
                                              {
                                                minItems: 1,
                                                title: 'FeeType',
                                                description:
                                                  'Fee/charge type which is being capped',
                                              },
                                            ),
                                            MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                              title: 'MinMaxType',
                                              description: 'Min Max type',
                                              default: undefined,
                                            }),
                                            FeeCapOccurrence: t.Optional(
                                              t.Number({
                                                format: 'float',
                                                title: 'FeeCapOccurrence',
                                                description:
                                                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                              }),
                                            ),
                                            FeeCapAmount: t.Optional(
                                              t.String({
                                                pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                                title: 'FeeCapAmount',
                                                description: 'Cap amount charged for a fee/charge',
                                              }),
                                            ),
                                            CappingPeriod: t.Optional(
                                              t.UnionEnum(
                                                [
                                                  'Day',
                                                  'Half Year',
                                                  'Month',
                                                  'Quarter',
                                                  'Week',
                                                  'Year',
                                                ],
                                                {
                                                  title: 'CappingPeriod',
                                                  description:
                                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                  default: undefined,
                                                },
                                              ),
                                            ),
                                            Notes: t.Optional(
                                              t.Array(
                                                t.String({
                                                  minLength: 1,
                                                  maxLength: 2000,
                                                  description: 'maxLength 2000 text',
                                                }),
                                                {
                                                  title: 'Notes',
                                                  description:
                                                    'Notes related to Overdraft fee charge cap',
                                                },
                                              ),
                                            ),
                                            OtherFeeType: t.Optional(
                                              t.Array(
                                                t.Object(
                                                  {
                                                    Code: t.Optional(
                                                      t.String({
                                                        pattern: '^\\w{0,4}$',
                                                        minLength: 0,
                                                        maxLength: 4,
                                                        title: 'Code',
                                                        description:
                                                          'The four letter Mnemonic used within an XML file to identify a code',
                                                      }),
                                                    ),
                                                    Name: t.String({
                                                      minLength: 1,
                                                      maxLength: 70,
                                                      title: 'Name',
                                                      description:
                                                        'Long name associated with the code',
                                                    }),
                                                    Description: t.String({
                                                      minLength: 1,
                                                      maxLength: 350,
                                                      title: 'Description',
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
                                                  title: 'OtherFeeType',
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
                                          title: 'OverdraftFeeChargeCap',
                                          description:
                                            'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherFeeType',
                                          description:
                                            'Other Fee type which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherFeeRateType: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherFeeRateType',
                                          description:
                                            'Other fee rate type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherApplicationFrequency: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherApplicationFrequency',
                                          description:
                                            'Other application frequencies that are not available in the standard code list',
                                        },
                                      ),
                                    ),
                                    OtherCalculationFrequency: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherCalculationFrequency',
                                          description:
                                            'Other calculation frequency which is not available in the standard code set.',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Details about the fees/charges' },
                                ),
                                {
                                  minItems: 1,
                                  title: 'OverdraftFeeChargeDetail',
                                  description: 'Details about the fees/charges',
                                },
                              ),
                            },
                            { description: 'Overdraft fees and charges' },
                          ),
                          {
                            title: 'OverdraftFeesCharges',
                            description: 'Overdraft fees and charges',
                          },
                        ),
                      ),
                    },
                    { description: 'Provides overdraft details for a specific tier or band' },
                  ),
                  {
                    minItems: 1,
                    title: 'OverdraftTierBand',
                    description: 'Provides overdraft details for a specific tier or band',
                  },
                ),
                OverdraftFeesCharges: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        OverdraftFeeChargeCap: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                FeeType: t.Array(
                                  t.UnionEnum(
                                    [
                                      'ArrangedOverdraft',
                                      'AnnualReview',
                                      'EmergencyBorrowing',
                                      'BorrowingItem',
                                      'OverdraftRenewal',
                                      'OverdraftSetup',
                                      'Surcharge',
                                      'TempOverdraft',
                                      'UnauthorisedBorrowing',
                                      'UnauthorisedPaidTrans',
                                      'Other',
                                      'UnauthorisedUnpaidTrans',
                                    ],
                                    { description: 'Overdraft fee type', default: undefined },
                                  ),
                                  {
                                    minItems: 1,
                                    title: 'FeeType',
                                    description: 'Fee/charge type which is being capped',
                                  },
                                ),
                                MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                  title: 'MinMaxType',
                                  description: 'Min Max type',
                                  default: undefined,
                                }),
                                FeeCapOccurrence: t.Optional(
                                  t.Number({
                                    format: 'float',
                                    title: 'FeeCapOccurrence',
                                    description:
                                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                  }),
                                ),
                                FeeCapAmount: t.Optional(
                                  t.String({
                                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                    title: 'FeeCapAmount',
                                    description: 'Cap amount charged for a fee/charge',
                                  }),
                                ),
                                CappingPeriod: t.Optional(
                                  t.UnionEnum(
                                    ['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'],
                                    {
                                      title: 'CappingPeriod',
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                      default: undefined,
                                    },
                                  ),
                                ),
                                Notes: t.Optional(
                                  t.Array(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 2000,
                                      description: 'maxLength 2000 text',
                                    }),
                                    {
                                      title: 'Notes',
                                      description: 'Notes related to Overdraft fee charge cap',
                                    },
                                  ),
                                ),
                                OtherFeeType: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        Code: t.Optional(
                                          t.String({
                                            pattern: '^\\w{0,4}$',
                                            minLength: 0,
                                            maxLength: 4,
                                            title: 'Code',
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Name: t.String({
                                          minLength: 1,
                                          maxLength: 70,
                                          title: 'Name',
                                          description: 'Long name associated with the code',
                                        }),
                                        Description: t.String({
                                          minLength: 1,
                                          maxLength: 350,
                                          title: 'Description',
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
                                      title: 'OtherFeeType',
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
                              title: 'OverdraftFeeChargeCap',
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            },
                          ),
                        ),
                        OverdraftFeeChargeDetail: t.Array(
                          t.Object(
                            {
                              FeeType: t.UnionEnum(
                                [
                                  'ArrangedOverdraft',
                                  'AnnualReview',
                                  'EmergencyBorrowing',
                                  'BorrowingItem',
                                  'OverdraftRenewal',
                                  'OverdraftSetup',
                                  'Surcharge',
                                  'TempOverdraft',
                                  'UnauthorisedBorrowing',
                                  'UnauthorisedPaidTrans',
                                  'Other',
                                  'UnauthorisedUnpaidTrans',
                                ],
                                {
                                  title: 'FeeType',
                                  description: 'Overdraft fee type',
                                  default: undefined,
                                },
                              ),
                              NegotiableIndicator: t.Optional(
                                t.Boolean({
                                  title: 'NegotiableIndicator',
                                  description: 'Indicates whether fee and charges are negotiable',
                                }),
                              ),
                              OverdraftControlIndicator: t.Optional(
                                t.Boolean({
                                  title: 'OverdraftControlIndicator',
                                  description:
                                    "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                }),
                              ),
                              IncrementalBorrowingAmount: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'IncrementalBorrowingAmount',
                                  description:
                                    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                }),
                              ),
                              FeeAmount: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'FeeAmount',
                                  description:
                                    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                }),
                              ),
                              FeeRate: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'FeeRate',
                                  description:
                                    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              FeeRateType: t.Optional(
                                t.UnionEnum(['Gross', 'Other'], {
                                  title: 'FeeRateType',
                                  description:
                                    'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  default: undefined,
                                }),
                              ),
                              ApplicationFrequency: t.UnionEnum(
                                [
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
                                ],
                                {
                                  title: 'ApplicationFrequency',
                                  description:
                                    'Frequency at which the overdraft charge is applied to the account',
                                  default: undefined,
                                },
                              ),
                              CalculationFrequency: t.Optional(
                                t.UnionEnum(
                                  [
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
                                  ],
                                  {
                                    title: 'CalculationFrequency',
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                    default: undefined,
                                  },
                                ),
                              ),
                              Notes: t.Optional(
                                t.Array(
                                  t.String({
                                    minLength: 1,
                                    maxLength: 2000,
                                    description: 'maxLength 2000 text',
                                  }),
                                  {
                                    title: 'Notes',
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeCap: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      FeeType: t.Array(
                                        t.UnionEnum(
                                          [
                                            'ArrangedOverdraft',
                                            'AnnualReview',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ],
                                          { description: 'Overdraft fee type', default: undefined },
                                        ),
                                        {
                                          minItems: 1,
                                          title: 'FeeType',
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                        title: 'MinMaxType',
                                        description: 'Min Max type',
                                        default: undefined,
                                      }),
                                      FeeCapOccurrence: t.Optional(
                                        t.Number({
                                          format: 'float',
                                          title: 'FeeCapOccurrence',
                                          description:
                                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                        }),
                                      ),
                                      FeeCapAmount: t.Optional(
                                        t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          title: 'FeeCapAmount',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      CappingPeriod: t.Optional(
                                        t.UnionEnum(
                                          ['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'],
                                          {
                                            title: 'CappingPeriod',
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            default: undefined,
                                          },
                                        ),
                                      ),
                                      Notes: t.Optional(
                                        t.Array(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            title: 'Notes',
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: t.Optional(
                                        t.Array(
                                          t.Object(
                                            {
                                              Code: t.Optional(
                                                t.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  title: 'Code',
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Name: t.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                title: 'Name',
                                                description: 'Long name associated with the code',
                                              }),
                                              Description: t.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                title: 'Description',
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
                                            title: 'OtherFeeType',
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
                                    title: 'OverdraftFeeChargeCap',
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  },
                                ),
                              ),
                              OtherFeeType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherFeeType',
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherFeeRateType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherFeeRateType',
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherApplicationFrequency: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherApplicationFrequency',
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  },
                                ),
                              ),
                              OtherCalculationFrequency: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherCalculationFrequency',
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  },
                                ),
                              ),
                            },
                            { description: 'Details about the fees/charges' },
                          ),
                          {
                            minItems: 1,
                            title: 'OverdraftFeeChargeDetail',
                            description: 'Details about the fees/charges',
                          },
                        ),
                      },
                      { description: 'Overdraft fees and charges details' },
                    ),
                    {
                      title: 'OverdraftFeesCharges',
                      description: 'Overdraft fees and charges details',
                    },
                  ),
                ),
              },
              { description: 'Tier band set details' },
            ),
            { minItems: 1, title: 'OverdraftTierBandSet', description: 'Tier band set details' },
          ),
        },
        { additionalProperties: false, title: 'Overdraft', description: 'Borrowing details' },
      ),
    ),
    OtherFeesCharges: t.Optional(
      t.Array(
        t.Object(
          {
            TariffType: t.Optional(
              t.UnionEnum(['Electronic', 'Mixed', 'Other'], {
                title: 'TariffType',
                description: 'TariffType which defines the fee and charges.',
                default: undefined,
              }),
            ),
            TariffName: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 350,
                title: 'TariffName',
                description: 'Name of the tariff',
              }),
            ),
            OtherTariffType: t.Optional(
              t.Object(
                {
                  Code: t.Optional(
                    t.String({
                      pattern: '^\\w{0,4}$',
                      minLength: 0,
                      maxLength: 4,
                      title: 'Code',
                      description:
                        'The four letter Mnemonic used within an XML file to identify a code',
                    }),
                  ),
                  Name: t.String({
                    minLength: 1,
                    maxLength: 70,
                    title: 'Name',
                    description: 'Long name associated with the code',
                  }),
                  Description: t.String({
                    minLength: 1,
                    maxLength: 350,
                    title: 'Description',
                    description: 'Description to describe the purpose of the code',
                  }),
                },
                {
                  additionalProperties: false,
                  title: 'OtherTariffType',
                  description: 'Other tariff type which is not in the standard list.',
                },
              ),
            ),
            FeeChargeDetail: t.Array(
              t.Object(
                {
                  FeeCategory: t.UnionEnum(['Other', 'Servicing'], {
                    title: 'FeeCategory',
                    description: 'Categorisation of fees and charges into standard categories.',
                    default: undefined,
                  }),
                  FeeType: t.UnionEnum(
                    [
                      'Other',
                      'ServiceCAccountFee',
                      'ServiceCAccountFeeMonthly',
                      'ServiceCAccountFeeQuarterly',
                      'ServiceCFixedTariff',
                      'ServiceCBusiDepAccBreakage',
                      'ServiceCMinimumMonthlyFee',
                      'ServiceCOther',
                    ],
                    { title: 'FeeType', description: 'Fee/Charge Type', default: undefined },
                  ),
                  NegotiableIndicator: t.Optional(
                    t.Boolean({
                      title: 'NegotiableIndicator',
                      description:
                        'Fee/charge which is usually negotiable rather than a fixed amount',
                    }),
                  ),
                  FeeAmount: t.Optional(
                    t.String({
                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                      title: 'FeeAmount',
                      description:
                        'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                    }),
                  ),
                  FeeRate: t.Optional(
                    t.String({
                      pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                      title: 'FeeRate',
                      description:
                        'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    }),
                  ),
                  FeeRateType: t.Optional(
                    t.UnionEnum(['Gross', 'Other'], {
                      title: 'FeeRateType',
                      description:
                        'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                      default: undefined,
                    }),
                  ),
                  ApplicationFrequency: t.UnionEnum(
                    [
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
                    ],
                    {
                      title: 'ApplicationFrequency',
                      description: 'How frequently the fee/charge is applied to the account',
                      default: undefined,
                    },
                  ),
                  CalculationFrequency: t.Optional(
                    t.UnionEnum(
                      [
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
                      ],
                      {
                        title: 'CalculationFrequency',
                        description: 'How frequently the fee/charge is calculated',
                        default: undefined,
                      },
                    ),
                  ),
                  Notes: t.Optional(
                    t.Array(
                      t.String({
                        minLength: 1,
                        maxLength: 2000,
                        description: 'maxLength 2000 text',
                      }),
                      {
                        title: 'Notes',
                        description:
                          'Optional additional notes to supplement the fee/charge details.',
                      },
                    ),
                  ),
                  FeeChargeCap: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          FeeType: t.Array(
                            t.UnionEnum(
                              [
                                'Other',
                                'ServiceCAccountFee',
                                'ServiceCAccountFeeMonthly',
                                'ServiceCAccountFeeQuarterly',
                                'ServiceCFixedTariff',
                                'ServiceCBusiDepAccBreakage',
                                'ServiceCMinimumMonthlyFee',
                                'ServiceCOther',
                              ],
                              {
                                description: 'Fee/charge type which is being capped',
                                default: undefined,
                              },
                            ),
                            {
                              minItems: 1,
                              title: 'FeeType',
                              description: 'Fee/charge type which is being capped',
                            },
                          ),
                          MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                            title: 'MinMaxType',
                            description: 'Min Max type',
                            default: undefined,
                          }),
                          FeeCapOccurrence: t.Optional(
                            t.Number({
                              format: 'float',
                              title: 'FeeCapOccurrence',
                              description:
                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                            }),
                          ),
                          FeeCapAmount: t.Optional(
                            t.String({
                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                              title: 'FeeCapAmount',
                              description:
                                'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                            }),
                          ),
                          CappingPeriod: t.Optional(
                            t.UnionEnum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'], {
                              title: 'CappingPeriod',
                              description:
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              default: undefined,
                            }),
                          ),
                          Notes: t.Optional(
                            t.Array(
                              t.String({
                                minLength: 1,
                                maxLength: 2000,
                                description: 'maxLength 2000 text',
                              }),
                              {
                                title: 'Notes',
                                description:
                                  'Free text for adding  extra details for fee charge cap',
                              },
                            ),
                          ),
                          OtherFeeType: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  Code: t.Optional(
                                    t.String({
                                      pattern: '^\\w{0,4}$',
                                      minLength: 0,
                                      maxLength: 4,
                                      title: 'Code',
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Name: t.String({
                                    minLength: 1,
                                    maxLength: 70,
                                    title: 'Name',
                                    description: 'Long name associated with the code',
                                  }),
                                  Description: t.String({
                                    minLength: 1,
                                    maxLength: 350,
                                    title: 'Description',
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                },
                                {
                                  description:
                                    'Other fee type code which is not available in the standard code set',
                                },
                              ),
                              {
                                title: 'OtherFeeType',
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
                        title: 'FeeChargeCap',
                        description:
                          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      },
                    ),
                  ),
                  OtherFeeCategoryType: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      { additionalProperties: false, title: 'OtherFeeCategoryType' },
                    ),
                  ),
                  OtherFeeType: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        FeeCategory: t.UnionEnum(['Other', 'Servicing'], {
                          title: 'FeeCategory',
                          description:
                            'Categorisation of fees and charges into standard categories.',
                          default: undefined,
                        }),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        title: 'OtherFeeType',
                        description:
                          'Other Fee/charge type which is not available in the standard code set',
                      },
                    ),
                  ),
                  OtherFeeRateType: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        title: 'OtherFeeRateType',
                        description:
                          'Other fee rate type which is not available in the standard code set',
                      },
                    ),
                  ),
                  OtherApplicationFrequency: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        title: 'OtherApplicationFrequency',
                        description:
                          'Other application frequencies not covered in the standard code list',
                      },
                    ),
                  ),
                  OtherCalculationFrequency: t.Optional(
                    t.Object(
                      {
                        Code: t.Optional(
                          t.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            title: 'Code',
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Name: t.String({
                          minLength: 1,
                          maxLength: 70,
                          title: 'Name',
                          description: 'Long name associated with the code',
                        }),
                        Description: t.String({
                          minLength: 1,
                          maxLength: 350,
                          title: 'Description',
                          description: 'Description to describe the purpose of the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        title: 'OtherCalculationFrequency',
                        description:
                          'Other calculation frequency which is not available in standard code set.',
                      },
                    ),
                  ),
                  FeeApplicableRange: t.Optional(
                    t.Object(
                      {
                        MinimumAmount: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'MinimumAmount',
                            description:
                              'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                          }),
                        ),
                        MaximumAmount: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'MaximumAmount',
                            description:
                              'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                          }),
                        ),
                        MinimumRate: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'MinimumRate',
                            description:
                              'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                          }),
                        ),
                        MaximumRate: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'MaximumRate',
                            description:
                              'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        title: 'FeeApplicableRange',
                        description: 'Range or amounts or rates for which the fee/charge applies',
                      },
                    ),
                  ),
                },
                { description: 'Other fees/charges details' },
              ),
              { minItems: 1, title: 'FeeChargeDetail', description: 'Other fees/charges details' },
            ),
            FeeChargeCap: t.Optional(
              t.Array(
                t.Object(
                  {
                    FeeType: t.Array(
                      t.UnionEnum(
                        [
                          'Other',
                          'ServiceCAccountFee',
                          'ServiceCAccountFeeMonthly',
                          'ServiceCAccountFeeQuarterly',
                          'ServiceCFixedTariff',
                          'ServiceCBusiDepAccBreakage',
                          'ServiceCMinimumMonthlyFee',
                          'ServiceCOther',
                        ],
                        {
                          description: 'Fee/charge type which is being capped',
                          default: undefined,
                        },
                      ),
                      {
                        minItems: 1,
                        title: 'FeeType',
                        description: 'Fee/charge type which is being capped',
                      },
                    ),
                    MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                      title: 'MinMaxType',
                      description: 'Min Max type',
                      default: undefined,
                    }),
                    FeeCapOccurrence: t.Optional(
                      t.Number({
                        format: 'float',
                        title: 'FeeCapOccurrence',
                        description:
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                      }),
                    ),
                    FeeCapAmount: t.Optional(
                      t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'FeeCapAmount',
                        description:
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      }),
                    ),
                    CappingPeriod: t.Optional(
                      t.UnionEnum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'], {
                        title: 'CappingPeriod',
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        default: undefined,
                      }),
                    ),
                    Notes: t.Optional(
                      t.Array(
                        t.String({
                          minLength: 1,
                          maxLength: 2000,
                          description: 'maxLength 2000 text',
                        }),
                        {
                          title: 'Notes',
                          description: 'Free text for adding  extra details for fee charge cap',
                        },
                      ),
                    ),
                    OtherFeeType: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            description:
                              'Other fee type code which is not available in the standard code set',
                          },
                        ),
                        {
                          title: 'OtherFeeType',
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
                  title: 'FeeChargeCap',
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
          title: 'OtherFeesCharges',
          description:
            'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
        },
      ),
    ),
  },
  { additionalProperties: false, title: 'BCA' },
)

export const OBBalanceType1CodeSchema = t.UnionEnum(
  ['CLAV', 'CLBD', 'FWAV', 'INFO', 'ITAV', 'ITBD', 'OPAV', 'OPBD', 'PRCD', 'XPCD'],
  {
    example: 'CLAV',
    description:
      'Balance type, in a coded form. <br /> For a full list of enumeration values refer to `ExternalBalanceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
    default: undefined,
  },
)

export const OBBankTransactionCodeStructure1Schema = t.Object(
  {
    Code: t.String({ description: 'Specifies the family within a domain.' }),
    SubCode: t.String({
      description: 'Specifies the sub-product family within a specific family.',
    }),
  },
  {
    description:
      'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
  },
)

export const OBInternalBeneficiaryType1CodeSchema = t.UnionEnum(['Trusted', 'Ordinary'], {
  example: 'Ordinary',
  description: 'Specifies the Beneficiary Type.',
  default: undefined,
})

export const ReferenceSchema = t.String({
  minLength: 1,
  maxLength: 35,
  example: 'Towbar Club',
  description:
    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
})

export const OBSupplementaryData1Schema = t.Object(
  {},
  {
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  },
)

export const OBBranchAndFinancialInstitutionIdentification60Schema = t.Object(
  {
    SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
    Identification: t.Optional(Identification1Schema),
    Name: t.Optional(Name1Schema),
    PostalAddress: t.Optional(OBPostalAddress7Schema),
    LEI: t.Optional(LEISchema),
  },
  {
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export const OBCashAccount50Schema = t.Object(
  {
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Identification0Schema,
    Name: t.Optional(Name0Schema),
    SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
    Proxy: t.Optional(OBProxy1Schema),
  },
  { description: 'Provides the details to identify the beneficiary account.' },
)

export const OBBeneficiary5Schema = t.Object(
  {
    AccountId: t.Optional(AccountIdSchema),
    BeneficiaryId: t.Optional(BeneficiaryIdSchema),
    BeneficiaryType: t.Optional(OBInternalBeneficiaryType1CodeSchema),
    Reference: t.Optional(ReferenceSchema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    CreditorAccount: t.Optional(OBCashAccount50Schema),
  },
  { additionalProperties: false },
)

export const OBBeneficiary5BasicSchema = t.Object(
  {
    AccountId: t.Optional(AccountIdSchema),
    BeneficiaryId: t.Optional(BeneficiaryIdSchema),
    BeneficiaryType: t.Optional(OBInternalBeneficiaryType1CodeSchema),
    Reference: t.Optional(ReferenceSchema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
  },
  { additionalProperties: false },
)

export const OBBeneficiary5DetailSchema = t.Object(
  {
    AccountId: t.Optional(AccountIdSchema),
    BeneficiaryId: t.Optional(BeneficiaryIdSchema),
    BeneficiaryType: t.Optional(OBInternalBeneficiaryType1CodeSchema),
    Reference: t.Optional(ReferenceSchema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    CreditorAccount: OBCashAccount50Schema,
  },
  { additionalProperties: false },
)

export const OBBranchAndFinancialInstitutionIdentification51Schema = t.Object(
  {
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
    Identification: Identification1Schema,
    Name: t.Optional(Name1Schema),
    PostalAddress: t.Optional(OBPostalAddress7Schema),
    LEI: t.Optional(LEISchema),
  },
  {
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export const OBBranchAndFinancialInstitutionIdentification61Schema = t.Object(
  {
    SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
    Identification: t.Optional(Identification2Schema),
    Name: t.Optional(Name1Schema),
    LEI: t.Optional(LEISchema),
    PostalAddress: t.Optional(OBPostalAddress7Schema),
  },
  { description: 'Financial institution servicing an account for the creditor.' },
)

export const OBBranchAndFinancialInstitutionIdentification62Schema = t.Object(
  {
    SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
    Identification: t.Optional(Identification2Schema),
    Name: t.Optional(Name1Schema),
    LEI: t.Optional(LEISchema),
    PostalAddress: t.Optional(OBPostalAddress7Schema),
  },
  { description: 'Financial institution servicing an account for the debtor.' },
)

export const OBCashAccount51Schema = t.Object(
  {
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'Beneficiary account identification.',
    }),
    Name: t.Optional(Name0Schema),
    SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
    Proxy: t.Optional(OBProxy1Schema),
  },
  { description: 'Provides the details to identify the beneficiary account.' },
)

export const OBCashAccount60Schema = t.Object(
  {
    SchemeName: t.Optional(OBInternalAccountIdentification4CodeSchema),
    Identification: t.Optional(Identification0Schema),
    Name: t.Optional(Name0Schema),
    SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
    Proxy: t.Optional(OBProxy1Schema),
  },
  {
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  },
)

export const OBCashAccount61Schema = t.Object(
  {
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Identification0Schema,
    Name: t.Optional(Name0Schema),
    SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
    Proxy: t.Optional(OBProxy1Schema),
  },
  {
    description:
      'Unambiguous identification of the account of the debtor, in the case of a credit transaction.',
  },
)

export const ExternalCategoryPurpose1CodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk.  For all enum values see `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBExternalMandateClassification1CodeSchema = t.UnionEnum(['FIXE', 'USGB', 'VARI'], {
  example: 'FIXE',
  description:
    'Type of mandate instruction. For a full list of values see `OBExternalClassification1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  default: undefined,
})

export const OBCreditDebitCode0Schema = t.UnionEnum(['Credit', 'Debit'], {
  example: 'Credit',
  description:
    'Indicates whether the amount is a credit or a debit. For a full list of values see `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br />\nUsage: A zero amount is considered to be a credit amount.',
  default: undefined,
})

export const OBCreditDebitCode1Schema = t.UnionEnum(['Credit', 'Debit'], {
  description:
    'Indicates whether the transaction is a credit or a debit entry. <br />\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  default: undefined,
})

export const OBCreditDebitCode2Schema = t.UnionEnum(['Credit', 'Debit'], {
  example: 'Credit',
  description:
    'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  default: undefined,
})

export const OBCurrencyExchange5Schema = t.Object(
  {
    SourceCurrency: t.String({
      pattern: '^[A-Z]{3,3}$',
      description: 'Currency from which an amount is to be converted in a currency conversion.',
    }),
    TargetCurrency: t.Optional(
      t.String({
        pattern: '^[A-Z]{3,3}$',
        description: 'Currency into which an amount is to be converted in a currency conversion.',
      }),
    ),
    UnitCurrency: t.Optional(
      t.String({
        pattern: '^[A-Z]{3,3}$',
        description:
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
      }),
    ),
    ExchangeRate: t.Number({
      description:
        'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
    }),
    ContractIdentification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique identification to unambiguously identify the foreign exchange contract.',
      }),
    ),
    QuotationDate: t.Optional(
      t.Date({
        description:
          'Date and time at which an exchange rate is quoted. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    ),
    InstructedAmount: t.Optional(
      t.Object(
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
  { description: 'Set of elements used to provide details on the currency exchange.' },
)

export const ExternalEntryStatus1CodeSchema = t.UnionEnum(
  ['BOOK', 'FUTR', 'INFO', 'PDNG', 'RJCT'],
  {
    description:
      'Status of a transaction entry on the books of the account servicer. <br />\nFor a full list of enumeration values refer to `ExternalEntryStatus1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBInternalTransactionMutability1CodeSchema = t.UnionEnum(['Mutable', 'Immutable'], {
  description:
    'Specifies the Mutability of the Transaction record. <br />\nFor a full list of enumeration values refer to `OBInternalTransactionMutability1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  default: undefined,
})

export const OBExternalStatusReason1CodeSchema = t.String({
  minLength: 4,
  maxLength: 4,
  example: 'U001',
  description:
    'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBError1Schema = t.Object(
  {
    ErrorCode: OBExternalStatusReason1CodeSchema,
    Message: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
      }),
    ),
    Path: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
    Url: t.Optional(
      t.String({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
    ),
  },
  { minProperties: 1, additionalProperties: false },
)

export const OBErrorResponse1Schema = t.Object(
  {
    Id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 40,
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
    ),
    Code: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 40,
        example: '400 BadRequest',
        description:
          'Deprecated <br />High level textual error code, to help categorise the errors.',
      }),
    ),
    Message: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        example: 'There is something wrong with the request parameters provided',
        description: 'Deprecated <br />Brief Error message',
      }),
    ),
    Errors: t.Array(OBError1Schema, { minItems: 1 }),
  },
  {
    additionalProperties: false,
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  },
)

export const OBInternalAccountRole1CodeSchema = t.String({
  description:
    'A party’s role with respect to the related account. For a full list refer to `OBInternalAccountRole1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalLegalStructureType1CodeSchema = t.String({
  example: 'UK.OBIE.Individual',
  description:
    'Legal standing of the party. For a full list refer to `OBInternalLegalStructureType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalPartyType1CodeSchema = t.UnionEnum(['Delegate', 'Joint', 'Sole'], {
  example: 'Joint',
  description:
    'Party type, in a coded form. For a full list see `OBInternalPartyType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  default: undefined,
})

export const OBExternalPurpose1CodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'For a full list of enumeration values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBInternalScheduleType1CodeSchema = t.UnionEnum(['Arrival', 'Execution'], {
  example: 'Arrival',
  description:
    'Specifies the scheduled payment date type requested. For a full list of enumeration values refer to `OBInternalScheduleType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  default: undefined,
})

export const ExternalMandateStatus1CodeSchema = t.UnionEnum(['ACTV', 'CANC', 'EXPI', 'SUSP'], {
  example: 'ACTV',
  description:
    "Specifies the status of the standing order in code form. For a full list of enumeration values refer to 'ExternalMandateStatus1Code' in *ISO_External_Codeset* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
  default: undefined,
})

export const OBInternalStatementAmountType1CodeSchema = t.String({
  example: 'UK.OBIE.CreditLimit',
  description: 'Amount type, in a coded form.',
})

export const OBInternalStatementBenefitType1CodeSchema = t.String({
  example: 'UK.OBIE.Cashback',
  description:
    'Benefit type, in a coded form. For a full list of values see `OBInternalStatementBenefitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalStatementDateTimeType1CodeSchema = t.String({
  example: 'UK.OBIE.NextStatement',
  description:
    'Date time type, in a coded form. For a full list of values see `OBInternalStatementDateTimeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalStatementFeeFrequency1CodeSchema = t.String({
  example: 'UK.OBIE.StatementMonthly',
  description:
    'How frequently the fee is applied to the Account. For a full list of values see `OBInternalStatementFeeFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalStatementFeeRateType1CodeSchema = t.String({
  example: 'UK.OBIE.AER',
  description:
    'This code indicates the specific type of fee rate (e.g., AER, EAR). For a full list of values see `OBInternalStatementFeeRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalStatementFeeType1CodeSchema = t.String({
  example: 'UK.OBIE.Annual',
  description:
    'Fee type, in a coded form. For a full list of values see `OBInternalStatementFeeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalStatementInterestFrequency1CodeSchema = t.String({
  example: 'UK.OBIE.Monthly',
  description:
    'Specifies the statement fee type requested. For a full list of values see `OBInternalStatementInterestFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalStatementInterestRateType1CodeSchema = t.String({
  example: 'UK.OBIE.FixedRate',
  description: 'This code specifies the type of interest (e.g., BOE Base Rate, Fixed Rate, Gross).',
})

export const OBInternalStatementInterestType1CodeSchema = t.String({
  example: 'UK.OBIE.Total',
  description:
    'Interest amount type, in a coded form. For a full list of values see `OBInternalStatementInterestType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalStatementRateType1CodeSchema = t.String({
  example: 'UK.OBIE.AnnualCash',
  description:
    'Statement rate type, in a coded form. For a full list of values see `OBInternalStatementRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalStatementType1CodeSchema = t.UnionEnum(
  ['AccountClosure', 'AccountOpening', 'Annual', 'Interim', 'RegularPeriodic'],
  {
    example: 'RegularPeriodic',
    description:
      'Statement type, in a coded form. For a full list of values see `OBInternalStatementType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBInternalStatementValueType1CodeSchema = t.String({
  example: 'UK.OBIE.Credit',
  description:
    'Statement value type, in a coded form. For a full list of values see `OBInternalStatementValueType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBFrequencyPeriodTypeSchema = t.UnionEnum(
  ['ADHO', 'YEAR', 'DAIL', 'INDA', 'MNTH', 'QURT', 'MIAN', 'WEEK'],
  {
    description:
      'Individual Definitions:\n ADHO - Adhoc \n YEAR - Annual\nDAIL - Daily\nINDA - Intra Day\nMNTH - Monthly\nQURT - Quarterly\nWEEK - Weekly ',
    default: undefined,
  },
)

export const OBMandateRelatedInformation1Schema = t.Object(
  {
    MandateIdentification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        example: 'Golfers',
        description:
          'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
      }),
    ),
    Classification: t.Optional(OBExternalMandateClassification1CodeSchema),
    CategoryPurposeCode: t.Optional(ExternalCategoryPurpose1CodeSchema),
    FirstPaymentDateTime: t.Optional(
      t.Date({
        example: '2024-04-25T12:46:49.425Z',
        description:
          'The date on which the first payment for a recurrent credit transfer will be made.',
      }),
    ),
    RecurringPaymentDateTime: t.Optional(
      t.Date({
        example: '2024-04-25T12:46:49.425Z',
        description:
          'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    ),
    FinalPaymentDateTime: t.Optional(
      t.Date({
        example: '2024-04-25T12:46:49.425Z',
        description:
          'The date on which the final payment for a recurrent credit transfer will be made.',
      }),
    ),
    Frequency: OBFrequency6Schema,
    Reason: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        example: 'To pay monthly membership',
        description: 'Reason for the setup of the credit transfer mandate.',
      }),
    ),
  },
  {
    description:
      'Provides further details of the mandate signed between the creditor and the debtor.',
  },
)

export const OBMerchantDetails1Schema = t.Object(
  {
    MerchantName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 350,
        description: 'Name by which the merchant is known.',
      }),
    ),
    MerchantCategoryCode: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 4,
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
  },
  { description: 'Details of the merchant involved in the transaction.' },
)

export const OBPCAData1Schema = t.Object(
  {
    ProductDetails: t.Optional(
      t.Object(
        {
          Segment: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'Basic',
                  'BenefitAndReward',
                  'CreditInterest',
                  'Cashback',
                  'General',
                  'Graduate',
                  'Other',
                  'Overdraft',
                  'Packaged',
                  'Premium',
                  'Reward',
                  'Student',
                  'YoungAdult',
                  'Youth',
                ],
                {
                  description:
                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
                  default: undefined,
                },
              ),
              {
                title: 'Segment',
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
              },
            ),
          ),
          MonthlyMaximumCharge: t.Optional(
            t.String({
              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
              title: 'MonthlyMaximumCharge',
              description:
                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
            }),
          ),
          Notes: t.Optional(
            t.Array(
              t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              {
                title: 'Notes',
                description: 'Optional additional notes to supplement the Core product details',
              },
            ),
          ),
        },
        { additionalProperties: false, title: 'ProductDetails' },
      ),
    ),
    CreditInterest: t.Optional(
      t.Object(
        {
          TierBandSet: t.Array(
            t.Object(
              {
                TierBandMethod: t.UnionEnum(['Tiered', 'Whole'], {
                  title: 'TierBandMethod',
                  description:
                    'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
                  default: undefined,
                }),
                CalculationMethod: t.Optional(
                  t.UnionEnum(['Compound', 'SimpleInterest'], {
                    title: 'CalculationMethod',
                    description: 'Methods of calculating interest',
                    default: undefined,
                  }),
                ),
                Destination: t.Optional(
                  t.UnionEnum(['PayAway', 'SelfCredit'], {
                    title: 'Destination',
                    description:
                      'Describes whether accrued interest is payable only to the PCA or to another bank account',
                    default: undefined,
                  }),
                ),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the Tier Band Set details',
                    },
                  ),
                ),
                TierBand: t.Array(
                  t.Object(
                    {
                      Identification: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 35,
                          title: 'Identification',
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a PCA.',
                        }),
                      ),
                      TierValueMinimum: t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'TierValueMinimum',
                        description:
                          'Minimum deposit value for which the credit interest tier applies.',
                      }),
                      TierValueMaximum: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'TierValueMaximum',
                          description:
                            'Maximum deposit value for which the credit interest tier applies.',
                        }),
                      ),
                      CalculationFrequency: t.Optional(
                        t.UnionEnum(
                          [
                            'PerAcademicTerm',
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ],
                          {
                            title: 'CalculationFrequency',
                            description: 'How often is credit interest calculated for the account.',
                            default: undefined,
                          },
                        ),
                      ),
                      ApplicationFrequency: t.UnionEnum(
                        [
                          'PerAcademicTerm',
                          'Daily',
                          'HalfYearly',
                          'Monthly',
                          'Other',
                          'Quarterly',
                          'PerStatementDate',
                          'Weekly',
                          'Yearly',
                        ],
                        {
                          title: 'ApplicationFrequency',
                          description:
                            "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                          default: undefined,
                        },
                      ),
                      DepositInterestAppliedCoverage: t.Optional(
                        t.UnionEnum(['Tiered', 'Whole'], {
                          title: 'DepositInterestAppliedCoverage',
                          description: 'Amount on which Interest applied.',
                          default: undefined,
                        }),
                      ),
                      FixedVariableInterestRateType: t.UnionEnum(['Fixed', 'Variable'], {
                        title: 'FixedVariableInterestRateType',
                        description: 'Type of interest rate, Fixed or Variable',
                        default: undefined,
                      }),
                      AER: t.String({
                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'AER',
                        description:
                          'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                      }),
                      BankInterestRateType: t.Optional(
                        t.UnionEnum(['LinkedBaseRate', 'Gross', 'Net', 'Other'], {
                          title: 'BankInterestRateType',
                          description:
                            'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                          default: undefined,
                        }),
                      ),
                      BankInterestRate: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'BankInterestRate',
                          description: 'Bank Interest for the PCA product',
                        }),
                      ),
                      Notes: t.Optional(
                        t.Array(
                          t.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            title: 'Notes',
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          },
                        ),
                      ),
                      OtherBankInterestType: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherBankInterestType',
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherApplicationFrequency: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherApplicationFrequency',
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherCalculationFrequency: t.Optional(
                        t.Object(
                          {
                            Code: t.Optional(
                              t.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                title: 'Code',
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Name: t.String({
                              minLength: 1,
                              maxLength: 70,
                              title: 'Name',
                              description: 'Long name associated with the code',
                            }),
                            Description: t.String({
                              minLength: 1,
                              maxLength: 350,
                              title: 'Description',
                              description: 'Description to describe the purpose of the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            title: 'OtherCalculationFrequency',
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          },
                        ),
                      ),
                    },
                    { description: 'Tier Band Details' },
                  ),
                  { minItems: 1, title: 'TierBand', description: 'Tier Band Details' },
                ),
              },
              {
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              },
            ),
            {
              minItems: 1,
              title: 'TierBandSet',
              description: 'The group of tiers or bands for which credit interest can be applied.',
            },
          ),
        },
        {
          additionalProperties: false,
          title: 'CreditInterest',
          description: 'Details about the interest that may be payable to the PCA account holders',
        },
      ),
    ),
    Overdraft: t.Optional(
      t.Object(
        {
          Notes: t.Optional(
            t.Array(
              t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { title: 'Notes', description: 'Associated Notes about the overdraft rates' },
            ),
          ),
          OverdraftTierBandSet: t.Array(
            t.Object(
              {
                TierBandMethod: t.UnionEnum(['Tiered', 'Whole', 'Banded'], {
                  title: 'TierBandMethod',
                  description:
                    "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  default: undefined,
                }),
                OverdraftType: t.Optional(
                  t.UnionEnum(['Committed', 'OnDemand', 'Other'], {
                    title: 'OverdraftType',
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                    default: undefined,
                  }),
                ),
                Identification: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 35,
                    title: 'Identification',
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  }),
                ),
                AuthorisedIndicator: t.Optional(
                  t.Boolean({
                    title: 'AuthorisedIndicator',
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  }),
                ),
                BufferAmount: t.Optional(
                  t.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    title: 'BufferAmount',
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  }),
                ),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                    },
                  ),
                ),
                OverdraftTierBand: t.Array(
                  t.Object(
                    {
                      Identification: t.Optional(
                        t.String({
                          minLength: 1,
                          maxLength: 35,
                          title: 'Identification',
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                        }),
                      ),
                      TierValueMin: t.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        title: 'TierValueMin',
                        description: 'Minimum value of Overdraft Tier/Band',
                      }),
                      TierValueMax: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'TierValueMax',
                          description: 'Maximum value of Overdraft Tier/Band',
                        }),
                      ),
                      OverdraftInterestChargingCoverage: t.Optional(
                        t.UnionEnum(['Tiered', 'Whole'], {
                          title: 'OverdraftInterestChargingCoverage',
                          description: 'Interest charged on whole amount or tiered/banded',
                          default: undefined,
                        }),
                      ),
                      BankGuaranteedIndicator: t.Optional(
                        t.Boolean({
                          title: 'BankGuaranteedIndicator',
                          description:
                            'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                        }),
                      ),
                      EAR: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'EAR',
                          description:
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                        }),
                      ),
                      RepresentativeAPR: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'RepresentativeAPR',
                          description:
                            'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                        }),
                      ),
                      Notes: t.Optional(
                        t.Array(
                          t.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            title: 'Notes',
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          },
                        ),
                      ),
                      OverdraftFeesCharges: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              OverdraftFeeChargeCap: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      FeeType: t.Array(
                                        t.UnionEnum(
                                          [
                                            'ArrangedOverdraft',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'AnnualReview',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ],
                                          { description: 'Overdraft fee type', default: undefined },
                                        ),
                                        {
                                          minItems: 1,
                                          title: 'FeeType',
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      OverdraftControlIndicator: t.Optional(
                                        t.Boolean({
                                          title: 'OverdraftControlIndicator',
                                          description:
                                            'Specifies for the overdraft control feature/benefit',
                                        }),
                                      ),
                                      MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                        title: 'MinMaxType',
                                        description:
                                          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                        default: undefined,
                                      }),
                                      FeeCapOccurrence: t.Optional(
                                        t.Number({
                                          format: 'float',
                                          title: 'FeeCapOccurrence',
                                          description:
                                            'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                        }),
                                      ),
                                      FeeCapAmount: t.Optional(
                                        t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          title: 'FeeCapAmount',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      CappingPeriod: t.Optional(
                                        t.UnionEnum(
                                          [
                                            'AcademicTerm',
                                            'Day',
                                            'Half Year',
                                            'Month',
                                            'Quarter',
                                            'Week',
                                            'Year',
                                          ],
                                          {
                                            title: 'CappingPeriod',
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            default: undefined,
                                          },
                                        ),
                                      ),
                                      Notes: t.Optional(
                                        t.Array(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            title: 'Notes',
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: t.Optional(
                                        t.Array(
                                          t.Object(
                                            {
                                              Code: t.Optional(
                                                t.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  title: 'Code',
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Name: t.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                title: 'Name',
                                                description: 'Long name associated with the code',
                                              }),
                                              Description: t.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                title: 'Description',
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
                                            title: 'OtherFeeType',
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
                                    title: 'OverdraftFeeChargeCap',
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeDetail: t.Array(
                                t.Object(
                                  {
                                    FeeType: t.UnionEnum(
                                      [
                                        'ArrangedOverdraft',
                                        'EmergencyBorrowing',
                                        'BorrowingItem',
                                        'OverdraftRenewal',
                                        'AnnualReview',
                                        'OverdraftSetup',
                                        'Surcharge',
                                        'TempOverdraft',
                                        'UnauthorisedBorrowing',
                                        'UnauthorisedPaidTrans',
                                        'Other',
                                        'UnauthorisedUnpaidTrans',
                                      ],
                                      {
                                        title: 'FeeType',
                                        description: 'Overdraft fee type',
                                        default: undefined,
                                      },
                                    ),
                                    OverdraftControlIndicator: t.Optional(
                                      t.Boolean({
                                        title: 'OverdraftControlIndicator',
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      }),
                                    ),
                                    IncrementalBorrowingAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'IncrementalBorrowingAmount',
                                        description:
                                          'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                      }),
                                    ),
                                    FeeAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeAmount',
                                        description:
                                          'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      }),
                                    ),
                                    FeeRate: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeRate',
                                        description:
                                          'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    FeeRateType: t.Optional(
                                      t.UnionEnum(['LinkedBaseRate', 'Gross', 'Net', 'Other'], {
                                        title: 'FeeRateType',
                                        description:
                                          'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                        default: undefined,
                                      }),
                                    ),
                                    ApplicationFrequency: t.UnionEnum(
                                      [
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
                                      ],
                                      {
                                        title: 'ApplicationFrequency',
                                        description:
                                          'Frequency at which the overdraft charge is applied to the account',
                                        default: undefined,
                                      },
                                    ),
                                    CalculationFrequency: t.Optional(
                                      t.UnionEnum(
                                        [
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
                                        ],
                                        {
                                          title: 'CalculationFrequency',
                                          description:
                                            'How often is the overdraft fee/charge calculated for the account.',
                                          default: undefined,
                                        },
                                      ),
                                    ),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          title: 'Notes',
                                          description:
                                            'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherFeeType',
                                          description:
                                            'Other Fee type which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherFeeRateType: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherFeeRateType',
                                          description:
                                            'Other fee rate type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherApplicationFrequency: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherApplicationFrequency',
                                          description:
                                            'Other application frequencies that are not available in the standard code list',
                                        },
                                      ),
                                    ),
                                    OtherCalculationFrequency: t.Optional(
                                      t.Object(
                                        {
                                          Code: t.Optional(
                                            t.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              title: 'Code',
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Name: t.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            title: 'Name',
                                            description: 'Long name associated with the code',
                                          }),
                                          Description: t.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            title: 'Description',
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OtherCalculationFrequency',
                                          description:
                                            'Other calculation frequency which is not available in the standard code set.',
                                        },
                                      ),
                                    ),
                                    OverdraftFeeChargeCap: t.Optional(
                                      t.Object(
                                        {
                                          FeeType: t.Array(
                                            t.UnionEnum(
                                              [
                                                'ArrangedOverdraft',
                                                'EmergencyBorrowing',
                                                'BorrowingItem',
                                                'OverdraftRenewal',
                                                'AnnualReview',
                                                'OverdraftSetup',
                                                'Surcharge',
                                                'TempOverdraft',
                                                'UnauthorisedBorrowing',
                                                'UnauthorisedPaidTrans',
                                                'Other',
                                                'UnauthorisedUnpaidTrans',
                                              ],
                                              {
                                                description: 'Overdraft fee type',
                                                default: undefined,
                                              },
                                            ),
                                            {
                                              minItems: 1,
                                              title: 'FeeType',
                                              description: 'Fee/charge type which is being capped',
                                            },
                                          ),
                                          OverdraftControlIndicator: t.Optional(
                                            t.Boolean({
                                              title: 'OverdraftControlIndicator',
                                              description:
                                                'Specifies for the overdraft control feature/benefit',
                                            }),
                                          ),
                                          MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                            title: 'MinMaxType',
                                            description:
                                              'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                            default: undefined,
                                          }),
                                          FeeCapOccurrence: t.Optional(
                                            t.Number({
                                              format: 'float',
                                              title: 'FeeCapOccurrence',
                                              description:
                                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                            }),
                                          ),
                                          FeeCapAmount: t.Optional(
                                            t.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              title: 'FeeCapAmount',
                                              description: 'Cap amount charged for a fee/charge',
                                            }),
                                          ),
                                          CappingPeriod: t.Optional(
                                            t.UnionEnum(
                                              [
                                                'AcademicTerm',
                                                'Day',
                                                'Half Year',
                                                'Month',
                                                'Quarter',
                                                'Week',
                                                'Year',
                                              ],
                                              {
                                                title: 'CappingPeriod',
                                                description:
                                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                default: undefined,
                                              },
                                            ),
                                          ),
                                          Notes: t.Optional(
                                            t.Array(
                                              t.String({
                                                minLength: 1,
                                                maxLength: 2000,
                                                description: 'maxLength 2000 text',
                                              }),
                                              {
                                                title: 'Notes',
                                                description:
                                                  'Notes related to Overdraft fee charge cap',
                                              },
                                            ),
                                          ),
                                          OtherFeeType: t.Optional(
                                            t.Array(
                                              t.Object(
                                                {
                                                  Code: t.Optional(
                                                    t.String({
                                                      pattern: '^\\w{0,4}$',
                                                      minLength: 0,
                                                      maxLength: 4,
                                                      title: 'Code',
                                                      description:
                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                    }),
                                                  ),
                                                  Name: t.String({
                                                    minLength: 1,
                                                    maxLength: 70,
                                                    title: 'Name',
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                                  Description: t.String({
                                                    minLength: 1,
                                                    maxLength: 350,
                                                    title: 'Description',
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
                                                title: 'OtherFeeType',
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              },
                                            ),
                                          ),
                                        },
                                        {
                                          additionalProperties: false,
                                          title: 'OverdraftFeeChargeCap',
                                          description:
                                            'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Details about the fees/charges' },
                                ),
                                {
                                  minItems: 1,
                                  title: 'OverdraftFeeChargeDetail',
                                  description: 'Details about the fees/charges',
                                },
                              ),
                            },
                            { description: 'Overdraft fees and charges' },
                          ),
                          {
                            title: 'OverdraftFeesCharges',
                            description: 'Overdraft fees and charges',
                          },
                        ),
                      ),
                    },
                    { description: 'Provides overdraft details for a specific tier or band' },
                  ),
                  {
                    minItems: 1,
                    title: 'OverdraftTierBand',
                    description: 'Provides overdraft details for a specific tier or band',
                  },
                ),
                OverdraftFeesCharges: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        OverdraftFeeChargeCap: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                FeeType: t.Array(
                                  t.UnionEnum(
                                    [
                                      'ArrangedOverdraft',
                                      'EmergencyBorrowing',
                                      'BorrowingItem',
                                      'OverdraftRenewal',
                                      'AnnualReview',
                                      'OverdraftSetup',
                                      'Surcharge',
                                      'TempOverdraft',
                                      'UnauthorisedBorrowing',
                                      'UnauthorisedPaidTrans',
                                      'Other',
                                      'UnauthorisedUnpaidTrans',
                                    ],
                                    { description: 'Overdraft fee type', default: undefined },
                                  ),
                                  {
                                    minItems: 1,
                                    title: 'FeeType',
                                    description: 'Fee/charge type which is being capped',
                                  },
                                ),
                                OverdraftControlIndicator: t.Optional(
                                  t.Boolean({
                                    title: 'OverdraftControlIndicator',
                                    description:
                                      'Specifies for the overdraft control feature/benefit',
                                  }),
                                ),
                                MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                  title: 'MinMaxType',
                                  description:
                                    'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                  default: undefined,
                                }),
                                FeeCapOccurrence: t.Optional(
                                  t.Number({
                                    format: 'float',
                                    title: 'FeeCapOccurrence',
                                    description:
                                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                  }),
                                ),
                                FeeCapAmount: t.Optional(
                                  t.String({
                                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                    title: 'FeeCapAmount',
                                    description: 'Cap amount charged for a fee/charge',
                                  }),
                                ),
                                CappingPeriod: t.Optional(
                                  t.UnionEnum(
                                    [
                                      'AcademicTerm',
                                      'Day',
                                      'Half Year',
                                      'Month',
                                      'Quarter',
                                      'Week',
                                      'Year',
                                    ],
                                    {
                                      title: 'CappingPeriod',
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                      default: undefined,
                                    },
                                  ),
                                ),
                                Notes: t.Optional(
                                  t.Array(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 2000,
                                      description: 'maxLength 2000 text',
                                    }),
                                    {
                                      title: 'Notes',
                                      description: 'Notes related to Overdraft fee charge cap',
                                    },
                                  ),
                                ),
                                OtherFeeType: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        Code: t.Optional(
                                          t.String({
                                            pattern: '^\\w{0,4}$',
                                            minLength: 0,
                                            maxLength: 4,
                                            title: 'Code',
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Name: t.String({
                                          minLength: 1,
                                          maxLength: 70,
                                          title: 'Name',
                                          description: 'Long name associated with the code',
                                        }),
                                        Description: t.String({
                                          minLength: 1,
                                          maxLength: 350,
                                          title: 'Description',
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
                                      title: 'OtherFeeType',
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
                              title: 'OverdraftFeeChargeCap',
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge',
                            },
                          ),
                        ),
                        OverdraftFeeChargeDetail: t.Array(
                          t.Object(
                            {
                              FeeType: t.UnionEnum(
                                [
                                  'ArrangedOverdraft',
                                  'EmergencyBorrowing',
                                  'BorrowingItem',
                                  'OverdraftRenewal',
                                  'AnnualReview',
                                  'OverdraftSetup',
                                  'Surcharge',
                                  'TempOverdraft',
                                  'UnauthorisedBorrowing',
                                  'UnauthorisedPaidTrans',
                                  'Other',
                                  'UnauthorisedUnpaidTrans',
                                ],
                                {
                                  title: 'FeeType',
                                  description: 'Overdraft fee type',
                                  default: undefined,
                                },
                              ),
                              OverdraftControlIndicator: t.Optional(
                                t.Boolean({
                                  title: 'OverdraftControlIndicator',
                                  description:
                                    'Specifies for the overdraft control feature/benefit',
                                }),
                              ),
                              IncrementalBorrowingAmount: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'IncrementalBorrowingAmount',
                                  description:
                                    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                }),
                              ),
                              FeeAmount: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'FeeAmount',
                                  description:
                                    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                }),
                              ),
                              FeeRate: t.Optional(
                                t.String({
                                  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                  title: 'FeeRate',
                                  description:
                                    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              FeeRateType: t.Optional(
                                t.UnionEnum(['LinkedBaseRate', 'Gross', 'Net', 'Other'], {
                                  title: 'FeeRateType',
                                  description:
                                    'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  default: undefined,
                                }),
                              ),
                              ApplicationFrequency: t.UnionEnum(
                                [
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
                                ],
                                {
                                  title: 'ApplicationFrequency',
                                  description:
                                    'Frequency at which the overdraft charge is applied to the account',
                                  default: undefined,
                                },
                              ),
                              CalculationFrequency: t.Optional(
                                t.UnionEnum(
                                  [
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
                                  ],
                                  {
                                    title: 'CalculationFrequency',
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                    default: undefined,
                                  },
                                ),
                              ),
                              Notes: t.Optional(
                                t.Array(
                                  t.String({
                                    minLength: 1,
                                    maxLength: 2000,
                                    description: 'maxLength 2000 text',
                                  }),
                                  {
                                    title: 'Notes',
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  },
                                ),
                              ),
                              OtherFeeType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherFeeType',
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherFeeRateType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherFeeRateType',
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherApplicationFrequency: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherApplicationFrequency',
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  },
                                ),
                              ),
                              OtherCalculationFrequency: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(
                                      t.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        title: 'Code',
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Name: t.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      title: 'Name',
                                      description: 'Long name associated with the code',
                                    }),
                                    Description: t.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      title: 'Description',
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OtherCalculationFrequency',
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeCap: t.Optional(
                                t.Object(
                                  {
                                    FeeType: t.Array(
                                      t.UnionEnum(
                                        [
                                          'ArrangedOverdraft',
                                          'EmergencyBorrowing',
                                          'BorrowingItem',
                                          'OverdraftRenewal',
                                          'AnnualReview',
                                          'OverdraftSetup',
                                          'Surcharge',
                                          'TempOverdraft',
                                          'UnauthorisedBorrowing',
                                          'UnauthorisedPaidTrans',
                                          'Other',
                                          'UnauthorisedUnpaidTrans',
                                        ],
                                        { description: 'Overdraft fee type', default: undefined },
                                      ),
                                      {
                                        minItems: 1,
                                        title: 'FeeType',
                                        description: 'Fee/charge type which is being capped',
                                      },
                                    ),
                                    OverdraftControlIndicator: t.Optional(
                                      t.Boolean({
                                        title: 'OverdraftControlIndicator',
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      }),
                                    ),
                                    MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                                      title: 'MinMaxType',
                                      description:
                                        'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                      default: undefined,
                                    }),
                                    FeeCapOccurrence: t.Optional(
                                      t.Number({
                                        format: 'float',
                                        title: 'FeeCapOccurrence',
                                        description:
                                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                      }),
                                    ),
                                    FeeCapAmount: t.Optional(
                                      t.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        title: 'FeeCapAmount',
                                        description: 'Cap amount charged for a fee/charge',
                                      }),
                                    ),
                                    CappingPeriod: t.Optional(
                                      t.UnionEnum(
                                        [
                                          'AcademicTerm',
                                          'Day',
                                          'Half Year',
                                          'Month',
                                          'Quarter',
                                          'Week',
                                          'Year',
                                        ],
                                        {
                                          title: 'CappingPeriod',
                                          description:
                                            'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          default: undefined,
                                        },
                                      ),
                                    ),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          title: 'Notes',
                                          description: 'Notes related to Overdraft fee charge cap',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: t.Optional(
                                      t.Array(
                                        t.Object(
                                          {
                                            Code: t.Optional(
                                              t.String({
                                                pattern: '^\\w{0,4}$',
                                                minLength: 0,
                                                maxLength: 4,
                                                title: 'Code',
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              }),
                                            ),
                                            Name: t.String({
                                              minLength: 1,
                                              maxLength: 70,
                                              title: 'Name',
                                              description: 'Long name associated with the code',
                                            }),
                                            Description: t.String({
                                              minLength: 1,
                                              maxLength: 350,
                                              title: 'Description',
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
                                          title: 'OtherFeeType',
                                          description:
                                            'Other fee type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    additionalProperties: false,
                                    title: 'OverdraftFeeChargeCap',
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  },
                                ),
                              ),
                            },
                            { description: 'Details about the fees/charges' },
                          ),
                          {
                            minItems: 1,
                            title: 'OverdraftFeeChargeDetail',
                            description: 'Details about the fees/charges',
                          },
                        ),
                      },
                      { description: 'Overdraft fees and charges details' },
                    ),
                    {
                      title: 'OverdraftFeesCharges',
                      description: 'Overdraft fees and charges details',
                    },
                  ),
                ),
              },
              { description: 'Tier band set details' },
            ),
            { minItems: 1, title: 'OverdraftTierBandSet', description: 'Tier band set details' },
          ),
        },
        {
          additionalProperties: false,
          title: 'Overdraft',
          description: 'Details about Overdraft rates, fees & charges',
        },
      ),
    ),
    OtherFeesCharges: t.Optional(
      t.Object(
        {
          FeeChargeDetail: t.Array(
            t.Object(
              {
                FeeCategory: t.UnionEnum(['Other', 'Servicing'], {
                  title: 'FeeCategory',
                  description: 'Categorisation of fees and charges into standard categories.',
                  default: undefined,
                }),
                FeeType: t.UnionEnum(
                  ['ServiceCAccountFee', 'ServiceCAccountFeeMonthly', 'ServiceCOther', 'Other'],
                  { title: 'FeeType', description: 'Fee/Charge Type', default: undefined },
                ),
                FeeAmount: t.Optional(
                  t.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    title: 'FeeAmount',
                    description:
                      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  }),
                ),
                FeeRate: t.Optional(
                  t.String({
                    pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                    title: 'FeeRate',
                    description:
                      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                  }),
                ),
                FeeRateType: t.Optional(
                  t.UnionEnum(['LinkedBaseRate', 'Gross', 'Net', 'Other'], {
                    title: 'FeeRateType',
                    description:
                      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    default: undefined,
                  }),
                ),
                ApplicationFrequency: t.UnionEnum(
                  [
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
                  ],
                  {
                    title: 'ApplicationFrequency',
                    description: 'How frequently the fee/charge is applied to the account',
                    default: undefined,
                  },
                ),
                CalculationFrequency: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    {
                      title: 'CalculationFrequency',
                      description: 'How frequently the fee/charge is calculated',
                      default: undefined,
                    },
                  ),
                ),
                Notes: t.Optional(
                  t.Array(
                    t.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
                    {
                      title: 'Notes',
                      description:
                        'Optional additional notes to supplement the fee/charge details.',
                    },
                  ),
                ),
                OtherFeeCategoryType: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    { additionalProperties: false, title: 'OtherFeeCategoryType' },
                  ),
                ),
                OtherFeeType: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      FeeCategory: t.UnionEnum(['Other', 'Servicing'], {
                        title: 'FeeCategory',
                        description: 'Categorisation of fees and charges into standard categories.',
                        default: undefined,
                      }),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      title: 'OtherFeeType',
                      description:
                        'Other Fee/charge type which is not available in the standard code set',
                    },
                  ),
                ),
                OtherFeeRateType: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      title: 'OtherFeeRateType',
                      description:
                        'Other fee rate type which is not available in the standard code set',
                    },
                  ),
                ),
                OtherApplicationFrequency: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      title: 'OtherApplicationFrequency',
                      description:
                        'Other application frequencies not covered in the standard code list',
                    },
                  ),
                ),
                OtherCalculationFrequency: t.Optional(
                  t.Object(
                    {
                      Code: t.Optional(
                        t.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          title: 'Code',
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Name: t.String({
                        minLength: 1,
                        maxLength: 70,
                        title: 'Name',
                        description: 'Long name associated with the code',
                      }),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        title: 'Description',
                        description: 'Description to describe the purpose of the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      title: 'OtherCalculationFrequency',
                      description:
                        'Other calculation frequency which is not available in standard code set.',
                    },
                  ),
                ),
                FeeChargeCap: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        FeeType: t.Array(
                          t.UnionEnum(
                            [
                              'ServiceCAccountFee',
                              'ServiceCAccountFeeMonthly',
                              'ServiceCOther',
                              'Other',
                            ],
                            {
                              description: 'Fee/charge type which is being capped',
                              default: undefined,
                            },
                          ),
                          {
                            minItems: 1,
                            title: 'FeeType',
                            description: 'Fee/charge type which is being capped',
                          },
                        ),
                        MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                          title: 'MinMaxType',
                          description:
                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                          default: undefined,
                        }),
                        FeeCapOccurrence: t.Optional(
                          t.Number({
                            format: 'float',
                            title: 'FeeCapOccurrence',
                            description:
                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                          }),
                        ),
                        FeeCapAmount: t.Optional(
                          t.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            title: 'FeeCapAmount',
                            description:
                              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                          }),
                        ),
                        CappingPeriod: t.Optional(
                          t.UnionEnum(
                            [
                              'AcademicTerm',
                              'Day',
                              'Half Year',
                              'Month',
                              'Quarter',
                              'Week',
                              'Year',
                            ],
                            {
                              title: 'CappingPeriod',
                              description:
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              default: undefined,
                            },
                          ),
                        ),
                        Notes: t.Optional(
                          t.Array(
                            t.String({
                              minLength: 1,
                              maxLength: 2000,
                              description: 'maxLength 2000 text',
                            }),
                            {
                              title: 'Notes',
                              description: 'Free text for adding  extra details for fee charge cap',
                            },
                          ),
                        ),
                        OtherFeeType: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                Code: t.Optional(
                                  t.String({
                                    pattern: '^\\w{0,4}$',
                                    minLength: 0,
                                    maxLength: 4,
                                    title: 'Code',
                                    description:
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                  }),
                                ),
                                Name: t.String({
                                  minLength: 1,
                                  maxLength: 70,
                                  title: 'Name',
                                  description: 'Long name associated with the code',
                                }),
                                Description: t.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  title: 'Description',
                                  description: 'Description to describe the purpose of the code',
                                }),
                              },
                              {
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              },
                            ),
                            {
                              title: 'OtherFeeType',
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
                      title: 'FeeChargeCap',
                      description:
                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                    },
                  ),
                ),
                FeeApplicableRange: t.Optional(
                  t.Object(
                    {
                      MinimumAmount: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'MinimumAmount',
                          description:
                            'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                        }),
                      ),
                      MaximumAmount: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'MaximumAmount',
                          description:
                            'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                        }),
                      ),
                      MinimumRate: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'MinimumRate',
                          description:
                            'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                        }),
                      ),
                      MaximumRate: t.Optional(
                        t.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          title: 'MaximumRate',
                          description:
                            'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      title: 'FeeApplicableRange',
                      description: 'Range or amounts or rates for which the fee/charge applies',
                    },
                  ),
                ),
              },
              { description: 'Other fees/charges details' },
            ),
            { minItems: 1, title: 'FeeChargeDetail', description: 'Other fees/charges details' },
          ),
          FeeChargeCap: t.Optional(
            t.Array(
              t.Object(
                {
                  FeeType: t.Array(
                    t.UnionEnum(
                      ['ServiceCAccountFee', 'ServiceCAccountFeeMonthly', 'ServiceCOther', 'Other'],
                      { description: 'Fee/charge type which is being capped', default: undefined },
                    ),
                    {
                      minItems: 1,
                      title: 'FeeType',
                      description: 'Fee/charge type which is being capped',
                    },
                  ),
                  MinMaxType: t.UnionEnum(['Minimum', 'Maximum'], {
                    title: 'MinMaxType',
                    description:
                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                    default: undefined,
                  }),
                  FeeCapOccurrence: t.Optional(
                    t.Number({
                      format: 'float',
                      title: 'FeeCapOccurrence',
                      description:
                        'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                    }),
                  ),
                  FeeCapAmount: t.Optional(
                    t.String({
                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                      title: 'FeeCapAmount',
                      description:
                        'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                    }),
                  ),
                  CappingPeriod: t.Optional(
                    t.UnionEnum(
                      ['AcademicTerm', 'Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'],
                      {
                        title: 'CappingPeriod',
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        default: undefined,
                      },
                    ),
                  ),
                  Notes: t.Optional(
                    t.Array(
                      t.String({
                        minLength: 1,
                        maxLength: 2000,
                        description: 'maxLength 2000 text',
                      }),
                      {
                        title: 'Notes',
                        description: 'Free text for adding  extra details for fee charge cap',
                      },
                    ),
                  ),
                  OtherFeeType: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          Code: t.Optional(
                            t.String({
                              pattern: '^\\w{0,4}$',
                              minLength: 0,
                              maxLength: 4,
                              title: 'Code',
                              description:
                                'The four letter Mnemonic used within an XML file to identify a code',
                            }),
                          ),
                          Name: t.String({
                            minLength: 1,
                            maxLength: 70,
                            title: 'Name',
                            description: 'Long name associated with the code',
                          }),
                          Description: t.String({
                            minLength: 1,
                            maxLength: 350,
                            title: 'Description',
                            description: 'Description to describe the purpose of the code',
                          }),
                        },
                        {
                          description:
                            'Other fee type code which is not available in the standard code set',
                        },
                      ),
                      {
                        title: 'OtherFeeType',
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
                title: 'FeeChargeCap',
                description:
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
              },
            ),
          ),
        },
        {
          additionalProperties: false,
          title: 'OtherFeesCharges',
          description:
            'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
        },
      ),
    ),
  },
  { additionalProperties: false, title: 'PCA' },
)

export const PartyIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  example: 'PXSIF023',
  description:
    'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
})

export const PartyNumberSchema = t.String({
  minLength: 1,
  maxLength: 35,
  example: '20202002',
  description: 'Number assigned by an agent to identify its customer.',
})

export const PhoneNumber0Schema = t.String({
  pattern: '\\+[0-9]{1,3}-[0-9()+\\-]{1,30}',
  example: '+44-2079460000',
  description:
    'Collection of information that identifies a phone number, as defined by telecom services.',
})

export const PhoneNumber1Schema = t.String({
  pattern: '\\+[0-9]{1,3}-[0-9()+\\-]{1,30}',
  example: '+44-7700900000',
  description:
    'Collection of information that identifies a mobile phone number, as defined by telecom services.',
})

export const OBPartyRelationships1Schema = t.Object(
  {
    Account: t.Optional(
      t.Object(
        {
          Related: t.String({
            format: 'uri',
            example: 'https://api.alphabank.com/open-banking/v4.0/aisp/accounts/89019',
            description: 'Absolute URI to the related resource.',
          }),
          Id: t.String({
            minLength: 1,
            maxLength: 40,
            example: '89019',
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
          }),
        },
        { description: 'Relationship to the Account resource.' },
      ),
    ),
  },
  { description: "The Party's relationships with other resources." },
)

export const OBParty2Schema = t.Object(
  {
    PartyId: PartyIdSchema,
    PartyNumber: t.Optional(PartyNumberSchema),
    PartyType: t.Optional(OBInternalPartyType1CodeSchema),
    Name: t.Optional(Name3Schema),
    FullLegalName: t.Optional(FullLegalNameSchema),
    LegalStructure: t.Optional(OBInternalLegalStructureType1CodeSchema),
    LEI: t.Optional(LEISchema),
    BeneficialOwnership: t.Optional(
      t.Boolean({
        description: "A flag to indicate a party's beneficial ownership of the related account",
      }),
    ),
    AccountRole: t.Optional(OBInternalAccountRole1CodeSchema),
    EmailAddress: t.Optional(EmailAddressSchema),
    Phone: t.Optional(PhoneNumber0Schema),
    Mobile: t.Optional(PhoneNumber1Schema),
    Relationships: t.Optional(OBPartyRelationships1Schema),
    Address: t.Optional(t.Array(OBPostalAddress7Schema)),
  },
  { additionalProperties: false },
)

export const OBRate10Schema = t.Number({
  example: 0.05,
  description:
    'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
})

export const OBRate11Schema = t.Number({
  example: 0.05,
  description:
    'Rate for Statement Interest (where it is applicable in terms of a rate rather than an amount)',
})

export const OBReadAccount6Schema = t.Object(
  {
    Data: t.Object({ Account: t.Optional(t.Array(OBAccount6Schema)) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadBalance1Schema = t.Object(
  {
    Data: t.Object({
      Balance: t.Array(
        t.Object(
          {
            AccountId: AccountIdSchema,
            CreditDebitIndicator: OBCreditDebitCode2Schema,
            Type: OBBalanceType1CodeSchema,
            DateTime: t.Date({
              description:
                'Indicates the date (and time) of the balance. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Amount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
                SubType: t.Optional(
                  t.UnionEnum(['BCUR', 'LCUR'], {
                    description:
                      'Balance sub type, in a coded form. Default if not specified is BCUR of the account',
                    default: 'BCUR',
                  }),
                ),
              },
              { description: 'Amount of money of the cash balance.' },
            ),
            CreditLine: t.Optional(
              t.Array(
                t.Object(
                  {
                    Included: t.Boolean({
                      description:
                        'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
                    }),
                    Type: t.Optional(
                      t.UnionEnum(['Available', 'Credit', 'Emergency', 'Pre-Agreed', 'Temporary'], {
                        description:
                          'Limit type, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalLimitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                        default: undefined,
                      }),
                    ),
                    Amount: t.Optional(
                      t.Object(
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
            LocalAmount: t.Optional(
              t.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: t.Optional(
                    t.UnionEnum(['BCUR', 'LCUR'], {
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
      TotalValue: t.Optional(
        t.Object(
          {
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          },
          { description: 'Combined sum of all Amounts in the accounts base currency' },
        ),
      ),
    }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadBeneficiary5Schema = t.Object({
  Data: t.Object({ Beneficiary: t.Optional(t.Array(OBBeneficiary5Schema)) }),
  Links: t.Optional(LinksSchema),
  Meta: t.Optional(MetaSchema),
})

export const OBRisk2Schema = t.Object(
  {},
  {
    additionalProperties: false,
    description:
      'The Risk section is sent by the initiating party to the ASPSP. <br />\nIt is used to specify additional details for risk scoring for Account Info.',
  },
)

export const OBReadConsent1Schema = t.Object({
  Data: t.Object({
    Permissions: t.Array(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
          default: undefined,
        },
      ),
      { minItems: 1 },
    ),
    ExpirationDateTime: t.Optional(
      t.Date({
        description:
          'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    ),
    TransactionFromDateTime: t.Optional(
      t.Date({
        description:
          'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    ),
    TransactionToDateTime: t.Optional(
      t.Date({
        description:
          'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    ),
  }),
  Risk: OBRisk2Schema,
})

export const OBInternalConsentStatus1CodeSchema = t.UnionEnum(
  ['AWAU', 'RJCT', 'AUTH', 'CANC', 'EXPD'],
  { description: 'Specifies the status of consent resource in code form.', default: undefined },
)

export const OBStatusReasonSchema = t.Object({
  StatusReasonCode: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 4,
      example: 'U004',
      description:
        'Specifies the status reason in a code form. \n For a full description see `OBExternalStatusReason1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    }),
  ),
  StatusReasonDescription: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 500,
      example: 'Permissions field is missing',
      description: 'Description supporting the StatusReasonCode.',
    }),
  ),
  Path: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 500,
      example: 'Data.Permissions',
      description:
        'Recommended but optional reference to JSON path if relevant to the StatusReasonCode.',
    }),
  ),
})

export const OBReadConsentResponse1Schema = t.Object(
  {
    Data: t.Object({
      ConsentId: t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned to identify the account access consent resource.',
      }),
      CreationDateTime: CreationDateTimeSchema,
      Status: OBInternalConsentStatus1CodeSchema,
      StatusReason: t.Optional(
        t.Array(OBStatusReasonSchema, { description: 'Specifies the status reason.' }),
      ),
      StatusUpdateDateTime: StatusUpdateDateTimeSchema,
      Permissions: t.Array(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
            default: undefined,
          },
        ),
        { minItems: 1 },
      ),
      ExpirationDateTime: t.Optional(
        t.Date({
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionFromDateTime: t.Optional(
        t.Date({
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionToDateTime: t.Optional(
        t.Date({
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
    Risk: OBRisk2Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const StatementIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  example: '8sfhke-sifhkeuf-97813',
  description:
    'Unique identifier for the statement resource within a servicing institution. This identifier is both unique and immutable.',
})

export const StatementReferenceSchema = t.String({
  minLength: 1,
  maxLength: 35,
  example: '002',
  description:
    'Unique reference for the statement. This reference may be optionally populated if available.',
})

export const StartDateTimeSchema = t.Date({
  example: '2017-07-12T00:00:00+00:00',
  description:
    'Date and time at which the statement period starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const RateSchema = t.String({
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  maxLength: 40,
  example: '0.224',
  description: 'Rate associated with the statement rate type.',
})

export const ValueSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description: 'Value associated with the statement value type.',
})

export const OBStatement2Schema = t.Object(
  {
    AccountId: AccountIdSchema,
    StatementId: t.Optional(StatementIdSchema),
    StatementReference: t.Optional(StatementReferenceSchema),
    Type: OBInternalStatementType1CodeSchema,
    StartDateTime: StartDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    CreationDateTime: CreationDateTimeSchema,
    StatementDescription: t.Optional(
      t.Array(
        t.String({
          minLength: 1,
          maxLength: 500,
          example: 'August 2017 Statement',
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementBenefit: t.Optional(
      t.Array(
        t.Object(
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
    StatementFee: t.Optional(
      t.Array(
        t.Object(
          {
            Description: t.Optional(Description1Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementFeeType1CodeSchema,
            Rate: t.Optional(OBRate10Schema),
            RateType: t.Optional(OBInternalStatementFeeRateType1CodeSchema),
            Frequency: t.Optional(OBInternalStatementFeeFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementInterest: t.Optional(
      t.Array(
        t.Object(
          {
            Description: t.Optional(Description2Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementInterestType1CodeSchema,
            Rate: t.Optional(OBRate11Schema),
            RateType: t.Optional(OBInternalStatementInterestRateType1CodeSchema),
            Frequency: t.Optional(OBInternalStatementInterestFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementAmount: t.Optional(
      t.Array(
        t.Object(
          {
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementAmountType1CodeSchema,
            Amount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
                SubType: t.Optional(
                  t.UnionEnum(['BCUR', 'LCUR'], {
                    description:
                      'The amount in the domestic or base accounting currency. Default is Base Currency (BCUR) if not specified',
                    default: 'BCUR',
                  }),
                ),
              },
              { description: 'Amount of money of the cash balance.' },
            ),
            LocalAmount: t.Optional(
              t.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: t.Optional(
                    t.UnionEnum(['BCUR', 'LCUR'], {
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
    StatementDateTime: t.Optional(
      t.Array(
        t.Object(
          { DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: t.Optional(
      t.Array(
        t.Object(
          { Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementValue: t.Optional(
      t.Array(
        t.Object(
          { Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    TotalValue: t.Optional(
      t.Object(
        {
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        },
        { description: 'Combined sum of all Amounts in the accounts base currency' },
      ),
    ),
  },
  { additionalProperties: false, description: 'Provides further details on a statement resource.' },
)

export const OBReadDataStatement2Schema = t.Object(
  { Statement: t.Optional(t.Array(OBStatement2Schema)) },
  { additionalProperties: false },
)

export const TransactionIdSchema = t.String({
  minLength: 1,
  maxLength: 210,
  description:
    'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
})

export const TransactionReferenceSchema = t.String({
  minLength: 1,
  maxLength: 210,
  description:
    'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
})

export const ValueDateTimeSchema = t.Date({
  description:
    'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const TransactionInformationSchema = t.String({
  minLength: 1,
  maxLength: 500,
  description:
    'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
})

export const ProprietaryBankTransactionCodeStructure1Schema = t.Object(
  {
    Code: t.String({
      minLength: 1,
      maxLength: 35,
      description: 'Proprietary bank transaction code to identify the underlying transaction.',
    }),
    Issuer: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Set of elements to fully identify a proprietary bank transaction code.',
  },
)

export const OBExtendedProprietaryBankTransactionCodeSchema = t.Object(
  {
    Code: t.String({
      minLength: 1,
      maxLength: 35,
      description: 'Proprietary bank transaction code to identify the underlying transaction.',
    }),
    Issuer: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      }),
    ),
    Description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description: 'Description of the code and its usage on the ASPSP channel',
      }),
    ),
  },
  {
    description:
      'Additional proprietary bank transaction codes used by the ASPSP for the underlying transaction',
  },
)

export const OBTransactionCashBalanceSchema = t.Object(
  {
    CreditDebitIndicator: OBCreditDebitCode2Schema,
    Type: OBBalanceType1CodeSchema,
    Amount: t.Object(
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
    additionalProperties: false,
    description:
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  },
)

export const OBTransactionCardInstrument1Schema = t.Object(
  {
    CardSchemeName: t.UnionEnum(['AmericanExpress', 'Diners', 'Discover', 'MasterCard', 'VISA'], {
      description:
        'Name of the card scheme. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      default: undefined,
    }),
    AuthorisationType: t.Optional(
      t.UnionEnum(['ConsumerDevice', 'Contactless', 'None', 'PIN'], {
        description:
          'The card authorisation type. <br />\nFor a full list of enumeration values refer to `OBInternalCardAuthorisationType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        default: undefined,
      }),
    ),
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 70,
        description: 'Name of the cardholder using the card instrument.',
      }),
    ),
    Identification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 34,
        description:
          'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Set of elements to describe the card instrument used in the transaction. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  },
)

export const OBTransaction6Schema = t.Object(
  {
    AccountId: AccountIdSchema,
    TransactionId: t.Optional(TransactionIdSchema),
    TransactionReference: t.Optional(TransactionReferenceSchema),
    StatementReference: t.Optional(t.Array(StatementReferenceSchema)),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    Status: ExternalEntryStatus1CodeSchema,
    TransactionMutability: t.Optional(OBInternalTransactionMutability1CodeSchema),
    BookingDateTime: BookingDateTimeSchema,
    ValueDateTime: t.Optional(ValueDateTimeSchema),
    TransactionInformation: t.Optional(TransactionInformationSchema),
    AddressLine: t.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    ChargeAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CurrencyExchange: t.Optional(OBCurrencyExchange5Schema),
    BankTransactionCode: t.Optional(OBBankTransactionCodeStructure1Schema),
    ProprietaryBankTransactionCode: t.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    ExtendedProprietaryBankTransactionCodes: t.Optional(
      t.Array(OBExtendedProprietaryBankTransactionCodeSchema),
    ),
    Balance: t.Optional(OBTransactionCashBalanceSchema),
    MerchantDetails: t.Optional(OBMerchantDetails1Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification61Schema),
    CreditorAccount: t.Optional(OBCashAccount60Schema),
    DebtorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification62Schema),
    DebtorAccount: t.Optional(OBCashAccount61Schema),
    CardInstrument: t.Optional(OBTransactionCardInstrument1Schema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    CategoryPurposeCode: t.Optional(ExternalCategoryPurpose1CodeSchema),
    PaymentPurposeCode: t.Optional(OBExternalPurpose1CodeSchema),
    UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
    UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
    IntermediaryAgent1: t.Optional(OBIntermediaryAgentSchema),
    IntermediaryAgent2: t.Optional(OBIntermediaryAgentSchema),
    IntermediaryAgent3: t.Optional(OBIntermediaryAgentSchema),
  },
  {
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export const OBReadDataTransaction6Schema = t.Object(
  { Transaction: t.Optional(t.Array(OBTransaction6Schema)) },
  { additionalProperties: false },
)

export const PreviousPaymentDateTimeSchema = t.Date({
  description:
    'Date of most recent direct debit collection. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const OBReadDirectDebit2Schema = t.Object(
  {
    Data: t.Object({
      DirectDebit: t.Optional(
        t.Array(
          t.Object(
            {
              AccountId: AccountIdSchema,
              DirectDebitId: t.Optional(DirectDebitIdSchema),
              DirectDebitStatusCode: t.Optional(ExternalMandateStatus1CodeSchema),
              MandateRelatedInformation: t.Optional(OBMandateRelatedInformation1Schema),
              Name: Name2Schema,
              PreviousPaymentDateTime: t.Optional(PreviousPaymentDateTimeSchema),
              PreviousPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount0Schema),
            },
            { description: 'Account to or from which a cash entry is made.' },
          ),
        ),
      ),
    }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadOffer1Schema = t.Object(
  {
    Data: t.Object({
      Offer: t.Optional(
        t.Array(
          t.Object({
            AccountId: AccountIdSchema,
            OfferId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 40,
                example: 'Offer1',
                description:
                  'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
              }),
            ),
            OfferType: t.Optional(
              t.UnionEnum(
                ['BalanceTransfer', 'LimitIncrease', 'MoneyTransfer', 'Other', 'PromotionalRate'],
                {
                  example: 'LimitIncrease',
                  description:
                    'Offer type, in a coded form. For a full list of values refer to `OBExternalOfferType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                  default: undefined,
                },
              ),
            ),
            Description: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 500,
                example: 'Credit limit increase for the account up to £10000.00',
                description: 'Further details of the offer.',
              }),
            ),
            StartDateTime: t.Optional(
              t.Date({
                example: '2024-05-29T00:00:00Z',
                description:
                  'Date and time at which the offer starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            EndDateTime: t.Optional(
              t.Date({
                example: '2024-06-29T00:00:00Z',
                description:
                  'Date and time at which the offer ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Rate: t.Optional(
              t.String({
                pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                example: '100.00',
                description: 'Rate associated with the offer type.',
              }),
            ),
            Value: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 10,
                description: 'Value associated with the offer type.',
              }),
            ),
            Term: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 500,
                example: 'Starting first of the month and ending at the end of year',
                description: 'Further details of the term of the offer.',
              }),
            ),
            URL: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 256,
                example: 'http://modelbank.com/offer/offer1',
                description:
                  'URL (Uniform Resource Locator) where documentation on the offer can be found',
              }),
            ),
            Amount: t.Optional(
              t.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                },
                { description: 'Amount of money associated with the offer type.' },
              ),
            ),
            Fee: t.Optional(
              t.Object(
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
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadParty2Schema = t.Object(
  {
    Data: t.Object({ Party: t.Optional(OBParty2Schema) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadParty3Schema = t.Object(
  {
    Data: t.Object({ Party: t.Optional(t.Array(OBParty2Schema)) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBCodeMnemonicSchema = t.String({
  pattern: '^\\w{0,4}$',
  description: 'The four letter Mnemonic used within an XML file to identify a code',
})

export const OBOtherCodeType10Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  { additionalProperties: false },
)

export const OBInterestCalculationMethod1CodeSchema = t.UnionEnum(['ITCO', 'ITOT', 'ITSI'], {
  description: 'Methods of calculating interest',
  default: undefined,
})

export const OBInterestFixedVariableType1CodeSchema = t.UnionEnum(['INFI', 'INVA'], {
  description: 'Type of interest rate, Fixed or Variable',
  default: undefined,
})

export const OBOtherCodeType11Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    additionalProperties: false,
    description: 'Other application frequencies that are not available in the standard code list',
  },
)

export const OBOtherCodeType12Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    additionalProperties: false,
    description: 'Other calculation frequency which is not available in the standard code set.',
  },
)

export const OBMinMaxType1CodeSchema = t.UnionEnum(['FMMN', 'FMMX'], {
  description: 'Min Max type',
  default: undefined,
})

export const OBAmount10Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description: 'Cap amount charged for a fee/charge',
})

export const OBPeriod1CodeSchema = t.UnionEnum(
  ['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'],
  {
    description: 'Period e.g. day, week, month etc. for which the fee/charge is capped',
    default: undefined,
  },
)

export const OBOverdraftFeeType1CodeSchema = t.UnionEnum(
  ['FBAO', 'FBAR', 'FBEB', 'FBIT', 'FBOR', 'FBOS', 'FBSC', 'FBTO', 'FBUB', 'FBUT', 'FTOT', 'FTUT'],
  { description: 'Overdraft fee type', default: undefined },
)

export const OBAmount11Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
})

export const OBAmount12Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export const OBRate102Schema = t.String({
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
})

export const OBInterestRateType1Code0Schema = t.UnionEnum(
  ['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'],
  {
    description:
      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
    default: undefined,
  },
)

export const OBFeeFrequency1Code0Schema = t.UnionEnum(
  [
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
  ],
  {
    description: 'Frequency at which the overdraft charge is applied to the account',
    default: undefined,
  },
)

export const OBFeeFrequency1Code1Schema = t.UnionEnum(
  [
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
  ],
  {
    description: 'How often is the overdraft fee/charge calculated for the account.',
    default: undefined,
  },
)

export const OBOtherCodeType13Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    additionalProperties: false,
    description: 'Other Fee type which is not available in the standard code set',
  },
)

export const OBOtherCodeType14Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    additionalProperties: false,
    description: 'Other fee rate type code which is not available in the standard code set',
  },
)

export const OBFeeType1CodeSchema = t.UnionEnum(
  ['FEPF', 'FTOT', 'FYAF', 'FYAM', 'FYAQ', 'FYCP', 'FYDB', 'FYMI', 'FYXX'],
  { description: 'Fee/Charge Type', default: undefined },
)

export const OBAmount13Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export const OBRate112Schema = t.String({
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
})

export const OBInterestRateType1Code1Schema = t.UnionEnum(
  ['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'],
  {
    description:
      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
    default: undefined,
  },
)

export const OBFeeFrequency1Code2Schema = t.UnionEnum(
  [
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
  ],
  { description: 'How frequently the fee/charge is applied to the account', default: undefined },
)

export const OBFeeFrequency1Code3Schema = t.UnionEnum(
  [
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
  ],
  { description: 'How frequently the fee/charge is calculated', default: undefined },
)

export const OBFeeCategory1CodeSchema = t.UnionEnum(['FCOT', 'FCRE', 'FCSV'], {
  description: 'Categorisation of fees and charges into standard categories.',
  default: undefined,
})

export const OBOtherFeeChargeDetailTypeSchema = t.Object(
  {
    Code: t.Optional(OBCodeMnemonicSchema),
    FeeCategory: OBFeeCategory1CodeSchema,
    Name: Name4Schema,
    Description: Description3Schema,
  },
  {
    additionalProperties: false,
    description: 'Other Fee/charge type which is not available in the standard code set',
  },
)

export const OBOtherCodeType15Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    additionalProperties: false,
    description: 'Other fee rate type which is not in the standard rate type list',
  },
)

export const OBOtherCodeType16Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    additionalProperties: false,
    description: 'Other application frequencies not covered in the standard code list',
  },
)

export const OBOtherCodeType17Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    additionalProperties: false,
    description: 'Other calculation frequency which is not available in standard code set.',
  },
)

export const OBAmount14Schema = t.String({
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export const OBFeeFrequency1Code4Schema = t.UnionEnum(
  [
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
  ],
  {
    description: 'Period e.g. day, week, month etc. for which the fee/charge is capped',
    default: undefined,
  },
)

export const OBOtherCodeType18Schema = t.Object(
  { Code: t.Optional(OBCodeMnemonicSchema), Name: Name4Schema, Description: Description3Schema },
  {
    additionalProperties: false,
    description: 'Other fee rate type which is not available in the standard code set',
  },
)

export const OBReadProduct2Schema = t.Object(
  {
    Data: t.Object(
      {
        Product: t.Optional(
          t.Array(
            t.Object(
              {
                ProductName: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 350,
                    example: '321 Product',
                    description:
                      'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
                  }),
                ),
                ProductId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 40,
                    example: '51B',
                    description:
                      'Identifier within the parent organisation for the product. Must be unique in the organisation',
                  }),
                ),
                AccountId: AccountIdSchema,
                SecondaryProductId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 70,
                    example: 'CA78',
                    description:
                      'Any secondary Identification which supports Product Identifier to uniquely identify the current account banking products.',
                  }),
                ),
                ProductType: t.UnionEnum(
                  [
                    'BusinessCurrentAccount',
                    'CommercialCreditCard',
                    'Other',
                    'PersonalCurrentAccount',
                    'SMELoan',
                  ],
                  {
                    example: 'PersonalCurrentAccount',
                    description:
                      'Descriptive code for the product category.  For a full list refer to `OBInternalProductType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br /><br /> If ProductType - "Other" is chosen, the object OtherProductType must be populated with name, and description.',
                    default: undefined,
                  },
                ),
                MarketingStateId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 35,
                    example: '22878123',
                    description:
                      'Unique and unambiguous identification of a Product Marketing State.',
                  }),
                ),
                OtherProductType: t.Optional(
                  t.Object(
                    {
                      Name: t.String({
                        minLength: 1,
                        maxLength: 350,
                        example: 'e-Wallet',
                        description: 'Name of "Other" product type.',
                      }),
                      Description: t.String({
                        minLength: 1,
                        maxLength: 350,
                        example: 'Virtual wallet',
                        description: 'Description of "Other" product type',
                      }),
                      ProductDetails: t.Optional(
                        t.Object({
                          Segment: t.Optional(
                            t.Array(
                              t.UnionEnum(
                                [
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
                                ],
                                {
                                  description:
                                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                                  default: undefined,
                                },
                              ),
                            ),
                          ),
                          FeeFreeLength: t.Optional(
                            t.Integer({
                              maximum: 9007199254740991,
                              description: 'The length/duration of the fee free period',
                            }),
                          ),
                          FeeFreeLengthPeriod: t.Optional(
                            t.UnionEnum(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'], {
                              description:
                                'The unit of period (days, weeks, months etc.) of the promotional length',
                              default: undefined,
                            }),
                          ),
                          MonthlyMaximumCharge: t.Optional(
                            t.String({
                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                              description:
                                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
                            }),
                          ),
                          Notes: t.Optional(
                            t.Array(
                              t.String({
                                minLength: 1,
                                maxLength: 2000,
                                description:
                                  'Optional additional notes to supplement the Core product details',
                              }),
                            ),
                          ),
                          OtherSegment: t.Optional(OBOtherCodeType10Schema),
                        }),
                      ),
                      CreditInterest: t.Optional(
                        t.Object(
                          {
                            TierBandSet: t.Array(
                              t.Object(
                                {
                                  TierBandMethod: t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                    description:
                                      "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                                    default: undefined,
                                  }),
                                  CalculationMethod: t.Optional(
                                    OBInterestCalculationMethod1CodeSchema,
                                  ),
                                  Destination: t.UnionEnum(['INOT', 'INPA', 'INSC'], {
                                    description:
                                      'Describes whether accrued interest is payable only to the BCA or to another bank account',
                                    default: undefined,
                                  }),
                                  Notes: t.Optional(
                                    t.Array(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OtherCalculationMethod: t.Optional(OBOtherCodeType10Schema),
                                  OtherDestination: t.Optional(OBOtherCodeType10Schema),
                                  TierBand: t.Array(
                                    t.Object(
                                      {
                                        Identification: t.Optional(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for the Product.',
                                          }),
                                        ),
                                        TierValueMinimum: t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'Minimum deposit value for which the credit interest tier applies.',
                                        }),
                                        TierValueMaximum: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Maximum deposit value for which the credit interest tier applies.',
                                          }),
                                        ),
                                        CalculationFrequency: t.Optional(
                                          t.UnionEnum(
                                            [
                                              'FQAT',
                                              'FQDY',
                                              'FQHY',
                                              'FQMY',
                                              'FQOT',
                                              'FQQY',
                                              'FQSD',
                                              'FQWY',
                                              'FQYY',
                                            ],
                                            {
                                              description:
                                                'How often is credit interest calculated for the account.',
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        ApplicationFrequency: t.UnionEnum(
                                          [
                                            'FQAT',
                                            'FQDY',
                                            'FQHY',
                                            'FQMY',
                                            'FQOT',
                                            'FQQY',
                                            'FQSD',
                                            'FQWY',
                                            'FQYY',
                                          ],
                                          {
                                            description:
                                              "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                                            default: undefined,
                                          },
                                        ),
                                        DepositInterestAppliedCoverage: t.Optional(
                                          t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                            description: 'Amount on which Interest applied.',
                                            default: undefined,
                                          }),
                                        ),
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        AER: t.String({
                                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                        }),
                                        BankInterestRateType: t.Optional(
                                          t.UnionEnum(
                                            ['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'],
                                            {
                                              description:
                                                "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        BankInterestRate: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description: 'Bank Interest for the product',
                                          }),
                                        ),
                                        Notes: t.Optional(
                                          t.Array(
                                            t.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier Band details',
                                            }),
                                          ),
                                        ),
                                        OtherBankInterestType: t.Optional(
                                          t.Object(
                                            {
                                              Code: t.Optional(OBCodeMnemonicSchema),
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
                                          t.Optional(OBOtherCodeType11Schema),
                                        OtherCalculationFrequency:
                                          t.Optional(OBOtherCodeType12Schema),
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
                      Overdraft: t.Optional(
                        t.Object(
                          {
                            Notes: t.Optional(
                              t.Array(
                                t.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description: 'Associated Notes about the overdraft rates',
                                }),
                              ),
                            ),
                            OverdraftTierBandSet: t.Array(
                              t.Object(
                                {
                                  TierBandMethod: t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                    description:
                                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                                    default: undefined,
                                  }),
                                  OverdraftType: t.Optional(
                                    t.UnionEnum(['OVCO', 'OVOD', 'OVOT'], {
                                      description:
                                        "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                                      default: undefined,
                                    }),
                                  ),
                                  Identification: t.Optional(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                                    }),
                                  ),
                                  AuthorisedIndicator: t.Optional(
                                    t.Boolean({
                                      description:
                                        'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                                    }),
                                  ),
                                  BufferAmount: t.Optional(
                                    t.String({
                                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                      description:
                                        'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                                    }),
                                  ),
                                  Notes: t.Optional(
                                    t.Array(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OverdraftTierBand: t.Array(
                                    t.Object(
                                      {
                                        Identification: t.Optional(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                          }),
                                        ),
                                        TierValueMin: t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Minimum value of Overdraft Tier/Band',
                                        }),
                                        TierValueMax: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description: 'Maximum value of Overdraft Tier/Band',
                                          }),
                                        ),
                                        EAR: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                          }),
                                        ),
                                        AgreementLengthMin: t.Optional(
                                          t.Integer({
                                            maximum: 9007199254740991,
                                            description:
                                              'Specifies the minimum length of a band for a fixed overdraft agreement',
                                          }),
                                        ),
                                        AgreementLengthMax: t.Optional(
                                          t.Integer({
                                            maximum: 9007199254740991,
                                            description:
                                              'Specifies the maximum length of a band for a fixed overdraft agreement',
                                          }),
                                        ),
                                        AgreementPeriod: t.Optional(
                                          t.UnionEnum(
                                            [
                                              'PACT',
                                              'PDAY',
                                              'PHYR',
                                              'PMTH',
                                              'PQTR',
                                              'PWEK',
                                              'PYER',
                                            ],
                                            {
                                              description:
                                                'Specifies the period of a fixed length overdraft agreement',
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        OverdraftInterestChargingCoverage: t.Optional(
                                          t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                            description:
                                              'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is  2k and the interest tiers are:- 0- 500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the  Whole  of the account balance,  and in the 2nd that it is  Tiered .',
                                            default: undefined,
                                          }),
                                        ),
                                        BankGuaranteedIndicator: t.Optional(
                                          t.Boolean({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
                                          }),
                                        ),
                                        Notes: t.Optional(
                                          t.Array(
                                            t.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier/band details',
                                            }),
                                          ),
                                        ),
                                        OverdraftFeesCharges: t.Optional(
                                          t.Array(
                                            t.Object(
                                              {
                                                OverdraftFeeChargeCap: t.Optional(
                                                  t.Array(
                                                    t.Object(
                                                      {
                                                        FeeType: t.Array(
                                                          t.UnionEnum(
                                                            [
                                                              'FBAO',
                                                              'FBAR',
                                                              'FBEB',
                                                              'FBIT',
                                                              'FBOR',
                                                              'FBOS',
                                                              'FBSC',
                                                              'FBTO',
                                                              'FBUB',
                                                              'FBUT',
                                                              'FTOT',
                                                              'FTUT',
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                              default: undefined,
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        FeeCapOccurrence: t.Optional(Number0Schema),
                                                        FeeCapAmount: t.Optional(OBAmount10Schema),
                                                        CappingPeriod:
                                                          t.Optional(OBPeriod1CodeSchema),
                                                        Notes: t.Optional(
                                                          t.Array(
                                                            t.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Notes related to Overdraft fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: t.Optional(
                                                          t.Array(
                                                            t.Object(
                                                              {
                                                                Code: t.Optional(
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
                                                OverdraftFeeChargeDetail: t.Array(
                                                  t.Object(
                                                    {
                                                      FeeType: OBOverdraftFeeType1CodeSchema,
                                                      NegotiableIndicator: t.Optional(
                                                        t.Boolean({
                                                          description:
                                                            'Indicates whether fee and charges are negotiable',
                                                        }),
                                                      ),
                                                      OverdraftControlIndicator: t.Optional(
                                                        t.Boolean({
                                                          description:
                                                            "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                        }),
                                                      ),
                                                      IncrementalBorrowingAmount:
                                                        t.Optional(OBAmount11Schema),
                                                      FeeAmount: t.Optional(OBAmount12Schema),
                                                      FeeRate: t.Optional(OBRate102Schema),
                                                      FeeRateType: t.Optional(
                                                        OBInterestRateType1Code0Schema,
                                                      ),
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code0Schema,
                                                      CalculationFrequency: t.Optional(
                                                        OBFeeFrequency1Code1Schema,
                                                      ),
                                                      Notes: t.Optional(
                                                        t.Array(
                                                          t.String({
                                                            minLength: 1,
                                                            maxLength: 2000,
                                                            description:
                                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                          }),
                                                        ),
                                                      ),
                                                      OverdraftFeeChargeCap: t.Optional(
                                                        t.Array(
                                                          t.Object(
                                                            {
                                                              FeeType: t.Array(
                                                                t.UnionEnum(
                                                                  [
                                                                    'FBAO',
                                                                    'FBAR',
                                                                    'FBEB',
                                                                    'FBIT',
                                                                    'FBOR',
                                                                    'FBOS',
                                                                    'FBSC',
                                                                    'FBTO',
                                                                    'FBUB',
                                                                    'FBUT',
                                                                    'FTOT',
                                                                    'FTUT',
                                                                  ],
                                                                  {
                                                                    description:
                                                                      'Fee/charge type which is being capped',
                                                                    default: undefined,
                                                                  },
                                                                ),
                                                                { minItems: 1 },
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              FeeCapOccurrence:
                                                                t.Optional(Number0Schema),
                                                              FeeCapAmount:
                                                                t.Optional(OBAmount10Schema),
                                                              CappingPeriod:
                                                                t.Optional(OBPeriod1CodeSchema),
                                                              Notes: t.Optional(
                                                                t.Array(
                                                                  t.String({
                                                                    minLength: 1,
                                                                    maxLength: 2000,
                                                                    description:
                                                                      'Notes related to Overdraft fee charge cap',
                                                                  }),
                                                                ),
                                                              ),
                                                              OtherFeeType: t.Optional(
                                                                t.Array(
                                                                  t.Object(
                                                                    {
                                                                      Code: t.Optional(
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
                                                        t.Optional(OBOtherCodeType13Schema),
                                                      OtherFeeRateType:
                                                        t.Optional(OBOtherCodeType14Schema),
                                                      OtherApplicationFrequency:
                                                        t.Optional(OBOtherCodeType11Schema),
                                                      OtherCalculationFrequency:
                                                        t.Optional(OBOtherCodeType12Schema),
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
                                  OverdraftFeesCharges: t.Optional(
                                    t.Array(
                                      t.Object(
                                        {
                                          OverdraftFeeChargeCap: t.Optional(
                                            t.Array(
                                              t.Object(
                                                {
                                                  FeeType: t.Array(
                                                    t.UnionEnum(
                                                      [
                                                        'FBAO',
                                                        'FBAR',
                                                        'FBEB',
                                                        'FBIT',
                                                        'FBOR',
                                                        'FBOS',
                                                        'FBSC',
                                                        'FBTO',
                                                        'FBUB',
                                                        'FBUT',
                                                        'FTOT',
                                                        'FTUT',
                                                      ],
                                                      {
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                        default: undefined,
                                                      },
                                                    ),
                                                    { minItems: 1 },
                                                  ),
                                                  MinMaxType: OBMinMaxType1CodeSchema,
                                                  FeeCapOccurrence: t.Optional(Number0Schema),
                                                  FeeCapAmount: t.Optional(OBAmount10Schema),
                                                  CappingPeriod: t.Optional(OBPeriod1CodeSchema),
                                                  Notes: t.Optional(
                                                    t.Array(
                                                      t.String({
                                                        minLength: 1,
                                                        maxLength: 2000,
                                                        description:
                                                          'Notes related to Overdraft fee charge cap',
                                                      }),
                                                    ),
                                                  ),
                                                  OtherFeeType: t.Optional(
                                                    t.Array(
                                                      t.Object(
                                                        {
                                                          Code: t.Optional(OBCodeMnemonicSchema),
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
                                          OverdraftFeeChargeDetail: t.Array(
                                            t.Object(
                                              {
                                                FeeType: OBOverdraftFeeType1CodeSchema,
                                                NegotiableIndicator: t.Optional(
                                                  t.Boolean({
                                                    description:
                                                      'Indicates whether fee and charges are negotiable',
                                                  }),
                                                ),
                                                OverdraftControlIndicator: t.Optional(
                                                  t.Boolean({
                                                    description:
                                                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                  }),
                                                ),
                                                IncrementalBorrowingAmount:
                                                  t.Optional(OBAmount11Schema),
                                                FeeAmount: t.Optional(OBAmount12Schema),
                                                FeeRate: t.Optional(OBRate102Schema),
                                                FeeRateType: t.Optional(
                                                  OBInterestRateType1Code0Schema,
                                                ),
                                                ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                                CalculationFrequency: t.Optional(
                                                  OBFeeFrequency1Code1Schema,
                                                ),
                                                Notes: t.Optional(
                                                  t.Array(
                                                    t.String({
                                                      minLength: 1,
                                                      maxLength: 2000,
                                                      description:
                                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                    }),
                                                  ),
                                                ),
                                                OverdraftFeeChargeCap: t.Optional(
                                                  t.Array(
                                                    t.Object(
                                                      {
                                                        FeeType: t.Array(
                                                          t.UnionEnum(
                                                            [
                                                              'FBAO',
                                                              'FBAR',
                                                              'FBEB',
                                                              'FBIT',
                                                              'FBOR',
                                                              'FBOS',
                                                              'FBSC',
                                                              'FBTO',
                                                              'FBUB',
                                                              'FBUT',
                                                              'FTOT',
                                                              'FTUT',
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                              default: undefined,
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        FeeCapOccurrence: t.Optional(Number0Schema),
                                                        FeeCapAmount: t.Optional(OBAmount10Schema),
                                                        CappingPeriod:
                                                          t.Optional(OBPeriod1CodeSchema),
                                                        Notes: t.Optional(
                                                          t.Array(
                                                            t.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Notes related to Overdraft fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: t.Optional(
                                                          t.Array(
                                                            t.Object(
                                                              {
                                                                Code: t.Optional(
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
                                                OtherFeeType: t.Optional(OBOtherCodeType13Schema),
                                                OtherFeeRateType:
                                                  t.Optional(OBOtherCodeType14Schema),
                                                OtherApplicationFrequency:
                                                  t.Optional(OBOtherCodeType11Schema),
                                                OtherCalculationFrequency:
                                                  t.Optional(OBOtherCodeType12Schema),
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
                      LoanInterest: t.Optional(
                        t.Object(
                          {
                            Notes: t.Optional(
                              t.Array(
                                t.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description:
                                    'Optional additional notes to supplement the LoanInterest',
                                }),
                              ),
                            ),
                            LoanInterestTierBandSet: t.Array(
                              t.Object(
                                {
                                  TierBandMethod: t.UnionEnum(['INBA', 'INTI', 'INWH'], {
                                    description:
                                      'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                                    default: undefined,
                                  }),
                                  Identification: t.Optional(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                                    }),
                                  ),
                                  CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                                  Notes: t.Optional(
                                    t.Array(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OtherCalculationMethod: t.Optional(OBOtherCodeType10Schema),
                                  LoanInterestTierBand: t.Array(
                                    t.Object(
                                      {
                                        Identification: t.Optional(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                                          }),
                                        ),
                                        TierValueMinimum: t.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'Minimum loan value for which the loan interest tier applies.',
                                        }),
                                        TierValueMaximum: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Maximum loan value for which the loan interest tier applies.',
                                          }),
                                        ),
                                        TierValueMinTerm: t.Integer({
                                          maximum: 9007199254740991,
                                          description:
                                            'Minimum loan term for which the loan interest tier applies.',
                                        }),
                                        MinTermPeriod: t.UnionEnum(
                                          ['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'],
                                          {
                                            description:
                                              'The unit of period (days, weeks, months etc.) of the Minimum Term',
                                            default: undefined,
                                          },
                                        ),
                                        TierValueMaxTerm: t.Optional(
                                          t.Integer({
                                            maximum: 9007199254740991,
                                            description:
                                              'Maximum loan term for which the loan interest tier applies.',
                                          }),
                                        ),
                                        MaxTermPeriod: t.Optional(
                                          t.UnionEnum(
                                            [
                                              'PACT',
                                              'PDAY',
                                              'PHYR',
                                              'PMTH',
                                              'PQTR',
                                              'PWEK',
                                              'PYER',
                                            ],
                                            {
                                              description:
                                                'The unit of period (days, weeks, months etc.) of the Maximum Term',
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        RepAPR: t.String({
                                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                                        }),
                                        LoanProviderInterestRateType: t.Optional(
                                          t.UnionEnum(
                                            ['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'],
                                            {
                                              description:
                                                'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                                              default: undefined,
                                            },
                                          ),
                                        ),
                                        LoanProviderInterestRate: t.Optional(
                                          t.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Loan provider Interest for the SME Loan product',
                                          }),
                                        ),
                                        Notes: t.Optional(
                                          t.Array(
                                            t.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier Band details',
                                            }),
                                          ),
                                        ),
                                        OtherLoanProviderInterestRateType: t.Optional(
                                          t.Object(
                                            {
                                              Code: t.Optional(OBCodeMnemonicSchema),
                                              Name: Name4Schema,
                                              Description: Description3Schema,
                                            },
                                            {
                                              description:
                                                'Other loan interest rate types which are not available in the standard code list',
                                            },
                                          ),
                                        ),
                                        LoanInterestFeesCharges: t.Optional(
                                          t.Array(
                                            t.Object(
                                              {
                                                LoanInterestFeeChargeDetail: t.Array(
                                                  t.Object(
                                                    {
                                                      FeeType: OBFeeType1CodeSchema,
                                                      NegotiableIndicator: t.Optional(
                                                        t.Boolean({
                                                          description:
                                                            'Fee/charge which is usually negotiable rather than a fixed amount',
                                                        }),
                                                      ),
                                                      FeeAmount: t.Optional(OBAmount13Schema),
                                                      FeeRate: t.Optional(OBRate112Schema),
                                                      FeeRateType: t.Optional(
                                                        OBInterestRateType1Code1Schema,
                                                      ),
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code2Schema,
                                                      CalculationFrequency:
                                                        OBFeeFrequency1Code3Schema,
                                                      Notes: t.Optional(
                                                        t.Array(
                                                          t.String({
                                                            minLength: 1,
                                                            maxLength: 2000,
                                                            description:
                                                              'Optional additional notes to supplement the fee/charge details.',
                                                          }),
                                                        ),
                                                      ),
                                                      OtherFeeType: t.Optional(
                                                        OBOtherFeeChargeDetailTypeSchema,
                                                      ),
                                                      OtherFeeRateType:
                                                        t.Optional(OBOtherCodeType15Schema),
                                                      OtherApplicationFrequency:
                                                        t.Optional(OBOtherCodeType16Schema),
                                                      OtherCalculationFrequency:
                                                        t.Optional(OBOtherCodeType17Schema),
                                                    },
                                                    { description: 'Other fees/charges details' },
                                                  ),
                                                  { minItems: 1 },
                                                ),
                                                LoanInterestFeeChargeCap: t.Optional(
                                                  t.Array(
                                                    t.Object(
                                                      {
                                                        FeeType: t.Array(
                                                          t.UnionEnum(
                                                            [
                                                              'FEPF',
                                                              'FTOT',
                                                              'FYAF',
                                                              'FYAM',
                                                              'FYAQ',
                                                              'FYCP',
                                                              'FYDB',
                                                              'FYMI',
                                                              'FYXX',
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                              default: undefined,
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        FeeCapOccurrence: t.Optional(Number1Schema),
                                                        FeeCapAmount: t.Optional(OBAmount14Schema),
                                                        CappingPeriod: t.Optional(
                                                          OBFeeFrequency1Code4Schema,
                                                        ),
                                                        Notes: t.Optional(
                                                          t.Array(
                                                            t.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Free text for adding  extra details for fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: t.Optional(
                                                          t.Array(
                                                            t.Object(
                                                              {
                                                                Code: t.Optional(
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
                                  LoanInterestFeesCharges: t.Optional(
                                    t.Array(
                                      t.Object(
                                        {
                                          LoanInterestFeeChargeDetail: t.Array(
                                            t.Object(
                                              {
                                                FeeType: OBFeeType1CodeSchema,
                                                NegotiableIndicator: t.Optional(
                                                  t.Boolean({
                                                    description:
                                                      'Fee/charge which is usually negotiable rather than a fixed amount',
                                                  }),
                                                ),
                                                FeeAmount: t.Optional(OBAmount13Schema),
                                                FeeRate: t.Optional(OBRate112Schema),
                                                FeeRateType: t.Optional(
                                                  OBInterestRateType1Code1Schema,
                                                ),
                                                ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                                CalculationFrequency: OBFeeFrequency1Code3Schema,
                                                Notes: t.Optional(
                                                  t.Array(
                                                    t.String({
                                                      minLength: 1,
                                                      maxLength: 2000,
                                                      description:
                                                        'Optional additional notes to supplement the fee/charge details.',
                                                    }),
                                                  ),
                                                ),
                                                OtherFeeType: t.Optional(
                                                  OBOtherFeeChargeDetailTypeSchema,
                                                ),
                                                OtherFeeRateType:
                                                  t.Optional(OBOtherCodeType15Schema),
                                                OtherApplicationFrequency:
                                                  t.Optional(OBOtherCodeType16Schema),
                                                OtherCalculationFrequency:
                                                  t.Optional(OBOtherCodeType17Schema),
                                              },
                                              { description: 'Other fees/charges details' },
                                            ),
                                            { minItems: 1 },
                                          ),
                                          LoanInterestFeeChargeCap: t.Optional(
                                            t.Array(
                                              t.Object(
                                                {
                                                  FeeType: t.Array(
                                                    t.UnionEnum(
                                                      [
                                                        'FEPF',
                                                        'FTOT',
                                                        'FYAF',
                                                        'FYAM',
                                                        'FYAQ',
                                                        'FYCP',
                                                        'FYDB',
                                                        'FYMI',
                                                        'FYXX',
                                                      ],
                                                      {
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                        default: undefined,
                                                      },
                                                    ),
                                                    { minItems: 1 },
                                                  ),
                                                  MinMaxType: OBMinMaxType1CodeSchema,
                                                  FeeCapOccurrence: t.Optional(Number1Schema),
                                                  FeeCapAmount: t.Optional(OBAmount14Schema),
                                                  CappingPeriod: t.Optional(
                                                    OBFeeFrequency1Code4Schema,
                                                  ),
                                                  Notes: t.Optional(
                                                    t.Array(
                                                      t.String({
                                                        minLength: 1,
                                                        maxLength: 2000,
                                                        description:
                                                          'Free text for adding  extra details for fee charge cap',
                                                      }),
                                                    ),
                                                  ),
                                                  OtherFeeType: t.Optional(
                                                    t.Array(
                                                      t.Object(
                                                        {
                                                          Code: t.Optional(OBCodeMnemonicSchema),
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
                      Repayment: t.Optional(
                        t.Object(
                          {
                            RepaymentType: t.Optional(
                              t.UnionEnum(
                                [
                                  'USBA',
                                  'USBU',
                                  'USCI',
                                  'USCS',
                                  'USER',
                                  'USFA',
                                  'USFB',
                                  'USFI',
                                  'USIO',
                                  'USOT',
                                  'USPF',
                                  'USRW',
                                  'USSL',
                                ],
                                { description: 'Repayment type', default: undefined },
                              ),
                            ),
                            RepaymentFrequency: t.Optional(
                              t.UnionEnum(
                                [
                                  'SMDA',
                                  'SMFL',
                                  'SMFO',
                                  'SMHY',
                                  'SMMO',
                                  'SMOT',
                                  'SMQU',
                                  'SMWE',
                                  'SMYE',
                                ],
                                { description: 'Repayment frequency', default: undefined },
                              ),
                            ),
                            AmountType: t.Optional(
                              t.UnionEnum(
                                ['RABD', 'RABL', 'RACI', 'RAFC', 'RAIO', 'RALT', 'USOT'],
                                {
                                  description:
                                    'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
                                  default: undefined,
                                },
                              ),
                            ),
                            Notes: t.Optional(
                              t.Array(
                                t.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description:
                                    'Optional additional notes to supplement the Repayment',
                                }),
                              ),
                            ),
                            OtherRepaymentType: t.Optional(
                              t.Object(
                                {
                                  Code: t.Optional(OBCodeMnemonicSchema),
                                  Name: Name4Schema,
                                  Description: Description3Schema,
                                },
                                {
                                  description:
                                    'Other repayment type which is not in the standard code list',
                                },
                              ),
                            ),
                            OtherRepaymentFrequency: t.Optional(
                              t.Object(
                                {
                                  Code: t.Optional(OBCodeMnemonicSchema),
                                  Name: Name4Schema,
                                  Description: Description3Schema,
                                },
                                {
                                  description:
                                    'Other repayment frequency which is not in the standard code list',
                                },
                              ),
                            ),
                            OtherAmountType: t.Optional(
                              t.Object(
                                {
                                  Code: t.Optional(OBCodeMnemonicSchema),
                                  Name: Name4Schema,
                                  Description: Description3Schema,
                                },
                                {
                                  description:
                                    'Other amount type which is not in the standard code list',
                                },
                              ),
                            ),
                            RepaymentFeeCharges: t.Optional(
                              t.Object(
                                {
                                  RepaymentFeeChargeDetail: t.Array(
                                    t.Object(
                                      {
                                        FeeType: OBFeeType1CodeSchema,
                                        NegotiableIndicator: t.Optional(
                                          t.Boolean({
                                            description:
                                              'Fee/charge which is usually negotiable rather than a fixed amount',
                                          }),
                                        ),
                                        FeeAmount: t.Optional(OBAmount13Schema),
                                        FeeRate: t.Optional(OBRate112Schema),
                                        FeeRateType: t.Optional(OBInterestRateType1Code1Schema),
                                        ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                        CalculationFrequency: OBFeeFrequency1Code3Schema,
                                        Notes: t.Optional(
                                          t.Array(
                                            t.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the fee/charge details.',
                                            }),
                                          ),
                                        ),
                                        OtherFeeType: t.Optional(OBOtherFeeChargeDetailTypeSchema),
                                        OtherFeeRateType: t.Optional(OBOtherCodeType18Schema),
                                        OtherApplicationFrequency:
                                          t.Optional(OBOtherCodeType16Schema),
                                        OtherCalculationFrequency:
                                          t.Optional(OBOtherCodeType17Schema),
                                      },
                                      {
                                        description:
                                          'Details about specific fees/charges that are applied for repayment',
                                      },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  RepaymentFeeChargeCap: t.Optional(
                                    t.Array(
                                      t.Object(
                                        {
                                          FeeType: t.Array(
                                            t.UnionEnum(
                                              [
                                                'FEPF',
                                                'FTOT',
                                                'FYAF',
                                                'FYAM',
                                                'FYAQ',
                                                'FYCP',
                                                'FYDB',
                                                'FYMI',
                                                'FYXX',
                                              ],
                                              {
                                                description:
                                                  'Fee/charge type which is being capped',
                                                default: undefined,
                                              },
                                            ),
                                            { minItems: 1 },
                                          ),
                                          MinMaxType: OBMinMaxType1CodeSchema,
                                          FeeCapOccurrence: t.Optional(Number1Schema),
                                          FeeCapAmount: t.Optional(OBAmount14Schema),
                                          CappingPeriod: t.Optional(OBPeriod1CodeSchema),
                                          Notes: t.Optional(
                                            t.Array(
                                              t.String({
                                                minLength: 1,
                                                maxLength: 2000,
                                                description:
                                                  'Free text for adding  extra details for fee charge cap',
                                              }),
                                            ),
                                          ),
                                          OtherFeeType: t.Optional(
                                            t.Array(
                                              t.Object(
                                                {
                                                  Code: t.Optional(OBCodeMnemonicSchema),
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
                            RepaymentHoliday: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    MaxHolidayLength: t.Optional(
                                      t.Integer({
                                        maximum: 9007199254740991,
                                        description:
                                          'The maximum length/duration of a Repayment Holiday',
                                      }),
                                    ),
                                    MaxHolidayPeriod: t.Optional(
                                      t.UnionEnum(
                                        ['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'],
                                        {
                                          description:
                                            'The unit of period (days, weeks, months etc.) of the repayment holiday',
                                          default: undefined,
                                        },
                                      ),
                                    ),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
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
                      OtherFeesCharges: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              TariffType: t.Optional(
                                t.UnionEnum(['TTEL', 'TTMX', 'TTOT'], {
                                  description: 'TariffType which defines the fee and charges.',
                                  default: undefined,
                                }),
                              ),
                              TariffName: t.Optional(
                                t.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'Name of the tariff',
                                }),
                              ),
                              OtherTariffType: t.Optional(
                                t.Object(
                                  {
                                    Code: t.Optional(OBCodeMnemonicSchema),
                                    Name: Name4Schema,
                                    Description: Description3Schema,
                                  },
                                  {
                                    description:
                                      'Other tariff type which is not in the standard list.',
                                  },
                                ),
                              ),
                              FeeChargeDetail: t.Array(
                                t.Object(
                                  {
                                    FeeCategory: OBFeeCategory1CodeSchema,
                                    FeeType: OBFeeType1CodeSchema,
                                    NegotiableIndicator: t.Optional(
                                      t.Boolean({
                                        description:
                                          'Fee/charge which is usually negotiable rather than a fixed amount',
                                      }),
                                    ),
                                    FeeAmount: t.Optional(OBAmount13Schema),
                                    FeeRate: t.Optional(OBRate112Schema),
                                    FeeRateType: t.Optional(OBInterestRateType1Code1Schema),
                                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                    CalculationFrequency: t.Optional(OBFeeFrequency1Code3Schema),
                                    Notes: t.Optional(
                                      t.Array(
                                        t.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description:
                                            'Optional additional notes to supplement the fee/charge details.',
                                        }),
                                      ),
                                    ),
                                    FeeChargeCap: t.Optional(
                                      t.Array(
                                        t.Object(
                                          {
                                            FeeType: t.Array(
                                              t.UnionEnum(
                                                [
                                                  'FEPF',
                                                  'FTOT',
                                                  'FYAF',
                                                  'FYAM',
                                                  'FYAQ',
                                                  'FYCP',
                                                  'FYDB',
                                                  'FYMI',
                                                  'FYXX',
                                                ],
                                                {
                                                  description:
                                                    'Fee/charge type which is being capped',
                                                  default: undefined,
                                                },
                                              ),
                                              { minItems: 1 },
                                            ),
                                            MinMaxType: OBMinMaxType1CodeSchema,
                                            FeeCapOccurrence: t.Optional(Number1Schema),
                                            FeeCapAmount: t.Optional(OBAmount14Schema),
                                            CappingPeriod: t.Optional(OBPeriod1CodeSchema),
                                            Notes: t.Optional(
                                              t.Array(
                                                t.String({
                                                  minLength: 1,
                                                  maxLength: 2000,
                                                  description:
                                                    'Free text for adding  extra details for fee charge cap',
                                                }),
                                              ),
                                            ),
                                            OtherFeeType: t.Optional(
                                              t.Array(
                                                t.Object(
                                                  {
                                                    Code: t.Optional(OBCodeMnemonicSchema),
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
                                    OtherFeeCategoryType: t.Optional(OBOtherCodeType10Schema),
                                    OtherFeeType: t.Optional(OBOtherFeeChargeDetailTypeSchema),
                                    OtherFeeRateType: t.Optional(OBOtherCodeType18Schema),
                                    OtherApplicationFrequency: t.Optional(OBOtherCodeType16Schema),
                                    OtherCalculationFrequency: t.Optional(OBOtherCodeType17Schema),
                                    FeeApplicableRange: t.Optional(
                                      t.Object(
                                        {
                                          MinimumAmount: t.Optional(
                                            t.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                            }),
                                          ),
                                          MaximumAmount: t.Optional(
                                            t.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                            }),
                                          ),
                                          MinimumRate: t.Optional(
                                            t.String({
                                              pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                                            }),
                                          ),
                                          MaximumRate: t.Optional(
                                            t.String({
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
                              FeeChargeCap: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      FeeType: t.Array(
                                        t.UnionEnum(
                                          [
                                            'FEPF',
                                            'FTOT',
                                            'FYAF',
                                            'FYAM',
                                            'FYAQ',
                                            'FYCP',
                                            'FYDB',
                                            'FYMI',
                                            'FYXX',
                                          ],
                                          {
                                            description: 'Fee/charge type which is being capped',
                                            default: undefined,
                                          },
                                        ),
                                        { minItems: 1 },
                                      ),
                                      MinMaxType: OBMinMaxType1CodeSchema,
                                      FeeCapOccurrence: t.Optional(Number1Schema),
                                      FeeCapAmount: t.Optional(OBAmount14Schema),
                                      CappingPeriod: t.Optional(OBPeriod1CodeSchema),
                                      Notes: t.Optional(
                                        t.Array(
                                          t.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description:
                                              'Free text for adding  extra details for fee charge cap',
                                          }),
                                        ),
                                      ),
                                      OtherFeeType: t.Optional(
                                        t.Array(
                                          t.Object(
                                            {
                                              Code: t.Optional(OBCodeMnemonicSchema),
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
                      SupplementaryData: t.Optional(OBSupplementaryData1Schema),
                    },
                    {
                      description:
                        'This field provides extension to the ProductType enumeration. If ProductType - "Other" is chosen, this field must be populated with name, and description for ASPSP specific product type.',
                    },
                  ),
                ),
                BCA: t.Optional(OBBCAData1Schema),
                PCA: t.Optional(OBPCAData1Schema),
              },
              { description: 'Product details associated with the Account' },
            ),
          ),
        ),
      },
      { description: 'Aligning with the read write specs structure.' },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  {
    additionalProperties: false,
    description: 'Product details of Other Product which is not available in the standard list',
  },
)

export const ScheduledPaymentIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  example: 'SP03',
  description:
    'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
})

export const ScheduledPaymentDateTimeSchema = t.Date({
  example: '2017-07-12T00:00:00+00:00',
  description:
    'The date on which the scheduled payment will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const OBScheduledPayment3Schema = t.Object(
  {
    AccountId: AccountIdSchema,
    ScheduledPaymentId: t.Optional(ScheduledPaymentIdSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: t.Optional(ReferenceSchema),
    DebtorReference: t.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: t.Optional(OBCashAccount51Schema),
  },
  { additionalProperties: false },
)

export const OBReadScheduledPayment3Schema = t.Object(
  {
    Data: t.Object({ ScheduledPayment: t.Optional(t.Array(OBScheduledPayment3Schema)) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const StandingOrderIdSchema = t.String({
  minLength: 1,
  maxLength: 40,
  example: 'Ben5',
  description:
    'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
})

export const OBStandingOrder6Schema = t.Object(
  {
    AccountId: AccountIdSchema,
    StandingOrderId: t.Optional(StandingOrderIdSchema),
    NextPaymentDateTime: t.Optional(NextPaymentDateTimeSchema),
    LastPaymentDateTime: t.Optional(LastPaymentDateTimeSchema),
    NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
    StandingOrderStatusCode: t.Optional(ExternalMandateStatus1CodeSchema),
    FirstPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    NextPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    LastPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    FinalPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: t.Optional(OBCashAccount51Schema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    MandateRelatedInformation: t.Optional(OBMandateRelatedInformation1Schema),
    RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
  },
  { additionalProperties: false },
)

export const OBReadStandingOrder6Schema = t.Object(
  {
    Data: t.Object({ StandingOrder: t.Optional(t.Array(OBStandingOrder6Schema)) }),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadStatement2Schema = t.Object(
  {
    Data: OBReadDataStatement2Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBReadTransaction6Schema = t.Object(
  {
    Data: OBReadDataTransaction6Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBScheduledPayment3BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    ScheduledPaymentId: t.Optional(ScheduledPaymentIdSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: t.Optional(ReferenceSchema),
    DebtorReference: t.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  },
  { additionalProperties: false },
)

export const OBScheduledPayment3DetailSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    ScheduledPaymentId: t.Optional(ScheduledPaymentIdSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: t.Optional(ReferenceSchema),
    DebtorReference: t.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: OBCashAccount51Schema,
  },
  { additionalProperties: false },
)

export const OBStandingOrder6BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    StandingOrderId: t.Optional(StandingOrderIdSchema),
    NextPaymentDateTime: t.Optional(NextPaymentDateTimeSchema),
    LastPaymentDateTime: t.Optional(LastPaymentDateTimeSchema),
    NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
    StandingOrderStatusCode: t.Optional(ExternalMandateStatus1CodeSchema),
    FirstPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    NextPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    LastPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    FinalPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    MandateRelatedInformation: t.Optional(OBMandateRelatedInformation1Schema),
    RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
  },
  { additionalProperties: false },
)

export const OBStandingOrder6DetailSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    StandingOrderId: t.Optional(StandingOrderIdSchema),
    NextPaymentDateTime: t.Optional(NextPaymentDateTimeSchema),
    LastPaymentDateTime: t.Optional(LastPaymentDateTimeSchema),
    NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
    StandingOrderStatusCode: t.Optional(ExternalMandateStatus1CodeSchema),
    FirstPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    NextPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    LastPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    FinalPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: OBCashAccount51Schema,
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    MandateRelatedInformation: t.Optional(OBMandateRelatedInformation1Schema),
    RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
  },
  { additionalProperties: false },
)

export const OBStatement2BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    StatementId: t.Optional(StatementIdSchema),
    StatementReference: t.Optional(StatementReferenceSchema),
    Type: OBInternalStatementType1CodeSchema,
    StartDateTime: StartDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    CreationDateTime: CreationDateTimeSchema,
    StatementDescription: t.Optional(
      t.Array(
        t.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementBenefit: t.Optional(
      t.Array(
        t.Object(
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
    StatementFee: t.Optional(
      t.Array(
        t.Object(
          {
            Description: t.Optional(Description1Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementFeeType1CodeSchema,
            Rate: t.Optional(OBRate10Schema),
            RateType: t.Optional(OBInternalStatementFeeRateType1CodeSchema),
            Frequency: t.Optional(OBInternalStatementFeeFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementInterest: t.Optional(
      t.Array(
        t.Object(
          {
            Description: t.Optional(Description2Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementInterestType1CodeSchema,
            Rate: t.Optional(OBRate11Schema),
            RateType: t.Optional(OBInternalStatementInterestRateType1CodeSchema),
            Frequency: t.Optional(OBInternalStatementInterestFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: t.Optional(
      t.Array(
        t.Object(
          { DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: t.Optional(
      t.Array(
        t.Object(
          { Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementValue: t.Optional(
      t.Array(
        t.Object(
          { Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    TotalValue: t.Optional(
      t.Object(
        {
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        },
        { description: 'Combined sum of all Amounts in the accounts base currency' },
      ),
    ),
  },
  { additionalProperties: false, description: 'Provides further details on a statement resource.' },
)

export const OBStatement2DetailSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    StatementId: t.Optional(StatementIdSchema),
    StatementReference: t.Optional(StatementReferenceSchema),
    Type: OBInternalStatementType1CodeSchema,
    StartDateTime: StartDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    CreationDateTime: CreationDateTimeSchema,
    StatementDescription: t.Optional(
      t.Array(
        t.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementBenefit: t.Optional(
      t.Array(
        t.Object(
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
    StatementFee: t.Optional(
      t.Array(
        t.Object(
          {
            Description: t.Optional(Description1Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementFeeType1CodeSchema,
            Rate: t.Optional(OBRate10Schema),
            RateType: t.Optional(OBInternalStatementFeeRateType1CodeSchema),
            Frequency: t.Optional(OBInternalStatementFeeFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementInterest: t.Optional(
      t.Array(
        t.Object(
          {
            Description: t.Optional(Description2Schema),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementInterestType1CodeSchema,
            Rate: t.Optional(OBRate11Schema),
            RateType: t.Optional(OBInternalStatementInterestRateType1CodeSchema),
            Frequency: t.Optional(OBInternalStatementInterestFrequency1CodeSchema),
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementAmount: t.Optional(
      t.Array(
        t.Object(
          {
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementAmountType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
            LocalAmount: t.Optional(
              t.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: t.Optional(
                    t.UnionEnum(['BCUR', 'LCUR'], {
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
    StatementDateTime: t.Optional(
      t.Array(
        t.Object(
          { DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: t.Optional(
      t.Array(
        t.Object(
          { Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementValue: t.Optional(
      t.Array(
        t.Object(
          { Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    TotalValue: t.Optional(
      t.Object(
        {
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        },
        { description: 'Combined sum of all Amounts in the accounts base currency' },
      ),
    ),
  },
  { additionalProperties: false, description: 'Provides further details on a statement resource.' },
)

export const OBTransaction6BasicSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    TransactionId: t.Optional(TransactionIdSchema),
    TransactionReference: t.Optional(TransactionReferenceSchema),
    StatementReference: t.Optional(t.Array(StatementReferenceSchema)),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    Status: ExternalEntryStatus1CodeSchema,
    TransactionMutability: t.Optional(OBInternalTransactionMutability1CodeSchema),
    BookingDateTime: BookingDateTimeSchema,
    ValueDateTime: t.Optional(ValueDateTimeSchema),
    AddressLine: t.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    ChargeAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CurrencyExchange: t.Optional(OBCurrencyExchange5Schema),
    BankTransactionCode: t.Optional(OBBankTransactionCodeStructure1Schema),
    ProprietaryBankTransactionCode: t.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    ExtendedProprietaryBankTransactionCodes: t.Optional(
      t.Array(OBExtendedProprietaryBankTransactionCodeSchema),
    ),
    CardInstrument: t.Optional(OBTransactionCardInstrument1Schema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    CategoryPurposeCode: t.Optional(ExternalCategoryPurpose1CodeSchema),
    PaymentPurposeCode: t.Optional(OBExternalPurpose1CodeSchema),
  },
  {
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export const OBTransaction6DetailSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    TransactionId: t.Optional(TransactionIdSchema),
    TransactionReference: t.Optional(TransactionReferenceSchema),
    StatementReference: t.Optional(t.Array(StatementReferenceSchema)),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    Status: ExternalEntryStatus1CodeSchema,
    TransactionMutability: t.Optional(OBInternalTransactionMutability1CodeSchema),
    BookingDateTime: BookingDateTimeSchema,
    ValueDateTime: t.Optional(ValueDateTimeSchema),
    TransactionInformation: t.Optional(TransactionInformationSchema),
    AddressLine: t.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    ChargeAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CurrencyExchange: t.Optional(OBCurrencyExchange5Schema),
    BankTransactionCode: t.Optional(OBBankTransactionCodeStructure1Schema),
    ProprietaryBankTransactionCode: t.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    ExtendedProprietaryBankTransactionCodes: t.Optional(
      t.Array(OBExtendedProprietaryBankTransactionCodeSchema),
    ),
    Balance: t.Optional(OBTransactionCashBalanceSchema),
    MerchantDetails: t.Optional(OBMerchantDetails1Schema),
    CreditorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification61Schema),
    CreditorAccount: t.Optional(OBCashAccount60Schema),
    DebtorAgent: t.Optional(OBBranchAndFinancialInstitutionIdentification62Schema),
    DebtorAccount: t.Optional(OBCashAccount61Schema),
    CardInstrument: t.Optional(OBTransactionCardInstrument1Schema),
    SupplementaryData: t.Optional(OBSupplementaryData1Schema),
    CategoryPurposeCode: t.Optional(ExternalCategoryPurpose1CodeSchema),
    PaymentPurposeCode: t.Optional(OBExternalPurpose1CodeSchema),
    UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
    UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
  },
  {
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export const TimeSchema = t.String({
  format: 'time',
  description:
    'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
})

export const ModelSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})
