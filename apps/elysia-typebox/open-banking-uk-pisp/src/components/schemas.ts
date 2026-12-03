import { t } from 'elysia'

export const OBInternalAccountIdentification4CodeSchema = t.String({
  description:
    'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const Identification0Schema = t.String({
  minLength: 1,
  maxLength: 256,
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export const SecondaryIdentificationSchema = t.String({
  minLength: 1,
  maxLength: 34,
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export const OBDomesticRefundAccount1Schema = t.Object(
  {
    Account: t.Object(
      {
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: t.String({
          minLength: 1,
          maxLength: 350,
          description:
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
        }),
        SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
      },
      { additionalProperties: false, description: 'Provides the details to identify an account.' },
    ),
  },
  {
    additionalProperties: false,
    description:
      'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
  },
)

export const NumberOfPaymentsSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
})

export const Frequency1Schema = t.String({
  pattern:
    '^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  description:
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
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
    description:
      'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
    default: undefined,
  },
)

export const DepartmentSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Identification of a division of a large organisation or building.',
})

export const SubDepartmentSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Identification of a sub-division of a large organisation or building.',
})

export const StreetNameSchema = t.String({
  minLength: 1,
  maxLength: 140,
  description: 'Name of a street or thoroughfare.',
})

export const BuildingNumberSchema = t.String({
  minLength: 1,
  maxLength: 16,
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
  description: 'Number that identifies the level within a building',
})

export const UnitNumberSchema = t.String({
  minLength: 1,
  maxLength: 16,
  description: 'Number that identifies the unit of a specific address .',
})

export const RoomSchema = t.String({
  minLength: 1,
  maxLength: 70,
  description: 'Information that locates and identifies a room to form part of an address',
})

export const PostBoxSchema = t.String({
  minLength: 1,
  maxLength: 16,
  description:
    'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
})

export const TownNameSchema = t.String({
  minLength: 1,
  maxLength: 140,
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export const DistrictNameSchema = t.String({
  minLength: 1,
  maxLength: 140,
  description:
    'Number that of the regional area, known as a district, which forms part of an address',
})

export const CareOfSchema = t.String({
  minLength: 1,
  maxLength: 140,
  description:
    "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
})

export const PostCodeSchema = t.String({
  minLength: 1,
  maxLength: 16,
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export const CountrySubDivisionSchema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Identifies a subdivision of a country such as state, region, county.',
})

export const CountryCodeSchema = t.String({
  pattern: '^[A-Z]{2,2}$',
  description: 'Nation with its own government.',
})

export const OBPostalAddress7Schema = t.Object(
  {
    AddressType: t.Optional(OBAddressType2CodeSchema),
    Department: t.Optional(DepartmentSchema),
    SubDepartment: t.Optional(SubDepartmentSchema),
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
    CountrySubDivision: t.Optional(CountrySubDivisionSchema),
    Country: t.Optional(CountryCodeSchema),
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
    additionalProperties: false,
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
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
    description:
      'For a full list of values see `OBFrequency6Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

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
          'Number of instructions to be created and processed during the specified period .Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
      }),
    ),
    PointInTime: t.Optional(PointInTimeSchema),
  },
  {
    description:
      'Regularity with which credit transfer instructions are to be created and processed',
  },
)

export const ActiveOrHistoricCurrencyCodeSchema = t.String({
  pattern: '^[A-Z]{3,3}$',
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export const DateSchema = t.Date({
  description:
    'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
})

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
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. \n For all enum values see `ExternalCategoryPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const FileSchema = t.Object({}, { additionalProperties: false })

export const ISODateTimeSchema = t.Date({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export const Identification1Schema = t.String({
  minLength: 1,
  maxLength: 35,
  description:
    'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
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

export const NameSchema = t.String({
  minLength: 1,
  maxLength: 140,
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export const OBActiveCurrencyAndAmountSimpleTypeSchema = t.String({
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export const OBActiveOrHistoricCurrencyAndAmountSchema = t.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  },
  { additionalProperties: false, description: 'Amount of money associated with the charge type.' },
)

export const OBAddressTypeCodeSchema = t.UnionEnum(
  [
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ],
  { description: 'Identifies the nature of the postal address.', default: undefined },
)

export const OBInternalFinancialInstitutionIdentification4CodeSchema = t.String({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export const OBBranchAndFinancialInstitutionIdentification60Schema = t.Object(
  {
    SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
    Identification: t.Optional(Identification1Schema),
    Name: t.Optional(NameSchema),
    PostalAddress: t.Optional(OBPostalAddress7Schema),
    LEI: t.Optional(LEISchema),
  },
  {
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export const OBInternalChargeBearerType1CodeSchema = t.UnionEnum(
  ['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared'],
  {
    description:
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction. For a full list of values refer to `OBInternalChargeBearerType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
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
    description:
      'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBProxy1Schema = t.Object(
  {
    Identification: t.String({
      minLength: 1,
      maxLength: 2048,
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

export const OBCashAccountCreditor3Schema = t.Object({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: t.String({
    maxLength: 256,
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  }),
  Name: t.String({
    description:
      'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
  }),
  SecondaryIdentification: t.Optional(
    t.String({
      maxLength: 34,
      description:
        'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
    }),
  ),
  LEI: t.Optional(LEISchema),
  Proxy: t.Optional(OBProxy1Schema),
})

export const OBCashAccountDebtor4Schema = t.Object(
  {
    SchemeName: t.Optional(
      t.String({
        description:
          '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBInternalAccountIdentification4Code',
      }),
    ),
    Identification: t.Optional(
      t.String({
        description:
          '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
      }),
    ),
    Name: t.Optional(
      t.String({
        description:
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      }),
    ),
    SecondaryIdentification: t.Optional(
      t.String({
        description:
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
      }),
    ),
    LEI: t.Optional(LEISchema),
  },
  {
    description:
      '^ Only included in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  },
)

export const OBExternalMandateClassification1CodeSchema = t.UnionEnum(['FIXE', 'USGB', 'VARI'], {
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
        description: 'Deprecated <br>High level textual error code, to help categorise the errors.',
      }),
    ),
    Message: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        example: 'There is something wrong with the request parameters provided',
        description: 'Deprecated <br>Brief Error message',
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
  ],
  {
    description:
      'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBInternalExtendedAccountType1CodeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Specifies the extended type of account.', default: undefined },
)

export const OBInternalLocalInstrument1CodeSchema = t.String({
  description:
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level. For a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBInternalPaymentChargeType1CodeSchema = t.String({
  description:
    'Charge type, in a coded form. For a full list of values refer to `OBInternalPaymentChargeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const ExternalPurpose1CodeSchema = t.UnionEnum(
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
      'This is a partial list, For a full list see `ExternalPurpose1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBMandateRelatedInformation1Schema = t.Object({
  MandateIdentification: t.Optional(Identification1Schema),
  Classification: t.Optional(OBExternalMandateClassification1CodeSchema),
  CategoryPurposeCode: t.Optional(ExternalCategoryPurpose1CodeSchema),
  FirstPaymentDateTime: t.Optional(t.Date()),
  RecurringPaymentDateTime: t.Optional(
    t.Date({
      description:
        'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    }),
  ),
  FinalPaymentDateTime: t.Optional(t.Date()),
  Frequency: OBFrequency6Schema,
  Reason: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'Reason for the direct debit mandate to allow the user to distinguish between different mandates for the same creditor.',
    }),
  ),
})

export const OBPaymentStatusReasonSchema = t.Object({
  StatusReasonCode: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 4,
      example: 'ERIN',
      description:
        'Specifies the status reason in a code form \n For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    }),
  ),
  StatusReasonDescription: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 500,
      description: 'Description supporting the StatusReasonCode.',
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
})

export const OBReferredDocumentInformationSchema = t.Object({
  Code: t.Optional(ExternalDocumentType1CodeSchema),
  Issuer: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 35,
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

export const OBRegulatoryAuthority2Schema = t.Object(
  {
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 140,
        description: 'Name of the entity requiring the regulatory reporting information.',
      }),
    ),
    CountryCode: t.Optional(CountryCodeSchema),
  },
  { description: 'Entity requiring the regulatory reporting information. ' },
)

export const OBStructuredRegulatoryReporting3Schema = t.Object(
  {
    Type: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Specifies the type of the information supplied in the regulatory reporting details',
      }),
    ),
    Date: t.Optional(ISODateTimeSchema),
    Country: t.Optional(CountryCodeSchema),
    Amount: t.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    Information: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 35 }), {
        description:
          'Additional details that cater for specific domestic regulatory requirements. ',
      }),
    ),
  },
  {
    description: 'Set of elements used to provide details on the regulatory reporting information.',
  },
)

export const OBRegulatoryReporting1Schema = t.Object(
  {
    DebitCreditReportingIndicator: t.Optional(
      t.UnionEnum(['CRED', 'DEBT', 'BOTH'], {
        description:
          'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction.  For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        default: undefined,
      }),
    ),
    Authority: t.Optional(OBRegulatoryAuthority2Schema),
    Details: t.Optional(t.Array(OBStructuredRegulatoryReporting3Schema)),
  },
  { description: 'Information needed due to regulatory and statutory requirements' },
)

export const OBRisk1Schema = t.Object(
  {
    PaymentContextCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specifies the payment context, `OBInternalPaymentContext1Code`<br>\nThe following values are deprecated and <u>**must not**</u> be used in a new consent or payment. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
          default: undefined,
        },
      ),
    ),
    MerchantCategoryCode: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 4,
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
    MerchantCustomerIdentification: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 70,
        description: 'The unique customer identifier of the PSU with the merchant.',
      }),
    ),
    ContractPresentIndicator: t.Optional(
      t.Boolean({
        description: 'Indicates if Payee has a contractual relationship with the PISP.',
      }),
    ),
    BeneficiaryPrepopulatedIndicator: t.Optional(
      t.Boolean({
        description: 'Indicates if PISP has immutably prepopulated payment details in for the PSU.',
      }),
    ),
    PaymentPurposeCode: t.Optional(ExternalPurpose1CodeSchema),
    CategoryPurposeCode: t.Optional(ExternalCategoryPurpose1CodeSchema),
    BeneficiaryAccountType: t.Optional(OBInternalExtendedAccountType1CodeSchema),
    DeliveryAddress: t.Optional(OBPostalAddress7Schema),
  },
  {
    additionalProperties: false,
    description:
      'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
  },
)

export const OBSCASupportData1Schema = t.Object(
  {
    RequestedSCAExemptionType: t.Optional(
      t.UnionEnum(
        [
          'BillPayment',
          'ContactlessTravel',
          'EcommerceGoods',
          'EcommerceServices',
          'Kiosk',
          'Parking',
          'PartyToParty',
        ],
        {
          description:
            'This field allows a PISP to request specific SCA Exemption for a Payment Initiation. For a full list of values refer to `OBInternalSCAExemptionType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          default: undefined,
        },
      ),
    ),
    AppliedAuthenticationApproach: t.Optional(
      t.UnionEnum(['CA', 'SCA'], {
        description:
          'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP\nFor a full list of values refer to `OBInternalAppliedAuthenticationApproach1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        default: undefined,
      }),
    ),
    ReferencePaymentOrderId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 40,
        description:
          'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
      }),
    ),
  },
  { description: 'Supporting Data provided by TPP, when requesting SCA Exemption.' },
)

export const OBStatusReasonSchema = t.Object({
  StatusReasonCode: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 4,
      example: 'ERIN',
      description:
        'Specifies the status reason in a code form. \nFor a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    }),
  ),
  StatusReasonDescription: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 500,
      description: 'Description supporting the StatusReasonCode.',
    }),
  ),
  Path: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Path is optional but relevant when the status reason refers to an object/field and hence conditional to provide JSON path.',
    }),
  ),
})

export const OBSupplementaryData1Schema = t.Object(
  {},
  {
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  },
)

export const OBWriteDomestic2Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteDomesticConsent4Schema = t.Object(
  {
    Data: t.Object(
      {
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description:
              'Specifies to share the refund account details with PISP. For a full set of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            default: undefined,
          }),
        ),
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single', 'Multiple'], {
                description:
                  'Type of authorisation flow requested. For a full set of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBInternalConsentStatus2CodeSchema = t.UnionEnum(['AWAU', 'RJCT', 'AUTH', 'COND'], {
  description:
    'Specifies the status of consent resource in code form. For a full list of values refer to `OBInternalConsentStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  default: undefined,
})

export const OBWriteDomesticConsentResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description:
              'Specifies to share the refund account details with PISP. For a full list of values refer to `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            default: undefined,
          }),
        ),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single', 'Multiple'], {
                description:
                  'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const ExternalPaymentTransactionStatus3CodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Specifies the status of the payment information group.\n\nFor a full list of values refer to `ExternalPaymentTransactionStatus3Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
    default: undefined,
  },
)

export const OBWriteDomesticResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        DomesticPaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
        }),
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus3CodeSchema,
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Refund: t.Optional(OBDomesticRefundAccount1Schema),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              Status: t.UnionEnum(['AUTH', 'AWAF', 'RJCT'], {
                description:
                  'Specifies the status of the authorisation flow in code form. For a full list of values refer to `OBInternalStatus2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                default: undefined,
              }),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteDomesticScheduled2Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteDomesticScheduledConsent4Schema = t.Object(
  {
    Data: t.Object(
      {
        Permission: t.Literal('Create', {
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description:
              'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            default: undefined,
          }),
        ),
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single', 'Multiple'], {
                description:
                  'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteDomesticScheduledConsentResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        Permission: t.Literal('Create', {
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description:
              'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            default: undefined,
          }),
        ),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single', 'Multiple'], {
                description:
                  'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const ExternalPaymentTransactionStatus2CodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Specifies the status of the payment order resource. \n\nFor a full list of values see `ExternalPaymentTransactionStatus2Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
    default: undefined,
  },
)

export const OBWriteDomesticScheduledResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        DomesticScheduledPaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
        }),
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus2CodeSchema,
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Refund: t.Optional(OBDomesticRefundAccount1Schema),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              Status: t.UnionEnum(['AUTH', 'AWAF', 'RJCT'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteDomesticStandingOrder3Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
            FirstPaymentAmount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            RecurringPaymentAmount: t.Optional(
              t.Object(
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
            FinalPaymentAmount: t.Optional(
              t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteDomesticStandingOrderConsent5Schema = t.Object(
  {
    Data: t.Object(
      {
        Permission: t.Literal('Create', {
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description:
              'Specifies to share the refund account details with PISP. For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            default: undefined,
          }),
        ),
        Initiation: t.Object(
          {
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
            FirstPaymentAmount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            RecurringPaymentAmount: t.Optional(
              t.Object(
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
            FinalPaymentAmount: t.Optional(
              t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single', 'Multiple'], {
                description:
                  'Type of authorisation flow requested. For a full list of values refer to `OBInternalAuthorisation1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteDomesticStandingOrderConsentResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        Permission: t.Literal('Create', {
          description:
            'Specifies the Open Banking service request types. For a full list of values see `OBInternalPermissions2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description:
              'Specifies to share the refund account details with PISP.  For a full list of values see `OBInternalReadRefundAccount1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
            default: undefined,
          }),
        ),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
            FirstPaymentAmount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            RecurringPaymentAmount: t.Optional(
              t.Object(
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
            FinalPaymentAmount: t.Optional(
              t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const ExternalPaymentTransactionStatus1CodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
    default: undefined,
  },
)

export const OBWriteDomesticStandingOrderResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        DomesticStandingOrderId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
        }),
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        Refund: t.Optional(OBDomesticRefundAccount1Schema),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
            FirstPaymentAmount: t.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            RecurringPaymentAmount: t.Optional(
              t.Object(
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
            FinalPaymentAmount: t.Optional(
              t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              Status: t.UnionEnum(['AUTH', 'AWAF', 'RJCT'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteFile2Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            FileType: t.String({ description: 'Specifies the payment file type.' }),
            FileHash: t.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: t.Optional(
              t.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: t.Optional(
              t.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: t.Optional(
              t.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: t.Optional(
              t.Date({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteFileConsent3Schema = t.Object(
  {
    Data: t.Object(
      {
        Initiation: t.Object(
          {
            FileType: t.String({ description: 'Specifies the payment file type.' }),
            FileHash: t.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: t.Optional(
              t.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: t.Optional(
              t.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: t.Optional(
              t.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: t.Optional(
              t.Date({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const OBInternalConsentStatus3CodeSchema = t.UnionEnum(
  ['AWAU', 'AWUP', 'RJCT', 'AUTH', 'COND'],
  { description: 'Specifies the status of consent resource in code form.', default: undefined },
)

export const OBWriteFileConsentResponse4Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus3CodeSchema,
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the consent resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            FileType: t.String({ description: 'Specifies the payment file type.' }),
            FileHash: t.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: t.Optional(
              t.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: t.Optional(
              t.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: t.Optional(
              t.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: t.Optional(
              t.Date({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const ExternalPaymentTransactionStatus4CodeSchema = t.UnionEnum(['PDNG', 'INFA', 'INCO'], {
  description:
    'Specifies the status of the payment order resource.\n\nSee `ExternalPaymentTransactionStatus4Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets) for more information.\n',
  default: undefined,
})

export const OBWriteFileResponse3Schema = t.Object(
  {
    Data: t.Object(
      {
        FilePaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
        }),
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus4CodeSchema,
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            FileType: t.String({ description: 'Specifies the payment file type.' }),
            FileHash: t.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: t.Optional(
              t.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            NumberOfTransactions: t.Optional(
              t.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            ControlSum: t.Optional(
              t.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            RequestedExecutionDateTime: t.Optional(
              t.Date({
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              Status: t.UnionEnum(['AUTH', 'AWAF', 'RJCT'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteFundsConfirmationResponse1Schema = t.Object(
  {
    Data: t.Object(
      {
        FundsAvailableResult: t.Optional(
          t.Object(
            {
              FundsAvailableDateTime: t.Date({
                description:
                  'Date and time at which the funds availability check was generated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
              FundsAvailable: t.Boolean({
                description:
                  'Flag to indicate the availability of funds given the Amount in the consent request.',
              }),
            },
            { additionalProperties: false, description: 'Result of a funds availability check.' },
          ),
        ),
        SupplementaryData: t.Optional(OBSupplementaryData1Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteInternational3Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  UnitCurrency: t.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  ContractIdentification: t.Optional(
                    t.String({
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteInternationalConsent5Schema = t.Object(
  {
    Data: t.Object(
      {
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  UnitCurrency: t.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  ContractIdentification: t.Optional(
                    t.String({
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteInternationalConsentResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ExchangeRateInformation: t.Optional(
          t.Object(
            {
              UnitCurrency: t.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: t.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                description: 'Specifies the type used to complete the currency exchange.',
                default: undefined,
              }),
              ContractIdentification: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  UnitCurrency: t.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  ContractIdentification: t.Optional(
                    t.String({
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteInternationalResponse5Schema = t.Object(
  {
    Data: t.Object(
      {
        InternationalPaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
        }),
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus3CodeSchema,
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Refund: t.Optional(OBDomesticRefundAccount1Schema),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ExchangeRateInformation: t.Optional(
          t.Object(
            {
              UnitCurrency: t.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: t.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                description: 'Specifies the type used to complete the currency exchange.',
                default: undefined,
              }),
              ContractIdentification: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  UnitCurrency: t.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  ContractIdentification: t.Optional(
                    t.String({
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              Status: t.UnionEnum(['AUTH', 'AWAF', 'RJCT'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteInternationalScheduled3Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  UnitCurrency: t.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  ContractIdentification: t.Optional(
                    t.String({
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  LEI: t.Optional(LEISchema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteInternationalScheduledConsent5Schema = t.Object(
  {
    Data: t.Object(
      {
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  UnitCurrency: t.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  ContractIdentification: t.Optional(
                    t.String({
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  LEI: t.Optional(LEISchema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteInternationalScheduledConsentResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ExchangeRateInformation: t.Optional(
          t.Object(
            {
              UnitCurrency: t.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: t.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                description: 'Specifies the type used to complete the currency exchange.',
                default: undefined,
              }),
              ContractIdentification: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  UnitCurrency: t.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  ContractIdentification: t.Optional(
                    t.String({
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  LEI: t.Optional(LEISchema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteInternationalScheduledResponse6Schema = t.Object(
  {
    Data: t.Object(
      {
        InternationalScheduledPaymentId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
        }),
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the message was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus2CodeSchema,
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        ExpectedExecutionDateTime: t.Optional(
          t.Date({
            description:
              'Expected execution date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: t.Optional(
          t.Date({
            description:
              'Expected settlement date and time for the payment resource. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Refund: t.Optional(OBDomesticRefundAccount1Schema),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        ExchangeRateInformation: t.Optional(
          t.Object(
            {
              UnitCurrency: t.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
              ExchangeRate: t.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                description: 'Specifies the type used to complete the currency exchange.',
                default: undefined,
              }),
              ContractIdentification: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Initiation: t.Object(
          {
            InstructionIdentification: t.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            EndToEndIdentification: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
            InstructionPriority: t.Optional(
              t.UnionEnum(['Normal', 'Urgent'], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
                default: undefined,
              }),
            ),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            RequestedExecutionDateTime: t.Date({
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            ExchangeRateInformation: t.Optional(
              t.Object(
                {
                  UnitCurrency: t.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                  ExchangeRate: t.Optional(
                    t.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: t.UnionEnum(['Actual', 'Agreed', 'Indicative'], {
                    description: 'Specifies the type used to complete the currency exchange.',
                    default: undefined,
                  }),
                  ContractIdentification: t.Optional(
                    t.String({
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(Identification1Schema),
                  LEI: t.Optional(LEISchema),
                  Name: t.Optional(NameSchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              Status: t.UnionEnum(['AUTH', 'AWAF', 'RJCT'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteInternationalStandingOrder4Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: t.Object(
          {
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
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
  { additionalProperties: false },
)

export const OBWriteInternationalStandingOrderConsent6Schema = t.Object(
  {
    Data: t.Object(
      {
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        Initiation: t.Object(
          {
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { additionalProperties: false },
)

export const OBWriteInternationalStandingOrderConsentResponse7Schema = t.Object(
  {
    Data: t.Object(
      {
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: OBInternalConsentStatus2CodeSchema,
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Permission: t.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: t.Optional(
          t.UnionEnum(['No', 'Yes'], {
            description: 'Specifies to share the refund account details with PISP',
            default: undefined,
          }),
        ),
        CutOffDateTime: t.Optional(
          t.Date({
            description:
              'Specified cut-off date and time for the payment consent. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        Authorisation: t.Optional(
          t.Object(
            {
              AuthorisationType: t.UnionEnum(['Any', 'Single'], {
                description: 'Type of authorisation flow requested.',
                default: undefined,
              }),
              CompletionDateTime: t.Optional(
                t.Date({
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
        SCASupportData: t.Optional(OBSCASupportData1Schema),
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWriteInternationalStandingOrderResponse7Schema = t.Object(
  {
    Data: t.Object(
      {
        InternationalStandingOrderId: t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
        }),
        ConsentId: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: t.Date({
          description:
            'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusUpdateDateTime: t.Date({
          description:
            'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
        Refund: t.Optional(OBDomesticRefundAccount1Schema),
        Charges: t.Optional(
          t.Array(
            t.Object(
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
        Initiation: t.Object(
          {
            RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
            NumberOfPayments: t.Optional(NumberOfPaymentsSchema),
            ExtendedPurpose: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            ChargeBearer: t.Optional(OBInternalChargeBearerType1CodeSchema),
            CurrencyOfTransfer: t.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DestinationCountryCode: t.Optional(
              t.String({
                pattern: '^[A-Z]{2,2}$',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            InstructedAmount: t.Object(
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
            DebtorAccount: t.Optional(
              t.Object(
                {
                  SchemeName: OBInternalAccountIdentification4CodeSchema,
                  Identification: Identification0Schema,
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                  Proxy: t.Optional(OBProxy1Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            Creditor: t.Optional(
              t.Object(
                {
                  Name: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAgent: t.Optional(
              t.Object(
                {
                  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
                  Identification: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: t.Optional(NameSchema),
                  LEI: t.Optional(LEISchema),
                  PostalAddress: t.Optional(OBPostalAddress7Schema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CreditorAccount: t.Object(
              {
                SchemeName: OBInternalAccountIdentification4CodeSchema,
                Identification: Identification0Schema,
                Name: t.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SecondaryIdentification: t.Optional(SecondaryIdentificationSchema),
                Proxy: t.Optional(OBProxy1Schema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
            UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
            RegulatoryReporting: t.Optional(
              t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 }),
            ),
            MandateRelatedInformation: OBMandateRelatedInformation1Schema,
            SupplementaryData: t.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        MultiAuthorisation: t.Optional(
          t.Object(
            {
              Status: t.UnionEnum(['AUTH', 'AWAF', 'RJCT'], {
                description: 'Specifies the status of the authorisation flow in code form.',
                default: undefined,
              }),
              NumberRequired: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              NumberReceived: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of authorisations received.',
                }),
              ),
              LastUpdateDateTime: t.Optional(
                t.Date({
                  description:
                    'Last date and time at the authorisation flow was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              ExpirationDateTime: t.Optional(
                t.Date({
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
        Debtor: t.Optional(OBCashAccountDebtor4Schema),
      },
      { additionalProperties: false },
    ),
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false },
)

export const OBWritePaymentDetails1Schema = t.Object({
  PaymentTransactionId: t.String({
    minLength: 1,
    maxLength: 210,
    description:
      'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
  }),
  Status: ExternalPaymentTransactionStatus1CodeSchema,
  StatusUpdateDateTime: t.Date({
    description: 'Date and time at which the status was assigned to the transfer.\n',
  }),
  StatusDetail: t.Optional(
    t.Object(
      {
        LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
        Status: ExternalPaymentTransactionStatus1CodeSchema,
        StatusReason: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 4,
            description:
              'Reason Code provided for the status of a transfer. For a full list of values see code values for `OBExternalStatusReason1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          }),
        ),
        StatusReasonDescription: t.Optional(
          t.String({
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
})

export const OBWritePaymentDetailsResponse1Schema = t.Object({
  Data: t.Object(
    { PaymentStatus: t.Optional(t.Array(OBWritePaymentDetails1Schema)) },
    { additionalProperties: false },
  ),
  Links: t.Optional(LinksSchema),
  Meta: t.Optional(MetaSchema),
})

export const TimeSchema = t.String({
  format: 'time',
  description:
    'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
})
