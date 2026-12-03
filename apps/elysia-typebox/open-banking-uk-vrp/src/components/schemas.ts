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
      'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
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

export const OBInternalFinancialInstitutionIdentification4CodeSchema = t.String({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export const Identification1Schema = t.String({
  minLength: 1,
  maxLength: 35,
  description: 'Unique and unambiguous identification of the servicing institution.',
})

export const Name1Schema = t.String({
  minLength: 1,
  maxLength: 140,
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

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
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account. This is the servicer of the beneficiary account.',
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

export const OBInternalConsentStatus1CodeSchema = t.UnionEnum(
  ['AWAU', 'RJCT', 'AUTH', 'CANC', 'EXPD'],
  {
    description:
      'Specifies the status of consent resource in code form. Only AWAU and RJCT can be returned on initial submission. For a full list of values see `OBInternalConsentStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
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
        'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    }),
  ),
})

export const OBActiveCurrencyAndAmountSimpleTypeSchema = t.String({
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export const ActiveOrHistoricCurrencyCodeSchema = t.String({
  pattern: '^[A-Z]{3,3}$',
  minLength: 3,
  maxLength: 3,
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export const OBActiveOrHistoricCurrencyAndAmountSchema = t.Object({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCodeSchema,
})

export const OBVRPConsentTypeSchema = t.String()

export const OBVRPAuthenticationMethodsSchema = t.String()

export const OBVRPInteractionTypesSchema = t.UnionEnum(['InSession', 'OffSession'], {
  description:
    'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made. ',
  default: undefined,
})

export const OBDomesticVRPControlParametersSchema = t.Object({
  ValidFromDateTime: t.Optional(
    t.Date({ description: '^ Start date time for which the consent remains valid.' }),
  ),
  ValidToDateTime: t.Optional(
    t.Date({ description: '^ End date time for which the consent remains valid.' }),
  ),
  MaximumIndividualAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  PeriodicLimits: t.Array(
    t.Object({
      PeriodType: t.UnionEnum(['Day', 'Week', 'Fortnight', 'Month', 'Half-year', 'Year'], {
        description: '^ Period type for this period limit',
        default: undefined,
      }),
      PeriodAlignment: t.UnionEnum(['Consent', 'Calendar'], {
        description:
          'Specifies whether the period starts on the date of consent creation or lines up with a calendar. As the ISO calendar does not support or provide any guidance on when a fortnight should start, when specifying a `PeriodType` of `Fortnight` the `PeriodAlignment` must be `Consent`.',
        default: undefined,
      }),
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCodeSchema,
    }),
    { minItems: 1 },
  ),
  VRPType: t.Array(OBVRPConsentTypeSchema, {
    minItems: 1,
    description:
      '^ The types of payments that can be made under this VRP consent. This can be used to indicate whether this includes sweeping payments or other ecommerce payments.',
  }),
  PSUAuthenticationMethods: t.Array(OBVRPAuthenticationMethodsSchema, {
    minItems: 1,
    description: '^ Indicates that the PSU authentication methods supported.',
  }),
  PSUInteractionTypes: t.Optional(
    t.Array(OBVRPInteractionTypesSchema, {
      description:
        'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (the customer is not present) when the individual VRP payment is made.',
    }),
  ),
  SupplementaryData: t.Optional(
    t.Object(
      {},
      {
        description:
          '^ Additional information that cannot be captured in the structured fields and/or any other specific block',
      },
    ),
  ),
})

export const OBCashAccountDebtorWithNameSchema = t.Object({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: t.String({
    minLength: 1,
    maxLength: 256,
    description:
      '^ Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  }),
  Name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 350,
      description:
        '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    }),
  ),
  SecondaryIdentification: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 34,
      description:
        '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
    }),
  ),
  Proxy: t.Optional(OBProxy1Schema),
})

export const OBCashAccountCreditor3Schema = t.Object({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: t.String({
    minLength: 1,
    maxLength: 256,
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  }),
  Name: t.String({
    minLength: 1,
    maxLength: 70,
    description:
      'Name of the account, as assigned by the account servicing institution.\nUsage: the account name is the name or names of the account owner(s) represented at an account level.\nThe account name is not the product name or the nickname of the account.',
  }),
  SecondaryIdentification: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 34,
      description:
        'This is secondary identification of the account, as assigned by the account servicing institution.\nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
    }),
  ),
  Proxy: t.Optional(OBProxy1Schema),
})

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
    'USAR',
    'AROI',
    'BOLD',
    'CMCN',
    'SOAC',
    'TSUT',
    'VCHR',
  ],
  {
    description:
      'Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const ISODateTimeSchema = t.Date({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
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
  RelatedDate: t.Optional(ISODateTimeSchema),
  LineDetails: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 2048 }), {
      description: 'Set of elements used to provide the content of the referred document line.',
    }),
  ),
})

export const ExternalCreditorReferenceType1CodeSchema = t.UnionEnum(
  ['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR'],
  {
    description:
      'Specifies the amount type, as published in an external referred amount code set. For a full list of values refer to `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
)

export const OBRemittanceInformationStructuredSchema = t.Object({
  ReferredDocumentInformation: t.Optional(
    t.Array(OBReferredDocumentInformationSchema, {
      description: 'Provides the identification and the content of the referred document.',
    }),
  ),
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
  Invoicer: t.Optional(
    t.String({
      maxLength: 256,
      description:
        'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
    }),
  ),
  Invoicee: t.Optional(
    t.String({
      maxLength: 256,
      description:
        'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
    }),
  ),
  TaxRemittance: t.Optional(t.String({ minLength: 1, maxLength: 140 })),
  AdditionalRemittanceInformation: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 140 }), { maxItems: 3 }),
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
          'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction. For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        default: undefined,
      }),
    ),
    Authority: t.Optional(OBRegulatoryAuthority2Schema),
    Details: t.Optional(
      t.Array(OBStructuredRegulatoryReporting3Schema, {
        description:
          'Set of elements used to provide details on the regulatory reporting information.',
      }),
    ),
  },
  { description: 'Information needed due to regulatory and statutory requirements' },
)

export const OBDomesticVRPInitiationSchema = t.Object({
  DebtorAccount: t.Optional(OBCashAccountDebtorWithNameSchema),
  CreditorAccount: t.Optional(OBCashAccountCreditor3Schema),
  CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
  UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
  UltimateDebtor: t.Optional(OBUltimateDebtor1Schema),
  RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
  RegulatoryReporting: t.Optional(t.Array(OBRegulatoryReporting1Schema, { maxItems: 10 })),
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
      'For a full set of values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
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
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. For a full list of values refer to `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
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
  {
    description:
      'Specifies the extended type of account if known. For a full set of values refer to `OBInternalExtendedAccountType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    default: undefined,
  },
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
            'Specifies the payment context, for a full list of values refer to `OBInternalPaymentContext1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br>\nThe following values are deprecated and can only be used to make a payment on an existing v3 consent which used one of the deprecated values and has been migrated to v4. They <u>**must not**</u> be used in a new consent. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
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
    PaymentPurposeCode: t.Optional(OBExternalPurpose1CodeSchema),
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

export const LinksSchema = t.Object(
  {
    Self: t.String({ format: 'uri' }),
    First: t.Optional(t.String({ format: 'uri' })),
    Prev: t.Optional(t.String({ format: 'uri' })),
    Next: t.Optional(t.String({ format: 'uri' })),
    Last: t.Optional(t.String({ format: 'uri' })),
  },
  { description: 'Links relevant to the payload' },
)

export const MetaSchema = t.Object(
  {},
  {
    title: 'MetaData',
    description: 'Meta Data relevant to the payload. At present no fields are used for VRP.',
  },
)

export const OBDomesticVRPConsentResponseSchema = t.Object({
  Data: t.Object({
    ReadRefundAccount: t.Optional(
      t.UnionEnum(['Yes', 'No'], {
        description:
          'Indicates whether information about RefundAccount should be included in the payment response.\n',
        default: undefined,
      }),
    ),
    ConsentId: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'Unique identification as assigned by the ASPSP to uniquely identify the consent resource.\n',
    }),
    CreationDateTime: t.Date({ description: 'Date and time at which the resource was created.\n' }),
    Status: OBInternalConsentStatus1CodeSchema,
    StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
    StatusUpdateDateTime: t.Date({
      description: 'Date and time at which the resource status was updated.\n',
    }),
    ControlParameters: OBDomesticVRPControlParametersSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    DebtorAccount: t.Optional(t.Intersect([OBCashAccountDebtorWithNameSchema, t.Unknown()])),
  }),
  Risk: OBRisk1Schema,
  Links: t.Optional(LinksSchema),
  Meta: t.Optional(MetaSchema),
})

export const OBDomesticVRPConsentRequestSchema = t.Object({
  Data: t.Object({
    ReadRefundAccount: t.Optional(
      t.UnionEnum(['Yes', 'No'], {
        description:
          'Indicates whether the `RefundAccount` object should be included in the response\n',
        default: undefined,
      }),
    ),
    ControlParameters: OBDomesticVRPControlParametersSchema,
    Initiation: OBDomesticVRPInitiationSchema,
  }),
  Risk: OBRisk1Schema,
})

export const OBBranchAndFinancialInstitutionIdentification6Schema = t.Object({
  SchemeName: t.Optional(OBInternalFinancialInstitutionIdentification4CodeSchema),
  Identification: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 35,
      description:
        '^ Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
    }),
  ),
  Name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 140,
      description:
        '^ Name by which an agent is known and which is usually used to identify that agent.',
    }),
  ),
  LEI: t.Optional(LEISchema),
  PostalAddress: t.Optional(OBPostalAddress7Schema),
})

export const OBInternalLocalInstrument1CodeSchema = t.String({
  description:
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.\nFor a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
})

export const OBDomesticVRPInstructionSchema = t.Object({
  InstructionIdentification: t.String({
    minLength: 1,
    maxLength: 35,
    description:
      'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction.\nIt can be included in several messages related to the instruction.',
  }),
  EndToEndIdentification: t.String({
    minLength: 1,
    maxLength: 35,
    description:
      'Unique identification assigned by the initiating party to unambiguously identify the transaction.\nThis identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction.\nIt can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field',
  }),
  RemittanceInformation: t.Optional(OBRemittanceInformation2Schema),
  LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  CreditorPostalAddress: t.Optional(OBPostalAddress7Schema),
  CreditorAccount: OBCashAccountCreditor3Schema,
  UltimateCreditor: t.Optional(OBUltimateCreditor1Schema),
  SupplementaryData: t.Optional(
    t.Object(
      {},
      {
        description:
          'Additional information that cannot be captured in the structured fields and/or any other specific block.\n',
      },
    ),
  ),
})

export const OBDomesticVRPRequestSchema = t.Object({
  Data: t.Object({
    ConsentId: t.String({
      minLength: 1,
      maxLength: 128,
      description: 'Identifier for the Domestic VRP Consent that this payment is made under.',
    }),
    PSUAuthenticationMethod: t.Intersect([OBVRPAuthenticationMethodsSchema, t.Unknown()]),
    PSUInteractionType: t.Optional(t.Intersect([OBVRPInteractionTypesSchema, t.Unknown()])),
    VRPType: OBVRPConsentTypeSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    Instruction: OBDomesticVRPInstructionSchema,
  }),
  Risk: OBRisk1Schema,
})

export const ExternalPaymentTransactionStatus5CodeSchema = t.UnionEnum(
  ['RCVD', 'PDNG', 'ACTC', 'ACCP', 'ACFC', 'ACSP', 'ACWC', 'ACSC', 'BLCK', 'ACCC', 'ACWP', 'RJCT'],
  {
    description:
      'Specifies the status of the payment information group. \n\nFor a full list of values refer to `ExternalPaymentTransactionStatus5Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets).\n',
    default: undefined,
  },
)

export const OBInternalChargeBearerType1CodeSchema = t.UnionEnum(
  ['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared'],
  {
    description:
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
    default: undefined,
  },
)

export const OBInternalPaymentChargeType1CodeSchema = t.UnionEnum(
  ['UK.OBIE.CHAPSOut', 'UK.OBIE.BalanceTransferOut', 'UK.OBIE.MoneyTransferOut'],
  { default: undefined },
)

export const OBDomesticVRPResponseSchema = t.Object({
  Data: t.Object(
    {
      DomesticVRPId: t.String({
        minLength: 1,
        maxLength: 40,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.\n',
      }),
      ConsentId: t.String({
        minLength: 1,
        maxLength: 128,
        description: 'Identifier for the Domestic VRP Consent that this payment is made under.\n',
      }),
      CreationDateTime: t.Date({
        description: 'Date and time at which the resource was created.\n',
      }),
      Status: ExternalPaymentTransactionStatus5CodeSchema,
      StatusReason: t.Optional(t.Array(OBStatusReasonSchema)),
      StatusUpdateDateTime: t.Date({
        description: 'Date and time at which the resource status was updated.\n',
      }),
      ExpectedExecutionDateTime: t.Optional(
        t.Date({ description: 'Expected execution date and time for the payment resource.\n' }),
      ),
      ExpectedSettlementDateTime: t.Optional(
        t.Date({ description: 'Expected settlement date and time for the payment resource.\n' }),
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
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            },
          ),
        ),
      ),
      Initiation: OBDomesticVRPInitiationSchema,
      Instruction: OBDomesticVRPInstructionSchema,
      DebtorAccount: t.Optional(OBCashAccountDebtorWithNameSchema),
    },
    {
      description:
        '`Data.Refund` only included in the response if `Data.ReadRefundAccount` is set to `Yes` in the consent.\n',
    },
  ),
  Risk: OBRisk1Schema,
  Links: t.Optional(LinksSchema),
  Meta: t.Optional(MetaSchema),
})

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

export const OBDomesticVRPDetailsSchema = t.Object({
  Data: t.Object({
    PaymentStatus: t.Optional(
      t.Array(
        t.Object({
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
            t.Object({
              LocalInstrument: t.Optional(OBInternalLocalInstrument1CodeSchema),
              Status: ExternalPaymentTransactionStatus1CodeSchema,
              StatusReason: t.Optional(
                t.String({ description: 'Reason Code provided for the status of a transfer.' }),
              ),
              StatusReasonDescription: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 256,
                  description: 'Reason provided for the status of a transfer.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
  }),
})

export const OBVRPFundsConfirmationRequestSchema = t.Object(
  {
    Data: t.Object({
      ConsentId: t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      Reference: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 35,
          description:
            'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
        }),
      ),
      InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    }),
  },
  {
    description:
      'The OBVRPFundsConfirmationRequest object must be used to request funds availability for a specific amount in the Debtor Account included in the VRP consents.',
  },
)

export const OBPAFundsAvailableResult1Schema = t.Object(
  {
    FundsAvailableDateTime: t.Date({
      description: 'Date and time at which the funds availability check was generated.',
    }),
    FundsAvailable: t.UnionEnum(['Available', 'NotAvailable'], {
      description:
        'Availability result, clearly indicating the availability of funds given the Amount in the request.',
      default: undefined,
    }),
  },
  {
    description:
      'Availability result, clearly indicating the availability of funds given the Amount in the request.',
  },
)

export const OBVRPFundsConfirmationResponseSchema = t.Object(
  {
    Data: t.Object({
      FundsConfirmationId: t.String({
        minLength: 1,
        maxLength: 40,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
      }),
      ConsentId: t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
      CreationDateTime: t.Date({ description: 'Date and time at which the resource was created.' }),
      Reference: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 35,
          description:
            'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction.',
        }),
      ),
      FundsAvailableResult: OBPAFundsAvailableResult1Schema,
      InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    }),
  },
  {
    description:
      'The confirmation of funds response contains the result of a funds availability check.',
  },
)

export const OBCharge2Schema = t.Object({ ChargeBearer: OBInternalChargeBearerType1CodeSchema })

export const OBExternalStatus2CodeSchema = t.UnionEnum(['AUTH', 'AWAU', 'RJCT'], {
  default: undefined,
})

export const OBExternalCreditorReferenceType1CodeSchema = t.UnionEnum(
  ['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR'],
  {
    description:
      'Specifies the type of creditor reference as published in an external creditor reference type code set.\r\nExternal code sets can be downloaded from www.iso20022.org.\n*`DISP`-Document is a dispatch advice.\n*`FXDR`-Document is a pre-agreed or pre-arranged foreign exchange transaction to which the payment transaction refers.\n*`PUOR`-Document is a purchase order.\n*`RPIN`-Document is a linked payment instruction to which the current payment instruction is related, for example, in a cover scenario.\n*`RADM`-Document is a remittance advice sent separately from the current transaction.\n*`SCOR`-Document is a structured communication reference provided by the creditor to identify the referred transaction.',
    default: undefined,
  },
)

export const OBVRPRemittanceInformationSchema = t.Object(
  {
    Code: t.Optional(ExternalDocumentType1CodeSchema),
    Issuer: t.Optional(t.String({ minLength: 1, maxLength: 140 })),
    Number: t.Optional(t.String({ minLength: 1, maxLength: 140 })),
    RelatedDate: t.Optional(ISODateTimeSchema),
    LineDetails: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 256 }))),
  },
  {
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
  },
)

export const OBExternalAccountType1CodeSchema = t.UnionEnum(['Business', 'Personal'], {
  description: 'Specifies the type of account (personal or business).',
  default: undefined,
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
})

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

export const OBVRPStatusReasonCodeSchema = t.String({
  description:
    'Reason Code provided for the status of a VRP. To be documented in the Developer Portal.\n',
})
