import { t } from 'elysia'

export const ACHDetailsSchema = t.Object({
  custInitAch: t.Optional(t.Boolean()),
  bankName: t.Optional(t.String()),
})

export const AUSExposureDetailsTypeSchema = t.Object({
  ausExposureRelationship: t.Optional(t.String()),
  personName: t.Optional(t.String()),
  licenseNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AbandonAccountSchema = t.Object({ accountId: t.Optional(t.String()) })

export const AcatsPositionV2Schema = t.Union([
  t.Object({ conid: t.Number({ example: 459200101 }) }),
  t.Object({
    tradingInstrumentDescription: t.Object(
      {
        securityIdType: t.UnionEnum(['CUSIP', 'ISIN', 'CASH'], {
          example: 'ISIN',
          default: undefined,
        }),
        securityId: t.String({ example: '459200101' }),
        assetType: t.UnionEnum(['STK', 'CASH', 'UNKNOWN', 'BILL', 'BOND', 'FUND', 'OPT', 'WAR'], {
          example: 'STK',
          default: undefined,
        }),
      },
      { maxProperties: 3 },
    ),
  }),
])

export const AccountConfigurationTypeSchema = t.Object({
  type: t.Optional(t.String()),
  value: t.Optional(t.Boolean()),
})

export const TradingPermissionSchema = t.Object({
  assetClass: t.Optional(
    t.UnionEnum(
      [
        'BILL',
        'BOND',
        'CASH',
        'CFD',
        'COMB',
        'FOP',
        'FUND',
        'FUT',
        'OPT',
        'SSF',
        'STK',
        'WAR',
        'MRGN',
        'CLP',
      ],
      { default: undefined },
    ),
  ),
  exchangeGroup: t.Optional(t.String()),
  country: t.Optional(
    t.UnionEnum(
      [
        'ALL',
        'AUSTRALIA',
        'AUSTRIA',
        'BELGIUM',
        'CANADA',
        'FRANCE',
        'GERMANY',
        'HONG KONG',
        'ITALY',
        'JAPAN',
        'KOREA',
        'MEXICO',
        'NORWAY',
        'SINGAPORE',
        'SPAIN',
        'SWEDEN',
        'SWITZERLAND',
        'THE NETHERLANDS',
        'UNITED KINGDOM',
        'UNITED STATES',
        'HK-CHINA',
      ],
      { default: undefined },
    ),
  ),
  product: t.Optional(
    t.UnionEnum(
      [
        'BONDS',
        'FUTURES',
        'FOREX',
        'FUTURES OPTIONS',
        'MUTUAL FUNDS',
        'STOCKS',
        'SINGLE STOCK FUTURES',
        'OPTIONS',
        'STOCK OPTIONS',
        'WARRANTS',
      ],
      { default: undefined },
    ),
  ),
})

export const CommissionConfigSchema = t.Object({
  style: t.Optional(t.UnionEnum(['Bundled', 'Unbundled'], { default: undefined })),
  type: t.Optional(t.UnionEnum(['Commodities', 'Securities'], { default: undefined })),
})

export const ExchangeAccessSchema = t.Object({
  assetClass: t.Optional(
    t.UnionEnum(
      [
        'BILL',
        'BOND',
        'CASH',
        'CFD',
        'COMB',
        'FOP',
        'FUND',
        'FUT',
        'OPT',
        'SSF',
        'STK',
        'WAR',
        'MRGN',
        'CLP',
      ],
      { default: undefined },
    ),
  ),
  exchange: t.Optional(
    t.UnionEnum(['NYSE', 'AMEX', 'NASDAQ', 'CBOE', 'ISE', 'BOX', 'PHLX', 'PSE'], {
      default: undefined,
    }),
  ),
})

export const DVPInstructionSchema = t.Object({
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  externalAccountID: t.Optional(t.String()),
  accountID: t.Optional(t.String()),
  name: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['DTCID', 'NSCC', 'CMTA', 'GUS', 'OCCSSF'], { default: undefined })),
  role: t.Optional(t.UnionEnum(['E', 'C', 'B'], { default: undefined })),
  agentID: t.Optional(t.String()),
  firmID: t.Optional(t.String()),
  agentName: t.Optional(t.String()),
  accountName: t.Optional(t.String()),
  dayDoID: t.Optional(t.String()),
  txGroupCode: t.Optional(t.UnionEnum(['G', 'Z', 'R', 'N'], { default: undefined })),
  brokerCode: t.Optional(t.String()),
  assetClass: t.Optional(
    t.UnionEnum(
      [
        'BILL',
        'BOND',
        'CASH',
        'CFD',
        'COMB',
        'FOP',
        'FUND',
        'FUT',
        'OPT',
        'SSF',
        'STK',
        'WAR',
        'MRGN',
        'CLP',
      ],
      { default: undefined },
    ),
  ),
  exchange: t.Optional(
    t.UnionEnum(['NYSE', 'AMEX', 'NASDAQ', 'CBOE', 'ISE', 'BOX', 'PHLX', 'PSE'], {
      default: undefined,
    }),
  ),
  prepayTax: t.Optional(t.Boolean()),
  prepayCommission: t.Optional(t.Boolean()),
  expiry: t.Optional(t.Date()),
  default: t.Optional(t.Boolean()),
})

export const OrderValueLimitsSchema = t.Object({
  maxOrderValue: t.Optional(t.Number()),
  maxGrossValue: t.Optional(t.Number()),
  maxNetValue: t.Optional(t.Number()),
  netContractLimit: t.Optional(t.Number()),
})

export const EFPQuantityLimitsSchema = t.Object({
  maxNominalEfpPerOrder: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  maxNetEfpTrades: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  maxGrossEfpTrades: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const OrderQuantityLimitSchema = t.Object({
  asset: t.Optional(
    t.UnionEnum(
      [
        'BILL',
        'BOND',
        'CASH',
        'CFD',
        'COMB',
        'FOP',
        'FUND',
        'FUT',
        'OPT',
        'SSF',
        'STK',
        'WAR',
        'MRGN',
        'CLP',
      ],
      { default: undefined },
    ),
  ),
  quantity: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DayQuantityLimitSchema = t.Object({
  asset: t.Optional(
    t.UnionEnum(
      [
        'BILL',
        'BOND',
        'CASH',
        'CFD',
        'COMB',
        'FOP',
        'FUND',
        'FUT',
        'OPT',
        'SSF',
        'STK',
        'WAR',
        'MRGN',
        'CLP',
      ],
      { default: undefined },
    ),
  ),
  quantity: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const TradingLimitsSchema = t.Object({
  orderValueLimits: t.Optional(OrderValueLimitsSchema),
  efpQuantityLimits: t.Optional(EFPQuantityLimitsSchema),
  orderQuantityLimits: t.Optional(t.Array(OrderQuantityLimitSchema)),
  dayQuantityLimits: t.Optional(t.Array(DayQuantityLimitSchema)),
})

export const MarkupStaircaseTypeSchema = t.Object({
  amount: t.Optional(t.Number()),
  break: t.Optional(t.Number()),
})

export const CommissionMarkupTypeSchema = t.Object({
  stairs: t.Optional(t.Array(MarkupStaircaseTypeSchema)),
  code: t.Optional(t.String()),
  minimum: t.Optional(t.Number()),
  maximum: t.Optional(t.Number()),
  type: t.Optional(t.UnionEnum(['FA', 'FM', 'PM'], { default: undefined })),
  amount: t.Optional(t.Number()),
  plusCost: t.Optional(t.Boolean()),
  ticketCharge: t.Optional(t.Number()),
})

export const CommissionScheduleTypeSchema = t.Object({
  markups: t.Optional(t.Array(CommissionMarkupTypeSchema)),
  pricingStructure: t.Optional(t.UnionEnum(['FIXED', 'TIERED'], { default: undefined })),
})

export const AnnualBlendedPercentageSchema = t.Object({
  blendedFrom: t.Optional(t.String()),
  blendedTo: t.Optional(t.String()),
  percentage: t.Optional(t.String()),
})

export const NAVRangeTypeSchema = t.Object({
  min: t.Optional(t.Number()),
  max: t.Optional(t.Number()),
  maxFee: t.Optional(t.Number()),
})

export const AutomatedWrapFeeDetailsTypeSchema = t.Object({
  perTradeMarkups: t.Optional(CommissionScheduleTypeSchema),
  annualBlendedPercentages: t.Optional(t.Array(AnnualBlendedPercentageSchema)),
  navRanges: t.Optional(t.Array(NAVRangeTypeSchema)),
  type: t.Optional(
    t.UnionEnum(
      [
        'ANNUALFLATFEE',
        'ANNUALFLATFEE_MONTHLY',
        'ANNUALFLATFEE_QUATERLY',
        'PERCENTOFEQUITY',
        'PERCENTOFEQUITY_MONTHLY',
        'PERCENTOFEQUITY_EOM',
        'PERCENTOFEQUITY_QUATERLY',
        'PERCENTOFEQUITY_QUARTERLY',
        'PERCENTOFEQUITY_EOQ',
        'BLENDEDPERCENTOFEQUITY',
        'BLENDEDPERCENTOFEQUITY_MONTHLY',
        'BLENDEDPERCENTOFEQUITY_EOM',
        'BLENDEDPERCENTOFEQUITY_QUARTERLY',
        'BLENDEDPERCENTOFEQUITY_EOQ',
        'INVOICE_LIMIT',
        'INVOICE_LIMIT_Q',
        'PERCENTOFPROFIT',
        'PERCENTOFPROFIT_QUARTER',
        'PERTRADE',
        'PERCENTOFNLV_CAP',
        'PERCENTOFNLV_CAP_EOPEQTY',
        'PERCENTOFNLV_CAP_Q',
        'PERCENTOFNLV_CAP_EOPEQTY_Q',
      ],
      { default: undefined },
    ),
  ),
  maxFee: t.Optional(t.Number()),
  numContracts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  postFrequency: t.Optional(t.String()),
  percentOfNLVCap: t.Optional(t.String()),
  percentOfNLVCapQ: t.Optional(t.String()),
})

export const HighWaterMarkConfigurationTypeSchema = t.Object({
  numberOfPeriods: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  prorateForWithdrawals: t.Optional(t.Boolean()),
})

export const PreviousLossesTypeSchema = t.Object({
  loss: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  quarter: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  currency: t.Optional(t.String()),
})

export const HighWaterMarkTypeSchema = t.Object({
  hwm: t.Optional(HighWaterMarkConfigurationTypeSchema),
  previousLosses: t.Optional(t.Array(PreviousLossesTypeSchema)),
})

export const AdvisorWrapFeesTypeSchema = t.Object({
  automatedFeesDetails: t.Optional(t.Array(AutomatedWrapFeeDetailsTypeSchema)),
  highWaterMarkConfigHwma: t.Optional(HighWaterMarkTypeSchema),
  highWaterMarkConfigHwmq: t.Optional(HighWaterMarkTypeSchema),
  strategy: t.Optional(
    t.UnionEnum(['AUTOMATED', 'DIRECTBILLING', 'NO_FEE'], { default: undefined }),
  ),
  chargeAdvisor: t.Optional(t.Boolean()),
  chargeOtherFeesToAdvisor: t.Optional(t.Boolean()),
})

export const InterestMarkupTypeSchema = t.Object({
  currency: t.Optional(
    t.UnionEnum(
      [
        'USD',
        'EUR',
        'GBP',
        'CAD',
        'JPY',
        'HKD',
        'AUD',
        'CHF',
        'MXN',
        'SEK',
        'NZD',
        'HUF',
        'CZK',
        'CNH',
        'DKK',
        'RUB',
        'ILS',
        'NOK',
        'SGD',
        'PLN',
        'ZAR',
        'AED',
        'KRW',
        'SAR',
        'TRY',
        'RON',
        'BGN',
      ],
      { default: undefined },
    ),
  ),
  debitMarkup: t.Optional(t.Number()),
  ibDebitMarkup: t.Optional(t.Number()),
  creditMarkdown: t.Optional(t.Number()),
  shortCreditMarkdown: t.Optional(t.Number()),
  shortCfdCreditMarkdown: t.Optional(t.Number()),
  longCfdDebitMarkdown: t.Optional(t.Number()),
  shortIndexCfdCreditMarkdown: t.Optional(t.Number()),
  longIndexCfdDebitMarkdown: t.Optional(t.Number()),
  shortFxCfdMarkup: t.Optional(t.Number()),
  longFxCfdMarkdown: t.Optional(t.Number()),
})

export const IndividualNameSchema = t.Object({
  salutation: t.Optional(
    t.UnionEnum(['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Mx.', 'Ind.'], { default: undefined }),
  ),
  first: t.Optional(t.String()),
  last: t.Optional(t.String()),
  middle: t.Optional(t.String()),
  suffix: t.Optional(
    t.UnionEnum(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V'], { default: undefined }),
  ),
  title: t.Optional(t.String()),
})

export const ResidenceAddressSchema = t.Object(
  {
    street1: t.Optional(
      t.String({ example: '1 Tester Street', description: 'Street which applicant resides' }),
    ),
    street2: t.Optional(t.String({ description: 'Street which applicant resides' })),
    city: t.Optional(
      t.String({ example: 'London', description: 'City which the applicant resides.' }),
    ),
    state: t.Optional(
      t.String({ example: 'GB-ENG', description: 'State/Province which the applicant resides.' }),
    ),
    country: t.Optional(
      t.String({ example: 'GBR', description: 'Country which the applicant resides.' }),
    ),
    postalCode: t.Optional(
      t.String({
        example: 'SW10 9QL',
        description:
          'Postal / Zip code.For countries that do not provide postal code, please enter 00000',
      }),
    ),
  },
  {
    description:
      'Provide the residential address where the applicant physically resides. <br><ul><li>If the mailing address is different from the address provided in Residence element, THEN you will also include MailingAddress element.</li><li>Post Office Box is not accepted for Residential Address.</li><li>Our system validates street_1 and street_2 included within Residence attribute to ensure Post Office Box address is not provided.</li><li>An error will be thrown if the below combinations are included within street_1 OR street_2:</li><ul><li>PB</li><li>PO Box</li><li>Post Office Box</li><li>P.O. Box</li><li>In care of</li><li>General Delivery</li><li>Regular Expression to validate street_1 and street_2:</li></ul></ul>English: (?:P(?:ost(?:al)?)?[\\.\\-\\s]*(?:(?:O(?:ffice)?[\\.\\s]*)?B(?:ox|in|\\b|\\d)|o(?:ffice|\\b)(?:[-\\s]*\\d)|code)|box[-\\s]*\\d)<br>Chinese Simplified: PO Box    (?i)\\b((邮政信箱) [0-9]*)\\bChinese Traditional: PO Box   (?i)\\b((郵政信箱) [0-9]*)\\b',
  },
)

export const AddressSchema = t.Object({
  street1: t.Optional(t.String()),
  street2: t.Optional(t.String()),
  city: t.Optional(t.String()),
  state: t.Optional(t.String()),
  country: t.Optional(t.String()),
  postalCode: t.Optional(t.String()),
})

export const PhoneInfoSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(
      [
        'Work',
        'Home',
        'Fax',
        'Mobile',
        'Mobile (work)',
        'Mobile (other)',
        'Business',
        'Other (voice)',
      ],
      { default: undefined },
    ),
  ),
  number: t.Optional(t.String()),
  country: t.Optional(t.String()),
  verified: t.Optional(t.Boolean()),
})

export const IdentityDocumentSchema = t.Object(
  {
    issuingCountry: t.String({
      example: 'AUS',
      description: 'ISO alpha-3 country code of the issuing country.',
    }),
    docType: t.UnionEnum(
      [
        'DRIVERS_LICENSE',
        'PROOF_OF_AGE',
        'NATIONAL_ID',
        'PASSPORT',
        'ALIEN_ID',
        'MEDICARE_CARD',
        'TAX_ID',
        'HK_AND_MACAU_ENTRY_PERMIT',
        'SSN',
        'SIN',
      ],
      { description: 'Type of identity document.', default: undefined },
    ),
    docId: t.String({ description: 'Primary document number.' }),
    docId2: t.Optional(
      t.String({
        description:
          'Secondary document number, required when the document type mandates a secondary number.',
      }),
    ),
    issuingState: t.Optional(
      t.String({
        description:
          'State or province code of issuance (ISO 3166-2). Required for DRIVERS_LICENSE issued by AUS.',
      }),
    ),
    cardColor: t.Optional(
      t.UnionEnum(['BLUE', 'GREEN', 'YELLOW'], {
        description:
          'Colour of the MEDICARE_CARD. Required for MEDICARE_CARD, ignored for other document types.',
        default: undefined,
      }),
    ),
    expirationDate: t.Optional(
      t.Date({ description: 'Expiration date of the identity document.' }),
    ),
  },
  { description: 'List of identity documents for MiFIR compliance.' },
)

export const IdentificationSchema = t.Object(
  {
    citizenship: t.Optional(
      t.String({
        example: 'AUS',
        description:
          "Citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
      }),
    ),
    citizenship2: t.Optional(
      t.String({
        description:
          "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
      }),
    ),
    citizenship3: t.Optional(
      t.String({
        description:
          "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
      }),
    ),
    ssn: t.Optional(
      t.String({ description: 'Social security number, required for US Residents and citizens.' }),
    ),
    sin: t.Optional(
      t.String({
        description: 'Social insurance number, required for Canada Residents and citizens.',
      }),
    ),
    driversLicense: t.Optional(
      t.String({
        example: '989444798',
        description:
          'Drivers License<br>Pattern for AUS: ^.{0,64}$<br>Pattern for NZL: ^[A-Z]{2}\\d{6}$',
      }),
    ),
    passport: t.Optional(t.String({ description: 'Passport' })),
    alienCard: t.Optional(t.String({ description: 'Alien Card' })),
    hkTravelPermit: t.Optional(t.String({ description: 'HK and Macao Travel Permit' })),
    medicareCard: t.Optional(t.String({ description: 'Only applicable for Australia residents.' })),
    cardColor: t.Optional(
      t.UnionEnum(['BLUE', 'GREEN', 'YELLOW'], {
        description: 'Required if MedicareCard is provided.',
        default: undefined,
      }),
    ),
    medicareReference: t.Optional(
      t.String({ description: 'Required if MedicareCard is provided.' }),
    ),
    nationalCard: t.Optional(
      t.String({
        description:
          'National Identification Card<br>Pattern by Country-<br> ARG: ^\\d{8}$<br>AUS: ^(\\d{8}|\\d{9})$<br>BRA: ^\\d{11}$<br>CHN: ^\\d{17}(\\d|X)$<br>DNK: ^\\d{10}$<br>ESP: ^\\d{8}[A-Z]$<br>FRA: ^\\d{15}$<br>FRA: ^\\d{4}([A-Z]|\\d){3}\\d{5}$<br>ITA: ^([A-Z]{2}\\d{7}|\\d{7}[A-Z]{2}|[A-Z]{2}\\d{5}[A-Z]{2})$<br>ITA: ^[A-Z]{6}\\d{2}[A-Z]\\d{2}[A-Z]\\d{3}[A-Z]$<br>MEX: ^[A-Z]{4}\\d{6}[A-Z]{6}\\d{2}$<br>MYZ: ^\\d{12}$<br>RUS: ^\\d{10}$<br>RUS: ^\\d{9}$<br>SGP: ^[A-Z]\\d{7}[A-Z]$<br>SWE: ^(\\d{10}|\\d{12})$<br>TUR: ^\\d{11}$<br>ZAF: ^\\d{13}$',
      }),
    ),
    issuingCountry: t.Optional(
      t.String({ example: 'AUS', description: 'Issuing country of the ID document.' }),
    ),
    issuingState: t.Optional(t.String({ description: 'Issuing state of the ID document.' })),
    rta: t.Optional(
      t.String({ description: 'Only applicable IF ID_Type=DriversLicense AND IssuingCountry=AUS' }),
    ),
    legalResidenceCountry: t.Optional(t.String()),
    legalResidenceState: t.Optional(t.String()),
    educationalQualification: t.Optional(t.String()),
    fathersName: t.Optional(t.String()),
    greenCard: t.Optional(t.Boolean()),
    panNumber: t.Optional(
      t.String({ description: 'India PanCard, required for India Residents and citizens.' }),
    ),
    taxId: t.Optional(
      t.String({ description: 'Tax ID TIN within <TaxResidencies>foreign_tax_id within <W8Ben>' }),
    ),
    proofOfAgeCard: t.Optional(t.String()),
    expire: t.Optional(
      t.Boolean({ description: 'Indicate IF ID document has an ExpirationDate.' }),
    ),
    expirationDate: t.Optional(
      t.Date({ description: 'Provide expiration date of the ID document. Cannot be past date.' }),
    ),
    identityDocuments: t.Optional(
      t.Array(IdentityDocumentSchema, {
        description: 'List of identity documents for MiFIR compliance.',
      }),
    ),
  },
  { description: 'Identification information of the associated person.' },
)

export const EmploymentDetailsSchema = t.Object({
  employer: t.Optional(t.String()),
  occupation: t.Optional(t.String()),
  description: t.Optional(t.String()),
  employerBusiness: t.Optional(t.String()),
  employerAddress: t.Optional(AddressSchema),
  employerPhone: t.Optional(t.String()),
  emplCountryResCountryDetails: t.Optional(t.String()),
  businessDescription: t.Optional(t.String()),
})

export const TaxResidencySchema = t.Object({
  country: t.Optional(t.String()),
  tin: t.Optional(t.String()),
  tinType: t.Optional(t.UnionEnum(['SSN', 'EIN', 'NonUS_NationalId'], { default: undefined })),
})

export const LocalTaxFormSchema = t.Object({
  taxAuthority: t.Optional(
    t.UnionEnum(['ISRAEL_TA', 'CANADA_TA', 'RUSSIA_TA', 'SWEDEN_TA', 'AUSTRALIA_TA'], {
      default: undefined,
    }),
  ),
  qualified: t.Optional(t.Boolean()),
  treatyCountry: t.Optional(t.String()),
})

export const FormW9Schema = t.Object({
  localTaxForms: t.Optional(t.Array(LocalTaxFormSchema)),
  name: t.Optional(t.String()),
  businessName: t.Optional(t.String()),
  customerType: t.Optional(
    t.UnionEnum(['Individual', 'Corporation', 'Partnership', 'LLC', 'Other'], {
      default: undefined,
    }),
  ),
  taxClassification: t.Optional(t.String()),
  otherCustomerType: t.Optional(t.String()),
  tin: t.Optional(t.String()),
  tinType: t.Optional(t.UnionEnum(['SSN', 'EIN', 'NonUS_NationalId'], { default: undefined })),
  cert1: t.Optional(t.Boolean()),
  cert2: t.Optional(t.Boolean()),
  cert3: t.Optional(t.Boolean()),
  cert4: t.Optional(t.Boolean()),
  signatureType: t.Optional(t.UnionEnum(['Electronic', 'Physical'], { default: undefined })),
  blankForm: t.Optional(t.Boolean()),
  taxFormFile: t.Optional(t.String()),
  proprietaryFormNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const FormW8BENSchema = t.Object({
  localTaxForms: t.Optional(t.Array(LocalTaxFormSchema)),
  name: t.Optional(t.String()),
  tin: t.Optional(t.String()),
  foreignTaxId: t.Optional(t.String()),
  tinOrExplanationRequired: t.Optional(t.Boolean()),
  explanation: t.Optional(
    t.UnionEnum(['US_TIN', 'TIN_NOT_DISCLOSED', 'TIN_NOT_REQUIRED', 'TIN_NOT_ISSUED'], {
      default: undefined,
    }),
  ),
  referenceNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  part29ACountry: t.Optional(t.String()),
  cert: t.Optional(t.Boolean()),
  signatureType: t.Optional(t.UnionEnum(['Electronic', 'Physical'], { default: undefined })),
  blankForm: t.Optional(t.Boolean()),
  taxFormFile: t.Optional(t.String()),
  proprietaryFormNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  electronicFormat: t.Optional(t.Boolean()),
  submitDate: t.Optional(t.String()),
})

export const FormCRSSchema = t.Object({
  controllingPersonDesignation: t.Optional(
    t.UnionEnum(['SENIOR_MGMT_OFFICER', 'BY_OWNERSHIP', 'BY_OTHER_MEANS'], { default: undefined }),
  ),
  oecdStatus: t.Optional(
    t.UnionEnum(
      [
        'DEPOSITORY_INSTITUTION',
        'CUSTODIAL_INSTITUTION',
        'SPECIFIED_INSURANCE_COMPANY',
        'INVESTMENT_ENTITY_IN_NONPARTICIPATING_JURISDICTION',
        'INVESTMENT_ENTITY_NOT_LISTED',
        'PUBLICLY_TRADED_CORPORATION_OR_AFFILIATE',
        'OTHER_ACTIVE_NON_FINANCIAL_ENTITY',
        'PASSIVE_NON_FINANCIAL_ENTITY',
        'EXEMPT_RETIREMENT_PLAN',
        'NON_REPORTING_FI',
        'OTHER_INVESTMENT_ENTITY',
        'FINANCIAL_INSTITUTION',
        'NON_REPORTING_FINANCIAL_INSTITUTION',
      ],
      { default: undefined },
    ),
  ),
})

export const ProhibitedQuestionnaireDetailSchema = t.Object({
  code: t.Optional(
    t.UnionEnum(
      [
        'PASSPORT',
        'CITIZENSHIP',
        'BUSINESSDEALINGS',
        'FINANCIALACCOUNTS',
        'RESIDENT',
        'MULTI',
        'BIRTH',
      ],
      { default: undefined },
    ),
  ),
  status: t.Optional(t.Boolean()),
  details: t.Optional(t.String()),
})

export const ProhibitedCountryQuestionnaireListSchema = t.Object({
  prohibitedQuestionnaireDetail: t.Optional(t.Array(ProhibitedQuestionnaireDetailSchema)),
  accountId: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  entityId: t.Optional(t.String()),
})

export const TitleSchema = t.Object({
  value: t.Optional(t.String()),
  code: t.Optional(
    t.UnionEnum(
      [
        'Account Holder',
        'FIRST HOLDER',
        'SECOND HOLDER',
        'TRADER',
        'CEO',
        'SECRETARY',
        'TREASURER',
        'OWNER',
        'PRINCIPAL',
        'SHAREHOLDER',
        'TRUSTEE',
        'BENEFICIARY',
        'GRANTOR',
        'Employee',
        'CONTINGENT',
        'IRA_BENEFICIARY',
        'IRA DECEDENT',
        'COMP_OFFICER',
        'Other Officer',
        'Controlling Officer',
        'SIGNATORY',
        'NON-EMPLOYEE',
        'CUSTODIAN',
        'SUCCESSOR_CUSTODIAN',
        'DIRECTOR',
        'PARTNER',
        'CUSTODIAN EMPLOYEE',
        'SUCCESSOR CUSTODIAN EMPLOYEE',
        'SPOUSE',
        'Successor Holder',
        'Registered Contact',
      ],
      { default: undefined },
    ),
  ),
})

export const IRADecedentSchema = t.Object({
  name: t.Optional(IndividualNameSchema),
  nativeName: t.Optional(IndividualNameSchema),
  birthName: t.Optional(IndividualNameSchema),
  motherMaidenName: t.Optional(IndividualNameSchema),
  dateOfBirth: t.Optional(
    t.String({
      example: '1990-08-14',
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
    }),
  ),
  countryOfBirth: t.Optional(t.String()),
  cityOfBirth: t.Optional(t.String()),
  gender: t.Optional(t.UnionEnum(['M', 'F', 'Male', 'Female'], { default: undefined })),
  maritalStatus: t.Optional(t.UnionEnum(['S', 'M', 'W', 'D', 'C'], { default: undefined })),
  numDependents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  residenceAddress: t.Optional(ResidenceAddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  email: t.Optional(t.String()),
  identification: t.Optional(IdentificationSchema),
  employmentType: t.Optional(t.String()),
  employmentDetails: t.Optional(EmploymentDetailsSchema),
  employeeTitle: t.Optional(t.String()),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  w9: t.Optional(FormW9Schema),
  w8Ben: t.Optional(FormW8BENSchema),
  crs: t.Optional(FormCRSSchema),
  prohibitedCountryQuestionnaire: t.Optional(ProhibitedCountryQuestionnaireListSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
  authorizedToSignOnBehalfOfOwner: t.Optional(t.Boolean()),
  authorizedTrader: t.Optional(t.Boolean()),
  usTaxResident: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
  primaryTrustee: t.Optional(t.Boolean()),
  dateOfDeath: t.Optional(t.Date()),
  title: t.Optional(TitleSchema),
  inheritorType: t.Optional(t.UnionEnum(['S', 'I', 'T', 'O'], { default: undefined })),
  relationship: t.Optional(
    t.UnionEnum(['Other', 'Trust', 'Spouse', 'Individual'], { default: undefined }),
  ),
})

export const IRAPrimaryBeneficiarySchema = t.Object({
  name: t.Optional(IndividualNameSchema),
  nativeName: t.Optional(IndividualNameSchema),
  birthName: t.Optional(IndividualNameSchema),
  motherMaidenName: t.Optional(IndividualNameSchema),
  dateOfBirth: t.Optional(
    t.String({
      example: '1990-08-14',
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
    }),
  ),
  countryOfBirth: t.Optional(t.String()),
  cityOfBirth: t.Optional(t.String()),
  gender: t.Optional(t.UnionEnum(['M', 'F', 'Male', 'Female'], { default: undefined })),
  maritalStatus: t.Optional(t.UnionEnum(['S', 'M', 'W', 'D', 'C'], { default: undefined })),
  numDependents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  residenceAddress: t.Optional(ResidenceAddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  email: t.Optional(t.String()),
  identification: t.Optional(IdentificationSchema),
  employmentType: t.Optional(t.String()),
  employmentDetails: t.Optional(EmploymentDetailsSchema),
  employeeTitle: t.Optional(t.String()),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  w9: t.Optional(FormW9Schema),
  w8Ben: t.Optional(FormW8BENSchema),
  crs: t.Optional(FormCRSSchema),
  prohibitedCountryQuestionnaire: t.Optional(ProhibitedCountryQuestionnaireListSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
  authorizedToSignOnBehalfOfOwner: t.Optional(t.Boolean()),
  authorizedTrader: t.Optional(t.Boolean()),
  usTaxResident: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
  primaryTrustee: t.Optional(t.Boolean()),
  ownershipPercentage: t.Optional(t.Number()),
  title: t.Optional(TitleSchema),
  relationship: t.Optional(
    t.UnionEnum(
      [
        'Brother',
        'Daughter',
        'Estate',
        'Father',
        'Husband',
        'Mother',
        'Other',
        'Sister',
        'Son',
        'Wife',
        'Charity',
        'Trust',
        'Spouse',
        'Child',
        'Sibling',
        'Parent',
        'Grandchild',
        'Common Law Partner',
      ],
      { default: undefined },
    ),
  ),
})

export const IndividualSchema = t.Object({
  name: t.Optional(IndividualNameSchema),
  nativeName: t.Optional(IndividualNameSchema),
  birthName: t.Optional(IndividualNameSchema),
  motherMaidenName: t.Optional(IndividualNameSchema),
  dateOfBirth: t.Optional(
    t.String({
      example: '1990-08-14',
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
    }),
  ),
  countryOfBirth: t.Optional(t.String()),
  cityOfBirth: t.Optional(t.String()),
  gender: t.Optional(t.UnionEnum(['M', 'F', 'Male', 'Female'], { default: undefined })),
  maritalStatus: t.Optional(t.UnionEnum(['S', 'M', 'W', 'D', 'C'], { default: undefined })),
  numDependents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  residenceAddress: t.Optional(ResidenceAddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  email: t.Optional(t.String()),
  identification: t.Optional(IdentificationSchema),
  employmentType: t.Optional(t.String()),
  employmentDetails: t.Optional(EmploymentDetailsSchema),
  employeeTitle: t.Optional(t.String()),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  w9: t.Optional(FormW9Schema),
  w8Ben: t.Optional(FormW8BENSchema),
  crs: t.Optional(FormCRSSchema),
  prohibitedCountryQuestionnaire: t.Optional(ProhibitedCountryQuestionnaireListSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
  authorizedToSignOnBehalfOfOwner: t.Optional(t.Boolean()),
  authorizedTrader: t.Optional(t.Boolean()),
  usTaxResident: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
  primaryTrustee: t.Optional(t.Boolean()),
})

export const IRAPrimaryBeneficiaryEntitySchema = t.Object({
  name: t.Optional(t.String()),
  address: t.Optional(AddressSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  ownershipPercentage: t.Optional(t.Number()),
  title: t.Optional(TitleSchema),
  relationship: t.Optional(
    t.UnionEnum(
      [
        'Brother',
        'Daughter',
        'Estate',
        'Father',
        'Husband',
        'Mother',
        'Other',
        'Sister',
        'Son',
        'Wife',
        'Charity',
        'Trust',
        'Spouse',
        'Child',
        'Sibling',
        'Parent',
        'Grandchild',
        'Common Law Partner',
      ],
      { default: undefined },
    ),
  ),
  executor: t.Optional(IndividualSchema),
  executionDate: t.Optional(t.Date()),
  articleOfWill: t.Optional(t.String()),
  entityType: t.Optional(t.UnionEnum(['Trust', 'Estate', 'Charity'], { default: undefined })),
  charityNumber: t.Optional(t.String()),
})

export const IRAContingentBeneficiarySchema = t.Object({
  name: t.Optional(IndividualNameSchema),
  nativeName: t.Optional(IndividualNameSchema),
  birthName: t.Optional(IndividualNameSchema),
  motherMaidenName: t.Optional(IndividualNameSchema),
  dateOfBirth: t.Optional(
    t.String({
      example: '1990-08-14',
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
    }),
  ),
  countryOfBirth: t.Optional(t.String()),
  cityOfBirth: t.Optional(t.String()),
  gender: t.Optional(t.UnionEnum(['M', 'F', 'Male', 'Female'], { default: undefined })),
  maritalStatus: t.Optional(t.UnionEnum(['S', 'M', 'W', 'D', 'C'], { default: undefined })),
  numDependents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  residenceAddress: t.Optional(ResidenceAddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  email: t.Optional(t.String()),
  identification: t.Optional(IdentificationSchema),
  employmentType: t.Optional(t.String()),
  employmentDetails: t.Optional(EmploymentDetailsSchema),
  employeeTitle: t.Optional(t.String()),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  w9: t.Optional(FormW9Schema),
  w8Ben: t.Optional(FormW8BENSchema),
  crs: t.Optional(FormCRSSchema),
  prohibitedCountryQuestionnaire: t.Optional(ProhibitedCountryQuestionnaireListSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
  authorizedToSignOnBehalfOfOwner: t.Optional(t.Boolean()),
  authorizedTrader: t.Optional(t.Boolean()),
  usTaxResident: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
  primaryTrustee: t.Optional(t.Boolean()),
  ownershipPercentage: t.Optional(t.Number()),
  title: t.Optional(TitleSchema),
  relationship: t.Optional(
    t.UnionEnum(
      [
        'Brother',
        'Daughter',
        'Estate',
        'Father',
        'Husband',
        'Mother',
        'Other',
        'Sister',
        'Son',
        'Wife',
        'Charity',
        'Trust',
        'Spouse',
        'Child',
        'Sibling',
        'Parent',
        'Grandchild',
        'Common Law Partner',
      ],
      { default: undefined },
    ),
  ),
})

export const IRAContingentBeneficiaryEntitySchema = t.Object({
  name: t.Optional(t.String()),
  address: t.Optional(AddressSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  ownershipPercentage: t.Optional(t.Number()),
  title: t.Optional(TitleSchema),
  relationship: t.Optional(
    t.UnionEnum(
      [
        'Brother',
        'Daughter',
        'Estate',
        'Father',
        'Husband',
        'Mother',
        'Other',
        'Sister',
        'Son',
        'Wife',
        'Charity',
        'Trust',
        'Spouse',
        'Child',
        'Sibling',
        'Parent',
        'Grandchild',
        'Common Law Partner',
      ],
      { default: undefined },
    ),
  ),
  executor: t.Optional(IndividualSchema),
  executionDate: t.Optional(t.Date()),
  articleOfWill: t.Optional(t.String()),
  entityType: t.Optional(t.UnionEnum(['Trust', 'Estate', 'Charity'], { default: undefined })),
})

export const IRABeneficiariesTypeSchema = t.Object({
  primaryBeneficiaries: t.Optional(t.Array(IRAPrimaryBeneficiarySchema)),
  primaryBeneficiaryEntities: t.Optional(t.Array(IRAPrimaryBeneficiaryEntitySchema)),
  contingentBeneficiaries: t.Optional(t.Array(IRAContingentBeneficiarySchema)),
  contingentBeneficiaryEntities: t.Optional(t.Array(IRAContingentBeneficiaryEntitySchema)),
  spousePrimaryBeneficary: t.Optional(t.Boolean()),
  successor: t.Optional(t.Boolean()),
})

export const PartialStockPositionSchema = t.Object({
  symbol: t.Optional(t.String()),
  numberOfShares: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all: t.Optional(t.Boolean()),
  position: t.Optional(t.UnionEnum(['LONG', 'SHORT'], { default: undefined })),
  exchange: t.Optional(t.String()),
})

export const PartialBondPositionSchema = t.Object({
  cusipNumber: t.Optional(t.String()),
  numberOfBonds: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all: t.Optional(t.Boolean()),
})

export const PartialOptionPositionSchema = t.Object({
  symbol: t.Optional(t.String()),
  numberOfContracts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all: t.Optional(t.Boolean()),
  position: t.Optional(t.UnionEnum(['LONG', 'SHORT'], { default: undefined })),
  optionType: t.Optional(t.UnionEnum(['CALL', 'PUT'], { default: undefined })),
  strikePrice: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  expirationDate: t.Optional(t.String()),
})

export const PartialWarrantPositionSchema = t.Object({
  symbol: t.Optional(t.String()),
  numberOfShares: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all: t.Optional(t.Boolean()),
  position: t.Optional(t.UnionEnum(['LONG', 'SHORT'], { default: undefined })),
  optionType: t.Optional(t.UnionEnum(['CALL', 'PUT'], { default: undefined })),
  strikePrice: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  expirationDate: t.Optional(t.String()),
})

export const PartialFundPositionSchema = t.Object({
  symbol: t.Optional(t.String()),
  numberOfShares: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all: t.Optional(t.Boolean()),
})

export const PartialCashPositionSchema = t.Object({
  amount: t.Optional(t.Number({ format: 'float' })),
  marginLoan: t.Optional(t.Boolean()),
  fullCash: t.Optional(t.Boolean()),
})

export const ExtPositionsTransferTypeSchema = t.Object({
  partialStockPositions: t.Optional(t.Array(PartialStockPositionSchema)),
  partialBondPositions: t.Optional(t.Array(PartialBondPositionSchema)),
  partialOptionPositions: t.Optional(t.Array(PartialOptionPositionSchema)),
  partialWarrantPositions: t.Optional(t.Array(PartialWarrantPositionSchema)),
  partialFundPositions: t.Optional(t.Array(PartialFundPositionSchema)),
  partialCashPositions: t.Optional(t.Array(PartialCashPositionSchema)),
  type: t.Optional(t.UnionEnum(['FULL', 'PARTIAL'], { default: undefined })),
  subType: t.Optional(t.UnionEnum(['ACATS', 'ATON'], { default: undefined })),
  brokerId: t.Optional(t.String()),
  brokerName: t.Optional(t.String()),
  accountAtBroker: t.Optional(t.String()),
  srcIRAType: t.Optional(
    t.UnionEnum(
      [
        'RI',
        'RO',
        'RT',
        'SP',
        'ED',
        'TH',
        'RH',
        'SH',
        'RRSP',
        'SRRSP',
        'TFSA',
        'SIMPLE',
        'ISA',
        'JISA',
      ],
      { default: undefined },
    ),
  ),
  marginLoan: t.Optional(t.Boolean()),
  shortPos: t.Optional(t.Boolean()),
  optionPos: t.Optional(t.Boolean()),
  ibAccount: t.Optional(t.String()),
  thirdPartyType: t.Optional(t.String()),
  approximateAccountValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ssn: t.Optional(t.String()),
  ein: t.Optional(t.String()),
  signature: t.Optional(t.String()),
  authorizeToRemoveFund: t.Optional(t.Boolean()),
})

export const CheckDetailsSchema = t.Object({
  checkNumber: t.Optional(t.String()),
  routingNumber: t.Optional(t.String()),
  accountNumber: t.Optional(t.String()),
})

export const WireDetailsSchema = t.Object({
  bankName: t.Optional(t.String()),
  bankAccountNumber: t.Optional(t.String()),
  bankCode: t.Optional(t.String()),
  routingNumber: t.Optional(t.String()),
  instruction: t.Optional(t.String()),
  countryCode: t.Optional(t.String()),
  referenceNumber: t.Optional(t.String()),
})

export const IRADepositDetailsSchema = t.Object({
  depositType: t.Optional(t.UnionEnum(['contribution', 'rollover'], { default: undefined })),
  taxYear: t.Optional(t.UnionEnum(['current', 'prior'], { default: undefined })),
  fromIraType: t.Optional(
    t.UnionEnum(
      [
        'RI',
        'RO',
        'RT',
        'SP',
        'ED',
        'TH',
        'RH',
        'SH',
        'RRSP',
        'SRRSP',
        'TFSA',
        'SIMPLE',
        'ISA',
        'JISA',
      ],
      { default: undefined },
    ),
  ),
})

export const DepositNotificationSchema = t.Object({
  checkDetails: t.Optional(CheckDetailsSchema),
  wireDetails: t.Optional(WireDetailsSchema),
  achDetails: t.Optional(ACHDetailsSchema),
  iraDepositDetails: t.Optional(IRADepositDetailsSchema),
  type: t.Optional(t.UnionEnum(['CHECK', 'WIRE', 'ACH', 'SKIP_DEPOSIT'], { default: undefined })),
  amount: t.Optional(t.Number()),
  currency: t.Optional(
    t.UnionEnum(
      [
        'USD',
        'EUR',
        'GBP',
        'CAD',
        'JPY',
        'HKD',
        'AUD',
        'CHF',
        'MXN',
        'SEK',
        'NZD',
        'HUF',
        'CZK',
        'CNH',
        'DKK',
        'RUB',
        'ILS',
        'NOK',
        'SGD',
        'PLN',
        'ZAR',
        'AED',
        'KRW',
        'SAR',
        'TRY',
        'RON',
        'BGN',
      ],
      { default: undefined },
    ),
  ),
  ibAccount: t.Optional(t.String()),
})

export const LegalEntityIdentificationSchema = t.Object({
  placeOfBusinessAddress: t.Optional(AddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  identification: t.Optional(t.String()),
  identificationCountry: t.Optional(t.String()),
  formationCountry: t.Optional(t.String()),
  formationType: t.Optional(t.UnionEnum(['PUBLIC', 'PRIVATE', 'OTHER'], { default: undefined })),
  exchangeCode: t.Optional(t.String()),
  exchangeSymbol: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
})

export const LegalEntitySchema = t.Object({
  name: t.Optional(t.String()),
  address: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  email: t.Optional(t.String()),
  legalEntityIdentification: t.Optional(LegalEntityIdentificationSchema),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  usTaxResident: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
})

export const CustodianTypeSchema = t.Object({
  individual: t.Optional(IndividualSchema),
  legalEntity: t.Optional(LegalEntitySchema),
  employee: t.Optional(IndividualSchema),
})

export const RepDetailSchema = t.Object({
  repId: t.Optional(t.String()),
  percentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AccountRepSchema = t.Object({
  repDetails: t.Optional(t.Array(RepDetailSchema)),
  included: t.Optional(t.Boolean()),
})

export const AccountSchema = t.Object({
  accountConfiguration: t.Optional(AccountConfigurationTypeSchema),
  investmentObjectives: t.Optional(
    t.Array(
      t.UnionEnum(['Trading', 'Growth', 'Speculation', 'Hedging', 'Preservation', 'Income'], {
        default: undefined,
      }),
    ),
  ),
  brokerageServiceCodes: t.Optional(
    t.Array(t.UnionEnum(['IBClearing', 'IBExecution', 'IBPrime'], { default: undefined })),
  ),
  capabilities: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'BOND',
          'FOP',
          'FUND',
          'FUT',
          'MRGN',
          'MULT',
          'OPT',
          'SSF',
          'CFD',
          'STK',
          'CLP',
          'LEVFX',
          'CMDTY',
        ],
        { default: undefined },
      ),
    ),
  ),
  optionLevel: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  tradingPermissions: t.Optional(t.Array(TradingPermissionSchema)),
  commissionConfigs: t.Optional(t.Array(CommissionConfigSchema)),
  allExchangeAccess: t.Optional(t.Array(ExchangeAccessSchema)),
  dvpInstructions: t.Optional(t.Array(DVPInstructionSchema)),
  tradingLimits: t.Optional(TradingLimitsSchema),
  advisorWrapFees: t.Optional(AdvisorWrapFeesTypeSchema),
  feesTemplateName: t.Optional(t.String()),
  clientCommissionSchedule: t.Optional(CommissionScheduleTypeSchema),
  clientInterestMarkupSchedules: t.Optional(t.Array(InterestMarkupTypeSchema)),
  decendent: t.Optional(IRADecedentSchema),
  iraBeneficiaries: t.Optional(IRABeneficiariesTypeSchema),
  extPositionsTransfers: t.Optional(t.Array(ExtPositionsTransferTypeSchema)),
  depositNotification: t.Optional(DepositNotificationSchema),
  custodian: t.Optional(CustodianTypeSchema),
  successorCustodian: t.Optional(CustodianTypeSchema),
  accountRep: t.Optional(AccountRepSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  propertyProfile: t.Optional(t.String()),
  baseCurrency: t.Optional(
    t.UnionEnum(
      [
        'USD',
        'EUR',
        'GBP',
        'CAD',
        'JPY',
        'HKD',
        'AUD',
        'CHF',
        'MXN',
        'SEK',
        'NZD',
        'HUF',
        'CZK',
        'CNH',
        'DKK',
        'RUB',
        'ILS',
        'NOK',
        'SGD',
        'PLN',
        'ZAR',
        'AED',
        'KRW',
        'SAR',
        'TRY',
        'RON',
        'BGN',
      ],
      { default: undefined },
    ),
  ),
  employeePlan: t.Optional(t.String()),
  multiCurrency: t.Optional(t.Boolean()),
  migration: t.Optional(t.Boolean()),
  sourceAccountId: t.Optional(t.String()),
  margin: t.Optional(t.String()),
  ira: t.Optional(t.Boolean()),
  iraType: t.Optional(
    t.UnionEnum(
      [
        'RI',
        'RO',
        'RT',
        'SP',
        'ED',
        'TH',
        'RH',
        'SH',
        'RRSP',
        'SRRSP',
        'TFSA',
        'SIMPLE',
        'ISA',
        'JISA',
      ],
      { default: undefined },
    ),
  ),
  iraOfficialTitle: t.Optional(t.String()),
  clientActiveTrading: t.Optional(t.Boolean()),
  duplicate: t.Optional(t.Boolean()),
  numberOfDuplicates: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  stockYieldProgram: t.Optional(t.Boolean()),
  alias: t.Optional(t.String()),
  accountType: t.Optional(t.UnionEnum(['Investment', 'Trading', 'SMSF'], { default: undefined })),
  drip: t.Optional(t.Boolean()),
  qiSubType: t.Optional(t.UnionEnum(['ISA', 'JISA', 'SIPP'], { default: undefined })),
})

export const AccountCloseSchema = t.Object({
  accountId: t.Optional(t.String()),
  closeReason: t.Optional(t.String()),
})

export const AccountConfigurationSchema = t.Object({
  accountId: t.Optional(t.String()),
  type: t.Optional(t.String()),
  value: t.Optional(t.Boolean()),
})

export const AccountDataSchema = t.Object({
  accountId: t.Optional(t.String()),
  masterAccountId: t.Optional(t.String()),
  mainAccount: t.Optional(t.String()),
  sourceAccountId: t.Optional(t.String()),
  primaryUser: t.Optional(t.String()),
  clearingStatus: t.Optional(t.String()),
  clearingStatusDescription: t.Optional(t.String()),
  stateCode: t.Optional(t.String()),
  optionLevel: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  baseCurrency: t.Optional(t.String()),
  dateBegun: t.Optional(t.Date()),
  dateApproved: t.Optional(t.Date()),
  dateOpened: t.Optional(t.Date()),
  dateFunded: t.Optional(t.Date()),
  dateClosed: t.Optional(t.Date()),
  dateLinked: t.Optional(t.Date()),
  dateDelinked: t.Optional(t.Date()),
  accountTitle: t.Optional(t.String()),
  officialTitle: t.Optional(t.String()),
  accountAlias: t.Optional(t.String()),
  emailAddress: t.Optional(t.String()),
  margin: t.Optional(t.String()),
  applicantType: t.Optional(t.String()),
  subType: t.Optional(t.String()),
  stockYieldProgram: t.Optional(t.Record(t.String(), t.String())),
  feeTemplate: t.Optional(t.Record(t.String(), t.String())),
  capabilities: t.Optional(t.Record(t.String(), t.Array(t.String(), { uniqueItems: true }))),
  limitedOptionTrading: t.Optional(t.String()),
  investmentObjectives: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  dividendReinvestment: t.Optional(t.Record(t.String(), t.Boolean())),
  externalId: t.Optional(t.String()),
  mifidCategory: t.Optional(t.String()),
  mifirStatus: t.Optional(t.String()),
  equity: t.Optional(t.Number({ format: 'double' })),
  household: t.Optional(t.String()),
  propertyProfile: t.Optional(t.String()),
  processType: t.Optional(t.String()),
  riskScore: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  class_action_program: t.Optional(t.String()),
  trustType: t.Optional(t.String()),
  orgType: t.Optional(t.String()),
  businessDescription: t.Optional(t.String()),
  usTaxPurposeType: t.Optional(t.String()),
  tradeIntentionType: t.Optional(t.String()),
  registeredAddress: t.Optional(t.Record(t.String(), t.String())),
  mailing: t.Optional(t.Record(t.String(), t.String())),
  countryOfCorporation: t.Optional(t.String()),
  lei: t.Optional(t.String()),
  taxIds: t.Optional(t.Array(t.Record(t.String(), t.String()))),
  taxTreatyDetails: t.Optional(t.Array(t.Record(t.String(), t.String()))),
  signatures: t.Optional(t.Array(t.String())),
})

export const ErrorResponseSchema = t.Object({
  status: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  error: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const AssociatedPersonSchema = t.Object({
  entityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  externalCode: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  middleName: t.Optional(t.String()),
  middleInitial: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  suffix: t.Optional(t.String()),
  username: t.Optional(t.String()),
  passwordDate: t.Optional(t.String()),
  userStatus: t.Optional(t.String()),
  userStatusTrading: t.Optional(t.String()),
  lastLogin: t.Optional(t.String()),
  gender: t.Optional(t.String()),
  maritalStatus: t.Optional(t.String()),
  salutation: t.Optional(t.String()),
  ownershipPercentage: t.Optional(t.Number({ format: 'double' })),
  email: t.Optional(t.String()),
  countryOfCitizenship: t.Optional(t.String()),
  countryOfBirth: t.Optional(t.String()),
  dateOfBirth: t.Optional(t.String()),
  motersMaidenName: t.Optional(t.String()),
  numberOfDependents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  securityDevice: t.Optional(t.String()),
  commercial: t.Optional(t.String()),
  countryOfLegalResidence: t.Optional(t.String()),
  stateOfLegalResidence: t.Optional(t.String()),
  mdSubscriberStatus: t.Optional(t.String()),
  phones: t.Optional(t.Record(t.String(), t.String())),
  residence: t.Optional(t.Record(t.String(), t.String())),
  mailing: t.Optional(t.Record(t.String(), t.String())),
  associations: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  identityDocuments: t.Optional(t.Array(t.Record(t.String(), t.String()))),
  employmentType: t.Optional(t.String()),
  employmentDetails: t.Optional(t.Record(t.String(), t.Object({}))),
  subscribedServices: t.Optional(t.Array(t.Record(t.String(), t.Object({})))),
  taxTreatyDetails: t.Optional(t.Array(t.Record(t.String(), t.String()))),
})

export const AssociatedEntitySchema = t.Object({
  entityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  externalCode: t.Optional(t.String()),
  name: t.Optional(t.String()),
  email: t.Optional(t.String()),
  organizationCountry: t.Optional(t.String()),
  phones: t.Optional(t.Record(t.String(), t.String())),
  residence: t.Optional(t.Record(t.String(), t.String())),
  mailing: t.Optional(t.Record(t.String(), t.String())),
  associations: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  identityDocuments: t.Optional(t.Array(t.Record(t.String(), t.String()))),
  taxTreatyDetails: t.Optional(t.Array(t.Record(t.String(), t.String()))),
  AssociatedPersons: t.Optional(t.Array(AssociatedPersonSchema)),
})

export const IndividualIRABeneSchema = t.Object({
  firstName: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  dateOfBirth: t.Optional(t.String()),
  type: t.Optional(t.String()),
  identification: t.Optional(t.Record(t.String(), t.String())),
  location: t.Optional(t.Record(t.String(), t.String())),
  relationship: t.Optional(t.String()),
  ownership: t.Optional(t.Number()),
  perStripes: t.Optional(t.String()),
})

export const EntityIRABeneSchema = t.Object({
  name: t.Optional(t.String()),
  entityType: t.Optional(t.String()),
  type: t.Optional(t.String()),
  location: t.Optional(t.Record(t.String(), t.String())),
  articleOfWill: t.Optional(t.String()),
})

export const RestrictionInfoSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  byIB: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
})

export const AccountDetailsResponseSchema = t.Object({
  error: t.Optional(ErrorResponseSchema),
  hasError: t.Optional(t.Boolean()),
  errorDescription: t.Optional(t.String()),
  account: t.Optional(AccountDataSchema),
  associatedPersons: t.Optional(t.Array(AssociatedPersonSchema)),
  associatedEntities: t.Optional(t.Array(AssociatedEntitySchema)),
  withHoldingStatement: t.Optional(t.Record(t.String(), t.String())),
  marketData: t.Optional(t.Array(t.Record(t.String(), t.String()))),
  financialInformation: t.Optional(t.Record(t.String(), t.Object({}))),
  sourcesOfWealth: t.Optional(t.Array(t.Record(t.String(), t.Object({})))),
  tradeBundles: t.Optional(t.Array(t.String())),
  individualIRABeneficiaries: t.Optional(t.Array(IndividualIRABeneSchema)),
  entityIRABeneficiaries: t.Optional(t.Array(EntityIRABeneSchema)),
  decedents: t.Optional(t.Array(t.Record(t.String(), t.String()))),
  restrictions: t.Optional(t.Array(RestrictionInfoSchema, { uniqueItems: true })),
})

export const UpdateExternalIdSchema = t.Object({
  accountId: t.Optional(t.String()),
  newExternalId: t.Optional(t.String()),
})

export const UpdatePropertyProfileSchema = t.Object({
  accountId: t.Optional(t.String()),
  propertyProfile: t.Optional(t.String()),
})

export const UpdateAccountAliasSchema = t.Object({
  accountId: t.Optional(t.String()),
  accountAlias: t.Optional(t.String()),
})

export const ChangeBaseCurrencySchema = t.Object({
  accountId: t.Optional(t.String()),
  newBaseCurrency: t.Optional(t.String()),
})

export const UserDetailsSchema = t.Object({
  name: t.Optional(IndividualNameSchema),
  nativeName: t.Optional(IndividualNameSchema),
  birthName: t.Optional(IndividualNameSchema),
  motherMaidenName: t.Optional(IndividualNameSchema),
  dateOfBirth: t.Optional(
    t.String({
      example: '1990-08-14',
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
    }),
  ),
  countryOfBirth: t.Optional(t.String()),
  cityOfBirth: t.Optional(t.String()),
  gender: t.Optional(t.UnionEnum(['M', 'F', 'Male', 'Female'], { default: undefined })),
  maritalStatus: t.Optional(t.UnionEnum(['S', 'M', 'W', 'D', 'C'], { default: undefined })),
  numDependents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  residenceAddress: t.Optional(ResidenceAddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  email: t.Optional(t.String()),
  identification: t.Optional(IdentificationSchema),
  employmentType: t.Optional(t.String()),
  employmentDetails: t.Optional(EmploymentDetailsSchema),
  employeeTitle: t.Optional(t.String()),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  w9: t.Optional(FormW9Schema),
  w8Ben: t.Optional(FormW8BENSchema),
  crs: t.Optional(FormCRSSchema),
  prohibitedCountryQuestionnaire: t.Optional(ProhibitedCountryQuestionnaireListSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
  authorizedToSignOnBehalfOfOwner: t.Optional(t.Boolean()),
  authorizedTrader: t.Optional(t.Boolean()),
  usTaxResident: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
  primaryTrustee: t.Optional(t.Boolean()),
  ownershipPercentage: t.Optional(t.Number()),
  title: t.Optional(t.Array(TitleSchema)),
  authorizedPerson: t.Optional(t.Boolean()),
  referenceUsername: t.Optional(t.String()),
})

export const AddNewUserSchema = t.Object({
  accountId: t.Optional(t.String()),
  prefix: t.Optional(t.String()),
  userDetails: t.Optional(UserDetailsSchema),
  userName: t.Optional(t.String()),
  inputLanguage: t.Optional(
    t.UnionEnum(
      ['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'],
      { default: undefined },
    ),
  ),
  translation: t.Optional(t.Boolean()),
})

export const AddLEVFXCapabilitySchema = t.Object({ accountId: t.Optional(t.String()) })

export const AddMiFIRDataSchema = t.Object({
  accountId: t.Optional(t.String()),
  title: t.Optional(t.String()),
  identifications: t.Optional(t.Array(IdentificationSchema)),
})

export const AttachedFileTypeSchema = t.Object(
  {
    fileName: t.String({
      example: 'Form5001.pdf',
      description:
        'File name of the PDF document submitted to IBKR. fileName included within the documents request must match the fileName of the PDF file that is included within the signed request. <br> &bull;    Acceptable Formats: .jpeg, .jpg, .pdf, .png <br> &bull;    Max size: 10 MB',
    }),
    fileLength: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 432177,
      description: 'Length of the PDF form',
    }),
    sha1Checksum: t.String({
      example: '03D899BA757F617C907A1F021D7046AC1DAC8707',
      description:
        "SHA-1 is crypto algorithm that is used to verify that a file has been unaltered. This is done by producing a checksum before the file has been transmitted, and then once it reaches it's destination. ",
    }),
  },
  {
    example: {
      fileName: 'Form5001.pdf',
      fileLength: 432177,
      sha1Checksum: '03D899BA757F617C907A1F021D7046AC1DAC8707',
    },
  },
)

export const FilePayloadSchema = t.Object({
  mimeType: t.String({ example: 'application/pdf', description: 'Format of the file.' }),
  data: t.String({
    example: "pm.collectionVariables.get('form5001')",
    description: 'Includes document encoded in base64.',
  }),
})

export const DocumentSchema = t.Object({
  signedBy: t.Optional(
    t.Array(
      t.String({
        example: 'Jane L Doe',
        description:
          'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
      }),
      {
        example: 'Jane L Doe',
        description:
          'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
      },
    ),
  ),
  attachedFile: AttachedFileTypeSchema,
  formNumber: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Form number of the pendingTask OR Document submitted.',
  }),
  validAddress: t.Optional(
    t.Boolean({
      description:
        'If Driver License is provided as proofOfIdentityType AND validAddress=true, single document can be used to satisfy Proof of Identity and Proof of Address.',
    }),
  ),
  execLoginTimestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: -1186971863,
    description:
      'Login timestamp for the session (when the client logged in and acknowledged the agreement).',
  }),
  execTimestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: -1186971863,
    description:
      'Timestamp of the execution of the agreement by the customer (i.e. the time that the client signed the agreement).',
  }),
  documentType: t.Optional(
    t.UnionEnum(
      [
        'Check',
        'Company Ownership',
        'Divorce Settlement',
        'Employer Confirmation',
        'Entitlement to Payments',
        'Letter',
        'Ownership',
        'Pay Slip',
        'Proof of Sale',
        'Proof of Winnings',
        'Severance',
        'Tax Return',
        'Will',
        'Bank Statement',
        'Brokerage Statement',
        'Current Lease',
        'Financial Statement',
        'Certificate of Incorporation/Formation',
        'Certificate of Registratios',
        'Company Charter',
        'Certificate of Good Standing',
        'Government-issued Business License',
        'Corporate Charter',
        'Articles of Incorporation',
        'Bank Passbook/Statement',
        'Certified Proof of Identity',
        'Certified Proof of Address',
        'Income Tax Return',
        'Additional Proof of Identity Document',
        'Proof of Principal Place of Business and Registration',
        'Utility Bill',
        'Evidence of Ownership of Property',
        'Authorization to Open Account - Evidence',
        'Authorization to Open Account - Certification',
        'Italian Health Card (Tessera Sanitaria)',
        'CRS card of Lombardy',
        'Italian Electronic ID Card - CIE',
        'Court- or Govt-issued document',
        "Copy of Passport, National Id or Driver's License",
        'Passport',
        'National ID',
      ],
      {
        example: 'Brokerage Statement',
        description: 'Acceptable documents will vary based on the formNumber.',
        default: undefined,
      },
    ),
  ),
  signature: t.Optional(t.String()),
  externalAccountId: t.Optional(t.String()),
  externalIndividualId: t.Optional(
    t.String({
      example: 'Test_22',
      description:
        'Identifier at the external entity for the individual executing the agreement. Must be an individual listed on the application. Ignored for INDIVIDUAL applications as the agreements must be executed by the Account Holder. Required for JOINT accounts created via ECA for POI and POA submission. For the JOINT holder created via ECA, external id of the account holder needs to be provided for which POI/POA is being submitted.',
    }),
  ),
  proofOfIdentityType: t.Optional(
    t.UnionEnum(
      [
        'Driver License',
        'Passport',
        'Alien ID Card',
        'National ID Card',
        'Bank Statement',
        'Evidence of Ownership of Property',
        'Credit Card Statement',
        'Utility Bill',
        'Brokerage Statement',
        'T4 Statement',
        'CRA Assessment',
        'Hong Kong and Macao Entry Permit',
      ],
      {
        example: 'Driver License',
        description: 'Description of document submitted to satisfy Proof of Identity.',
        default: undefined,
      },
    ),
  ),
  expirationDate: t.Optional(t.Date({ description: 'Expiration date of the ID Document.' })),
  proofOfAddressType: t.Optional(
    t.UnionEnum(
      [
        'Driver License',
        'Bank Statement',
        'Brokerage Statement',
        'Homeowner Insurance Policy Bill',
        'Homeowner Insurance Policy Document',
        'Renter Insurance Policy bill',
        'Renter Insurance Policy Document',
        'Security System Bill',
        'Government Issued Letters',
        'Utility Bill',
        'Current Lease',
        'Evidence of Ownership of Property',
        'Other Document',
      ],
      {
        example: 'Bank Statement',
        description: 'Description of document submitted to satisfy Proof of Address.',
        default: undefined,
      },
    ),
  ),
  payload: t.Optional(FilePayloadSchema),
})

export const DocumentSubmissionSchema = t.Object({
  documents: t.Optional(t.Array(DocumentSchema)),
  accountId: t.Optional(t.String()),
  inputLanguage: t.Optional(
    t.UnionEnum(
      ['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'],
      { default: undefined },
    ),
  ),
  translation: t.Optional(t.Boolean()),
})

export const AddTradingPermissionsSchema = t.Object({
  tradingPermissions: t.Optional(t.Array(TradingPermissionSchema)),
  documentSubmission: t.Optional(DocumentSubmissionSchema),
  accountId: t.Optional(t.String()),
  optionLevel: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const RemoveTradingPermissionsSchema = t.Object({
  tradingPermissions: t.Optional(t.Array(TradingPermissionSchema)),
  accountId: t.Optional(t.String()),
})

export const ChangeMarginTypeSchema = t.Object({
  documentSubmission: t.Optional(DocumentSubmissionSchema),
  accountId: t.Optional(t.String()),
  operation: t.Optional(t.String()),
  newMargin: t.Optional(t.String()),
})

export const AddCLPCapabilitySchema = t.Object({
  accountId: t.Optional(t.String()),
  documents: t.Optional(t.Array(DocumentSchema)),
})

export const AssetExperienceSchema = t.Object({
  assetClass: t.Optional(
    t.UnionEnum(
      [
        'BILL',
        'BOND',
        'CASH',
        'CFD',
        'COMB',
        'FOP',
        'FUND',
        'FUT',
        'OPT',
        'SSF',
        'STK',
        'WAR',
        'MRGN',
        'CLP',
      ],
      { default: undefined },
    ),
  ),
  yearsTrading: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  tradesPerYear: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  knowledgeLevel: t.Optional(
    t.UnionEnum(['Extensive', 'Good', 'Limited', 'None'], { default: undefined }),
  ),
})

export const SourceOfIncomeTypeSchema = t.Object({
  sourceType: t.Optional(
    t.UnionEnum(
      [
        'CONSULTING',
        'DISABILITY',
        'INHERITANCE',
        'INTEREST',
        'REALESTATE',
        'RENTAL',
        'SEVERANCE',
        'SPOUSE',
        'TRADINGANDINVESTMENTS',
        'PENSIONANDSOCIALSECURITY',
        'UNEMPLOYMENT',
        'OTHER',
      ],
      { default: undefined },
    ),
  ),
  percentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
})

export const SourceOfWealthTypeSchema = t.Object({
  sourceType: t.Optional(
    t.UnionEnum(
      [
        'SOW-IND-Allowance',
        'SOW-IND-Disability',
        'SOW-IND-Income',
        'SOW-IND-Inheritance',
        'SOW-IND-Interest',
        'SOW-IND-MarketProfit',
        'SOW-IND-Other',
        'SOW-IND-Pension',
        'SOW-IND-Property',
        'SOW-ORG-Business',
        'SOW-ORG-MarketTradingProfits',
        'SOW-ORG-Other',
        'SOW-ORG-OwnerEquity',
        'SOW-ORG-Property',
        'SOW-ORG-RetainedEarnings',
      ],
      { default: undefined },
    ),
  ),
  percentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  usedForFunds: t.Optional(t.Boolean()),
  description: t.Optional(t.String()),
})

export const SOIQuestionnaireSchema = t.Object({ details: t.Optional(t.String()) })

export const QuestionnaireTypeSchema = t.Object({
  formNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  detail: t.Optional(t.String()),
})

export const FinancialInformationSchema = t.Object({
  investmentExperience: t.Optional(t.Array(AssetExperienceSchema)),
  investmentObjectives: t.Optional(
    t.Array(
      t.UnionEnum(['Trading', 'Growth', 'Speculation', 'Hedging', 'Preservation', 'Income'], {
        default: undefined,
      }),
    ),
  ),
  additionalSourcesOfIncome: t.Optional(t.Array(SourceOfIncomeTypeSchema)),
  sourcesOfWealth: t.Optional(t.Array(SourceOfWealthTypeSchema)),
  soiQuestionnaire: t.Optional(SOIQuestionnaireSchema),
  questionnaires: t.Optional(t.Array(QuestionnaireTypeSchema)),
  netWorth: t.Optional(t.Number()),
  liquidNetWorth: t.Optional(t.Number()),
  annualNetIncome: t.Optional(t.Number()),
  totalAssets: t.Optional(t.Number()),
  sourceOfFunds: t.Optional(t.String()),
  translated: t.Optional(t.Boolean()),
})

export const ChangeFinancialInformationSchema = t.Object({
  accountId: t.Optional(t.String()),
  referenceUserName: t.Optional(t.String()),
  newFinancialInformation: t.Optional(FinancialInformationSchema),
})

export const ResetAbandonedAccountSchema = t.Object({ accountId: t.Optional(t.String()) })

export const UpdateEmailSchema = t.Object({
  email: t.Optional(t.String()),
  token: t.Optional(t.String()),
  access: t.Optional(t.Boolean()),
  externalId: t.Optional(t.String()),
  entityId: t.Optional(t.String()),
})

export const UpdatePasswordSchema = t.Object({
  encryptedPassword: t.Optional(t.String()),
  encryptedKeyName: t.Optional(t.String()),
  token: t.Optional(t.String()),
})

export const UpdateCredentialsSchema = t.Object({
  updateEmail: t.Optional(UpdateEmailSchema),
  updatePassword: t.Optional(UpdatePasswordSchema),
  accountId: t.Optional(t.String()),
  referenceUserName: t.Optional(t.String()),
})

export const RepresentativeDetailSchema = t.Object({
  representativeId: t.Optional(t.String()),
  percentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const UpdateAccountRepresentativesSchema = t.Object({
  representativeDetails: t.Optional(t.Array(RepresentativeDetailSchema)),
  accountId: t.Optional(t.String()),
})

export const CompleteLoginMessageSchema = t.Object({
  loginMessageIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  accountId: t.Optional(t.String()),
})

export const ReopenAccountSchema = t.Object({ accountId: t.Optional(t.String()) })

export const EnrollInSYEPSchema = t.Object({
  accountId: t.Optional(t.String()),
  documents: t.Optional(t.Array(DocumentSchema)),
})

export const LeaveSYEPSchema = t.Object({ accountId: t.Optional(t.String()) })

export const EnrollInDRIPSchema = t.Object({ accountId: t.Optional(t.String()) })

export const LeaveDRIPSchema = t.Object({ accountId: t.Optional(t.String()) })

export const TaxPayerDetailsSchema = t.Object({
  w8Ben: t.Optional(FormW8BENSchema),
  userName: t.Optional(t.String()),
})

export const UpdateW8BENSchema = t.Object(
  {
    taxPayerDetails: t.Optional(TaxPayerDetailsSchema),
    documents: t.Optional(t.Array(DocumentSchema)),
    inputLanguage: t.Optional(
      t.UnionEnum(
        ['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'],
        { default: undefined },
      ),
    ),
    translation: t.Optional(t.Boolean()),
    accountId: t.Optional(t.String()),
  },
  { description: 'Use UpdateTaxForm instead.', deprecated: true },
)

export const EnableAccountInBrokerageSchema = t.Object(
  { accountId: t.Optional(t.String()) },
  { deprecated: true },
)

export const DisableAccountInBrokerageSchema = t.Object(
  { accountId: t.Optional(t.String()) },
  { deprecated: true },
)

export const LinkDuplicateAccountSchema = t.Object(
  {
    accountId: t.Optional(t.String()),
    externalAccountId: t.Optional(t.String()),
    clientActiveTrading: t.Optional(t.Boolean()),
  },
  { deprecated: true },
)

export const DuplicateAccountSchema = t.Object({
  accountId: t.Optional(t.String()),
  numberOfDuplicates: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProcessDocumentsSchema = t.Object({
  documents: t.Optional(t.Array(DocumentSchema)),
  inputLanguage: t.Optional(
    t.UnionEnum(
      ['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'],
      { default: undefined },
    ),
  ),
  translation: t.Optional(t.Boolean()),
})

export const UpdateBCANSchema = t.Object({
  accountId: t.Optional(t.String()),
  bcan: t.Optional(t.String()),
  ceNumber: t.Optional(t.String()),
})

export const ProhibitedCountryQuestionnaireSchema = t.Object({
  prohibitedQuestionnaireDetails: t.Optional(t.Array(ProhibitedQuestionnaireDetailSchema)),
  accountId: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  entityId: t.Optional(t.String()),
})

export const UpdateWithholdingStatementSchema = t.Object({
  accountId: t.Optional(t.String()),
  fatcaCompliantType: t.Optional(
    t.UnionEnum(['FATCA_COMPLIANT', 'NON_CONSENTING_US_ACCOUNT', 'NON_COOPERATIVE_ACCOUNT'], {
      default: undefined,
    }),
  ),
  usIncomeTax: t.Optional(t.Boolean()),
  treatyCountry: t.Optional(t.String()),
  certW8Imy: t.Optional(t.Boolean()),
  effectiveDate: t.Optional(t.Date()),
})

export const QualifiedPurchaserDetailsSchema = t.Object({
  code: t.Optional(
    t.UnionEnum(['InvestmentCompanyAct', 'DiscretionaryBasis'], { default: undefined }),
  ),
  status: t.Optional(t.Boolean()),
})

export const QualifiedPurchaserSchema = t.Object({
  qualifiedPurchaserDetails: t.Optional(t.Array(QualifiedPurchaserDetailsSchema)),
  status: t.Optional(t.Boolean()),
})

export const EligibleContractParticipantDetailsSchema = t.Object({
  code: t.Optional(t.UnionEnum(['DiscretionaryBasis', 'HighRisk'], { default: undefined })),
  status: t.Optional(t.Boolean()),
})

export const EligibleContractParticipantSchema = t.Object({
  eligibleContractParticipantDetails: t.Optional(t.Array(EligibleContractParticipantDetailsSchema)),
  status: t.Optional(t.Boolean()),
})

export const AccreditedInvestorSchema = t.Object({
  qualifiedPurchaser: t.Optional(QualifiedPurchaserSchema),
  eligibleContractParticipant: t.Optional(EligibleContractParticipantSchema),
  signedBy: t.Optional(t.Array(t.String())),
  accountId: t.Optional(t.String()),
  status: t.Optional(t.Boolean()),
  signature: t.Optional(t.String()),
})

export const AssociatedIndividualSchema = t.Object({
  name: t.Optional(IndividualNameSchema),
  nativeName: t.Optional(IndividualNameSchema),
  birthName: t.Optional(IndividualNameSchema),
  motherMaidenName: t.Optional(IndividualNameSchema),
  dateOfBirth: t.Optional(
    t.String({
      example: '1990-08-14',
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
    }),
  ),
  countryOfBirth: t.Optional(t.String()),
  cityOfBirth: t.Optional(t.String()),
  gender: t.Optional(t.UnionEnum(['M', 'F', 'Male', 'Female'], { default: undefined })),
  maritalStatus: t.Optional(t.UnionEnum(['S', 'M', 'W', 'D', 'C'], { default: undefined })),
  numDependents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  residenceAddress: t.Optional(ResidenceAddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  email: t.Optional(t.String()),
  identification: t.Optional(IdentificationSchema),
  employmentType: t.Optional(t.String()),
  employmentDetails: t.Optional(EmploymentDetailsSchema),
  employeeTitle: t.Optional(t.String()),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  w9: t.Optional(FormW9Schema),
  w8Ben: t.Optional(FormW8BENSchema),
  crs: t.Optional(FormCRSSchema),
  prohibitedCountryQuestionnaire: t.Optional(ProhibitedCountryQuestionnaireListSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
  authorizedToSignOnBehalfOfOwner: t.Optional(t.Boolean()),
  authorizedTrader: t.Optional(t.Boolean()),
  usTaxResident: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
  primaryTrustee: t.Optional(t.Boolean()),
  ownerType: t.Optional(
    t.UnionEnum(['INDIVIDUAL', 'LEGAL_ENTITY', 'TRUST'], { default: undefined }),
  ),
  ownershipPercentage: t.Optional(t.Number()),
  titles: t.Optional(t.Array(TitleSchema)),
  authorizedPerson: t.Optional(t.Boolean()),
  referenceUsername: t.Optional(t.String()),
})

export const ChangeAccountHolderDetailSchema = t.Object({
  newAccountHolderDetails: t.Optional(t.Array(AssociatedIndividualSchema)),
  documents: t.Optional(DocumentSubmissionSchema),
  accountId: t.Optional(t.String()),
  referenceUserName: t.Optional(t.String()),
  inputLanguage: t.Optional(
    t.UnionEnum(
      ['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'],
      { default: undefined },
    ),
  ),
  translation: t.Optional(t.Boolean()),
})

export const UpdateUserAccessRightsSchema = t.Object({
  subAccounts: t.Optional(t.Array(t.String())),
  repId: t.Optional(t.String()),
  action: t.Optional(t.String()),
})

export const AddRelationshipSchema = t.Object({
  name: t.Optional(
    t.UnionEnum(
      [
        'Account_Holder',
        'Spouse',
        'Firstholder',
        'Secondholder',
        'Trader',
        'Secretary',
        'Treasurer',
        'Ceo',
        'Owner',
        'Trustee',
        'Beneficiary',
        'Grantor',
        'Director',
        'Principal',
        'Shareholder',
        'Partner',
        'Controlling_Officer',
        'Beneficialowner',
        'Signatory',
        'Comp_Officer',
        'Superv_Broker',
        'Pooled_User',
        'Financial_User',
        'Contingent',
        'Ira_Beneficiary',
        'Employee',
        'Non_Employee',
        'Fund_Admin',
        'Fund_Contact',
        'Firm_Admin',
        'Firm_Billing',
        'Firm_Clearing',
        'Firm_Sales',
        'Firm_Trading',
        'Firm_User',
        'Account_Admin',
        'Account_Billing',
        'Account_Clearing',
        'Account_Sales',
        'Account_Trading',
        'User_Individual',
        'Fund_Manager',
        'Investment_Advisor',
        'Shf_Investmanager',
        'Advisory_Principal',
        'Advisory_Signatory',
        'Associated_Fund',
        'Primary_Contributor',
        'Administrator',
        'Contact',
        'Lead_Compliance_Officer',
        'Compliance_Officer',
        'Other_Officer',
        'Apply_User',
        'Transfer_On_Death_Legator',
        'Tod_Primary_Beneficiary',
        'Tod_Contingent_Beneficiary',
        'Nominee',
        'Nominee_Guardian',
        'Ira_Decedent',
        'Authorized_Person',
        'Promoter',
        'Wholetime_Director',
        'Nominee_Owner',
        'Third_Party_Admin',
        'Compliance_Contact',
        'Trust_Controller',
        'Trust_Applicant',
        'Organization_Applicant',
        'Mm_Contact',
        'Reg_Rep',
        'Plan_Sponsor',
        'Plan_Sponsor_Officer',
        'Pension_Admin',
        'Pension_Admin_Contact',
        'Accountant',
        'Joint_Applicant',
        'Custodian_Employee',
        'Successor_Custodian',
        'Custodian',
        'Successor_Custodian_Employee',
        'Chief_Compliance_Officer',
        'Chief_Financial_Officer',
        'Trading_Officer',
        'Child',
        'Parent',
        'Sibling',
        'Estate',
        'As_Interest_May_Appear',
        'Ira_Present_Trust',
        'Other',
        'Life_Partner',
        'Common_Law_Partner',
        'Grandchild',
        'Charity',
        'Trust_Ira',
        'Successor_Holder',
        'Head_Of_Desk',
        'Cftc_Non_Applicant_Ocr_Contact',
        'Ocr_Account_Controller',
        'Cftc_Applicant_Ocr_Contact',
      ],
      { default: undefined },
    ),
  ),
  ownershipPercentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const OrganizationIdentificationSchema = t.Object({
  placeOfBusinessAddress: t.Optional(AddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  name: t.Optional(t.String()),
  businessDescription: t.Optional(t.String()),
  websiteAddress: t.Optional(t.String()),
  identification: t.Optional(t.String()),
  identificationCountry: t.Optional(t.String()),
  formationCountry: t.Optional(t.String()),
  formationState: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
})

export const RegulatoryDetailSchema = t.Object({
  code: t.Optional(
    t.UnionEnum(
      [
        'CRIMINAL',
        'AFFILIATION',
        'CFTCREGISTERED',
        'IBACCOUNTS',
        'REGULATORYCONTROL',
        'EmployeePubTrade',
        'ControlPubTraded',
        'BROKERDEALER',
        'EXCHANGEMEMBERSHIP',
        'STOCKCONTROL',
        'DISPUTE',
        'INVESTIGATION',
        'MEMBERSHIP',
        'AUSEXPOSURE',
        'CONTROLLER',
        'POLITICALMILITARYDIPLOMATIC',
        'FOREIGN_BANK',
        'BROKER_DEALER',
        'FUTURES_COMMISSION_MERCHANT',
        'MUTUAL_FUND',
        'FOREIGN_EXCHANGE',
        'MONEY_TRANSMITTER',
        'EMPLOYEE_BENEFIT_PLAN',
        'US_BANK',
        'US_SWAP_DEALER',
        'US_SWAP_PARTICIPANT',
        'US_INSURANCE_COMPANY',
        'NON_US_INSURANCE_COMPANY',
        'US_DEPT',
        'FINANCIAL_ADVISOR',
        'HIGH_RISK_CONTRIBUTION',
      ],
      { default: undefined },
    ),
  ),
  status: t.Optional(t.Boolean()),
  details: t.Optional(t.String()),
  detail: t.Optional(t.String()),
  externalIndividualId: t.Optional(t.String()),
})

export const SelfRegulatedMembershipTypeSchema = t.Object({
  exchanges: t.Optional(t.String()),
  organizations: t.Optional(t.String()),
})

export const AffiliationDetailsTypeSchema = t.Object({
  affiliationRelationship: t.Optional(
    t.UnionEnum(['Self', 'Spouse', 'Parent', 'Child', 'Other'], { default: undefined }),
  ),
  personName: t.Optional(t.String()),
  companyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  company: t.Optional(t.String()),
  companyMailingAddress: t.Optional(AddressSchema),
  companyPhone: t.Optional(t.String()),
  companyEmailAddress: t.Optional(t.String()),
  duplicateStmtRequired: t.Optional(t.Boolean()),
})

export const PublicCompanyInfoTypeSchema = t.Object({
  exchangeTradedOn: t.Optional(t.String()),
  quotedSymbol: t.Optional(t.String()),
})

export const ORGRegulatorTypeSchema = t.Object({
  regulatorName: t.Optional(t.String()),
  regulatorCountry: t.Optional(t.String()),
  regulatedInCapacity: t.Optional(t.String()),
  regulatorId: t.Optional(t.String()),
})

export const ORGRegulatoryInfoTypeSchema = t.Object({
  publicCompanyInfo: t.Optional(PublicCompanyInfoTypeSchema),
  orgRegulators: t.Optional(t.Array(ORGRegulatorTypeSchema)),
  regulated: t.Optional(t.Boolean()),
  public: t.Optional(t.Boolean()),
})

export const PoliticalMilitaryDiplomaticDetailsTypeSchema = t.Object({
  personName: t.Optional(t.String()),
  title: t.Optional(t.String()),
  organization: t.Optional(t.String()),
  country: t.Optional(t.String()),
})

export const RegulatoryInformationSchema = t.Object({
  regulatoryDetails: t.Optional(t.Array(RegulatoryDetailSchema)),
  regulatoryDetail: t.Optional(t.Array(RegulatoryDetailSchema)),
  selfRegulatedMembership: t.Optional(SelfRegulatedMembershipTypeSchema),
  affiliationDetails: t.Optional(AffiliationDetailsTypeSchema),
  financialOrgTypes: t.Optional(t.Array(t.String())),
  orgRegulatoryInfo: t.Optional(ORGRegulatoryInfoTypeSchema),
  ausExposureDetails: t.Optional(AUSExposureDetailsTypeSchema),
  controllerExchangeCode: t.Optional(t.String()),
  politicalMilitaryDiplomaticDetails: t.Optional(PoliticalMilitaryDiplomaticDetailsTypeSchema),
  translated: t.Optional(t.Boolean()),
})

export const AssociatedEntitiesSchema = t.Object({
  associatedIndividuals: t.Optional(t.Array(AssociatedIndividualSchema)),
  associatedEntities: t.Optional(t.Array(AssociatedEntitySchema)),
})

export const OrganizationSchema = t.Object({
  identification: t.Optional(OrganizationIdentificationSchema),
  regulatoryInformation: t.Optional(RegulatoryInformationSchema),
  associatedEntities: t.Optional(AssociatedEntitiesSchema),
})

export const AddEntitySchema = t.Object({
  addRelationships: t.Optional(t.Array(AddRelationshipSchema)),
  individual: t.Optional(IndividualSchema),
  legalEntity: t.Optional(LegalEntitySchema),
  organization: t.Optional(OrganizationSchema),
  documents: t.Optional(t.Array(DocumentSchema)),
})

export const DeleteRelationshipSchema = t.Object({
  name: t.Optional(
    t.UnionEnum(
      [
        'Account_Holder',
        'Spouse',
        'Firstholder',
        'Secondholder',
        'Trader',
        'Secretary',
        'Treasurer',
        'Ceo',
        'Owner',
        'Trustee',
        'Beneficiary',
        'Grantor',
        'Director',
        'Principal',
        'Shareholder',
        'Partner',
        'Controlling_Officer',
        'Beneficialowner',
        'Signatory',
        'Comp_Officer',
        'Superv_Broker',
        'Pooled_User',
        'Financial_User',
        'Contingent',
        'Ira_Beneficiary',
        'Employee',
        'Non_Employee',
        'Fund_Admin',
        'Fund_Contact',
        'Firm_Admin',
        'Firm_Billing',
        'Firm_Clearing',
        'Firm_Sales',
        'Firm_Trading',
        'Firm_User',
        'Account_Admin',
        'Account_Billing',
        'Account_Clearing',
        'Account_Sales',
        'Account_Trading',
        'User_Individual',
        'Fund_Manager',
        'Investment_Advisor',
        'Shf_Investmanager',
        'Advisory_Principal',
        'Advisory_Signatory',
        'Associated_Fund',
        'Primary_Contributor',
        'Administrator',
        'Contact',
        'Lead_Compliance_Officer',
        'Compliance_Officer',
        'Other_Officer',
        'Apply_User',
        'Transfer_On_Death_Legator',
        'Tod_Primary_Beneficiary',
        'Tod_Contingent_Beneficiary',
        'Nominee',
        'Nominee_Guardian',
        'Ira_Decedent',
        'Authorized_Person',
        'Promoter',
        'Wholetime_Director',
        'Nominee_Owner',
        'Third_Party_Admin',
        'Compliance_Contact',
        'Trust_Controller',
        'Trust_Applicant',
        'Organization_Applicant',
        'Mm_Contact',
        'Reg_Rep',
        'Plan_Sponsor',
        'Plan_Sponsor_Officer',
        'Pension_Admin',
        'Pension_Admin_Contact',
        'Accountant',
        'Joint_Applicant',
        'Custodian_Employee',
        'Successor_Custodian',
        'Custodian',
        'Successor_Custodian_Employee',
        'Chief_Compliance_Officer',
        'Chief_Financial_Officer',
        'Trading_Officer',
        'Child',
        'Parent',
        'Sibling',
        'Estate',
        'As_Interest_May_Appear',
        'Ira_Present_Trust',
        'Other',
        'Life_Partner',
        'Common_Law_Partner',
        'Grandchild',
        'Charity',
        'Trust_Ira',
        'Successor_Holder',
        'Head_Of_Desk',
        'Cftc_Non_Applicant_Ocr_Contact',
        'Ocr_Account_Controller',
        'Cftc_Applicant_Ocr_Contact',
      ],
      { default: undefined },
    ),
  ),
})

export const TrustIdentificationSchema = t.Object({
  address: t.Optional(AddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  typeOfTrust: t.Optional(
    t.UnionEnum(['IRREVOC', 'SMSF', 'REVOCABLE', 'TESTAMENTARY', 'RETIREMENT', 'ERISA', 'OTHER'], {
      default: undefined,
    }),
  ),
  purposeOfTrust: t.Optional(t.String()),
  dateFormed: t.Optional(t.Date()),
  formationCountry: t.Optional(t.String()),
  formationState: t.Optional(t.String()),
  registrationNumber: t.Optional(t.String()),
  registrationType: t.Optional(
    t.UnionEnum(['SSN', 'EIN', 'NonUS_NationalId'], { default: undefined }),
  ),
  registrationCountry: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
})

export const TrustSchema = t.Object({
  identification: t.Optional(TrustIdentificationSchema),
  regulatoryInformation: t.Optional(RegulatoryInformationSchema),
})

export const UpdateEntitySchema = t.Object({
  addRelationships: t.Optional(t.Array(AddRelationshipSchema)),
  deleteRelationships: t.Optional(t.Array(DeleteRelationshipSchema)),
  individual: t.Optional(IndividualSchema),
  legalEntity: t.Optional(LegalEntitySchema),
  trust: t.Optional(TrustSchema),
  organization: t.Optional(OrganizationSchema),
  documents: t.Optional(t.Array(DocumentSchema)),
  ibEntityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  externalId: t.Optional(t.String()),
})

export const DeleteEntitySchema = t.Object({
  ibEntityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  externalId: t.Optional(t.String()),
})

export const InformationChangeSchema = t.Object({
  addEntities: t.Optional(t.Array(AddEntitySchema)),
  updateEntities: t.Optional(t.Array(UpdateEntitySchema)),
  deleteEntities: t.Optional(t.Array(DeleteEntitySchema)),
  ibAccountId: t.Optional(t.String()),
})

export const PrimaryContributorTypeSchema = t.Object({
  firstName: t.Optional(t.String()),
  middleInitial: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  suffix: t.Optional(
    t.UnionEnum(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V'], { default: undefined }),
  ),
  employer: t.Optional(t.String()),
  occupation: t.Optional(t.String()),
  address: t.Optional(AddressSchema),
  sourceOfFunds: t.Optional(t.String()),
})

export const AdministratorTypeSchema = t.Object({
  firstName: t.Optional(t.String()),
  middleInitial: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  suffix: t.Optional(
    t.UnionEnum(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V'], { default: undefined }),
  ),
  address: t.Optional(AddressSchema),
})

export const AdministratorContactPersonTypeSchema = t.Object({
  firstName: t.Optional(t.String()),
  middleInitial: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  suffix: t.Optional(
    t.UnionEnum(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V'], { default: undefined }),
  ),
  phoneNumber: t.Optional(t.String()),
})

export const AccountSupportTypeSchema = t.Object({
  businessDescription: t.Optional(t.String()),
  primaryContributor: t.Optional(PrimaryContributorTypeSchema),
  administrator: t.Optional(AdministratorTypeSchema),
  administratorContactPerson: t.Optional(AdministratorContactPersonTypeSchema),
  ownersResideUS: t.Optional(t.Boolean()),
  solicitOwnersResideUS: t.Optional(t.Boolean()),
  acceptOwnersResideUS: t.Optional(t.Boolean()),
  type: t.Optional(
    t.UnionEnum(
      [
        'FINANCIALINSTITUTION',
        'PROPRIETARYTRADING',
        'FAMILYINVVEHICLE',
        'OPERATINGBUSINESS',
        'BROKERDEALER',
        'LICENSEDADVISOR',
      ],
      { default: undefined },
    ),
  ),
})

export const AccreditedInvestorInformationSchema = t.Object({
  q1: t.Optional(t.Boolean()),
  q2: t.Optional(t.Boolean()),
  q3: t.Optional(t.Boolean()),
  q4: t.Optional(t.Boolean()),
  q5: t.Optional(t.Boolean()),
})

export const ManagingOwnerSchema = t.Object({
  externalId: t.Optional(t.String()),
  is25PercentOwner: t.Optional(t.Boolean()),
})

export const RegulatedMembershipSchema = t.Object({
  organizationCode: t.Optional(t.String()),
  membershipId: t.Optional(t.String()),
})

export const FormW8BENESchema = t.Object({
  substantialUsOwnerExternalIds: t.Optional(t.Array(t.String())),
  name: t.Optional(t.String()),
  countryOfOrganization: t.Optional(t.String()),
  disregardedEntityName: t.Optional(t.String()),
  entityType: t.Optional(
    t.UnionEnum(
      [
        'CORPORATION',
        'DISREGARDED_ENTITY',
        'PARTNERSHIP',
        'SIMPLE_TRUST',
        'GRANTOR_TRUST',
        'COMPLEX_TRUST',
        'ESTATE',
        'GOVERNMENT',
        'CENTRAL_BANK_OF_ISSUE',
        'TAX_EXEMPT_ORGANIZATION',
        'PRIVATE_FOUNDATION',
      ],
      { default: undefined },
    ),
  ),
  fatcaStatus: t.Optional(
    t.UnionEnum(
      [
        'NONPARTICIPATING_FFI',
        'PARICIPATING_FFI',
        'REPORTING_MODEL_1_FFI',
        'REPORTING_MODEL_2_FFI',
        'REGISTERED_DEEMED_COMPLIANT_FFI',
        'SPONSORED_FFI',
        'CERTIFIED_DEEMED_COMPLIANT_NONREGISTERING_LOCAL_BANK',
        'CERTIFIED_DEEMED_COMPLIANT_FFI',
        'CERTIFIED_DEEMED_COMPLIANT_SPONSORED_VEHICLE',
        'CERTIFIED_DEEMED_COMPLIANT_LIMITED_LIFE_DEBT',
        'CERTIFIED_DEEMED_COMPLIANT_INVESTMENT_ADVISORS',
        'OWNER_DOCUMENTED_FFI',
        'RESTRICTED_DISTRIBUTOR',
        'NONREPORTING_IGA_FFI',
        'FOREIGN_GOVERNMENT',
        'INTERNATIONAL_ORGANIZATION',
        'EXEMPT_RETIREMENT_PLANS',
        'ENTITY_OWNED_BY_EXEMPT_BENEFICIAL_OWNERS',
        'TERRITORY_FINANCIAL_INSTITUTION',
        'NONFINANCIAL_GROUP',
        'EXCEPTED_NONFINANCIAL_STARTUP',
        'EXCEPTED_NONFINANCIAL_ENTITY',
        'AN_501_C_ORGANIZATION',
        'NONPROFIT_ORGANIZATION',
        'PUBLICLY_TRADED_NFFE',
        'EXCEPTED_TERRITORY_NFFE',
        'ACTIVE_NFFE',
        'PASSIVE_NFFE',
        'EXCEPTED_INTER_AFFILIATE_FFI',
        'DIRECT_REPORTING_NFFE',
        'SPONSORED_DIRECT_REPORTING_NFFE',
      ],
      { default: undefined },
    ),
  ),
  usTin: t.Optional(t.String()),
  giin: t.Optional(t.String()),
  foreignTin: t.Optional(t.String()),
  tinOrExplanationRequired: t.Optional(t.Boolean()),
  explanation: t.Optional(
    t.UnionEnum(['US_TIN', 'TIN_NOT_DISCLOSED', 'TIN_NOT_REQUIRED', 'TIN_NOT_ISSUED'], {
      default: undefined,
    }),
  ),
  referenceNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  submitDate: t.Optional(t.String()),
  box11Status: t.Optional(
    t.UnionEnum(
      [
        'LIMITED_BRANCH',
        'US_BRANCH',
        'PARTICIPATING_FFI',
        'REPORTING_MODEL_1_FFI',
        'REPORTING_MODEL_2_FFI',
      ],
      { default: undefined },
    ),
  ),
  part314A: t.Optional(t.Boolean()),
  part314ACountry: t.Optional(t.String()),
  part314B: t.Optional(
    t.UnionEnum(
      [
        'CompanyMeetsOwnershipAndBaseErosionTest',
        'TaxExemptPensionTrustOrPensionFund',
        'CompanyMeetsDerivativeBenefitsTest',
        'TaxExemptOrganization',
        'CompanyWithIncomeActiveBusiness',
        'PubliclyTradedCorporation',
        'FavorableDiscretionaryDetermination',
        'SubsidiaryOfAPubliclyTradedCorporation',
        'Government',
        'NoLobArticleInTreaty',
        'Other',
      ],
      { default: undefined },
    ),
  ),
  part314C: t.Optional(t.Boolean()),
  part416: t.Optional(t.String()),
  part417I: t.Optional(t.Boolean()),
  part417Ii: t.Optional(t.Boolean()),
  part518: t.Optional(t.Boolean()),
  part619: t.Optional(t.Boolean()),
  part720: t.Optional(t.String()),
  part721: t.Optional(t.Boolean()),
  part822: t.Optional(t.Boolean()),
  part923: t.Optional(t.Boolean()),
  part1024A: t.Optional(t.Boolean()),
  part1024B: t.Optional(t.Boolean()),
  part1024C: t.Optional(t.Boolean()),
  part1024D: t.Optional(t.Boolean()),
  part1125A: t.Optional(t.Boolean()),
  part1125B: t.Optional(t.Boolean()),
  part1125C: t.Optional(t.Boolean()),
  part1226: t.Optional(t.Boolean()),
  part1226Desc1: t.Optional(t.String()),
  part1226Desc2: t.Optional(t.String()),
  part1226Desc3: t.Optional(
    t.UnionEnum(
      [
        'CollectiveInvestmentVehicle',
        'ExemptBeneficialOwner-RetirementPlan',
        'FinancialInstitutionwithlocalClientBase',
        'InvestmentAdvisorsandManagers',
        'LocalBank',
        'SponsoredCloselyHeldInvestmentVehicle',
        'SponsoredInvestmentEntity',
        'TrusteeDocumentedTrust',
      ],
      { default: undefined },
    ),
  ),
  part1226Desc4: t.Optional(t.String()),
  part1327: t.Optional(t.Boolean()),
  part1428A: t.Optional(t.Boolean()),
  part1428B: t.Optional(t.Boolean()),
  part1529A: t.Optional(t.Boolean()),
  part1529B: t.Optional(t.Boolean()),
  part1529C: t.Optional(t.Boolean()),
  part1529D: t.Optional(t.Boolean()),
  part1529E: t.Optional(t.Boolean()),
  part1529F: t.Optional(t.Boolean()),
  part1630: t.Optional(t.Boolean()),
  part1731: t.Optional(t.Boolean()),
  part1832: t.Optional(t.Boolean()),
  part1933: t.Optional(t.Boolean()),
  part2034: t.Optional(t.Boolean()),
  part2135: t.Optional(t.Boolean()),
  part2135Date: t.Optional(t.String()),
  part2236: t.Optional(t.Boolean()),
  part2337A: t.Optional(t.Boolean()),
  part2337ADesc: t.Optional(t.String()),
  part2337B: t.Optional(t.Boolean()),
  part2337BDesc1: t.Optional(t.String()),
  part2337BDesc2: t.Optional(t.String()),
  part2438: t.Optional(t.Boolean()),
  part2539: t.Optional(t.Boolean()),
  part2640A: t.Optional(t.Boolean()),
  part2640B: t.Optional(t.Boolean()),
  part2640C: t.Optional(t.Boolean()),
  part2741: t.Optional(t.Boolean()),
  part2842: t.Optional(t.String()),
  part2843: t.Optional(t.Boolean()),
  cert: t.Optional(t.Boolean()),
  signatureType: t.Optional(t.UnionEnum(['Electronic', 'Physical'], { default: undefined })),
  blankForm: t.Optional(t.Boolean()),
  taxFormFile: t.Optional(t.String()),
  proprietaryFormNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  electronicFormat: t.Optional(t.Boolean()),
})

export const FormW8IMYSchema = t.Object({
  name: t.Optional(t.String()),
  countryOfIncorporation: t.Optional(t.String()),
  disregardedEntityName: t.Optional(t.String()),
  entityType: t.Optional(
    t.UnionEnum(
      [
        'QUALIFIED_INTERMEDIARY',
        'NONQUALIFIED_INTERMEDIARY',
        'TERRITORY_FINANCIAL',
        'US_BRANCH',
        'WITHHOLDING_FOREIGN_PARTNERSHIP',
        'WITHHOLDING_FOREIGN_TRUST',
        'NONWITHHOLDING_FOREIGN_PARTNERSHIP',
        'NONWITHHOLDING_FOREIGN_SIMPLE_TRUST',
        'NONWITHHOLDING_FOREIGN_GRANTOR_TRUST',
      ],
      { default: undefined },
    ),
  ),
  fatcaStatus: t.Optional(
    t.UnionEnum(
      [
        'NONPARTICIPATING_FFI',
        'PARTICIPATING_FFI',
        'REPORTING_MODEL1_FFI',
        'REPORTING_MODEL2_FFI',
        'REGISTERED_DEEMED_COMPLAINT',
        'TERRITORY_FINANCIAL_INSTITUTION',
        'SPONSORED_FFI',
        'CERTIFIED_DEEMED_COMPLAINT_FFI',
        'CERTIFIED_DEEMED_COMPLAINT_SPONSORED',
        'CERTIFIED_DEEMED_COMPLAINT_LIMITED_LIFE_DEBT',
        'OWNER_DOCUMENTED_FFI',
        'RESTRICTED_DISTRIBUTOR',
        'FOREIGN_CENTRAL_BANK_ISSUE',
        'NONREPORTING_IGA_FFO',
        'EXEMPT_RETIREMENT_PLAN',
        'EXCEPTED_NONFINANCIAL_GROUP_ENTITY',
        'EXCEPTED_NONFINANCIAL_STARTUP_COMPANY',
        'EXCEPTED_NONFINANCIAL_ENTITY_IN_LIQUIDATION',
        'PUBLICLY_TRADED_NFFE',
        'EXCEPTED_TERRITORY_NFFE',
        'ACTIVE_NFFE',
        'PASSIVE_NFFE',
        'DIRECT_REPORTING_NFFE',
        'SPONSORED_DIRECT_REPORTING_NFFE',
      ],
      { default: undefined },
    ),
  ),
  usTin: t.Optional(t.String()),
  usTinType: t.Optional(
    t.UnionEnum(['QI-EIN', 'WP-EIN', 'WT-EIN', 'EIN', 'SSN', 'ITIN'], { default: undefined }),
  ),
  giin: t.Optional(t.String()),
  referenceNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  box11Status: t.Optional(
    t.UnionEnum(
      [
        'LIMITED_BRANCH',
        'US_BRANCH',
        'PARTICIPATING_FFI',
        'REPORTING_MODEL_1_FFI',
        'REPORTING_MODEL_2_FFI',
      ],
      { default: undefined },
    ),
  ),
  part314A: t.Optional(t.Boolean()),
  part314B: t.Optional(t.Boolean()),
  part314C: t.Optional(t.Boolean()),
  part314CDesc: t.Optional(t.String()),
  part314D: t.Optional(t.Boolean()),
  part314DDesc: t.Optional(t.String()),
  part314E: t.Optional(t.Boolean()),
  part314EDesc: t.Optional(t.String()),
  part314EI: t.Optional(t.Boolean()),
  part314EIi: t.Optional(t.Boolean()),
  part415A: t.Optional(t.Boolean()),
  part415B: t.Optional(t.Boolean()),
  part415C: t.Optional(t.Boolean()),
  part415D: t.Optional(t.Boolean()),
  part516A: t.Optional(t.Boolean()),
  part516B: t.Optional(t.Boolean()),
  part516C: t.Optional(t.Boolean()),
  part617A: t.Optional(t.Boolean()),
  part617B: t.Optional(t.Boolean()),
  part617C: t.Optional(t.Boolean()),
  part718: t.Optional(t.Boolean()),
  part819: t.Optional(t.Boolean()),
  part920: t.Optional(t.Boolean()),
  part1021: t.Optional(t.String()),
  part1021A: t.Optional(t.String()),
  part1021B: t.Optional(t.Boolean()),
  part1021C: t.Optional(t.Boolean()),
  part1122A: t.Optional(t.Boolean()),
  part1122B: t.Optional(t.Boolean()),
  part1122C: t.Optional(t.Boolean()),
  part1223: t.Optional(t.Boolean()),
  part1324: t.Optional(t.Boolean()),
  part1425A: t.Optional(t.String()),
  part1425B: t.Optional(t.Boolean()),
  part1526: t.Optional(t.Boolean()),
  part1627A: t.Optional(t.Boolean()),
  part1627B: t.Optional(t.Boolean()),
  part1627C: t.Optional(t.Boolean()),
  part1728: t.Optional(t.Boolean()),
  part1829: t.Optional(t.Boolean()),
  part1829Desc1: t.Optional(t.String()),
  part1829Desc2: t.Optional(t.String()),
  part1829Desc3: t.Optional(t.String()),
  part1930A: t.Optional(t.Boolean()),
  part1930B: t.Optional(t.Boolean()),
  part1930C: t.Optional(t.Boolean()),
  part1930D: t.Optional(t.Boolean()),
  part1930E: t.Optional(t.Boolean()),
  part1930F: t.Optional(t.Boolean()),
  part2031: t.Optional(t.Boolean()),
  part2132: t.Optional(t.Boolean()),
  part2132Desc: t.Optional(t.String()),
  part2233: t.Optional(t.Boolean()),
  part2233Desc: t.Optional(t.String()),
  part2334A: t.Optional(t.Boolean()),
  part2334ADesc: t.Optional(t.String()),
  part2334B: t.Optional(t.Boolean()),
  part2334BDesc: t.Optional(t.String()),
  part2435: t.Optional(t.Boolean()),
  part2536: t.Optional(t.Boolean()),
  part2637: t.Optional(t.Boolean()),
  part2738: t.Optional(t.String()),
  part2739: t.Optional(t.Boolean()),
  cert: t.Optional(t.Boolean()),
})

export const WithholdingStatementTypeSchema = t.Object({
  accountId: t.Optional(t.String()),
  fatcaCompliantType: t.Optional(
    t.UnionEnum(['FATCA_COMPLIANT', 'NON_CONSENTING_US_ACCOUNT', 'NON_COOPERATIVE_ACCOUNT'], {
      default: undefined,
    }),
  ),
  usBackupWithholding: t.Optional(t.Boolean()),
  treatyCountry: t.Optional(t.String()),
  corporation: t.Optional(t.Boolean()),
  flowThrough: t.Optional(t.Boolean()),
  effectiveDate: t.Optional(t.Date()),
  dividendRate: t.Optional(t.Number({ format: 'float' })),
  interestRate: t.Optional(t.Number({ format: 'float' })),
  usOtherRate: t.Optional(t.Number({ format: 'float' })),
  eciRate: t.Optional(t.Number({ format: 'float' })),
})

export const OrganizationApplicantSchema = t.Object({
  identifications: t.Optional(t.Array(OrganizationIdentificationSchema)),
  accountSupport: t.Optional(AccountSupportTypeSchema),
  financialInformation: t.Optional(t.Array(FinancialInformationSchema)),
  accreditedInvestorInformation: t.Optional(AccreditedInvestorInformationSchema),
  regulatoryInformation: t.Optional(t.Array(RegulatoryInformationSchema)),
  managingOwner: t.Optional(ManagingOwnerSchema),
  associatedEntities: t.Optional(AssociatedEntitiesSchema),
  regulatedMemberships: t.Optional(t.Array(RegulatedMembershipSchema)),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  w8BenE: t.Optional(FormW8BENESchema),
  w8IMY: t.Optional(FormW8IMYSchema),
  withholdingStatement: t.Optional(WithholdingStatementTypeSchema),
  typeOfTrading: t.Optional(t.UnionEnum(['FIRM', 'CUSTOMER'], { default: undefined })),
  type: t.Optional(
    t.UnionEnum(['LLC', 'CORPORATION', 'PARTNERSHIP', 'UNINCORPORATED BUSINESS'], {
      default: undefined,
    }),
  ),
  orgUsSubsidiary: t.Optional(t.Boolean()),
  qualifiedIntermediary: t.Optional(t.Boolean()),
  assumedPrimaryReporting: t.Optional(t.Boolean()),
  acceptedPrimaryWithholding: t.Optional(t.Boolean()),
  usTaxPurposeType: t.Optional(t.UnionEnum(['C', 'P', 'E'], { default: undefined })),
  propAccount: t.Optional(
    t.Boolean({ description: 'Indicates if an org is a PAB (Prop Account) account or not.' }),
  ),
  lei: t.Optional(t.String()),
  noLeiConfirmation: t.Optional(t.Boolean()),
})

export const IndividualTaxInformationSchema = t.Object({
  w9: t.Optional(FormW9Schema),
  w8Ben: t.Optional(FormW8BENSchema),
  crs: t.Optional(FormCRSSchema),
  w8BenE: t.Optional(FormW8BENESchema),
})

export const IndividualApplicantSchema = t.Object({
  accountHolderDetails: t.Optional(t.Array(AssociatedIndividualSchema)),
  associatedIndividual: t.Optional(AssociatedIndividualSchema),
  financialInformation: t.Optional(t.Array(FinancialInformationSchema)),
  regulatoryInformation: t.Optional(t.Array(RegulatoryInformationSchema)),
  regulatedMemberships: t.Optional(t.Array(RegulatedMembershipSchema)),
  accreditedInvestorInformation: t.Optional(AccreditedInvestorInformationSchema),
  taxInformation: t.Optional(IndividualTaxInformationSchema),
  withholdingStatement: t.Optional(WithholdingStatementTypeSchema),
})

export const JointApplicantSchema = t.Object({
  firstHolderDetails: t.Optional(t.Array(AssociatedIndividualSchema)),
  secondHolderDetails: t.Optional(t.Array(AssociatedIndividualSchema)),
  financialInformation: t.Optional(t.Array(FinancialInformationSchema)),
  regulatoryInformation: t.Optional(t.Array(RegulatoryInformationSchema)),
  regulatedMemberships: t.Optional(t.Array(RegulatedMembershipSchema)),
  accreditedInvestorInformation: t.Optional(AccreditedInvestorInformationSchema),
  taxInformation: t.Optional(IndividualTaxInformationSchema),
  withholdingStatement: t.Optional(WithholdingStatementTypeSchema),
  type: t.Optional(
    t.UnionEnum(['community', 'joint_tenants', 'tenants_common', 'tbe', 'au_joint_account'], {
      default: undefined,
    }),
  ),
})

export const TrusteeIndividualSchema = t.Object({
  name: t.Optional(IndividualNameSchema),
  nativeName: t.Optional(IndividualNameSchema),
  birthName: t.Optional(IndividualNameSchema),
  motherMaidenName: t.Optional(IndividualNameSchema),
  dateOfBirth: t.Optional(
    t.String({
      example: '1990-08-14',
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
    }),
  ),
  countryOfBirth: t.Optional(t.String()),
  cityOfBirth: t.Optional(t.String()),
  gender: t.Optional(t.UnionEnum(['M', 'F', 'Male', 'Female'], { default: undefined })),
  maritalStatus: t.Optional(t.UnionEnum(['S', 'M', 'W', 'D', 'C'], { default: undefined })),
  numDependents: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  residenceAddress: t.Optional(ResidenceAddressSchema),
  mailingAddress: t.Optional(AddressSchema),
  phones: t.Optional(t.Array(PhoneInfoSchema)),
  email: t.Optional(t.String()),
  identification: t.Optional(IdentificationSchema),
  employmentType: t.Optional(t.String()),
  employmentDetails: t.Optional(EmploymentDetailsSchema),
  employeeTitle: t.Optional(t.String()),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  w9: t.Optional(FormW9Schema),
  w8Ben: t.Optional(FormW8BENSchema),
  crs: t.Optional(FormCRSSchema),
  prohibitedCountryQuestionnaire: t.Optional(ProhibitedCountryQuestionnaireListSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  userId: t.Optional(t.String()),
  sameMailAddress: t.Optional(t.Boolean()),
  authorizedToSignOnBehalfOfOwner: t.Optional(t.Boolean()),
  authorizedTrader: t.Optional(t.Boolean()),
  usTaxResident: t.Optional(t.Boolean()),
  translated: t.Optional(t.Boolean()),
  primaryTrustee: t.Optional(t.Boolean()),
  nfaRegistered: t.Optional(t.Boolean()),
  nfaRegistrationNumber: t.Optional(t.String()),
})

export const TrusteeEntityTypeSchema = t.Object({
  legalEntity: t.Optional(LegalEntitySchema),
  employees: t.Optional(t.Array(IndividualSchema)),
})

export const TrusteesTypeSchema = t.Object({
  individuals: t.Optional(t.Array(TrusteeIndividualSchema)),
  entities: t.Optional(t.Array(TrusteeEntityTypeSchema)),
})

export const AssociationTypeEntitiesSchema = t.Object({
  individual: t.Optional(t.Array(AssociatedIndividualSchema)),
  legalEntity: t.Optional(t.Array(LegalEntitySchema)),
})

export const TrustApplicantSchema = t.Object({
  identification: t.Optional(t.Array(TrustIdentificationSchema)),
  financialInformation: t.Optional(t.Array(FinancialInformationSchema)),
  regulatoryInformation: t.Optional(t.Array(RegulatoryInformationSchema)),
  regulatedMemberships: t.Optional(t.Array(RegulatedMembershipSchema)),
  accreditedInvestorInformation: t.Optional(AccreditedInvestorInformationSchema),
  trustees: t.Optional(TrusteesTypeSchema),
  beneficiaries: t.Optional(AssociationTypeEntitiesSchema),
  grantors: t.Optional(AssociationTypeEntitiesSchema),
  taxResidencies: t.Optional(t.Array(TaxResidencySchema)),
  w8BenE: t.Optional(FormW8BENESchema),
  w8IMY: t.Optional(FormW8IMYSchema),
  withholdingStatement: t.Optional(WithholdingStatementTypeSchema),
  thirdPartyManagement: t.Optional(t.Boolean()),
  trustType: t.Optional(
    t.UnionEnum(['COMPLEX_TRUST', 'SINGLE_TRUST', 'GRANTOR_TRUST', 'US_TAXABLE_TRUST'], {
      default: undefined,
    }),
  ),
})

export const CustomerSchema = t.Object({
  organization: t.Optional(OrganizationApplicantSchema),
  accountHolder: t.Optional(IndividualApplicantSchema),
  jointHolders: t.Optional(JointApplicantSchema),
  trust: t.Optional(TrustApplicantSchema),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  transferUsMicroCapStock: t.Optional(t.Boolean()),
  type: t.Optional(
    t.UnionEnum(['INDIVIDUAL', 'JOINT', 'TRUST', 'UGMA', 'UTMA', 'ORG', 'IRA'], {
      default: undefined,
    }),
  ),
  prefix: t.Optional(t.String()),
  userName: t.Optional(t.String()),
  userNameAlias: t.Optional(t.String()),
  userNameSource: t.Optional(t.String()),
  email: t.Optional(t.String()),
  mdStatusNonPro: t.Optional(t.Boolean()),
  preferredPrimaryLanguage: t.Optional(t.String()),
  preferredSecondaryLanguage: t.Optional(t.String()),
  legalResidenceCountry: t.Optional(t.String()),
  taxTreatyCountry: t.Optional(t.String()),
  meetAmlStandard: t.Optional(t.String()),
  meetsAmlStandard: t.Optional(t.String()),
  directTradingAccess: t.Optional(t.Boolean()),
  originCountry: t.Optional(t.String()),
  terminationAge: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  governingState: t.Optional(t.String()),
  optForDebitCard: t.Optional(t.Boolean()),
  roboFaClient: t.Optional(t.Boolean()),
  independentAccount: t.Optional(t.Boolean()),
  paperAccount: t.Optional(t.Boolean()),
})

export const UserPrivilegeSchema = t.Object({
  externalAccountId: t.Optional(t.String()),
  privilege: t.Optional(t.UnionEnum(['OWNER', 'TRADER', 'CUSTOM', 'NONE'], { default: undefined })),
})

export const UserSchema = t.Object({
  userPrivileges: t.Optional(t.Array(UserPrivilegeSchema)),
  mdServices: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  id: t.Optional(t.String()),
  externalUserId: t.Optional(t.String()),
  externalIndividualId: t.Optional(t.String()),
  encryptedPassword: t.Optional(t.String()),
  encryptedKeyName: t.Optional(t.String()),
  prefix: t.Optional(t.String()),
})

export const AddAdditionalAccountSchema = t.Object({
  customer: t.Optional(CustomerSchema),
  account: t.Optional(AccountSchema),
  documents: t.Optional(t.Array(DocumentSchema)),
  users: t.Optional(t.Array(UserSchema)),
  accountId: t.Optional(t.String()),
})

export const AllocateVANSchema = t.Object({
  accountId: t.Optional(t.String()),
  currency: t.Optional(
    t.UnionEnum(
      [
        'USD',
        'EUR',
        'GBP',
        'CAD',
        'JPY',
        'HKD',
        'AUD',
        'CHF',
        'MXN',
        'SEK',
        'NZD',
        'HUF',
        'CZK',
        'CNH',
        'DKK',
        'RUB',
        'ILS',
        'NOK',
        'SGD',
        'PLN',
        'ZAR',
        'AED',
        'KRW',
        'SAR',
        'TRY',
        'RON',
        'BGN',
      ],
      { default: undefined },
    ),
  ),
  countryCode: t.Optional(t.String()),
})

export const CreateUserSchema = t.Object({
  accountId: t.Optional(t.String()),
  prefix: t.Optional(t.String()),
  userName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  authorizedTrader: t.Optional(t.Boolean()),
})

export const UpdateTaxFormSchema = t.Object({
  localTaxForms: t.Optional(t.Array(LocalTaxFormSchema)),
  w8Ben: t.Optional(FormW8BENSchema),
  w8BenE: t.Optional(FormW8BENESchema),
  w9: t.Optional(FormW9Schema),
  translation: t.Optional(t.Boolean()),
  inputLanguage: t.Optional(
    t.UnionEnum(
      ['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'],
      { default: undefined },
    ),
  ),
  accountId: t.Optional(t.String()),
  documents: t.Optional(t.Array(DocumentSchema)),
  entityId: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
})

export const AnswerDetailSchema = t.Object({
  name: t.Optional(t.String()),
  detail: t.Optional(t.String()),
})

export const AnswerSchema = t.Object({
  answerDetail: t.Optional(t.Array(AnswerDetailSchema)),
  detail: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  questionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const QuestionnaireSchema = t.Object({
  answers: t.Optional(t.Array(AnswerSchema)),
  formNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const QuestionnairesWithAccountSchema = t.Object({
  questionnaire: t.Optional(t.Array(QuestionnaireSchema)),
  accountId: t.Optional(t.String()),
})

export const DetailsSchema = t.Object({
  question: t.Optional(t.String()),
  answer: t.Optional(t.String()),
})

export const SecurityQuestionsSchema = t.Object({
  details: t.Optional(t.Array(DetailsSchema)),
  referenceUserName: t.Optional(t.String()),
  inputLanguage: t.Optional(
    t.UnionEnum(
      ['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'],
      { default: undefined },
    ),
  ),
})

export const ApplyFeeTemplateSchema = t.Object({
  accountId: t.Optional(t.String()),
  templateName: t.Optional(t.String()),
})

export const ServiceSchema = t.Object({
  value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  action: t.Optional(t.UnionEnum(['ADD', 'REMOVE'], { default: undefined })),
})

export const ManageMarketDataSubscriptionsSchema = t.Object({
  service: t.Optional(t.Array(ServiceSchema)),
  referenceUserName: t.Optional(t.String()),
})

export const TaskSchema = t.Object({
  formNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(t.Boolean()),
})

export const QuizQuestionnairesSchema = t.Object({
  questionnaire: t.Optional(t.Array(QuestionnaireSchema)),
  accountId: t.Optional(t.String()),
  task: t.Optional(t.Array(TaskSchema)),
})

export const AccountManagementRequestsSchema = t.Object({
  updateExternalId: t.Optional(UpdateExternalIdSchema),
  updatePropertyProfile: t.Optional(UpdatePropertyProfileSchema),
  updateAccountAlias: t.Optional(UpdateAccountAliasSchema),
  changeBaseCurrency: t.Optional(ChangeBaseCurrencySchema),
  abandonAccount: t.Optional(AbandonAccountSchema),
  addNewUser: t.Optional(AddNewUserSchema),
  addLevFxCapability: t.Optional(AddLEVFXCapabilitySchema),
  addMiFirData: t.Optional(AddMiFIRDataSchema),
  addTradingPermissions: t.Optional(AddTradingPermissionsSchema),
  removeTradingPermissions: t.Optional(RemoveTradingPermissionsSchema),
  changeMarginType: t.Optional(ChangeMarginTypeSchema),
  addCLPCapability: t.Optional(AddCLPCapabilitySchema),
  changeFinancialInformation: t.Optional(ChangeFinancialInformationSchema),
  resetAbandonedAccount: t.Optional(ResetAbandonedAccountSchema),
  updateCredentials: t.Optional(t.Array(UpdateCredentialsSchema)),
  updateAccountRepresentatives: t.Optional(UpdateAccountRepresentativesSchema),
  completeLoginMessage: t.Optional(CompleteLoginMessageSchema),
  reopenAccount: t.Optional(ReopenAccountSchema),
  enrollInSyep: t.Optional(EnrollInSYEPSchema),
  leaveSyep: t.Optional(LeaveSYEPSchema),
  enrollInDrip: t.Optional(EnrollInDRIPSchema),
  leaveDrip: t.Optional(LeaveDRIPSchema),
  updateW8Ben: t.Optional(UpdateW8BENSchema),
  enableAccountInBrokerage: t.Optional(EnableAccountInBrokerageSchema),
  disableAccountInBrokerage: t.Optional(DisableAccountInBrokerageSchema),
  linkDuplicateAccount: t.Optional(LinkDuplicateAccountSchema),
  duplicateAccount: t.Optional(DuplicateAccountSchema),
  documentSubmission: t.Optional(DocumentSubmissionSchema),
  processDocuments: t.Optional(ProcessDocumentsSchema),
  updateBcan: t.Optional(UpdateBCANSchema),
  prohibitedCountryQuestionnaire: t.Optional(ProhibitedCountryQuestionnaireSchema),
  updateWithholdingStatement: t.Optional(UpdateWithholdingStatementSchema),
  accreditedInvestor: t.Optional(AccreditedInvestorSchema),
  changeAccountHolderDetail: t.Optional(ChangeAccountHolderDetailSchema),
  updateUserAccessRights: t.Optional(UpdateUserAccessRightsSchema),
  informationChange: t.Optional(InformationChangeSchema),
  addAdditionalAccount: t.Optional(AddAdditionalAccountSchema),
  accountConfiguration: t.Optional(AccountConfigurationSchema),
  allocateVan: t.Optional(AllocateVANSchema),
  createUser: t.Optional(CreateUserSchema),
  updateTaxForm: t.Optional(UpdateTaxFormSchema),
  questionnaires: t.Optional(QuestionnairesWithAccountSchema),
  securityQuestions: t.Optional(SecurityQuestionsSchema),
  applyFeeTemplate: t.Optional(ApplyFeeTemplateSchema),
  accountClose: t.Optional(AccountCloseSchema),
  manageMarketDataSubscriptions: t.Optional(t.Array(ManageMarketDataSubscriptionsSchema)),
  quizQuestionnaires: t.Optional(QuizQuestionnairesSchema),
})

export const AccountManagementRequestsPayloadSchema = t.Object({
  accountManagementRequests: t.Optional(AccountManagementRequestsSchema),
})

export const AccountRestrictionsResponseSchema = t.Object(
  {
    status: t.String({ example: 'ok', description: 'Always `ok` on success.' }),
    accountId: t.String({ example: 'U1000000', description: 'Echoed from the request.' }),
    restrictionIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Restriction IDs for the account. Empty array when none.',
      }),
      { description: 'Restriction IDs for the account. Empty array when none.' },
    ),
  },
  { description: 'Response body for GET /external/restridsforacct' },
)

export const AccountStatusResponseSchema = t.Object({
  dateOpened: t.Optional(t.Date()),
  dateStarted: t.Optional(t.Date()),
  dateClosed: t.Optional(t.Date()),
  accountId: t.Optional(t.String()),
  status: t.Optional(t.String()),
  description: t.Optional(t.String()),
  masterAccountId: t.Optional(t.String()),
  adminAccountId: t.Optional(t.String()),
  state: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const AccountStatusBulkResponseSchema = t.Object({
  accounts: t.Optional(t.Array(AccountStatusResponseSchema)),
  offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AccountStatusRequestSchema = t.Object({
  startDate: t.Date(),
  endDate: t.Date(),
  offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
  status: t.Optional(
    t.UnionEnum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'], {
      default: undefined,
    }),
  ),
})

export const AchInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    bankInstructionCode: t.UnionEnum(['CAACH', 'USACH'], {
      example: 'USACH',
      description: 'Code identifying the type of bank instruction.',
      default: undefined,
    }),
    achType: t.UnionEnum(['DEBIT', 'CREDIT', 'DEBIT_CREDIT'], {
      example: 'DEBIT_CREDIT',
      description: 'ACH authorization type (DEBIT, CREDIT, or DEBIT_CREDIT).',
      default: undefined,
    }),
    bankInstructionName: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'TestInstr',
      description: 'Name identifying the saved bank instruction / destination.',
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U223454',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    clientAccountInfo: t.Object(
      {
        bankRoutingNumber: t.String({
          minLength: 1,
          maxLength: 24,
          example: '202012983',
          description: 'Bank routing number.',
        }),
        bankAccountNumber: t.String({
          minLength: 1,
          maxLength: 32,
          example: '101267576983',
          description: 'Bank account number.',
        }),
        bankName: t.String({
          minLength: 1,
          maxLength: 100,
          example: 'JPM Chase',
          description: 'Name of the bank.',
        }),
        bankAccountTypeCode: t.UnionEnum(['0', '1', '2'], {
          example: 1,
          description:
            'Type of bank account: 1 = Checking, 2 = Savings. If unspecified, defaults to Checking.',
          default: undefined,
        }),
      },
      {
        minProperties: 4,
        maxProperties: 4,
        description: 'External bank account details for the ACH instruction.',
      },
    ),
  },
  {
    minProperties: 7,
    maxProperties: 7,
    description:
      'Request to create an ACH bank instruction linking an external US or Canada bank account.',
  },
)

export const AmRequestStatusResponseSchema = t.Object({
  requestId: t.Optional(t.String()),
  requestType: t.Optional(t.String()),
  status: t.Optional(t.String()),
  message: t.Optional(t.String()),
  acctId: t.Optional(t.String()),
})

export const AnswerResponseSchema = t.Object({
  answerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  answer: t.Optional(t.String()),
  dependentQuestionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dependentAnswerId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  multiAnswerDetail: t.Optional(t.Array(t.String())),
})

export const QuestionnairesSchema = t.Object({
  questionnaire: t.Optional(t.Array(QuestionnaireSchema)),
})

export const ApplicationSchema = t.Object({
  customer: t.Optional(CustomerSchema),
  accounts: t.Optional(t.Array(AccountSchema)),
  users: t.Optional(t.Array(UserSchema)),
  documents: t.Optional(t.Array(DocumentSchema)),
  additionalAccounts: t.Optional(t.Array(AddAdditionalAccountSchema)),
  masterAccountId: t.Optional(t.String()),
  id: t.Optional(t.String()),
  inputLanguage: t.Optional(
    t.UnionEnum(
      ['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'],
      { default: undefined },
    ),
  ),
  translation: t.Optional(t.Boolean()),
  paperAccount: t.Optional(t.Boolean()),
  questionnaires: t.Optional(QuestionnairesSchema),
})

export const ApplicationPayloadSchema = t.Object({ application: t.Optional(ApplicationSchema) })

export const ArrayNodeSchema = t.Object({})

export const OpenBankingInstructionResultDetailsSchema = t.Object({
  bankInstructionName: t.Optional(t.String({ example: 'Starling(1111)' })),
  type: t.Optional(t.String({ example: 'DEBIT' })),
  currency: t.Optional(t.String({ example: 'EUR' })),
  bankRoutingNumber: t.Optional(t.String({ example: 'MONGBFDFXXX' })),
  bankAccountNumber: t.Optional(t.String({ example: '*****1111' })),
  serviceProvider: t.Optional(t.Literal('PLAID', { example: 'PLAID' })),
  providerResponse: t.Optional(
    t.Object(
      {
        hostedlinkUrl: t.Optional(
          t.String({ example: 'https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss' }),
        ),
        linkToken: t.Optional(
          t.String({ example: 'link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff' }),
        ),
      },
      {
        description:
          'Provider-specific data. For PLAID, populated with hostedlinkUrl/linkToken only while account linkage is pending; absent once the account is linked.',
      },
    ),
  ),
})

export const WithdrawalInstructionResultDetailsSchema = t.Object({
  bankInstructionName: t.Optional(t.String({ example: 'Starling - LVP' })),
  type: t.Optional(t.String({ example: 'CREDIT' })),
  currency: t.Optional(t.String({ example: 'GBP' })),
  bankRoutingNumber: t.Optional(t.String({ example: 'MONZGB2LXXX' })),
  bankAccountNumber: t.Optional(t.String({ example: '*****1111' })),
})

export const DepositDetailsSchema = t.Object({
  amount: t.Optional(t.Number({ example: 100 })),
  currency: t.Optional(t.String({ example: 'USD' })),
  whenAvailable: t.Optional(t.Date()),
  openBanking: t.Optional(
    t.Object(
      {
        serviceProvider: t.Optional(t.Literal('PLAID', { example: 'PLAID' })),
        providerResponse: t.Optional(
          t.Object(
            {
              paymentId: t.Optional(
                t.String({ example: 'payment-sandbox-3c4c4c1c-9c1a-4d4d-8c1a-9c1a4d4d8c1a' }),
              ),
              hostedlinkUrl: t.Optional(
                t.String({
                  example: 'https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss',
                }),
              ),
              linkToken: t.Optional(
                t.String({ example: 'link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff' }),
              ),
            },
            {
              description:
                'Provider-specific data returned once the Plaid payment has been initiated.',
            },
          ),
        ),
      },
      { description: 'Present only when bankInstructionMethod is OPEN_BANKING.' },
    ),
  ),
})

export const InstructionResultSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    instructionType: t.UnionEnum(
      [
        'ACH_INSTRUCTION',
        'CANCEL_INSTRUCTION',
        'COMPLEX_ASSET_TRANSFER',
        'DELETE_BANK_INSTRUCTION',
        'DEPOSIT',
        'DWAC',
        'EXTERNAL_POSITION_TRANSFER',
        'FOP',
        'QUERY_RECENT_INSTRUCTIONS',
        'QUERY_WITHDRAWABLE_FUNDS',
        'INTERNAL_POSITION_TRANSFER',
        'INTERNAL_CASH_TRANSFER',
        'MICRO_AMOUNT',
        'OPEN_BANKING_INSTRUCTION',
        'PREDEFINED_DESTINATION_INSTRUCTION',
        'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
        'WITHDRAWAL',
        'WITHDRAWAL_INSTRUCTION',
        'QUERY_IRA_CONTRIBUTIONS',
        'EDDA_INSTRUCTION',
        'QUERY_RECENT_RECURRING_EVENTS',
        'QUERY_RECURRING_INSTRUCTIONS',
        'QUERY_ACCOUNT_BALANCES',
        'QUERY_BANK_INSTRUCTION',
        'QUERY_WITHDRAWABLE_CASH_EQUITY',
        'ISA_TRANSFER',
      ],
      {
        example: 'INTERNAL_CASH_TRANSFER',
        description: 'Type of the instruction.',
        default: undefined,
      },
    ),
    instructionStatus: t.UnionEnum(['PENDING', 'PROCESSED', 'REJECTED', 'PENDING_VERIFICATION'], {
      example: 'PENDING',
      description: 'Processing state of the instruction.',
      default: undefined,
    }),
    instructionId: t.Number({
      example: 45123654,
      description: 'Funds and Banking identifier of the instruction.',
    }),
    ibReferenceId: t.Optional(
      t.Number({
        example: 23456745,
        description: 'Interactive Brokers global identifier of the request.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Please poll for status after 10 minutes',
        description: 'Human-readable note about the result (e.g. polling guidance).',
      }),
    ),
    processedTimestamp: t.Optional(
      t.Date({ description: 'Timestamp at which the instruction was processed.' }),
    ),
    details: t.Optional(
      t.Union(
        [OpenBankingInstructionResultDetailsSchema, WithdrawalInstructionResultDetailsSchema],
        {
          description:
            'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
        },
      ),
    ),
    depositDetails: t.Optional(DepositDetailsSchema),
  },
  { description: 'Result of a submitted instruction.' },
)

export const InstructionResponseSchema = t.Object(
  {
    status: t.Number({ example: 202, description: 'HTTP status code for the request.' }),
    instructionSetId: t.Number({
      example: -1988905739,
      description: 'Identifier of the instruction set grouping the submitted instructions.',
    }),
    instructionResult: t.Optional(InstructionResultSchema),
  },
  { description: 'Response acknowledging a submitted instruction.' },
)

export const AsynchronousInstructionResponseSchema = InstructionResponseSchema

export const AsynchronousInstructionSetResponseSchema = t.Object(
  {
    status: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 202,
      description: 'HTTP status code for the request.',
    }),
    instructionSetId: t.Number({
      example: -1988905739,
      description: 'Identifier of the instruction set grouping the submitted instructions.',
    }),
    instructionResults: t.Optional(
      t.Array(
        t.Object({
          status: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 202,
            description: 'Processing status.',
          }),
          instructionSetId: t.Number({
            example: 9094,
            description: 'Identifier of the instruction set grouping the submitted instructions.',
          }),
          instructionResult: InstructionResultSchema,
        }),
        { description: 'Per-instruction results for the bulk request.' },
      ),
    ),
  },
  { description: 'Response acknowledging an asynchronously processed set of instructions.' },
)

export const Au10TixDetailResponseSchema = t.Object({
  startDate: t.Optional(t.Date()),
  expiryDate: t.Optional(t.Date()),
  error: t.Optional(ErrorResponseSchema),
  hasError: t.Optional(t.Boolean()),
  errorDescription: t.Optional(t.String()),
  url: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  entityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  state: t.Optional(t.String()),
})

export const AvailableStatementDatesDataSchema = t.Object({
  dataType: t.Optional(t.String({ example: 'String' })),
  value: t.Optional(
    t.Object({
      daily: t.Optional(
        t.Object({
          startDate: t.Optional(t.String({ description: 'daily report start date' })),
          endDate: t.Optional(t.String({ description: 'daily report end date' })),
        }),
      ),
      monthly: t.Optional(t.Array(t.String(), { description: 'monthly available reports' })),
      annual: t.Optional(t.Array(t.String(), { description: 'annual available reports' })),
    }),
  ),
})

export const TaxFormTypeSchema = t.Object({
  isForm: t.Optional(t.Boolean()),
  taxFormName: t.Optional(t.String({ example: '1099' })),
  formats: t.Optional(
    t.Array(t.String({ example: 'PDF' }), { description: 'available tax form formats' }),
  ),
})

export const AvailableTaxFormsDataSchema = t.Object({
  dataType: t.Optional(t.String({ example: 'String' })),
  value: t.Optional(
    t.Object({
      forms: t.Optional(t.Array(TaxFormTypeSchema, { description: 'available tax forms' })),
    }),
  ),
})

export const BulkMultiStatusResponseSchema = t.Object(
  {
    status: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 207,
      description: 'HTTP status code for the bulk request.',
    }),
    instructionSetId: t.Number({
      example: -1988905739,
      description: 'Identifier of the instruction set grouping the submitted instructions.',
    }),
    instructionResults: t.Optional(
      t.Array(t.Unknown(), { description: 'Per-instruction results for the bulk request.' }),
    ),
  },
  { description: 'Multi-status response for a bulk instruction request.' },
)

export const InstructionErrorResultSchema = InstructionResultSchema

export const BusinessRejectResponseSchema = t.Object(
  {
    type: t.String({
      example: '/simple',
      description: 'URI reference identifying the problem type.',
    }),
    title: t.String({
      example: 'Business Error',
      description: 'Short, human-readable summary of the problem.',
    }),
    status: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 422,
      description: 'HTTP status code (422).',
    }),
    instructionSetId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 8389943,
      description: 'Identifier of the instruction set grouping the submitted instructions.',
    }),
    instructionResult: t.Optional(InstructionErrorResultSchema),
  },
  {
    description:
      'Error response returned when an instruction is rejected for a business reason (HTTP 422).',
  },
)

export const CSVResponseSchema = t.Object(
  {
    success: t.Boolean({ description: 'Indicates whether the operation succeeded.' }),
    requestId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description:
          'Echoed from the request. Absent only on early apply failures (inactive body token, missing payload) where the `requestId` has not yet been parsed.',
      }),
    ),
    message: t.Optional(
      t.Union(
        [
          t.String({ example: 'OK' }),
          t.Object({}, { description: 'Structured bridge validation error detail.' }),
        ],
        {
          description:
            '`OK` on success. On failure, either a plain string describing the error or a JSON object for structured bridge validation errors.',
        },
      ),
    ),
  },
  { description: 'Response body for all CSV endpoints. Always returned with HTTP 200.' },
)

export const CancelInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    instructionId: t.Number({
      example: 43085477,
      description: 'Funds and Banking identifier of the instruction to cancel.',
    }),
    reason: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Testing',
      description: 'Free-text reason for the request.',
    }),
  },
  {
    minProperties: 3,
    maxProperties: 3,
    description: 'Request to cancel a previously submitted instruction.',
  },
)

export const CashAmountV2Schema = t.Object(
  {
    currency: t.String({ minLength: 1, maxLength: 16, example: 'USD' }),
    amount: t.Optional(
      t.Number({
        example: 1500,
        description:
          'Send as a positive figure. A MARGIN_LOAN is recorded as a negative amount. Omit when transferAll is true, as the whole balance is transferred.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['BALANCE', 'MARGIN_LOAN'], {
        example: 'BALANCE',
        description: 'Mandatory for ACATS and ATON, optional for other transfer methods.',
        default: undefined,
      }),
    ),
    transferAll: t.Optional(
      t.Boolean({
        description: 'Transfer the whole balance in this currency. Optional, defaults to false.',
      }),
    ),
  },
  { minProperties: 1, maxProperties: 4 },
)

export const TradingInstrumentRefSchema = t.Union(
  [
    t.Object({
      conid: t.Number({
        example: 459200101,
        description: 'Interactive Brokers contract identifier of the instrument.',
      }),
    }),
    t.Object({
      tradingInstrumentDescription: t.Object(
        {
          securityIdType: t.UnionEnum(['CUSIP', 'ISIN', 'CASH'], {
            example: 'ISIN',
            description: 'Type of the security identifier (CUSIP, ISIN, or CASH).',
            default: undefined,
          }),
          securityId: t.String({ example: '459200101', description: 'Security identifier value.' }),
          assetType: t.UnionEnum(['STK', 'CASH', 'UNKNOWN', 'BILL', 'BOND', 'FUND', 'OPT', 'WAR'], {
            example: 'STK',
            description: 'Asset class of the instrument.',
            default: undefined,
          }),
        },
        {
          maxProperties: 3,
          description:
            'Instrument identified by security id and asset type (used when no contract id is supplied).',
        },
      ),
    }),
  ],
  { description: 'Identifies a security by contract id or by security id and asset type.' },
)

export const ContraBrokerInfoRefSchema = t.Object(
  {
    accountType: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'ORG',
      description: 'Type of the contra broker account. One of: INDIVIDUAL, ORG, POOL, COMPANY.',
    }),
    brokerName: t.String({
      minLength: 1,
      maxLength: 128,
      example: 'JP MORGAN',
      description:
        'Name of the external broker; must exactly match a value from the GET participating brokers API.',
    }),
    depositoryId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        example: '1234',
        description: 'Depository / DTC identifier of the contra broker.',
      }),
    ),
    brokerAccountId: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'as3456567678578N',
      description: 'Account identifier held at the contra broker.',
    }),
    country: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'United States',
      description: 'Country of the contra broker.',
    }),
    contactName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        example: 'as',
        description: 'Name of the contra broker contact.',
      }),
    ),
    contactEmail: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'a@gmail.com',
      description: 'Email address of the contra broker contact.',
    }),
    contactPhone: t.String({
      minLength: 1,
      maxLength: 16,
      example: '2039126155',
      description: 'Phone number of the contra broker contact.',
    }),
    accountTitle: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        example: 'Equatex U.S. Inc. For the Benefit of the Plan Participants of UBS AG',
        description: 'Title of the account.',
      }),
    ),
  },
  {
    minProperties: 6,
    maxProperties: 9,
    description: 'Details of the contra (external) broker for the transfer.',
  },
)

export const NonDisclosedDetailRefSchema = t.Object(
  {
    tradeDate: t.String({ example: '2023-07-08', description: 'Trade date of the transfer.' }),
    settleDate: t.String({
      example: '2023-07-18',
      description: 'Settlement date of the transfer.',
    }),
    psetBic: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        example: 'DTCYUS33XXX',
        description: 'Place-of-settlement BIC/SWIFT code.',
      }),
    ),
    reagDeagBic: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        example: 'CH100164',
        description: 'Receiving/delivering agent BIC/SWIFT code.',
      }),
    ),
    buyerSellBic: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        example: '320043',
        description: 'Buyer/seller BIC/SWIFT code.',
      }),
    ),
    memberAccountId: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        example: '123456',
        description: 'Member account identifier at the settlement location.',
      }),
    ),
    safeKeepingAccountId: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        example: '123456',
        description: 'Safekeeping account identifier at the settlement location.',
      }),
    ),
  },
  {
    minProperties: 2,
    maxProperties: 8,
    description: 'Non-disclosed settlement details for the transfer.',
  },
)

export const ComplexAssetTransferInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    direction: t.UnionEnum(['IN', 'OUT'], {
      example: 'IN',
      description: 'Direction of the transfer (IN or OUT).',
      default: undefined,
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U46377',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    accountIdAtCurrentBroker: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        example: '7NXXXX0',
        description: "Client's account identifier at the current (contra) broker.",
      }),
    ),
    quantity: t.Number({ example: 1000, description: 'Quantity of the instrument.' }),
    tradingInstrument: TradingInstrumentRefSchema,
    contraBrokerInfo: ContraBrokerInfoRefSchema,
    nonDisclosedDetail: t.Optional(NonDisclosedDetailRefSchema),
  },
  {
    minProperties: 6,
    maxProperties: 8,
    description:
      'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  },
)

export const TradingInstrumentV2Schema = t.Union(
  [
    t.Object({
      conid: t.Number({
        example: 459200101,
        description: 'Interactive Brokers contract identifier of the instrument.',
      }),
    }),
    t.Object({
      tradingInstrumentDescription: t.Object(
        {
          securityIdType: t.UnionEnum(['CUSIP', 'ISIN', 'CASH'], {
            example: 'ISIN',
            description: 'Type of the security identifier (CUSIP, ISIN, or CASH).',
            default: undefined,
          }),
          securityId: t.String({ example: '459200101', description: 'Security identifier value.' }),
          assetType: t.UnionEnum(['STK', 'CASH', 'UNKNOWN', 'BILL', 'BOND', 'FUND', 'OPT', 'WAR'], {
            example: 'STK',
            description: 'Asset class of the instrument.',
            default: undefined,
          }),
        },
        {
          maxProperties: 3,
          description:
            'Instrument identified by security id and asset type (used when no contract id is supplied).',
        },
      ),
    }),
  ],
  { description: 'Identifies a security by contract id or by security id and asset type (v2).' },
)

export const ComplexAssetTransferInstructionV2Schema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    direction: t.UnionEnum(['IN', 'OUT'], {
      example: 'IN',
      description: 'Direction of the transfer (IN or OUT).',
      default: undefined,
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U46377',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    accountIdAtCurrentBroker: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        example: '7NXXXX0',
        description: "Client's account identifier at the current (contra) broker.",
      }),
    ),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    positions: t.Array(TradingInstrumentV2Schema, { description: 'Positions to be transferred.' }),
    contraBrokerInfo: ContraBrokerInfoRefSchema,
    nonDisclosedDetail: t.Optional(NonDisclosedDetailRefSchema),
  },
  {
    minProperties: 5,
    maxProperties: 8,
    description:
      'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  },
)

export const CountrySchema = t.Object({
  country: t.Optional(t.String()),
  fee: t.Optional(t.Number()),
  currency: t.Optional(t.String()),
  countryCode: t.Optional(t.String()),
  disabled: t.Optional(t.Boolean()),
})

export const CreateBrowserSessionRequestSchema = t.Object({
  credential: t.String({ example: 'ddowney2' }),
  ip: t.String({ example: '10.10.10.10' }),
})

export const CreateBrowserSessionResponseSchema = t.Object({
  active: t.Optional(t.Boolean()),
  url: t.Optional(t.String({ example: 'https://www.interactivebrokers.com/sso/...' })),
})

export const CreateSessionRequestSchema = t.Object({
  credential: t.String({ example: 'ddowney2' }),
  ip: t.String({ example: '10.10.10.10' }),
  service: t.Optional(t.String()),
  alternativeIps: t.Optional(
    t.Array(t.String({ example: '10.10.10.11' }), { example: ['10.10.10.11', '10.10.10.12'] }),
  ),
})

export const CreateSessionResponseSchema = t.Object({
  active: t.Optional(t.Boolean()),
  access_token: t.String({ example: 'eyJ0eXAiOiJKV1...' }),
  token_type: t.Optional(t.String({ example: 'Bearer' })),
})

export const DeleteBankInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U399192',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    bankInstructionName: t.String({
      minLength: 1,
      maxLength: 150,
      example: 'Test-instruction',
      description: 'Name identifying the saved bank instruction / destination.',
    }),
    bankInstructionMethod: t.UnionEnum(['WIRE', 'ACH'], {
      example: 'WIRE',
      description: 'Funding method / payment rail for the bank instruction.',
      default: undefined,
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
  },
  {
    minProperties: 5,
    maxProperties: 5,
    description: 'Request to delete a saved bank instruction.',
  },
)

export const RecurringInstructionDetailRefSchema = t.Object(
  {
    instructionName: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'Arkansas-Test',
      description: 'Name of the recurring instruction.',
    }),
    frequency: t.UnionEnum(['MONTHLY', 'QUARTERLY', 'YEARLY'], {
      example: 'MONTHLY',
      description: 'Frequency at which the recurring instruction runs.',
      default: undefined,
    }),
    startDate: t.String({
      example: '2023-10-16',
      description: 'Start date of the recurring schedule.',
    }),
    endDate: t.Optional(
      t.String({ example: '2023-10-16', description: 'End date of the recurring schedule.' }),
    ),
  },
  {
    minProperties: 3,
    maxProperties: 4,
    description: 'Recurring schedule configuration for the instruction.',
  },
)

export const DepositFundsInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U46377',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    amount: t.Number({
      multipleOf: 0.01,
      example: 100,
      description: 'Monetary amount for the transaction.',
    }),
    bankInstructionMethod: t.UnionEnum(['ACH', 'WIRE', 'eDDA', 'OPEN_BANKING'], {
      example: 'WIRE',
      description: 'Funding method / payment rail for the bank instruction.',
      default: undefined,
    }),
    openBanking: t.Optional(
      t.Object(
        {
          serviceProvider: t.Literal('PLAID', {
            example: 'PLAID',
            description: 'Open banking service provider.',
          }),
          plaidOptions: t.Optional(
            t.Object(
              {
                completionRedirectUri: t.Optional(
                  t.String({
                    minLength: 0,
                    example: 'wonderwallet://hosted-link-complete',
                    description:
                      "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
                  }),
                ),
                linkDisplayName: t.Optional(
                  t.String({
                    example: 'WonderWallet',
                    description: 'Client Name displayed on Plaid Link UI',
                  }),
                ),
                isMobileApp: t.Optional(
                  t.Boolean({
                    description: 'Whether the Plaid Link session runs inside a mobile app.',
                  }),
                ),
              },
              { description: 'Plaid-specific options.' },
            ),
          ),
        },
        { description: 'Open banking configuration for the deposit.' },
      ),
    ),
    sendingInstitution: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        example: 'Sending Institution name',
        description: 'Name of the institution sending the funds.',
      }),
    ),
    identifier: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        example: 'AC523456',
        description:
          "Represents the remitter's bank account number. This field is mandatory for WIRE deposits with following currencies: ILS, AED, AUD, and INR.",
      }),
    ),
    specialInstruction: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        example: 'U46377',
        description: 'Free-text special handling instruction.',
      }),
    ),
    bankInstructionName: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 150,
        example: 'Instruction',
        description: 'Name identifying the saved bank instruction / destination.',
      }),
    ),
    senderInstitutionName: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        example: 'Senders Institution name',
        description: "Name of the sender's institution.",
      }),
    ),
    iraDepositDetail: t.Optional(
      t.Object(
        {
          iraContributionType: t.UnionEnum(
            [
              'ROLLOVER',
              'LATE_ROLLOVER',
              'DIRECT_ROLLOVER',
              'CONTRIBUTION',
              'SPOUSAL_CONTRIBUTION',
              'EMPLOYER_SEP_CONTRIBUTION',
            ],
            { example: 'ROLLOVER', description: 'Type of IRA contribution.', default: undefined },
          ),
          iraTaxYearType: t.UnionEnum(['CURRENT', 'PRIOR'], {
            example: 'CURRENT',
            description: 'Tax year the IRA contribution applies to (CURRENT or PRIOR).',
            default: undefined,
          }),
          fromIraType: t.UnionEnum(
            [
              'NONE',
              'TRADITIONAL',
              'ROLLOVER',
              'ROTH',
              'SEP',
              'EDUCATION',
              'TRADITIONAL_INHERITED',
              'ROTH_INHERITED',
              'SEP_INHERITED',
              'RETIREMENT_SAVING_PLAN',
              'SPOUSAL_RETIREMENT_SAVING_PLAN',
              'TAX_FREE_SAVING_ACCOUNT',
            ],
            {
              example: 'TRADITIONAL',
              description: 'Source IRA type the funds originate from.',
              default: undefined,
            },
          ),
        },
        { description: 'IRA (US Individual Retirement Account) deposit details.' },
      ),
    ),
    recurringInstructionDetail: t.Optional(RecurringInstructionDetailRefSchema),
  },
  {
    minProperties: 5,
    maxProperties: 13,
    description:
      'Request to deposit funds into an Interactive Brokers account via ACH, Wire, eDDA, or Open Banking.',
  },
)

export const PollingInstructionResultSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    instructionType: t.UnionEnum(
      [
        'ACH_INSTRUCTION',
        'CANCEL_INSTRUCTION',
        'COMPLEX_ASSET_TRANSFER',
        'DELETE_BANK_INSTRUCTION',
        'DEPOSIT',
        'DWAC',
        'EXTERNAL_POSITION_TRANSFER',
        'FOP',
        'QUERY_RECENT_INSTRUCTIONS',
        'QUERY_WITHDRAWABLE_FUNDS',
        'INTERNAL_POSITION_TRANSFER',
        'INTERNAL_CASH_TRANSFER',
        'MICRO_AMOUNT',
        'OPEN_BANKING_INSTRUCTION',
        'PREDEFINED_DESTINATION_INSTRUCTION',
        'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
        'WITHDRAWAL',
        'WITHDRAWAL_INSTRUCTION',
        'QUERY_IRA_CONTRIBUTIONS',
        'EDDA_INSTRUCTION',
        'QUERY_RECENT_RECURRING_EVENTS',
        'QUERY_RECURRING_INSTRUCTIONS',
        'QUERY_ACCOUNT_BALANCES',
        'QUERY_BANK_INSTRUCTION',
        'QUERY_WITHDRAWABLE_CASH_EQUITY',
        'ISA_TRANSFER',
      ],
      {
        example: 'INTERNAL_CASH_TRANSFER',
        description: 'Type of the instruction.',
        default: undefined,
      },
    ),
    instructionStatus: t.UnionEnum(['PENDING', 'REJECTED', 'PROCESSED'], {
      example: 'PENDING',
      description: 'Processing state of the instruction.',
      default: undefined,
    }),
    instructionId: t.Number({
      example: 45123654,
      description: 'Funds and Banking identifier of the instruction.',
    }),
    ibReferenceId: t.Optional(
      t.Number({
        example: 23456745,
        description: 'Interactive Brokers global identifier of the request.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Please poll for status after 10 minutes',
        description: 'Human-readable note about the result.',
      }),
    ),
    details: t.Optional(
      t.Union(
        [OpenBankingInstructionResultDetailsSchema, WithdrawalInstructionResultDetailsSchema],
        {
          description:
            'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
        },
      ),
    ),
    depositDetails: t.Optional(DepositDetailsSchema),
    error: t.Optional(
      t.Object(
        {
          errorCode: t.String({ description: 'Machine-readable error code.' }),
          errorMessage: t.String({ description: 'Human-readable error message.' }),
        },
        { description: 'Error details returned when the instruction is rejected.' },
      ),
    ),
    processedTimestamp: t.Optional(
      t.Date({ description: 'Timestamp at which the instruction was processed.' }),
    ),
  },
  { description: 'Result of polling a submitted instruction.' },
)

export const InstructionPollingResponseSchema = t.Object(
  {
    status: t.Number({ example: 202, description: 'HTTP status code for the request.' }),
    instructionSetId: t.Number({
      example: -1988905739,
      description: 'Identifier of the instruction set grouping the submitted instructions.',
    }),
    instructionResult: t.Optional(PollingInstructionResultSchema),
  },
  { description: 'Polling response for a submitted instruction.' },
)

export const DepositFundsPollingResultSchema = t.Intersect(
  [PollingInstructionResultSchema, t.Object({ depositDetails: t.Optional(DepositDetailsSchema) })],
  { description: 'Result of polling a deposit funds instruction.' },
)

export const DepositFundsPollingResponseSchema = t.Intersect(
  [
    InstructionPollingResponseSchema,
    t.Object({ instructionResult: t.Optional(DepositFundsPollingResultSchema) }),
  ],
  { description: 'Polling response for a deposit funds instruction.' },
)

export const TaxVoucherDTOSchema = t.Object({
  requestId: t.Optional(t.String()),
  custAcctId: t.Optional(t.String()),
  corpactionId: t.Optional(t.String()),
  requestState: t.Optional(t.String()),
  fee: t.Optional(t.Number()),
  divAmount: t.Optional(t.Number()),
  withHeldAmount: t.Optional(t.Number()),
  quantity: t.Optional(t.Number()),
  countryCode: t.Optional(t.String()),
  year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  migratedCustAcctId: t.Optional(t.String()),
})

export const DividendDTOSchema = t.Object({
  currency: t.Optional(t.String()),
  exDate: t.Optional(t.String()),
  payDate: t.Optional(t.String()),
  corpactionId: t.Optional(t.String()),
  country: t.Optional(t.String()),
  isin: t.Optional(t.String()),
  securityDesc: t.Optional(t.String()),
  symbol: t.Optional(t.String()),
  voucher: t.Optional(TaxVoucherDTOSchema),
})

export const DwacInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    direction: t.Literal('IN', {
      example: 'IN',
      description: 'Direction of the transfer (IN or OUT).',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U46377',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    contraBrokerAccountId: t.String({
      minLength: 1,
      maxLength: 20,
      example: '12345678A',
      description: 'Account identifier at the contra broker.',
    }),
    contraBrokerTaxId: t.String({
      minLength: 1,
      maxLength: 25,
      example: '123456789',
      description: 'Tax ID associated with the contra broker.',
    }),
    quantity: t.Number({ example: 1000, description: 'Quantity of the instrument.' }),
    tradingInstrument: TradingInstrumentRefSchema,
    accountTitle: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 140,
        example: 'Title',
        description: 'Account title of the receiving account at IBKR.',
      }),
    ),
    referenceId: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 20,
        example: 'refId',
        description: 'Client reference identifier for the instruction.',
      }),
    ),
  },
  {
    maxProperties: 9,
    description: 'Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian).',
  },
)

export const DwacInstructionV2Schema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    direction: t.Literal('IN', {
      example: 'IN',
      description: 'Direction of the transfer (IN or OUT).',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U46377',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    contraBrokerAccountId: t.String({
      minLength: 1,
      maxLength: 20,
      example: '12345678A',
      description: 'Account identifier at the contra broker.',
    }),
    contraBrokerTaxId: t.String({
      minLength: 1,
      maxLength: 25,
      example: '123456789',
      description: 'Tax ID associated with the contra broker.',
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    positions: t.Array(TradingInstrumentV2Schema, { description: 'Positions to be transferred.' }),
    accountTitle: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 140,
        example: 'Title',
        description: 'Account title of the receiving account at IBKR.',
      }),
    ),
    referenceId: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 20,
        example: 'refId',
        description: 'Client reference identifier for the instruction.',
      }),
    ),
  },
  {
    maxProperties: 9,
    description: 'Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian, v2).',
  },
)

export const EchoResponseSchema = t.Object({
  requestMethod: t.UnionEnum(['GET', 'POST', 'PATCH', 'PUT'], {
    example: 'GET',
    default: undefined,
  }),
  securityPolicy: t.UnionEnum(['HTTPS', 'SIGNED_JWT', 'ENCRYPTED_JWE'], {
    example: 'HTTPS',
    default: undefined,
  }),
  queryParameters: t.Optional(t.Object({}, { example: {} })),
})

export const EddaInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    bankInstructionName: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'Instruction Name',
      description: 'Name identifying the saved bank instruction / destination.',
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'CNH',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U2323232',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    bankBranchCode: t.String({
      minLength: 1,
      maxLength: 3,
      example: '003',
      description: 'Bank branch code.',
    }),
    bankAccountNumber: t.String({
      minLength: 1,
      maxLength: 32,
      example: '132456',
      description: 'Bank account number.',
    }),
    bankClearingCode: t.String({
      minLength: 1,
      maxLength: 3,
      example: '003',
      description:
        'Bank clearing code; can be found in the participating bank list returned by the GET API.',
    }),
    debtorIdentificationDocumentType: t.UnionEnum(
      ['hkId', 'passport', 'chinaId', 'hkMacaoEntryPermit'],
      {
        example: 'hkId',
        description: "Type of the debtor's identification document.",
        default: undefined,
      },
    ),
  },
  {
    minProperties: 8,
    maxProperties: 8,
    description:
      'Request to set up an electronic Direct Debit Authorization (eDDA) bank instruction.',
  },
)

export const EnumerationResponseSchema = t.Object({
  enumerationsType: t.Optional(t.String()),
  formNumber: t.Optional(t.String()),
  jsonData: t.Optional(ArrayNodeSchema),
})

export const EnumerationTypeSchema = t.UnionEnum(
  [
    'exchange-bundles',
    'business-and-occupation',
    'employee-track',
    'fin-info-ranges',
    'acats',
    'aton',
    'market-data',
    'edd-avt',
    'prohibited-country',
    'employee-plans',
    'questionnaires',
    'security-questions',
    'quiz-questions',
    'wire-instructions',
    'product-country-bundles',
    'countries',
    'states',
    'identification',
  ],
  {
    description:
      '<ul><li>exchange-bundles - query most up to date list of exchange-bundles for tradingPermissions</li><li>business-and-occupation - list of occupation and employerBusiness for employmentDetails</li><li>employee-track - query most up to date companyId for account. For affiliation details, if company has an existing IBKR Employee Track account</li><li>fin-info-ranges - query most up to date range IDs by currency for annualNetIncome, netWorth, liquidNetWorth</li><li>acats - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>aton - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>market-data - query most up to date values for brokerId and brokerName. Used if funding via ATON Canada extPositionsTransfers</li><li>edd-avt - query questions associated with EDD (Enhanced Due Diligence) or AVT (Additional Verification) tasks assigned to an account</li><li>prohibited-country - view list of prohibited countries. Applicants that reside in prohibited country are restricted from opening an account with IBKR. Error will be thrown IF legalResidenceCountry, OR country (included within Residence, mailingAddress and employerAddress, taxResidency node) is a prohibited country</li><li>employee-plans - view EPA that are linked to master account (applicable IF offering SEP IRA accounts)</li><li>questionnaires - obtain list of questionnaires</li><li>security-questions - obtain list of questions supported for IBKR security questions</li><li>quiz-questions - obtain list of questions associated with IBKR knowledge assessment</li><li>wire-instructions - obtain list of wire instructions</li><li>product-country-bundles - obtain list of product country bundles</li><li>countries - obtain list of countries</li><li>states - obtain list of states</li><li>identification - obtain catalog of required ID documents by country (including MiFIR rules). Pass type=mifir and one or more citizenship params to instead obtain the MiFIR-required ID document(s) for the given citizenship(s)</li></ul>',
    default: undefined,
  },
)

export const ExternalPositionTransferSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    type: t.Literal('FULL', { example: 'FULL', description: 'Transfer type (FULL).' }),
    subType: t.UnionEnum(['ACATS', 'ATON'], {
      example: 'ACATS',
      description: 'Asset transfer protocol (ACATS or ATON).',
      default: undefined,
    }),
    brokerId: t.String({
      minLength: 1,
      maxLength: 20,
      example: '0226',
      description: 'Identifier of the external broker.',
    }),
    brokerName: t.String({
      minLength: 1,
      maxLength: 256,
      example: 'Wall Street Financial Group',
      description:
        'Name of the external broker; must exactly match a value from the GET participating brokers API.',
    }),
    accountAtBroker: t.String({
      minLength: 1,
      maxLength: 34,
      example: 'SOL12345',
      description: "Client's account number at the external broker.",
    }),
    sourceIRAType: t.Optional(
      t.UnionEnum(['RO', 'RI', 'RT', 'SP', 'ED', 'TH', 'RH', 'SH'], {
        example: 'RO',
        description: 'Source IRA type code.',
        default: undefined,
      }),
    ),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U2323232',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    signature: t.String({
      minLength: 1,
      maxLength: 140,
      example: 'John Doe',
      description:
        'Client signature authorizing the instruction. Expected to input the account title at IBKR.',
    }),
  },
  {
    maxProperties: 9,
    description: 'Request to transfer positions from an external broker via ACATS or ATON.',
  },
)

export const ExternalPositionTransferV2Schema = t.Object(
  {
    clientInstructionId: t.Number({ example: 1012983 }),
    type: t.UnionEnum(['FULL', 'PARTIAL'], { example: 'PARTIAL', default: undefined }),
    subType: t.UnionEnum(['ACATS', 'ATON'], { example: 'ACATS', default: undefined }),
    brokerId: t.String({ minLength: 1, maxLength: 20, example: '0226' }),
    brokerName: t.String({ minLength: 1, maxLength: 256, example: 'Wall Street Financial Group' }),
    accountAtBroker: t.String({ minLength: 1, maxLength: 34, example: 'SOL12345' }),
    sourceIRAType: t.Optional(
      t.UnionEnum(['RO', 'RI', 'RT', 'SP', 'ED', 'TH', 'RH', 'SH'], {
        example: 'RO',
        default: undefined,
      }),
    ),
    accountId: t.String({ minLength: 1, maxLength: 32, example: 'U2323232' }),
    signature: t.String({ minLength: 1, maxLength: 140, example: 'sample signature' }),
    positions: t.Array(AcatsPositionV2Schema, { minItems: 1 }),
    cash: t.Optional(t.Array(CashAmountV2Schema, { minItems: 1 })),
  },
  { maxProperties: 11 },
)

export const FileDataSchema = t.Object({
  data: t.Optional(t.Object({})),
  name: t.Optional(t.String()),
})

export const FileDetailsResponseSchema = t.Object({
  accountId: t.Optional(t.String()),
  requestFileName: t.Optional(t.String()),
  responseFileName: t.Optional(t.String()),
})

export const FopInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    direction: t.UnionEnum(['IN', 'OUT'], {
      example: 'IN',
      description: 'Direction of the transfer (IN or OUT).',
      default: undefined,
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U46377',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    contraBrokerAccountId: t.String({
      minLength: 1,
      maxLength: 20,
      example: '12345678A',
      description: 'Account identifier at the contra broker.',
    }),
    contraBrokerDtcCode: t.String({
      minLength: 1,
      maxLength: 20,
      example: '534',
      description: 'DTC participant code of the contra broker.',
    }),
    quantity: t.Number({ example: 1000, description: 'Quantity of the instrument.' }),
    tradingInstrument: TradingInstrumentRefSchema,
  },
  { maxProperties: 7, description: 'Request to transfer a position free of payment (FOP).' },
)

export const FopInstructionV2Schema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    direction: t.UnionEnum(['IN', 'OUT'], {
      example: 'IN',
      description: 'Direction of the transfer (IN or OUT).',
      default: undefined,
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U46377',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    contraBrokerAccountId: t.String({
      minLength: 1,
      maxLength: 20,
      example: '12345678A',
      description: 'Account identifier at the contra broker.',
    }),
    contraBrokerDtcCode: t.String({
      minLength: 1,
      maxLength: 20,
      example: '534',
      description: 'DTC participant code of the contra broker.',
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    positions: t.Array(TradingInstrumentV2Schema, { description: 'Positions to be transferred.' }),
  },
  { maxProperties: 7, description: 'Request to transfer a position free of payment (FOP, v2).' },
)

export const ForbiddenInstructionResponseSchema = t.Object(
  {
    type: t.String({
      example: '/invalid-argument',
      description: 'URI reference identifying the problem type.',
    }),
    title: t.String({
      example: 'Bad Request',
      description: 'Short, human-readable summary of the problem.',
    }),
    status: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 400,
      description: 'HTTP status code.',
    }),
    detail: t.String({
      example: "Input is not a JSON Object or doesn't contain all expected fields",
      description: 'Human-readable explanation of the problem.',
    }),
    instructionSetId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 8389943,
      description: 'Identifier of the instruction set grouping the submitted instructions.',
    }),
    instructionResult: InstructionErrorResultSchema,
  },
  { description: 'Error response returned when the instruction is not permitted.' },
)

export const FormPayloadSchema = t.Object({
  mimeType: t.Optional(t.String()),
  data: t.Optional(t.String()),
})

export const QuestionnaireResponseSchema = t.Object({
  questionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  question: t.Optional(t.String()),
  isMandatoryToAnswer: t.Optional(t.Boolean()),
  questionType: t.Optional(t.String()),
  answers: t.Optional(t.Array(AnswerResponseSchema)),
})

export const FormDetailsSchema = t.Object({
  formNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sha1Checksum: t.Optional(t.String()),
  dateModified: t.Optional(t.Date()),
  fileName: t.Optional(t.String()),
  language: t.Optional(t.String()),
  formName: t.Optional(t.String()),
  payload: t.Optional(FormPayloadSchema),
  apiSupportedTask: t.Optional(t.Boolean()),
  type: t.Optional(t.String()),
  action: t.Optional(t.String()),
  acceptableDocs: t.Optional(t.Array(t.String())),
  questionnaire: t.Optional(t.Array(QuestionnaireResponseSchema)),
  error: t.Optional(ErrorResponseSchema),
  hasError: t.Optional(t.Boolean()),
  errorDescription: t.Optional(t.String()),
  fileLength: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const FormFileResponseSchema = t.Object({
  error: t.Optional(ErrorResponseSchema),
  hasError: t.Optional(t.Boolean()),
  errorDescription: t.Optional(t.String()),
  fileData: t.Optional(FileDataSchema),
  formDetails: t.Optional(t.Array(FormDetailsSchema)),
  timestamp: t.Optional(t.Date()),
})

export const GetAvailableStmtDatesResponseSchema = t.Object({
  data: t.Optional(AvailableStatementDatesDataSchema),
})

export const GetAvailableTaxFormsResponseSchema = t.Object({
  data: t.Optional(AvailableTaxFormsDataSchema),
})

export const GetAvailableTradeConfirmationDatesResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      dataType: t.Optional(t.String({ example: 'String' })),
      value: t.Optional(t.Array(t.String(), { description: 'available trade confirmation dates' })),
    }),
  ),
})

export const GetBrokerListResponseSchema = t.Object(
  {
    instructionType: t.String({
      example: 'COMPLEX_ASSET_TRANSFER',
      description: 'Type of the instruction.',
    }),
    brokers: t.Array(t.String({ minLength: 1 }), {
      minItems: 1,
      description: 'List of supported broker names.',
    }),
  },
  { description: 'List of brokers supported for asset transfers.' },
)

export const GetParticipatingListResponseSchema = t.Object(
  {
    type: t.String({
      example: 'eDDA',
      description: 'Scheme/instruction type the participating bank list applies to.',
    }),
    participatingBanks: t.Array(
      t.Object({
        institutionName: t.String({
          example: 'WELAB BANK LIMITED',
          description: 'Name of the institution.',
        }),
        clearingCode: t.String({
          example: '390',
          description: 'Clearing code of the institution.',
        }),
        BIC: t.String({
          example: 'WEDIHKHHXXX',
          description: 'BIC/SWIFT code of the institution.',
        }),
      }),
      { description: 'List of participating banks.' },
    ),
  },
  { description: 'List of banks participating in a scheme (e.g. eDDA).' },
)

export const GetStatementsResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      dataType: t.Optional(t.String({ description: 'the data type of the value after decoding' })),
      encoding: t.Optional(t.String({ description: 'encoding used for the value' })),
      value: t.Optional(
        t.String({
          description:
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
        }),
      ),
      mimeType: t.Optional(
        t.String({ description: 'mimeType of document after decoding and serializing the value' }),
      ),
      gzip: t.Optional(
        t.Boolean({
          description: 'content encoding flag. Represents whether the response is compressed',
        }),
      ),
      accept: t.Optional(
        t.String({ description: 'specify response media types that are acceptable' }),
      ),
    }),
  ),
})

export const InsufficientScopeResponseSchema = t.Object({
  type: t.String({ example: '/simple' }),
  title: t.String({ example: 'Forbidden' }),
  status: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 403 }),
  detail: t.Optional(t.String({ example: 'The access token fails to have sufficient scope' })),
})

export const InternalCashTransferInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    sourceAccountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U46377',
      description: 'Interactive Brokers account the funds are transferred from.',
    }),
    targetAccountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U15667',
      description: 'Interactive Brokers account the funds are transferred to.',
    }),
    amount: t.Number({
      multipleOf: 0.01,
      example: 123,
      description: 'Monetary amount for the transaction.',
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'GBP',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    clientNote: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        example: 'Note',
        description: 'Optional free-text note attached to the transfer.',
      }),
    ),
    dateTimeToOccur: t.Optional(
      t.Date({
        description:
          'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
      }),
    ),
  },
  {
    minProperties: 5,
    maxProperties: 7,
    description: 'Request to transfer cash between two Interactive Brokers accounts.',
  },
)

export const InternalPositionTransferInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    sourceAccountId: t.String({
      minLength: 1,
      example: 'U46377',
      description: 'Interactive Brokers account the asset is transferred from.',
    }),
    targetAccountId: t.String({
      minLength: 1,
      example: 'U463756',
      description: 'Interactive Brokers account the asset is transferred to.',
    }),
    transferQuantity: t.Number({
      example: 100,
      description: 'Quantity of the instrument to transfer.',
    }),
    tradingInstrument: TradingInstrumentRefSchema,
    transferPrice: t.Optional(
      t.Number({
        multipleOf: 1e-9,
        example: 123,
        description: 'If transferPrice is provided then tradeDate and settleDate are also required',
      }),
    ),
    tradeDate: t.Optional(
      t.String({
        example: '2025-02-17',
        description: 'If tradeDate is provided then settleDate is also required',
      }),
    ),
    settleDate: t.Optional(
      t.String({
        example: '2025-02-25',
        description: 'If settleDate is provided then tradeDate is also required',
      }),
    ),
  },
  { description: 'Request to transfer a position between two Interactive Brokers accounts.' },
)

export const InternalServerErrorResponseSchema = t.Object({
  type: t.String({ example: '/simple' }),
  title: t.String({ example: 'Internal Server Error' }),
  status: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 500 }),
})

export const InvalidAccessTokenResponseSchema = t.Object({
  type: t.String({ example: '/simple' }),
  title: t.String({ example: 'Unauthorized' }),
  status: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 401 }),
  detail: t.Optional(t.String({ example: 'The access token request is invalid' })),
})

export const InvalidArgumentSchema = t.Object({
  field: t.String({ example: 'accountId' }),
  description: t.Optional(t.String({ example: 'Missing required parameter' })),
})

export const IsaTransferInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U1234567',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    providerName: t.String({
      minLength: 1,
      maxLength: 128,
      example: 'Hargreaves Lansdown',
      description:
        'Name of the current ISA provider; must exactly match a provider name returned by the GET ISA providers API.',
    }),
    accountAtProvider: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'HL-ACC-9999',
      description: "Client's account reference at the ISA provider.",
    }),
    totalAmountTransferredInGBP: t.Number({ minimum: 0, example: 5000 }),
    authorizationType: t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()], {
      example: 'SELL_INV_AND_TRANSFER_AS_CASH',
      description: 'How the ISA transfer should be authorized/handled.',
    }),
    signature: t.String({
      minLength: 1,
      maxLength: 128,
      example: 'John Doe',
      description: 'Client signature authorizing the instruction.',
    }),
  },
  {
    minProperties: 7,
    maxProperties: 7,
    description: 'Request to transfer a UK ISA to Interactive Brokers from another ISA provider.',
  },
)

export const ListEntryParamsSchema = t.Object(
  {
    symbol: t.Optional(
      t.String({
        example: 'ISIN:US0000000000',
        description: 'Instrument identifier. Format depends on entry type.',
      }),
    ),
    symboldesc: t.Optional(
      t.String({
        example: 'Bond, Example Corp - Ultimate Issuer: Example Corp, ISIN: US0000000000',
        description: 'Human-readable instrument description.',
      }),
    ),
    val: t.Optional(t.String({ example: 'e0000001', description: 'Internal entity identifier.' })),
  },
  {
    additionalProperties: t.String(),
    description:
      'Instrument identifier parameters. Keys depend on entry type: ISSUER/CONID entries use `symbol`, `symboldesc`, `val`; INDUSTRY entries use `indgroup`; other types may use different keys.',
  },
)

export const ListEntrySchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 300001,
        description: 'Entry ID.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'ISSUER',
        description: 'Example values: ISSUER, CONID, SYMBOL, INDUSTRY.',
      }),
    ),
    createdAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: -807049216,
        description: 'Creation timestamp in epoch milliseconds.',
      }),
    ),
    params: t.Optional(ListEntryParamsSchema),
  },
  { description: 'A single instrument entry in a list.' },
)

export const ListDetailsResponseSchema = t.Object(
  {
    status: t.String({ example: 'ok', description: 'Always `ok` on success.' }),
    listId: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 2147483647,
      example: 2001,
      description: 'Range 1–2147483647.',
    }),
    type: t.Optional(
      t.String({
        example: 'ISSUERORCONID',
        description: 'Example values: SYMBOL, CONID, EXCHANGE, SECTOR, ISSUERORCONID.',
      }),
    ),
    name: t.Optional(t.String({ example: 'My Issuer List', description: 'List name.' })),
    description: t.Optional(t.Union([t.String({ description: 'List description.' }), t.Null()])),
    entries: t.Array(ListEntrySchema, {
      description: 'Instrument entries. Empty array when none.',
    }),
  },
  { description: 'Response body for GET /external/listdetails.' },
)

export const LoginMessageSchema = t.Object({
  recordDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  username: t.Optional(t.String()),
  messageType: t.Optional(t.String()),
  contentId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  state: t.Optional(t.String()),
  description: t.Optional(t.String()),
  tasks: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const LoginMessageRequestSchema = t.Object({
  startDate: t.Date(),
  endDate: t.Date(),
  offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
  status: t.Optional(
    t.UnionEnum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'], {
      default: undefined,
    }),
  ),
  type: t.Optional(t.String()),
})

export const LoginMessageResponseSchema = t.Object({
  accountId: t.Optional(t.String()),
  clearingStatus: t.Optional(t.String()),
  clearingStatusDescription: t.Optional(t.String()),
  loginMessages: t.Optional(t.Array(LoginMessageSchema)),
  loginMessagePresent: t.Optional(t.Boolean()),
})

export const MasterListEntrySchema = t.Object(
  {
    listId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2001,
        description: 'List ID.',
      }),
    ),
    byOperator: t.Optional(
      t.Boolean({
        description:
          '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
      }),
    ),
  },
  { description: 'A single list ID with its creator-type flag.' },
)

export const MasterListIdsResponseSchema = t.Object(
  {
    status: t.String({ example: 'ok', description: 'Always `ok` on success.' }),
    masterUserName: t.String({ example: 'user1', description: 'Echoed from the request.' }),
    lists: t.Array(MasterListEntrySchema, {
      description:
        "Lists created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
    }),
  },
  { description: 'Response body for GET /external/listids' },
)

export const MasterRestrictionEntrySchema = t.Object(
  {
    restrictionId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1001,
        description: 'Restriction ID.',
      }),
    ),
    byOperator: t.Optional(
      t.Boolean({
        description:
          '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
      }),
    ),
  },
  { description: 'A single restriction ID with its creator-type flag.' },
)

export const MasterRestrictionsResponseSchema = t.Object(
  {
    status: t.String({ example: 'ok', description: 'Always `ok` on success.' }),
    masterUserName: t.String({ example: 'user1', description: 'Echoed from the request.' }),
    restrictions: t.Array(MasterRestrictionEntrySchema, {
      description:
        "Restrictions created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
    }),
  },
  { description: 'Response body for GET /external/restrids' },
)

export const MissingRequiredParameterResponseSchema = t.Object({
  type: t.String({ example: '/invalid-argument' }),
  title: t.String({ example: 'Bad Request' }),
  status: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 400 }),
  invalidArguments: t.Optional(t.Array(InvalidArgumentSchema)),
})

export const NoSuchInstructionResponseSchema = t.Object(
  {
    type: t.String({
      example: '/simple',
      description: 'URI reference identifying the problem type.',
    }),
    title: t.String({
      example: 'Not found',
      description: 'Short, human-readable summary of the problem.',
    }),
    status: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 404,
      description: 'HTTP status code (404).',
    }),
    detail: t.Optional(
      t.String({
        example: 'No such instruction found',
        description: 'Human-readable explanation of the problem.',
      }),
    ),
  },
  {
    description:
      'Error response returned when the referenced instruction does not exist (HTTP 404).',
  },
)

export const NoSuchInstructionSetResponseSchema = t.Object(
  {
    type: t.String({
      example: '/simple',
      description: 'URI reference identifying the problem type.',
    }),
    title: t.String({
      example: 'Not found',
      description: 'Short, human-readable summary of the problem.',
    }),
    status: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 404,
      description: 'HTTP status code (404).',
    }),
    detail: t.Optional(
      t.String({
        example: 'No such instruction set found',
        description: 'Human-readable explanation of the problem.',
      }),
    ),
    instructionSetId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 8389943,
      description: 'Identifier of the instruction set grouping the submitted instructions.',
    }),
  },
  {
    description:
      'Error response returned when the referenced instruction set does not exist (HTTP 404).',
  },
)

export const OpenBankingInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U223454',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    serviceProvider: t.Literal('PLAID', {
      example: 'PLAID',
      description: 'Open banking service provider.',
    }),
    plaidOptions: t.Optional(
      t.Object(
        {
          completionRedirectUri: t.Optional(
            t.String({
              minLength: 0,
              example: 'wonderwallet://hosted-link-complete',
              description:
                "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
            }),
          ),
          linkDisplayName: t.Optional(
            t.String({
              example: 'WonderWallet',
              description: 'Client Name displayed on Plaid Link UI',
            }),
          ),
          isMobileApp: t.Optional(
            t.Boolean({ description: 'Whether the Plaid Link session runs inside a mobile app.' }),
          ),
        },
        { description: 'Plaid-specific options.' },
      ),
    ),
  },
  {
    minProperties: 4,
    maxProperties: 5,
    description: 'Request to link a bank account via an open banking provider.',
  },
)

export const PendingTaskSchema = t.Object({
  taskNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  formNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  formName: t.Optional(t.String()),
  action: t.Optional(t.String()),
  externalId: t.Optional(t.String()),
  state: t.Optional(t.String()),
  documentRejectReason: t.Optional(t.Array(t.String())),
  url: t.Optional(t.String()),
  startDate: t.Optional(t.Date()),
  au10tixCreatedDate: t.Optional(t.Date()),
  au10tixExpiryDate: t.Optional(t.Date()),
  entityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  onlineTask: t.Optional(t.Boolean()),
  requiredForApproval: t.Optional(t.Boolean()),
  requiredForTrading: t.Optional(t.Boolean()),
  questionIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const PendingTasksResponseSchema = t.Object({
  empty: t.Optional(t.Boolean()),
  error: t.Optional(ErrorResponseSchema),
  hasError: t.Optional(t.Boolean()),
  errorDescription: t.Optional(t.String()),
  accountId: t.Optional(t.String()),
  status: t.Optional(t.String()),
  description: t.Optional(t.String()),
  state: t.Optional(t.String()),
  pendingTasks: t.Optional(t.Array(PendingTaskSchema)),
  pendingTaskPresent: t.Optional(t.Boolean()),
})

export const PredefinedDestinationInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    bankInstructionName: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'Instruction',
      description: 'Name identifying the saved bank instruction / destination.',
    }),
    bankInstructionMethod: t.UnionEnum(['LVP', 'SEPA', 'WIRE', 'ACH', 'CPA'], {
      example: 'ACH',
      description: 'Funding method / payment rail for the bank instruction.',
      default: undefined,
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 10,
      example: 'U2323232',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    financialInstitution: t.Object(
      {
        name: t.String({
          minLength: 1,
          maxLength: 100,
          example: 'SBI BANK',
          description: 'Name of the financial institution.',
        }),
        branchCode: t.Optional(
          t.String({
            minLength: 0,
            maxLength: 32,
            description: 'Branch code of the financial institution.',
          }),
        ),
        branchCodeType: t.Optional(
          t.UnionEnum(['BSB_AUD', 'BANK_CODE_CAD', 'NONE'], {
            example: 'BSB_AUD',
            description: 'Type of the branch code.',
            default: undefined,
          }),
        ),
        identifier: t.String({
          minLength: 1,
          maxLength: 24,
          example: 'SBIN001000',
          description: 'Identifier of the financial institution (e.g. SWIFT/BIC or IFSC value).',
        }),
        identifierType: t.UnionEnum(['BIC', 'IFSC'], {
          example: 'BIC',
          description: 'Type of the institution identifier (BIC or IFSC).',
          default: undefined,
        }),
        clientAccountId: t.String({
          minLength: 1,
          maxLength: 32,
          example: '132456789',
          description: "Client's account identifier at the financial institution.",
        }),
      },
      {
        minProperties: 4,
        maxProperties: 6,
        description: 'Destination financial institution details.',
      },
    ),
  },
  {
    maxProperties: 6,
    description: 'Request to create a predefined withdrawal destination bank instruction.',
  },
)

export const ProblemDetailResponseSchema = t.Object({
  type: t.Optional(t.String({ format: 'uri' })),
  title: t.Optional(t.String()),
  status: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  detail: t.Optional(t.String()),
  instance: t.Optional(t.String({ format: 'uri' })),
})

export const ProcessDocumentsPayloadSchema = t.Object({
  processDocuments: t.Optional(ProcessDocumentsSchema),
})

export const QueryBankInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    accountId: t.String({
      minLength: 1,
      example: 'U399192',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    bankInstructionMethod: t.UnionEnum(
      ['ACH', 'WIRE', 'USACH', 'CAACH', 'SEPA', 'eDDA', 'eGIRO', 'OPEN_BANKING'],
      {
        example: 'WIRE',
        description: 'Funding method / payment rail for the bank instruction.',
        default: undefined,
      },
    ),
  },
  { maxProperties: 3, description: 'Request to query saved bank instructions for an account.' },
)

export const QueryBankInstructionResultSchema = InstructionResultSchema

export const QueryBankInstructionResponseSchema = t.Intersect(
  [
    InstructionPollingResponseSchema,
    t.Object({ instructionResult: t.Optional(QueryBankInstructionResultSchema) }),
  ],
  { description: 'Response containing saved bank instructions for an account.' },
)

export const QueryIRAContributionsSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    accountId: t.String({
      minLength: 1,
      example: 'U399192',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    year: t.String({
      minLength: 4,
      maxLength: 4,
      example: '2003',
      description: 'Contribution tax year.',
    }),
  },
  { description: 'Request to query IRA contribution limits and usage for an account.' },
)

export const QueryIRAContributionsResultSchema = t.Intersect(
  [
    PollingInstructionResultSchema,
    t.Object({
      accountId: t.String({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      }),
      year: t.String({ description: 'Contribution tax year.' }),
      iraType: t.String({ description: 'Type of IRA.' }),
      contributions: t.Array(
        t.Object({
          maximumContributionLimit: t.Number({
            description: 'Maximum contribution allowed for the year.',
          }),
          yearToDateContribution: t.Number({ description: 'Amount contributed year-to-date.' }),
          allowedContributionLimit: t.Number({ description: 'Remaining allowed contribution.' }),
        }),
        { description: 'List of contribution limit records.' },
      ),
    }),
  ],
  { description: 'IRA contribution limits and usage for an account.' },
)

export const QueryIRAContributionsResponseSchema = t.Intersect(
  [
    InstructionPollingResponseSchema,
    t.Object({ instructionResult: t.Optional(QueryIRAContributionsResultSchema) }),
  ],
  { description: 'Response containing IRA contribution information for an account.' },
)

export const QueryRecentInstructionResultSchema = t.Intersect(
  [
    PollingInstructionResultSchema,
    t.Object({
      instructionHistory: t.Object(
        {
          historyMaxDepthNumberOfDays: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Maximum look-back window, in days.',
          }),
          historyMaxDepthNumberOfInstruction: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Maximum number of instructions returned.',
          }),
          result: t.Array(t.Unknown(), { description: 'List of matching records.' }),
        },
        { description: 'Recent instruction history.' },
      ),
    }),
  ],
  { description: 'Recent instructions for an account.' },
)

export const QueryRecentInstructionResponseSchema = t.Intersect(
  [
    InstructionPollingResponseSchema,
    t.Object({ instructionResult: t.Optional(QueryRecentInstructionResultSchema) }),
  ],
  { description: 'Response containing recent instructions for an account.' },
)

export const QueryRecentInstructionsSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    accountId: t.String({
      example: 'U399192',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    transactionHistory: t.Object(
      {
        daysToGoBack: t.Number({
          minimum: 1,
          example: 5,
          description: 'Number of days to look back for matching instructions.',
        }),
        transactionType: t.Optional(
          t.UnionEnum(
            [
              'ALL',
              'ACH_INSTRUCTION',
              'PREDEFINED_DESTINATION_INSTRUCTION',
              'WITHDRAWAL',
              'DEPOSIT',
              'DWAC',
              'FOP',
              'EDDA_INSTRUCTION',
              'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
              'CANCEL_INSTRUCTION',
              'DELETE_BANK_INSTRUCTION',
              'EXTERNAL_POSITION_TRANSFER',
              'INTERNAL_CASH_TRANSFER',
              'INTERNAL_POSITION_TRANSFER',
              'COMPLEX_ASSET_TRANSFER',
            ],
            {
              example: 'INTERNAL_CASH_TRANSFER',
              description: 'Type of the transaction.',
              default: undefined,
            },
          ),
        ),
      },
      { description: 'Filter/summary of the transaction history.' },
    ),
  },
  { description: 'Request to query recent instructions for an account.' },
)

export const QueryRecentRecurringEventResultSchema = InstructionResultSchema

export const QueryRecentRecurringEventResponseSchema = t.Intersect(
  [
    InstructionPollingResponseSchema,
    t.Object({ instructionResult: t.Optional(QueryRecentRecurringEventResultSchema) }),
  ],
  { description: 'Response containing recent occurrences of a recurring instruction.' },
)

export const QueryRecentRecurringEventsSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    ibReferenceId: t.Number({
      minimum: 0,
      example: -343872793,
      description: 'Interactive Brokers global identifier of the recurring instruction request.',
    }),
    numberOfTransactions: t.Optional(
      t.Number({
        minimum: 1,
        example: 15,
        description: 'Number of recent transactions to return.',
      }),
    ),
  },
  {
    maxProperties: 3,
    description: 'Request to query recent occurrences of a recurring instruction.',
  },
)

export const QueryRecurringInstructionsSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    accountId: t.String({
      minLength: 1,
      example: 'U399192',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
  },
  { description: 'Request to query recurring instructions for an account.' },
)

export const QueryRecurringInstructionsResultSchema = InstructionResultSchema

export const QueryRecurringInstructionsResponseSchema = t.Object({
  instructionResult: t.Optional(QueryRecurringInstructionsResultSchema),
})

export const QueryWithdrawableAmountsInstructionResultSchema = t.Intersect(
  [
    PollingInstructionResultSchema,
    t.Object({
      accountId: t.String({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      }),
      currency: t.String({ description: 'ISO 4217 currency code (e.g. "USD").' }),
      withdrawableAmount: t.Number({ description: 'Amount available to withdraw.' }),
      withdrawableAmountNoBorrow: t.Number({
        description: 'Amount available to withdraw, excluding borrowing.',
      }),
      allowedTransferAmountToMaster: t.Number({
        description: 'Amount allowed to transfer to the master account.',
      }),
      allowedTransferAmountToMasterNoBorrow: t.Number({
        description: 'Amount allowed to transfer to the master account, excluding borrowing.',
      }),
    }),
  ],
  { description: 'Withdrawable amounts for an account.' },
)

export const QueryWithdrawableAmountsResponseSchema = t.Intersect(
  [
    InstructionPollingResponseSchema,
    t.Object({ instructionResult: t.Optional(QueryWithdrawableAmountsInstructionResultSchema) }),
  ],
  { description: 'Response containing withdrawable amounts for an account.' },
)

export const QueryWithdrawableAmountsWithoutOriginHoldResultSchema = t.Intersect(
  [
    PollingInstructionResultSchema,
    t.Object({
      accountId: t.String({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      }),
      currency: t.String({ description: 'ISO 4217 currency code (e.g. "USD").' }),
      withdrawableAmountWithoutOriginationHold: t.Number({
        description: 'Amount available to withdraw excluding funds under origination hold.',
      }),
      withdrawableAmountWithoutOriginationHoldNoBorrow: t.Number({
        description: 'Amount available to withdraw excluding origination hold and borrowing.',
      }),
    }),
  ],
  { description: 'Withdrawable amounts excluding origination hold.' },
)

export const QueryWithdrawableAmountsWithoutOriginHoldResponseSchema = t.Intersect(
  [
    InstructionPollingResponseSchema,
    t.Object({
      instructionResult: t.Optional(QueryWithdrawableAmountsWithoutOriginHoldResultSchema),
    }),
  ],
  { description: 'Response containing withdrawable amounts excluding origination hold.' },
)

export const QueryWithdrawableCashEquitySchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    accountId: t.String({
      minLength: 1,
      example: 'U399192',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
  },
  { description: 'Request to query withdrawable cash and equity for an account.' },
)

export const QueryWithdrawableCashEquityResultSchema = t.Intersect(
  [
    PollingInstructionResultSchema,
    t.Object({
      accountId: t.String({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      }),
      currency: t.String({ description: 'ISO 4217 currency code (e.g. "USD").' }),
      withdrawableCashAmount: t.Number({ description: 'Cash amount available to withdraw.' }),
      availableEquityValue: t.Number({ description: 'Available equity value of the account.' }),
    }),
  ],
  { description: 'Withdrawable cash and equity for an account.' },
)

export const QueryWithdrawableCashEquityResponseSchema = t.Intersect(
  [
    InstructionPollingResponseSchema,
    t.Object({ instructionResult: t.Optional(QueryWithdrawableCashEquityResultSchema) }),
  ],
  { description: 'Response containing withdrawable cash and equity for an account.' },
)

export const QueryWithdrawableFundsSchema = t.Unknown()

export const RegistrationTaskSchema = t.Object({
  externalId: t.Optional(t.String()),
  formNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  formName: t.Optional(t.String()),
  action: t.Optional(t.String()),
  dateCompleted: t.Optional(t.Date()),
  state: t.Optional(t.String()),
  questionIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  warning: t.Optional(t.String()),
  isRequiredForApproval: t.Optional(t.Boolean()),
  isCompleted: t.Optional(t.Boolean()),
  isDeclined: t.Optional(t.Boolean()),
})

export const RegistrationTasksResponseSchema = t.Object({
  registrationTaskPresent: t.Optional(t.Boolean()),
  empty: t.Optional(t.Boolean()),
  error: t.Optional(ErrorResponseSchema),
  hasError: t.Optional(t.Boolean()),
  errorDescription: t.Optional(t.String()),
  accountId: t.Optional(t.String()),
  status: t.Optional(t.String()),
  description: t.Optional(t.String()),
  state: t.Optional(t.String()),
  registrationTasks: t.Optional(t.Array(RegistrationTaskSchema)),
})

export const RequestDetailSchema = t.Object({
  requestId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dateSubmitted: t.Optional(t.String()),
  status: t.Optional(t.String()),
  accountID: t.Optional(t.String()),
  requestType: t.Optional(t.String()),
})

export const RequestDetailsRequestSchema = t.Object({
  startDate: t.Date(),
  endDate: t.Date(),
  offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
  status: t.Optional(
    t.UnionEnum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'], {
      default: undefined,
    }),
  ),
})

export const RequestDetailsResponseSchema = t.Object({
  requestDetails: t.Optional(t.Array(RequestDetailSchema)),
  offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const RequestInfoResponseSchema = t.Object({
  requestId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  executedAt: t.Optional(t.Date()),
})

export const RequiredFormsRequestSchema = t.Object({
  residenceCountry: t.Optional(t.String()),
  accountType: t.Optional(t.String()),
  applicantType: t.Optional(t.String()),
  processType: t.Optional(t.String()),
  ira: t.Optional(t.Boolean()),
  iraType: t.Optional(t.String()),
  requestedSYEP: t.Optional(t.Boolean()),
  requestedFCBP: t.Optional(t.Boolean()),
  additionalAccount: t.Optional(t.Boolean()),
  additionalApplicant: t.Optional(t.Boolean()),
  mifidCategory: t.Optional(t.String()),
  tradingPermissions: t.Optional(t.Array(t.String())),
  capability: t.Optional(t.Array(t.String())),
  faTradingAccount: t.Optional(t.Boolean()),
})

export const RequiredFormsResponseSchema = t.Object({
  forms: t.Optional(t.Array(t.String())),
  error: t.Optional(ErrorResponseSchema),
  hasError: t.Optional(t.Boolean()),
  errorDescription: t.Optional(t.String()),
})

export const ResponseFileResponseSchema = t.Object({
  isProcessed: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  data: t.Optional(t.Object({})),
  error: t.Optional(ErrorResponseSchema),
  hasError: t.Optional(t.Boolean()),
  errorDescription: t.Optional(t.String()),
})

export const RuleParamSchema = t.Record(t.String(), t.String(), {
  example: { orderside: 'ALL' },
  description:
    'Rule parameter as a single key-value object. The key is the parameter name (e.g. `orderside`) and the value is the parameter value (e.g. `ALL`).',
})

export const RestrictionRuleSchema = t.Object(
  {
    ruleId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5001,
        description: 'Rule ID within the restriction.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'RESTRICTALLORDERS',
        description:
          'Example values: CLOSINGONLY, RESTRICTALLORDERS, CONCENTRATIONLIMIT, RESTRICTEDASSETCLASS, ISSUER, CONID, UNDERLYING, WHITELIST.',
      }),
    ),
    validityType: t.Optional(
      t.String({ example: 'GTC', description: 'GTC = Good Till Cancelled, GTD = Good Till Date.' }),
    ),
    startDate: t.Optional(
      t.String({ example: '01/01/2025', description: 'GTD rules only. Format: MM/dd/yyyy.' }),
    ),
    endDate: t.Optional(
      t.String({ example: '12/31/2025', description: 'GTD rules only. Format: MM/dd/yyyy.' }),
    ),
    params: t.Optional(
      t.Array(RuleParamSchema, {
        description: 'Rule parameters. Absent when the rule has no parameters.',
      }),
    ),
  },
  {
    description:
      'A single rule within a restriction. Field order: `ruleId`, `type`, `validityType`, `startDate`/`endDate` (GTD only), `params` (absent when empty).',
  },
)

export const RestrictionDetailsResponseSchema = t.Object(
  {
    status: t.String({ example: 'ok', description: 'Always `ok` on success.' }),
    restrictionId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1001,
      description: 'Echoed from the request.',
    }),
    name: t.Optional(t.String({ example: 'My Restriction', description: 'Restriction name.' })),
    description: t.Optional(
      t.Union([t.String({ description: 'Restriction description.' }), t.Null()]),
    ),
    message: t.Optional(
      t.Union([
        t.String({ description: 'Shown to users when the restriction triggers.' }),
        t.Null(),
      ]),
    ),
    applicationType: t.Optional(
      t.String({ example: 'Restrict', description: 'Example values: Restrict.' }),
    ),
    usageType: t.Optional(
      t.String({
        example: 'Trading',
        description: 'Example values: Trading, Compliance, Monitor.',
      }),
    ),
    allowOnly: t.Optional(
      t.Union([
        t.String({
          description:
            'Null when not applicable. The value `F` returned by the database is normalized to null.',
        }),
        t.Null(),
      ]),
    ),
    matchAll: t.Optional(
      t.Union([
        t.String({
          description:
            'Null when not applicable. The value `F` returned by the database is normalized to null.',
        }),
        t.Null(),
      ]),
    ),
    isWhiteList: t.Optional(t.String({ example: 'F', description: 'Whitelist flag.' })),
    rules: t.Array(RestrictionRuleSchema, {
      description: 'Rules attached to this restriction. Empty array when none.',
    }),
    tmFrequency: t.Optional(
      t.String({
        example: 'Daily',
        description: 'Trade-monitoring recurrence. Present only when configured.',
      }),
    ),
    tmFirstDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: -807049216,
        description:
          'Trade-monitoring start timestamp in epoch milliseconds. Present only when configured.',
      }),
    ),
  },
  { description: 'Response body for GET /external/restrdetails.' },
)

export const RestrictionScopeResponseSchema = t.Object(
  {
    status: t.String({ example: 'ok', description: 'Always `ok` on success.' }),
    restrictionId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1001,
      description: 'Echoed from the request.',
    }),
    scope: t.String({
      example: 'Active For Family',
      description:
        "The restriction's scope. One of: `Active For Family`, `Active Except`, `Active For Some`, `Inactive`.",
    }),
    accountIds: t.Optional(
      t.Union([
        t.Array(
          t.Union([
            t.String({
              description:
                'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
            }),
            t.Null(),
          ]),
          {
            description:
              'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
          },
        ),
        t.Null(),
      ]),
    ),
    truncated: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Present only for `Active For Some`. `true` if the account list was capped at the configured limit and more accounts exist beyond it; `false` if the full list was returned. Never present for other scopes (`Active Except` is always returned in full, uncapped).',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Response body for GET /external/restrictionscope' },
)

export const SignedJwtEchoRequestSchema = t.Object({
  iss: t.Optional(t.String({ example: 'prodtester' })),
})

export const StatusResponseSchema = t.Object({
  requestId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  problemDetail: t.Optional(t.Record(t.String(), t.Object({}), { writeOnly: true })),
  dateSubmitted: t.Optional(t.Date()),
  fileData: t.Optional(FileDataSchema),
})

export const StmtRequestSchema = t.Object({
  accountId: t.String({ description: 'account id' }),
  accountIds: t.Optional(
    t.Array(t.String(), { example: ['U123', 'U456'], description: "array of account id's" }),
  ),
  startDate: t.String({ description: 'from date' }),
  endDate: t.String({ description: 'to date' }),
  multiAccountFormat: t.Optional(
    t.String({ description: 'possible values are consolidate, concatenate, or customConsolidate' }),
  ),
  cryptoConsolIfAvailable: t.Optional(
    t.Boolean({
      description:
        'crypto consolidate flag, If request contains any accounts with crypto segment, will turn request into Crypto Consolidated',
      default: false,
    }),
  ),
  mimeType: t.Optional(
    t.String({ example: 'application/pdf, text/html, or text/csv', description: 'output format' }),
  ),
  language: t.Optional(
    t.String({
      example: 'en, fr defaults to en (english)',
      description: 'two character ISO language code',
      default: 'en',
    }),
  ),
  gzip: t.Optional(
    t.Boolean({ description: 'to gzip the whole response pass true', default: false }),
  ),
})

export const SynchronousInstructionResponseSchema = InstructionResponseSchema

export const TaskActionSchema = t.Object({
  formNumber: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const TaskActionResponseSchema = t.Object({
  accountId: t.Optional(t.String()),
  taskAction: t.Optional(t.Array(TaskActionSchema)),
})

export const TaxFormRequestSchema = t.Object({
  accountId: t.String({ example: 'UXXXX', description: 'Account id' }),
  year: t.String({ example: '2023', description: 'Tax Year' }),
  type: t.String({
    example: 'ALL,1099,1099R,1042S,8949',
    description:
      'Tax Form Type (can retrieve available tax documents via /api/v1/tax-documents/available)',
  }),
  format: t.String({ example: 'HTML,CSV,PDF', description: 'format' }),
  gzip: t.Optional(
    t.Boolean({ description: 'to gzip the whole response pass true', default: false }),
  ),
})

export const TaxFormResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      dataType: t.Optional(t.String({ description: 'the data type of the value after decoding' })),
      encoding: t.Optional(t.String({ description: 'encoding used for the value' })),
      value: t.Optional(
        t.String({
          description:
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
        }),
      ),
      mimeType: t.Optional(
        t.String({ description: 'mimeType of document after decoding and serializing the value' }),
      ),
      gzip: t.Optional(
        t.Boolean({
          description: 'content encoding flag. Represents whether the response is compressed',
        }),
      ),
      accept: t.Optional(
        t.String({ description: 'specify response media types that are acceptable' }),
      ),
    }),
  ),
})

export const TaxVoucherJWTListWrapperSchema = t.Object({
  taxVoucherRequests: t.Optional(t.Array(TaxVoucherDTOSchema)),
})

export const TokenRequestSchema = t.Object({
  scope: t.Optional(t.String()),
  clientAuthenticationMethod: t.Optional(
    t.UnionEnum(['none', 'private_key_jwt', 'client_secret_basic', 'client_secret_post'], {
      default: undefined,
    }),
  ),
  clientId: t.Optional(t.String()),
  clientSecret: t.Optional(t.String()),
  clientAssertion: t.Optional(t.String()),
  clientAssertionType: t.Optional(t.String()),
})

export const TokenResponseSchema = t.Object({
  access_token: t.Optional(t.String({ description: 'The serialized access token' })),
  refresh_token: t.Optional(
    t.String({ description: 'The serialized refresh token if applicable' }),
  ),
  id_token: t.Optional(t.String({ description: 'The serialized ID token if applicable' })),
  token_type: t.Optional(t.String({ description: 'The token type (e.g., Bearer)' })),
  scope: t.Optional(t.String({ description: 'The space-delimited list of granted scopes' })),
  expires_in: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of seconds from now until the access token expires',
    }),
  ),
})

export const TradeConfirmationRequestSchema = t.Object({
  accountId: t.String({ example: 'UXXXX', description: 'accound id' }),
  startDate: t.String({ example: '20230102', description: 'from date' }),
  endDate: t.String({ example: '20230115', description: 'to date' }),
  mimeType: t.Optional(t.String({ example: 'application/pdf', description: 'output format' })),
})

export const TradeConfirmationResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      dataType: t.Optional(t.String({ description: 'the data type of the value after decoding' })),
      encoding: t.Optional(t.String({ description: 'encoding used for the value' })),
      value: t.Optional(
        t.String({
          description:
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
        }),
      ),
      mimeType: t.Optional(
        t.String({ description: 'mimeType of document after decoding and serializing the value' }),
      ),
      gzip: t.Optional(
        t.Boolean({
          description: 'content encoding flag. Represents whether the response is compressed',
        }),
      ),
      accept: t.Optional(
        t.String({ description: 'specify response media types that are acceptable' }),
      ),
    }),
  ),
})

export const TraditionalBankInstructionVerificationSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    bankInstructionCode: t.UnionEnum(['USACH', 'CAACH', 'ACHUS', 'WIRE'], {
      example: 'ACHUS',
      description: 'Code identifying the type of bank instruction.',
      default: undefined,
    }),
    bankInstructionName: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'TestInstr',
      description: 'Name identifying the saved bank instruction / destination.',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U453454',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    pendingInstructionId: t.Number({
      example: 35354345,
      description: 'Funds and Banking identifier of the pending instruction being verified.',
    }),
    creditAmount1: t.Number({
      example: 1,
      description:
        'First micro-deposit amount used to verify the bank instruction; Order is not important.',
    }),
    creditAmount2: t.Number({
      example: 2,
      description:
        'Second micro-deposit amount used to verify the bank instruction; Order is not important.',
    }),
  },
  {
    minProperties: 7,
    maxProperties: 7,
    description: 'Request to verify a pending bank instruction using micro-deposit amounts.',
  },
)

export const UnauthorizedAccessResponseSchema = t.Object({
  type: t.String({ example: '/simple' }),
  title: t.String({ example: 'Unauthorized' }),
  status: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 402 }),
  detail: t.Optional(t.String({ example: 'The request cannot be fulfilled for the account' })),
})

export const UserNameAvailableResponseSchema = t.Object({
  error: t.Optional(ErrorResponseSchema),
  hasError: t.Optional(t.Boolean()),
  errorDescription: t.Optional(t.String()),
  isValid: t.Optional(t.Boolean()),
  isAvailable: t.Optional(t.Boolean()),
  suggestedUserName: t.Optional(t.Array(t.String(), { uniqueItems: true })),
})

export const UserRestrictionsResponseSchema = t.Object(
  {
    status: t.String({ example: 'ok', description: 'Always `ok` on success.' }),
    userName: t.String({
      example: 'user1',
      description:
        'Echoed from the request. If the supplied `userName` was an alias, the alias is returned as-is.',
    }),
    restrictionIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Restriction IDs for the user. Empty array when none.',
      }),
      { description: 'Restriction IDs for the user. Empty array when none.' },
    ),
  },
  { description: 'Response body for GET /external/restridsforuser' },
)

export const WithdrawFundsInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U46377',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    amount: t.Number({
      multipleOf: 0.01,
      example: 100,
      description: 'Monetary amount for the transaction.',
    }),
    bankInstructionName: t.String({
      minLength: 1,
      maxLength: 150,
      example: 'Instruction',
      description: 'Name identifying the saved bank instruction / destination.',
    }),
    bankInstructionMethod: t.UnionEnum(['ACH', 'WIRE', 'SEPA'], {
      example: 'WIRE',
      description: 'Funding method / payment rail for the bank instruction.',
      default: undefined,
    }),
    dateTimeToOccur: t.Optional(
      t.Date({
        description:
          'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
      }),
    ),
    iraWithdrawalDetail: t.Optional(
      t.Object(
        {
          fedIncomeTaxPercentage: t.Number({
            example: 12,
            description: 'Federal income tax withholding percentage.',
          }),
          stateIncomeTaxPercentage: t.Number({
            example: 10,
            description: 'State income tax withholding percentage.',
          }),
          stateCd: t.String({
            minLength: 1,
            maxLength: 2,
            example: 'TE',
            description: 'Two-letter US state code for tax withholding.',
          }),
          iraWithholdType: t.UnionEnum(
            [
              'DIRECT_ROLLOVER',
              'ROTH_DISTRIBUTION',
              'NORMAL',
              'EARLY',
              'DEATH',
              'EXCESS_CY',
              'EXCESS_PY',
              'EXCESS_SC',
            ],
            {
              example: 'NORMAL',
              description: 'IRA withholding/distribution type.',
              default: undefined,
            },
          ),
        },
        {
          minProperties: 4,
          maxProperties: 4,
          description: 'IRA (US Individual Retirement Account) withdrawal tax/withholding details.',
        },
      ),
    ),
    recurringInstructionDetail: t.Optional(RecurringInstructionDetailRefSchema),
  },
  {
    minProperties: 6,
    maxProperties: 9,
    description: 'Request to withdraw funds from an Interactive Brokers account.',
  },
)

export const WithdrawalBankInstructionSchema = t.Object(
  {
    clientInstructionId: t.Number({
      example: 1012983,
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    }),
    currency: t.String({
      minLength: 1,
      maxLength: 3,
      example: 'USD',
      description: 'ISO 4217 currency code (e.g. "USD").',
    }),
    accountId: t.String({
      minLength: 1,
      maxLength: 32,
      example: 'U223454',
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    sourceDepositInstruction: t.Object(
      {
        name: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 100,
            example: 'Test Instruction Name',
            description: 'Name of the source deposit instruction.',
          }),
        ),
        type: t.Literal('OPEN_BANKING', {
          example: 'OPEN_BANKING',
          description:
            'Type of the source deposit instruction the withdrawal is based on (currently only OPEN_BANKING).',
        }),
        ibReferenceId: t.Optional(
          t.Number({
            example: 459200101,
            description: 'Interactive Brokers global identifier of the request.',
          }),
        ),
      },
      { description: 'Existing deposit instruction the withdrawal link is based on.' },
    ),
  },
  {
    minProperties: 4,
    maxProperties: 4,
    description:
      'Request to create a withdrawal bank instruction based on an existing deposit link.',
  },
)

export const AccountAttributesSchema = t.Object({
  'PrepaidCrypto-P': t.Optional(
    t.Boolean({
      description:
        'Indicates whether account has a prepaid crypto segment (Crypto Plus) with PAXOS.',
    }),
  ),
  'PrepaidCrypto-Z': t.Optional(
    t.Boolean({
      description:
        'Indicates whether account has a prepaid crypto segment (Crypto Plus) with ZEROHASH.',
    }),
  ),
  accountAlias: t.Optional(
    t.Union([
      t.String({
        description: 'User-defined alias assigned to the account for easy identification.',
      }),
      t.Null(),
    ]),
  ),
  accountId: t.Optional(
    t.String({ description: 'Indicates the identifying number for the account.' }),
  ),
  accountStatus: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix epoch timestamp of account opening.',
    }),
  ),
  accountTitle: t.Optional(
    t.String({
      description:
        'A name assigned to the account, typically the account holder name or business entity.',
    }),
  ),
  accountVan: t.Optional(
    t.String({
      description:
        "The account's virtual account number, or otherwise its IB accountId if no VAN is set.",
    }),
  ),
  acctCustType: t.Optional(
    t.String({
      description:
        'Identifies the type of client with which the account is associated, such as an individual or LLC.',
    }),
  ),
  brokerageAccess: t.Optional(
    t.Boolean({
      description:
        'Indicates whether account can receive live orders (do not mix with paper trading).',
    }),
  ),
  businessType: t.Optional(
    t.UnionEnum(
      [
        'IB_SALES',
        'IB_PROSERVE',
        'FA',
        'FA_CLIENT',
        'INTR_BROK',
        'INTR_BROK_CLIENT',
        'FD_CLIENT',
        'INSTITUTIONAL',
        'IB_DEVELOPERS',
      ],
      {
        description:
          'A descriptor of the nature of the account, reflecting the responsible group within IB.',
        default: undefined,
      },
    ),
  ),
  category: t.Optional(
    t.String({
      description: 'Designated account category. Only used in non-standard account structures.',
    }),
  ),
  clearingStatus: t.Optional(
    t.UnionEnum(['A', 'N', 'O', 'C', 'P', 'R', 'E', 'Q'], {
      description:
        'Status of the account with respect to clearing at IB. O is open, P pending, N new, A abandoned, C closed, R rejected.',
      default: undefined,
    }),
  ),
  covestor: t.Optional(t.Boolean({ description: 'Indicates a Covestor account.' })),
  currency: t.Optional(
    t.UnionEnum(
      [
        'AED',
        'AUD',
        'CAD',
        'CHF',
        'CNH',
        'CZK',
        'DKK',
        'EUR',
        'GBP',
        'HKD',
        'HUF',
        'ILS',
        'JPY',
        'MXN',
        'NOK',
        'NZD',
        'PLN',
        'SEK',
        'SGD',
        'USD',
      ],
      { description: 'Base currency of the account.', default: undefined },
    ),
  ),
  desc: t.Optional(
    t.String({ description: 'Internal human-readable description of the account.' }),
  ),
  displayName: t.Optional(
    t.String({
      description:
        'Displayed name of the account in UI. Will reflect either the accountId or accountAlias, if set.',
    }),
  ),
  faClient: t.Optional(
    t.Boolean({ description: 'Indicates that the account is managed by a financial advisor.' }),
  ),
  ibEntity: t.Optional(
    t.UnionEnum(
      ['IBLLC-US', 'IB-CAN', 'IB-UK', 'IB-IE', 'IB-AU', 'IB-HK', 'IB-IN', 'IB-JP', 'IB-SG'],
      { description: 'IB business entity under which the account resides.', default: undefined },
    ),
  ),
  id: t.Optional(t.String({ description: "The account's IB accountId." })),
  noClientTrading: t.Optional(
    t.Boolean({ description: 'Indicates that trading by the client is disabled in the account.' }),
  ),
  parent: t.Optional(
    t.Object(
      {
        accountId: t.Optional(
          t.String({
            description: 'Account ID of the parent account in a multiplex account structure.',
          }),
        ),
        isMChild: t.Optional(
          t.Boolean({
            description: 'Indicates that the given account is a multiplex child account.',
          }),
        ),
        isMParent: t.Optional(
          t.Boolean({
            description: 'Indicates that the given account is itself a multiplex parent account.',
          }),
        ),
        isMultiplex: t.Optional(
          t.Boolean({ description: 'Indicates that the account is a multiplex account.' }),
        ),
        mmc: t.Optional(t.Array(t.Unknown(), { description: 'Money manager client.' })),
      },
      {
        description:
          'Describes account relations in partitioned or multiplexed (segemented) account structures.',
      },
    ),
  ),
  trackVirtualFXPortfolio: t.Optional(
    t.Boolean({
      description: 'Indicates that virtual forex positions are tracked in the account.',
    }),
  ),
  tradingType: t.Optional(
    t.UnionEnum(['IRAMRGN', 'FUTNOPT', 'GPMRGN', 'PMRGN', 'STKCASH', 'STKMRGN', 'STKNOPT'], {
      description:
        'Internal identifier used by IB to reflect the trading permissions of the account.',
      default: undefined,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
        'DEMO',
        'DEMO-BROKER',
        'DEMO-ADVISOR',
        'FNF',
        'INDIVIDUAL',
        'COMPANY',
        'STL',
        'UTMA',
        'PRO-ADV',
        'IRA',
        'TRUST',
      ],
      {
        description:
          'Indicates whether the account exists in production, paper, or demo environments.',
        default: undefined,
      },
    ),
  ),
})

export const AccountSummaryResponseSchema = t.Object(
  {
    accountType: t.Optional(
      t.String({
        description:
          'Describes the unique account type. For standard individual accounts, an empty string is returned.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'If the account is currently non-tradeable, a status message will be dispalyed.',
      }),
    ),
    balance: t.Optional(
      t.Number({ format: 'double', description: 'Returns the total account balance.' }),
    ),
    SMA: t.Optional(
      t.Number({ format: 'double', description: 'Simple Moving Average of the account.' }),
    ),
    buyingPower: t.Optional(
      t.Number({ format: 'double', description: 'Total buying power available for the account.' }),
    ),
    availableFunds: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The amount of equity you have available for trading. For both the Securities and Commodities segments, this is calculated as: Equity with Loan Value – Initial Margin.',
      }),
    ),
    excessLiquidity: t.Optional(
      t.Number({
        format: 'double',
        description: 'The amount of cash in excess of the usual requirement in your account.',
      }),
    ),
    netLiquidationValue: t.Optional(
      t.Number({
        format: 'double',
        description: 'The basis for determining the price of the assets in your account.',
      }),
    ),
    equityWithLoanValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The basis for determining whether you have the necessary assets to either initiate or maintain security assets.',
      }),
    ),
    regTLoan: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The Federal Reserve Board regulation governing the amount of credit that broker dealers may extend to clients who borrow money to buy securities on margin.',
      }),
    ),
    securitiesGVP: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Absolute value of the Long Stock Value + Short Stock Value + Long Option Value + Short Option Value + Fund Value.',
      }),
    ),
    totalCashValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Cash recognized at the time of trade + futures P&L. This value reflects real-time currency positions, including:\n *  Trades executed directly through the FX market.\n *  Trades executed as a result of automatic IB conversions, which occur when you trade a product in a non-base currency.\n *  Trades deliberately executed to close non-base currency positions using the FXCONV destination.\n',
      }),
    ),
    accruedInterest: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Accrued interest is the interest accruing on a security since the previous coupon date. If a security is sold between two payment dates, the buyer usually compensates the seller for the interest accrued, either within the price or as a separate payment.',
      }),
    ),
    regTMargin: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The initial margin requirements calculated under US Regulation T rules for both the securities and commodities segment of your account.',
      }),
    ),
    initialMargin: t.Optional(
      t.Number({ format: 'double', description: 'The available initial margin for the account.' }),
    ),
    maintenanceMargin: t.Optional(
      t.Number({
        format: 'double',
        description: 'The available maintenance margin for the account.',
      }),
    ),
    cashBalances: t.Optional(
      t.Array(
        t.Object({
          currency: t.Optional(
            t.String({
              description:
                'The currency the values represent. Base currency represented as "Total (in {BaseCurrency})"\n',
            }),
          ),
          balance: t.Optional(
            t.Number({
              format: 'double',
              description: 'The total available currency held in the account.',
            }),
          ),
          settledCash: t.Optional(
            t.Number({
              format: 'double',
              description: 'The available settled cash that can be withdrawn from the account.',
            }),
          ),
        }),
        {
          description:
            'An array containing balance information for all currencies held by the account.',
        },
      ),
    ),
  },
  { description: 'Successful return contianing an array of at-a-glance account details.' },
)

export const AdvancedOrderRejectSchema = t.Object(
  {
    orderId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The order ID assigned by IB to the rejected order ticket.',
      }),
    ),
    reqId: t.Optional(
      t.String({ description: "IB's internal identifier assigned to the returned message." }),
    ),
    dismissable: t.Optional(
      t.Array(t.Unknown(), { description: 'Indicates whether this prompt is dismissable.' }),
    ),
    text: t.Optional(
      t.String({
        description:
          'Human-readable text of the messages emitted by IB in response to order submission.',
      }),
    ),
    options: t.Optional(
      t.Array(t.String(), {
        description: 'Choices available to the client in response to the rejection message.',
      }),
    ),
    type: t.Optional(t.String({ description: 'The specific type of message returned.' })),
    messageId: t.Optional(
      t.String({
        description: 'IB internal identifier for the nature or category of the returned message.',
      }),
    ),
    prompt: t.Optional(
      t.Boolean({
        description:
          'Indicates that the message is a prompt offering a set of decisions, one or more of which may permit the rejected order to be resubmitted.',
      }),
    ),
  },
  {
    description:
      'Relates a message generated in response to the rejection of the submitted order ticket. In some cases, it may also present a mechanism to resubmit the same order following a prompted decision.',
  },
)

export const AlertSchema = t.Object(
  {
    order_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The order id (alert id)',
      }),
    ),
    account: t.Optional(t.String({ description: 'The account the alert was attributed to.' })),
    alert_name: t.Optional(t.String({ description: 'The requested name for the alert.' })),
    alert_active: t.Optional(
      t.UnionEnum([1, 0], {
        description: 'Determines if the alert is active [1] or not [0]',
        default: undefined,
      }),
    ),
    order_time: t.Optional(
      t.String({ description: "UTC-formatted time of the alert's creation." }),
    ),
    alert_triggered: t.Optional(
      t.Boolean({ description: 'Confirms if the order is triggered or not.' }),
    ),
    alert_repeatable: t.Optional(
      t.UnionEnum([1, 0], {
        description: 'Confirms if the alert is enabled to occur more than once.',
        default: undefined,
      }),
    ),
  },
  { description: 'An array containing all alerts as separate objects.' },
)

export const AlertActivationRequestSchema = t.Object({
  alertId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The alert Identifier',
  }),
  alertActive: t.UnionEnum([1, 0], {
    description: 'Set whether or not the alert should be active (1) or inactive (0).',
    default: undefined,
  }),
})

export const AlertActivationResponseSchema = t.Object({
  request_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  order_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
    }),
  ),
  success: t.Optional(t.Boolean({ description: 'Displays result status of alert request' })),
  text: t.Optional(t.String({ description: 'Response message to clarify success status reason.' })),
  failure_list: t.Optional(
    t.String({ description: 'If "success" returns false, will list failed order Ids' }),
  ),
})

export const AlertConditionSchema = t.Object({
  condition_type: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The type of condition set.',
    }),
  ),
  conidex: t.Optional(
    t.String({ description: 'Returns conid and exchange in the format "conid@exchange"' }),
  ),
  contract_description_1: t.Optional(
    t.String({ description: 'Includes relevant descriptions (if applicable).' }),
  ),
  condition_operator: t.Optional(t.String({ description: 'Condition operator set for alert.' })),
  condition_trigger_method: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'TriggerMethod value set.',
    }),
  ),
  condition_value: t.Optional(t.String({ description: 'Condition value set.' })),
  condition_logic_bind: t.Optional(t.Boolean({ description: 'Condition logic_bind value set.' })),
  condition_time_zone: t.Optional(t.String({ description: 'Condition timeZone value set.' })),
})

export const AlertCreationRequestSchema = t.Object({
  orderId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'optional; used in case of modification and represent Alert Id',
    }),
  ),
  alertName: t.String({ description: 'Alert name.' }),
  alertMessage: t.String({ description: 'Alert message which will be sent' }),
  alertRepeatable: t.UnionEnum([0, 1], {
    description:
      "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
    default: undefined,
  }),
  email: t.Optional(t.String({ description: 'Email address you want to send email alerts to' })),
  expireTime: t.Optional(
    t.String({
      description:
        'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
    }),
  ),
  iTWSOrdersOnly: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'allow (0) or disallow (1) alerts to trigger alerts through the mobile app',
    }),
  ),
  outsideRth: t.UnionEnum([0, 1], {
    description:
      'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
    default: undefined,
  }),
  sendMessage: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'allow (1) or disallow (0) alerts to trigger email messages',
      default: undefined,
    }),
  ),
  showPopup: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'allow (1) or disallow (0) alerts to trigger TWS Pop-up messages',
    }),
  ),
  tif: t.UnionEnum(['GTC', 'GTD'], {
    description: 'Time in Force duration of alert.',
    default: undefined,
  }),
  conditions: t.Array(
    t.Object({
      conidex: t.String({
        example: '265598@SMART',
        description: 'Concatenation of conid and exchange. Formatted as "conid@exchange"',
      }),
      logicBind: t.UnionEnum(['a', 'o', 'n'], {
        description:
          'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
        default: 'a',
      }),
      operator: t.UnionEnum(['>=', '<=', '>', '<', '=='], {
        description: 'Indicates whether the trigger should be above or below the given value.',
        default: undefined,
      }),
      timeZone: t.Optional(t.String({ description: 'Only needed for some MTA alert condition.' })),
      triggerMethod: t.String({ description: 'Pass the string representation of zero, "0"' }),
      type: t.UnionEnum([1, 3, 4, 5, 6, 7, 8, 9], {
        description:
          'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
        default: undefined,
      }),
      value: t.String({ description: 'Trigger value based on Type.', default: '*' }),
    }),
    { description: 'Container for all conditions applied for an alert to trigger.' },
  ),
})

export const AlertCreationResponseSchema = t.Object({
  request_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Not applicable' }),
  ),
  order_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The tracking number of the alert. Alert identifier internally referenced as order id.',
    }),
  ),
  success: t.Optional(t.Boolean({ description: 'Displays result status of alert request' })),
  text: t.Optional(t.String({ description: 'Response message to clarify submission status.' })),
  order_status: t.Optional(t.String({ description: 'Not applicable' })),
  warning_message: t.Optional(t.String({ description: "Returns 'null'" })),
})

export const AlertDeletionResponseSchema = t.Object({
  request_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Not applicable' }),
  ),
  order_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
    }),
  ),
  success: t.Optional(t.Boolean({ description: 'Displays result status of alert request' })),
  text: t.Optional(t.String({ description: 'Response message to clarify success status reason.' })),
  failure_list: t.Optional(
    t.String({ description: 'If "success" returns false, will list failed order Ids' }),
  ),
})

export const AlertDetailsSchema = t.Object(
  {
    account: t.Optional(t.String({ description: "Requestor's account ID" })),
    order_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "Alert's tracking ID. Can be used for modifying or deleting alerts.",
      }),
    ),
    alertName: t.Optional(t.String({ description: 'Human readable name of the alert.' })),
    tif: t.Optional(t.String({ description: 'Time in Force effective for the Alert' })),
    expire_time: t.Optional(
      t.String({ description: 'Returns the UTC formatted date used in GTD orders.' }),
    ),
    alert_active: t.Optional(
      t.UnionEnum([1, 0], {
        description: 'Returns if the alert is active [1] or disabled [0].',
        default: undefined,
      }),
    ),
    alert_repeatable: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns if the alert can be sent more than once.',
      }),
    ),
    alert_email: t.Optional(
      t.String({
        description: 'Returns the designated email address for sendMessage functionality.',
      }),
    ),
    alert_send_message: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns whether or not the alert will send an email.',
      }),
    ),
    alert_message: t.Optional(
      t.String({
        description: 'Returns the body content of what your alert will report once triggered',
      }),
    ),
    alert_show_popup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns whether or not the alert will trigger TWS Pop-up messages',
      }),
    ),
    alert_play_audio: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns whether or not the alert will play audio',
      }),
    ),
    order_status: t.Optional(
      t.UnionEnum(['Presubmitted', 'Submitted'], {
        description: 'represent order statusAlways returns "Presubmitted".',
        default: undefined,
      }),
    ),
    alert_triggered: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns whether or not the alert was triggered yet.',
      }),
    ),
    fg_color: t.Optional(t.String({ description: 'Foreground color. Not applicable to API.' })),
    bg_color: t.Optional(t.String({ description: 'Background color. Not applicable to API.' })),
    order_not_editable: t.Optional(
      t.Boolean({ description: 'Returns if the order can be edited.' }),
    ),
    itws_orders_only: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns whether or not the alert will trigger mobile notifications.',
      }),
    ),
    alert_mta_currency: t.Optional(
      t.String({
        description: 'Returns currency set for MTA alerts. Only valid for alert type 8 & 9.',
      }),
    ),
    alert_mta_defaults: t.Optional(
      t.String({ description: 'Returns current MTA default values.' }),
    ),
    tool_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "Tracking ID for MTA alerts only. Returns 'null' for standard alerts.",
      }),
    ),
    time_zone: t.Optional(t.String({ description: 'Returned for time-specific conditions.' })),
    alert_default_type: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns default type set for alerts. Configured in Client Portal.',
      }),
    ),
    condition_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns the total number of conditions in the alert.',
      }),
    ),
    condition_outside_rth: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Returns whether or not the alert will trigger outside of regular trading hours.',
      }),
    ),
    conditions: t.Optional(
      t.Array(AlertConditionSchema, { description: 'Returns all conditions' }),
    ),
  },
  { description: 'details of the specified alert' },
)

export const AlertsSchema = t.Array(AlertSchema, { uniqueItems: true })

export const AlgoParamSchema = t.Object({
  guiRank: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Positional ranking for the algo. Used for Client Portal.',
    }),
  ),
  defaultValue: t.Optional(
    t.Union(
      [
        t.String(),
        t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        t.Boolean(),
        t.Number(),
      ],
      { description: 'Default parameter value. Type defined in valueClassName field' },
    ),
  ),
  minValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  maxValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String({ description: 'Parameter name.' })),
  id: t.Optional(t.String({ description: 'Parameter identifier for the algo.' })),
  description: t.Optional(t.String()),
  legalStrings: t.Optional(
    t.Array(t.String(), { description: 'Allowed values for the parameter.' }),
  ),
  required: t.Optional(
    t.Boolean({
      description: 'States whether the parameter is required for the given algo order to place.',
    }),
  ),
  valueClassName: t.Optional(
    t.UnionEnum(['String', 'Boolean', 'Time', 'Double', 'Integer'], {
      description: 'Returns the variable type of the parameter.',
      default: undefined,
    }),
  ),
})

export const AlgosResponseSchema = t.Object(
  {
    algos: t.Optional(
      t.Array(
        t.Object({
          name: t.String({ description: 'Common name of the algo' }),
          id: t.String({ description: 'Algo identifier used for requests.' }),
          parameters: t.Optional(t.Array(AlgoParamSchema)),
        }),
        { description: 'Contains all relevant algos for the contract.' },
      ),
    ),
  },
  { description: 'available algos' },
)

export const AllocationMethodSchema = t.UnionEnum(['A', 'E', 'N', 'C', 'P', 'R', 'S'], {
  description:
    'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
  default: 'N',
})

export const AllocationGroupSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name used to refer to your allocation group. This will be used while placing orders.',
    }),
  ),
  accounts: t.Optional(
    t.Array(
      t.Object({
        amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The total distribution value for each sub-account for user-defined allocation methods.',
          }),
        ),
        name: t.Optional(t.String({ description: 'The accountId of a given sub-account.' })),
      }),
      {
        description:
          'Contains a series of objects depicting which accounts are involved and, for user-defined allocation methods, the distribution value for each sub-account.',
      },
    ),
  ),
  default_method: t.Optional(AllocationMethodSchema),
})

export const AllocationGroupsSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        allocation_method: t.Optional(AllocationMethodSchema),
        size: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Represents the total number of sub-accounts within the group.',
          }),
        ),
        name: t.Optional(t.String({ description: 'The name set for the given allocation group.' })),
      }),
      { description: 'array, which contains all allocation groups under the advisor account' },
    ),
  ),
})

export const AllocationResponseSchema = t.Object({
  id: t.Optional(t.String({ example: 'getAllocation', description: 'Response identifier.' })),
  currency: t.Optional(
    t.String({
      example: 'USD',
      description:
        'Three character currency code. Currency of NAV values, as specified in the request.',
    }),
  ),
  realtime: t.Optional(
    t.Boolean({ description: 'true indicates the response is for current day data.' }),
  ),
  date: t.Optional(
    t.String({
      example: '20240611',
      description: 'The as-of date for the NAV and allocations. Formatted as yyyymmdd.',
    }),
  ),
  allocations: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        long: t.Optional(
          t.Object(
            {
              total: t.Optional(
                t.Object({
                  nav: t.Optional(
                    t.Number({ format: 'double', description: 'Total NAV for long positions.' }),
                  ),
                  weight: t.Optional(
                    t.Number({
                      format: 'double',
                      description:
                        'Total weight for long positions. Multiply by 100 to get as percentage.',
                    }),
                  ),
                }),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Optional(t.String({ description: 'Identifier for the category.' })),
                    name: t.Optional(
                      t.String({ description: 'English display name of the category.' }),
                    ),
                    nav: t.Optional(
                      t.Number({
                        format: 'double',
                        description: 'Amount held in this category. Precision 8.',
                      }),
                    ),
                    weight: t.Optional(
                      t.Number({
                        format: 'double',
                        description:
                          'Proportion of the long portfolio held in this category. Multiply by 100 to get as percentage.',
                      }),
                    ),
                    color: t.Optional(
                      t.String({
                        example: '#007aa0',
                        description: 'RGB color code in hex format.',
                      }),
                    ),
                  }),
                  { description: 'Long allocation entries.' },
                ),
              ),
            },
            { description: 'Long positions allocation breakdown.' },
          ),
        ),
        short: t.Optional(
          t.Object(
            {
              total: t.Optional(
                t.Object({
                  nav: t.Optional(
                    t.Number({ format: 'double', description: 'Total NAV for short positions.' }),
                  ),
                  weight: t.Optional(
                    t.Number({
                      format: 'double',
                      description:
                        'Total weight for short positions. Multiply by 100 to get as percentage.',
                    }),
                  ),
                }),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Optional(t.String({ description: 'Identifier for the category.' })),
                    name: t.Optional(
                      t.String({ description: 'English display name of the category.' }),
                    ),
                    nav: t.Optional(
                      t.Number({
                        format: 'double',
                        description: 'Amount held in this category. Precision 8.',
                      }),
                    ),
                    weight: t.Optional(
                      t.Number({
                        format: 'double',
                        description:
                          'Proportion of the short portfolio held in this category. Multiply by 100 to get as percentage.',
                      }),
                    ),
                    color: t.Optional(
                      t.String({
                        example: '#007aa0',
                        description: 'RGB color code in hex format.',
                      }),
                    ),
                  }),
                  { description: 'Short allocation entries.' },
                ),
              ),
            },
            { description: 'Short positions allocation breakdown.' },
          ),
        ),
      }),
      {
        description:
          'Object keyed by allocation type (FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, or COUNTRY). When type=ALL is requested, multiple keys may be present.\n',
      },
    ),
  ),
  excluded: t.Optional(
    t.Array(t.String(), {
      description: 'Requested accounts that were not included in the result due to an error.',
    }),
  ),
  warning: t.Optional(t.String({ description: 'Warning message, if any.' })),
})

export const FundsSchema = t.Object(
  {
    current_available: t.Optional(
      t.String({ description: 'Describes currently avialable funds in your account for trading.' }),
    ),
    current_excess: t.Optional(t.String({ description: 'Describes total value of the account.' })),
    'Prdctd Pst-xpry Excss': t.Optional(
      t.String({ description: 'Displays predicted post-expiration account value.' }),
    ),
    'Lk Ahd Avlbl Fnds': t.Optional(
      t.String({
        description: 'This value reflects your available funds at the next margin change.',
      }),
    ),
    overnight_available: t.Optional(
      t.String({ description: 'Describes available funds for overnight trading.' }),
    ),
    overnight_excess: t.Optional(
      t.String({
        description:
          'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
      }),
    ),
  },
  { description: 'Contains commodities specific fund values.' },
)

export const AvailableFundsResponseSchema = t.Object(
  {
    total: t.Optional(
      t.Object(
        {
          current_available: t.Optional(
            t.String({
              description: 'Describes currently avialable funds in your account for trading.',
            }),
          ),
          current_excess: t.Optional(
            t.String({ description: 'Describes total value of the account.' }),
          ),
          'Prdctd Pst-xpry Excss': t.Optional(
            t.String({ description: 'Displays predicted post-expiration account value.' }),
          ),
          'Lk Ahd Avlbl Fnds': t.Optional(
            t.String({
              description: 'This value reflects your available funds at the next margin change.',
            }),
          ),
          'Lk Ahd Excss Lqdty': t.Optional(
            t.String({
              description:
                '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
            }),
          ),
          overnight_available: t.Optional(
            t.String({ description: 'Describes available funds for overnight trading.' }),
          ),
          overnight_excess: t.Optional(
            t.String({
              description:
                'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
            }),
          ),
          buying_power: t.Optional(
            t.String({
              description:
                'Describes the total buying power of the account including existing balance with margin.',
            }),
          ),
          leverage: t.Optional(t.String({ description: 'Describes the total combined leverage.' })),
          'Lk Ahd Nxt Chng': t.Optional(
            t.String({
              description: "Describes when the next 'Look Ahead' calculation will take place.",
            }),
          ),
          day_trades_left: t.Optional(
            t.String({
              description:
                'Describes the number of trades remaining before flagging the Pattern Day Trader status. "Unlimited" is used for existing Pattern Day Traders.',
            }),
          ),
        },
        { description: 'total values' },
      ),
    ),
    'Crypto at Paxos': t.Optional(FundsSchema),
    commodities: t.Optional(FundsSchema),
    securities: t.Optional(
      t.Object(
        {
          current_available: t.Optional(
            t.String({
              description: 'Describes currently avialable funds in your account for trading.',
            }),
          ),
          current_excess: t.Optional(
            t.String({ description: 'Describes total value of the account.' }),
          ),
          'Prdctd Pst-xpry Excss': t.Optional(
            t.String({ description: 'Displays predicted post-expiration account value.' }),
          ),
          SMA: t.Optional(t.String()),
          'Lk Ahd Avlbl Fnds': t.Optional(
            t.String({
              description: 'This value reflects your available funds at the next margin change.',
            }),
          ),
          'Lk Ahd Excss Lqdty': t.Optional(
            t.String({
              description:
                '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
            }),
          ),
          overnight_available: t.Optional(
            t.String({ description: 'Describes available funds for overnight trading.' }),
          ),
          overnight_excess: t.Optional(
            t.String({
              description:
                'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
            }),
          ),
          leverage: t.Optional(t.String({ description: 'Describes the total combined leverage.' })),
        },
        { description: 'Contains an overview of Security specific fund values.' },
      ),
    ),
  },
  { description: 'Contains a combined overview of Commidity, Security and Crypto fund values.' },
)

export const BondFiltersResponseSchema = t.Object({
  bondFilters: t.Optional(
    t.Array(
      t.Object({
        displayText: t.Optional(
          t.UnionEnum(['Maturity Date', 'Issue Date', 'Coupon', 'Currency'], {
            description:
              'An identifier used to document returned options/values. This can be thought of as a key value.',
            default: undefined,
          }),
        ),
        columnId: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Used for user interfaces. Internal use only.',
          }),
        ),
        options: t.Optional(
          t.Array(
            t.Object({
              text: t.Optional(
                t.String({
                  description:
                    'In some instances, a text value will be returned, which indicates the standardized value format such as plaintext dates, rather than solely numerical values.',
                }),
              ),
              value: t.String({
                description:
                  'Returns value directly correlating to the displayText key. This may include exchange, maturity date, issue date, coupon, or currency.',
              }),
            }),
            {
              description:
                'Contains all objects with values corresponding to the parent displayText key.',
            },
          ),
        ),
      }),
      { description: 'Contains all filters pertaining to the given issuerId' },
    ),
  ),
})

export const BrokerageSessionInitRequestSchema = t.Object({
  publish: t.Optional(
    t.Boolean({
      description:
        'publish brokerage session token at the same time when brokerage session initialized. If set false, then session token should be published before calling init. Setting true is preferred way.',
    }),
  ),
  compete: t.Optional(
    t.Boolean({
      description:
        'Determines if other brokerage sessions should be disconnected to prioritize this connection.',
    }),
  ),
})

export const BrokerageSessionStatusSchema = t.Object({
  authenticated: t.Optional(
    t.Boolean({ description: 'Returns whether your brokerage session is authenticated or not.' }),
  ),
  established: t.Optional(
    t.Boolean({
      description:
        'Returns whether your brokerage session is fully established and ready to handle requests. Set to true when the login message is received from underlying brokerage infrastructure, indicating authentication is complete and account information is loaded.',
    }),
  ),
  competing: t.Optional(
    t.Boolean({
      description: 'Returns whether you have a competing brokerage session in another connection.',
    }),
  ),
  connected: t.Optional(
    t.Boolean({ description: 'Returns whether you are connected to the gateway or not.' }),
  ),
  message: t.Optional(
    t.String({ description: 'A message about your authenticate status if any.' }),
  ),
  MAC: t.Optional(t.String({ description: 'Device MAC information.' })),
  serverInfo: t.Optional(
    t.Object({
      serverName: t.Optional(
        t.String({ description: 'IBKR server information. Internal use only.' }),
      ),
      serverVersion: t.Optional(
        t.String({ description: 'IBKR version information. Internal use only.' }),
      ),
    }),
  ),
  hardware_info: t.Optional(t.String({ description: 'Client Portal use only.' })),
  fail: t.Optional(
    t.String({ description: 'Returns the reason for failing to retrieve authentication status.' }),
  ),
})

export const TwsInvestDivestCashTransferSchema = t.Object(
  {
    account: t.Optional(t.String({ description: 'Account the cash transfer applies to.' })),
    amt: t.Optional(t.String({ description: 'Amount of cash to transfer, expressed in `ccy`.' })),
    batchNumber: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Batch grouping used to order the submitted transfers.',
      }),
    ),
    ccy: t.Optional(t.String({ description: 'Currency of the cash transfer (ISO 4217).' })),
    destinationModel: t.Optional(t.String({ description: 'Model receiving the cash.' })),
    sourceModel: t.Optional(
      t.String({
        description: 'Model supplying the cash (e.g. `Core` for the independent cash pool).',
      }),
    ),
  },
  {
    description:
      'Cash transfer between a source and destination model produced by the TWS invest/divest planner.',
  },
)

export const CashAnalyzerResponseSchema = t.Object(
  {
    cashTransfers: t.Optional(
      t.Array(TwsInvestDivestCashTransferSchema, {
        description: 'Cash transfers required by the current allocation plan.',
      }),
    ),
    error: t.Optional(
      t.Union([
        t.String({ description: 'Error message produced by the analyzer, or `null` if none.' }),
        t.Null(),
      ]),
    ),
    fxconvorders: t.Optional(
      t.Array(t.Object({}), { description: 'FX conversion orders required to fund the plan.' }),
    ),
    marginWarning: t.Optional(
      t.Boolean({ description: 'True if the plan would trigger a margin warning.' }),
    ),
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Request identifier echoed from the originating request.',
      }),
    ),
    subscriptionStatus: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Describes if the model is in polling mode.',
      }),
    ),
    success: t.Optional(
      t.Boolean({ description: 'Signifies that the analyzer completed successfully.' }),
    ),
    transfersInstructionId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      }),
    ),
  },
  {
    description:
      'Response envelope returned by `/fa/model/cash-analyzer`, summarizing the cash transfers, FX conversion orders, and margin warnings for the currently pending model allocation plan.\n',
  },
)

export const CategoryTreeResponseSchema = t.Object({
  categories: t.Optional(
    t.Object(
      {
        categoryId: t.Optional(
          t.Object(
            {
              name: t.Optional(t.String({ description: 'Category name.' })),
              parent_id: t.Optional(
                t.String({ description: 'Identifier of parent category (if applicable).' }),
              ),
              markets: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'List of affiliated markets (if applicable).',
                }),
              ),
            },
            { description: 'Category identifier.' },
          ),
        ),
      },
      { description: 'A JSON object containing all category IDs and their relevant information.' },
    ),
  ),
})

export const IndividualComboPositionSchema = t.Object({
  acctId: t.Optional(
    t.String({ description: 'IB accountId of an account with a position in the requested conid.' }),
  ),
  assetClass: t.Optional(t.String({ description: 'Asset class of the requested instrument.' })),
  avgCost: t.Optional(t.Number({ description: "The account's average cost for its position." })),
  avgPrice: t.Optional(t.Number({ description: "The account's average price for its position." })),
  conExchMap: t.Optional(t.Array(t.Unknown())),
  conid: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'IB contract ID for the instrument.',
    }),
  ),
  contractDesc: t.Optional(
    t.String({ description: 'Human-readable description of the instrument.' }),
  ),
  currency: t.Optional(t.String({ description: 'Currency in which the instrument trades.' })),
  exchs: t.Optional(t.Union([t.Object({}), t.Null()])),
  exerciseStyle: t.Optional(
    t.Union([t.String({ description: 'Style of exercise for options.' }), t.Null()]),
  ),
  expiry: t.Optional(t.String({ description: 'Expiration of instrument, if applicable.' })),
  mktPrice: t.Optional(
    t.Number({
      description: "Current market price of the instrument, in the instrument's currency.",
    }),
  ),
  mktValue: t.Optional(
    t.Number({
      description:
        "Current market value of the account's position in the instrument, in the instrument's currency.",
    }),
  ),
  multiplier: t.Optional(t.Number({ description: "Instrument's multiplier, if applicable." })),
  position: t.Optional(t.Number({ description: 'Size of position in units of instrument.' })),
  putOrCall: t.Optional(
    t.UnionEnum(['P', 'C', 'None'], {
      description: 'The right of an options contract, if applicable.',
      default: undefined,
    }),
  ),
  realizedPnl: t.Optional(
    t.Number({ description: "Realized PnL for the instrument in the instrument's currency." }),
  ),
  strike: t.Optional(t.String({ description: 'Strike price, if applicable. Returned as string.' })),
  undConid: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Contract ID of underlying instrument, if applicable.',
    }),
  ),
  unrealizedPnl: t.Optional(
    t.Number({ description: 'Unrealized PnL for the instrument in the account.' }),
  ),
})

export const ComboPositionResponseSchema = t.Array(
  t.Object({
    description: t.Optional(
      t.String({ description: 'The ratio and conids included in the position.' }),
    ),
    legs: t.Optional(
      t.Array(
        t.Object({
          conid: t.Optional(t.String({ description: 'Contract identifier of the given leg.' })),
          ratio: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Ratio of the leg compared to the quantity.',
            }),
          ),
        }),
        { description: 'List of the legs that make up a position.' },
      ),
    ),
    name: t.Optional(t.String({ description: 'Internal identifier of a combination position.' })),
    positions: t.Optional(
      t.Array(IndividualComboPositionSchema, {
        description: 'List of the positions that make up a combination.',
      }),
    ),
  }),
  { description: 'Array of objects each containing a single combo position.' },
)

export const ContractInfoSchema = t.Object({
  cfi_code: t.Optional(t.String({ description: 'Classification of Financial Instrument codes' })),
  symbol: t.Optional(t.String({ description: 'Underlying symbol' })),
  cusip: t.Optional(
    t.Union([
      t.String({
        description: 'Returns the CUSIP for the given instrument. Only used in BOND trading.',
      }),
      t.Null(),
    ]),
  ),
  expiry_full: t.Optional(
    t.String({ description: 'Returns the expiration month of the contract.' }),
  ),
  con_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Indicates the contract identifier of the given contract.',
    }),
  ),
  maturity_date: t.Optional(
    t.String({ description: 'Indicates the final maturity date of the given contract.' }),
  ),
  industry: t.Optional(t.String({ description: 'Specific group of companies or businesses.' })),
  instrument_type: t.Optional(t.String({ description: 'Asset class of the instrument.' })),
  trading_class: t.Optional(t.String({ description: 'Designated trading class of the contract.' })),
  valid_exchanges: t.Optional(
    t.String({ description: 'Comma separated list of support exchanges or trading venues.' }),
  ),
  allow_sell_long: t.Optional(t.Boolean({ description: 'Allowed to sell shares you own.' })),
  is_zero_commission_security: t.Optional(
    t.Boolean({ description: 'Indicates if the contract supports zero commission trading.' }),
  ),
  local_symbol: t.Optional(
    t.String({
      description: "Contract's symbol from primary exchange. For options it is the OCC symbol.",
    }),
  ),
  contract_clarification_type: t.Optional(t.String()),
  classifier: t.Optional(t.String()),
  currency: t.Optional(t.String({ description: 'Base currency contract is traded in.' })),
  text: t.Optional(
    t.String({
      description: 'Indicates the display name of the contract, as shown with Client Portal.',
    }),
  ),
  underlying_con_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Underlying contract identifier for the requested contract.',
    }),
  ),
  r_t_h: t.Optional(
    t.Boolean({
      description: 'Indicates if the contract can be traded outside regular trading hours or not.',
    }),
  ),
  multiplier: t.Optional(t.String({ description: 'Indicates the multiplier of the contract.' })),
  underlying_issuer: t.Optional(
    t.String({ description: 'Indicates the issuer of the underlying.' }),
  ),
  contract_month: t.Optional(
    t.String({ description: 'Indicates the year and month the contract expires.' }),
  ),
  company_name: t.Optional(
    t.String({ description: 'Indicates the name of the company or index.' }),
  ),
  smart_available: t.Optional(
    t.Boolean({ description: 'Indicates if the contract can be smart routed or not.' }),
  ),
  exchange: t.Optional(
    t.String({
      description: 'Indicates the primary exchange for which the contract can be traded.',
    }),
  ),
  category: t.Optional(
    t.String({ description: 'Indicates the industry category of the instrument.' }),
  ),
})

export const ContractRulesSchema = t.Object(
  {
    algoEligible: t.Optional(
      t.Boolean({ description: 'Indicates if the contract can trade algos or not.' }),
    ),
    allOrNoneEligible: t.Optional(
      t.Boolean({ description: 'indicates all or non option is eligible for given contract.' }),
    ),
    costReport: t.Optional(
      t.Boolean({
        description:
          'Indicates whether or not a cost report has been requested (Client Portal only).',
      }),
    ),
    canTradeAcctIds: t.Optional(
      t.Array(t.String(), {
        description: 'Indicates permitted accountIDs that may trade the contract.',
      }),
    ),
    error: t.Optional(
      t.Union([
        t.String({
          description:
            'If rules information can not be received for any reason, it will be expressed here.',
        }),
        t.Null(),
      ]),
    ),
    orderTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'limit',
            'midprice',
            'market',
            'stop',
            'stop_limit',
            'mit',
            'lit',
            'trailing_stop',
            'trailing_stop_limit',
            'relative',
            'marketonclose',
            'limitonclose',
          ],
          { default: undefined },
        ),
        { description: 'Indicates permitted order types for use with standard quantity trading.' },
      ),
    ),
    ibAlgoTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'limit',
            'stop_limit',
            'lit',
            'trailing_stop_limit',
            'relative',
            'marketonclose',
            'limitonclose',
          ],
          { default: undefined },
        ),
        { description: 'Indicates permitted algo types for use with the given contract.' },
      ),
    ),
    fraqTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'limit',
            'market',
            'stop',
            'stop_limit',
            'mit',
            'lit',
            'trailing_stop',
            'trailing_stop_limit',
          ],
          { default: undefined },
        ),
        { description: 'Indicates permitted order types for use with fractional trading.' },
      ),
    ),
    forceOrderPreview: t.Optional(
      t.Boolean({
        description: 'Indicates if the order preview is forced upon the user before submission.',
      }),
    ),
    cqtTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'limit',
            'market',
            'stop',
            'stop_limit',
            'mit',
            'lit',
            'trailing_stop',
            'trailing_stop_limit',
          ],
          { default: undefined },
        ),
        { description: 'Indicates accepted order types for use with cash quantity.' },
      ),
    ),
    orderDefaults: t.Optional(
      t.Object(
        {
          LMT: t.Optional(
            t.Object({
              LP: t.Optional(t.String({ description: 'Indicates a Limit Price default value.' })),
            }),
          ),
        },
        { description: 'Indicates default order type for the given security type.' },
      ),
    ),
    orderTypesOutside: t.Optional(
      t.Array(
        t.UnionEnum(['limit', 'stop_limit', 'lit', 'trailing_stop_limit', 'relative'], {
          default: undefined,
        }),
        {
          description: 'Indicates permitted order types for use outside of regular trading hours.',
        },
      ),
    ),
    defaultSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Default total quantity value for orders.',
      }),
    ),
    cashSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Default cash value quantity.',
      }),
    ),
    sizeIncrement: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Indicates quantity increase for the contract.',
      }),
    ),
    tifTypes: t.Optional(
      t.Array(
        t.String({
          description:
            'Defines supported time in force values by order types.  Returned in the format of `{TIF}/{OrderType},{OrderType}`. If an `a` is displayed, the tif is supported with algos. If an `o` is displayed, the tif is supported outside of regular trading hours.\n',
        }),
        { description: 'Indicates allowed tif types supported for the contract.' },
      ),
    ),
    fractionsInTif: t.Optional(
      t.Boolean({
        description:
          'When true, fractional and cash-quantity support depends on the TIF.  Fractional size is allowed only if the selected tifTypes entry has fqt and the order type is in fraqTypes.  Cash quantity is allowed only if the entry has cqt and the order type is cqtTypes. When the field is absent, the existing behavior applies.\n',
      }),
    ),
    tifDefaults: t.Optional(
      t.Object(
        {
          TIF: t.Optional(
            t.UnionEnum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'], {
              description: 'The default TIF type for orders.',
              default: undefined,
            }),
          ),
          SIZE: t.Optional(t.String({ description: 'The default size value for orders.' })),
          DEFAULT_ACCT: t.Optional(
            t.String({ description: 'default account (multi account only)' }),
          ),
          PMALGO: t.Optional(t.Boolean()),
        },
        {
          description:
            "Object containing details about your TIF value defaults. These defaults can be viewed and modified in TWS's within the Global Configuration.\n",
        },
      ),
    ),
    limitPrice: t.Optional(
      t.Number({ description: 'Default limit price for the given contract.' }),
    ),
    stopPrice: t.Optional(t.Number({ description: 'Default stop price for the given contract.' })),
    orderOrigination: t.Optional(
      t.Union([
        t.String({
          description:
            'Order origin designation for US securities options and Options Clearing Corporation',
        }),
        t.Null(),
      ]),
    ),
    preview: t.Optional(
      t.Boolean({
        description: 'Indicates if the order preview is required (for client portal only)',
      }),
    ),
    displaySize: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Standard display increment rule for the instrument.',
        }),
        t.Null(),
      ]),
    ),
    fraqInt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Indicates decimal places for fractional order size.',
      }),
    ),
    cashCcy: t.Optional(t.String({ description: 'Indicates base currency for the instrument.' })),
    cashQtyIncr: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Indicates cash quantity increment rules.',
      }),
    ),
    priceMagnifier: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            "Signifies the magnifier of a given contract. This is separate from the price multiplier, and will typically return 'null'\n",
        }),
        t.Null(),
      ]),
    ),
    negativeCapable: t.Optional(
      t.Boolean({
        description:
          'Indicates if the value of the contract can be negative (true) or if it is always positive (false).',
      }),
    ),
    incrementType: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Indicates the type of increment style.',
      }),
    ),
    incrementRules: t.Optional(
      t.Array(
        t.Object({
          lowerEdge: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
            }),
          ),
          increment: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'The price of the instrument must be submitted as a mulitple of the increment value.',
            }),
          ),
        }),
        { description: 'Indicates increment rule values including lowerEdge and increment value.' },
      ),
    ),
    hasSecondary: t.Optional(t.Boolean()),
    modTypes: t.Optional(
      t.Array(t.Unknown(), {
        description: 'Lists the available order types supported when modifying the order.',
      }),
    ),
    increment: t.Optional(t.Number({ description: 'Minimum increment values for prices' })),
    incrementDigits: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of decimal places to indicate the increment value.',
      }),
    ),
  },
  { description: 'detailed contract information' },
)

export const CurrencyPairsSchema = t.Record(
  t.String(),
  t.Array(
    t.Object({
      symbol: t.Optional(
        t.String({ description: 'The official symbol of the given currency pair.' }),
      ),
      conid: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The official contract identifier of the given currency pair.',
        }),
      ),
      ccyPair: t.Optional(t.String({ description: 'Returns the symbol counterpart.' })),
    }),
  ),
)

export const DeliveryOptionsSchema = t.Object({
  E: t.Optional(
    t.Array(
      t.Object({
        NM: t.Optional(t.String({ description: 'Returns the human readable device name.' })),
        I: t.Optional(t.String({ description: 'Returns the deice identifier.' })),
        UI: t.Optional(t.String({ description: 'Returns the unique device ID.' })),
        A: t.Optional(t.String({ description: 'Device is enabled or not.' })),
      }),
      { description: 'Returns an array of device information.' },
    ),
  ),
  M: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Email option is enabled or not.',
    }),
  ),
})

export const DetailedContractInformationSchema = t.Object(
  {
    currencyType: t.Optional(
      t.String({
        description:
          'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
      }),
    ),
    rc: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns the data identifier (Internal Use Only).',
      }),
    ),
    view: t.Optional(
      t.Array(t.String(), { description: 'Returns the accountIds being viewed and returned.' }),
    ),
    nd: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Returns the total data points.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'Returns the request identifier, getPerformanceAllPeriods.' }),
    ),
    included: t.Optional(
      t.Array(t.String(), { description: 'Returns an array containing accounts reviewed.' }),
    ),
    pm: t.Optional(
      t.String({ description: 'Portfolio Measure. Used to indicate TWR or MWR values returned.' }),
    ),
  },
  {
    additionalProperties: t.Object(
      {
        lastSuccessfulUpdate: t.Optional(
          t.String({
            description:
              'Returns the datetime in EST of the last successful call to the /pa endpoint.',
          }),
        ),
        start: t.Optional(
          t.String({ description: 'Returns the start date of the request range.' }),
        ),
        periods: t.Optional(
          t.Array(t.String(), {
            description: 'Returns the valid period values returned by the /pa/allperiods endpoint.',
          }),
        ),
        end: t.Optional(t.String({ description: 'Returns the end date of the request range.' })),
        baseCurrency: t.Optional(
          t.String({ description: 'Clarifies the base currency of the primary accountId.' }),
        ),
      },
      {
        additionalProperties: t.Object(
          {
            cps: t.Optional(
              t.Array(t.Number(), {
                description:
                  'Returns the object containing the Cumulative performance data. Correlates to the same index position of data reutnred by the "nav" field.',
              }),
            ),
            dates: t.Optional(
              t.Array(t.String(), {
                description: 'Returns the dates corresponding to the frequency of data.',
              }),
            ),
            freq: t.Optional(
              t.String({ description: 'Returns the determining frequency of the data range.' }),
            ),
            nav: t.Optional(
              t.Array(t.Number(), {
                description:
                  'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
              }),
            ),
            startNav: t.Optional(
              t.Object(
                {
                  date: t.Optional(
                    t.String({
                      description: "Returns the starting date for the current period's NAV range.",
                    }),
                  ),
                  val: t.Optional(
                    t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      description:
                        'Returns the inital NAV value of {Period Range} from the current date.',
                    }),
                  ),
                },
                { description: 'Returns the starting data for the current NAV details.' },
              ),
            ),
          },
          { description: 'Returns the performance data for the given period value.' },
        ),
        description: 'Contains the relevant performance data for the specified accountId.',
      },
    ),
  },
)

export const DisclaimerInfoSchema = t.Object({
  FC: t.Optional(t.String({ description: 'Returns the Typecode for the given disclaimer.' })),
  DT: t.Optional(t.String({ description: 'Returns the Disclaimer message.' })),
})

export const DynAccountSearchResponseSchema = t.Object({
  matchedAccounts: t.Optional(
    t.Array(
      t.Object({
        accountId: t.Optional(
          t.String({
            description: 'Returns a matching account ID that corresponds to the matching value.',
          }),
        ),
        alias: t.Optional(
          t.String({
            description:
              'Returns the corresponding alias or alternative name for the specific account ID. May be a duplicate of the accountId value in most cases.',
          }),
        ),
        allocationId: t.Optional(
          t.String({
            description: 'Returns the allocation identifier used internally for the account.',
          }),
        ),
      }),
      {
        description:
          'Contains a series of objects that pertain to the account information requested.',
      },
    ),
  ),
  pattern: t.Optional(
    t.String({ description: 'Displays the searchPattern used for the request.' }),
  ),
})

export const ErrorOnlyResponseSchema = t.Object({
  error: t.Optional(t.String({ description: 'error reason' })),
})

export const ErrorResponse2Schema = t.Object({
  error: t.Optional(t.String({ description: 'error reason' })),
  statusCode: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'mimic response status code',
    }),
  ),
})

export const FailedTickleResponseSchema = t.Object({
  error: t.Optional(t.String({ description: 'reason why tickle was accepted by not processed' })),
})

export const FeaturesSchema = t.Object({
  symbol: t.Optional(
    t.Array(
      t.Object({
        symbol: t.Optional(t.String({ description: 'The requested symbol value.' })),
        conid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Contract identifier for the specific symbol',
          }),
        ),
        underlyingConid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: "Contract identifier for the future's underlying contract.",
          }),
        ),
        expirationDate: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Expiration date of the specific future contract.',
          }),
        ),
        ltd: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Last trade date of the future contract.',
          }),
        ),
        shortFuturesCutOff: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Represents the final day for contract rollover for shorted futures.',
          }),
        ),
        longFuturesCutOff: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Represents the final day for contract rollover for long futures.',
          }),
        ),
      }),
      {
        description:
          'Displayed as the string of your symbol Contains a series of objects for each symbol that matches the requested.\n',
      },
    ),
  ),
})

export const ForecastDetailsResponseSchema = t.Object({
  conid_yes: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Contract identifier of "yes" contract',
    }),
  ),
  conid_no: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Contract identifier of "no" contract',
    }),
  ),
  question: t.Optional(
    t.String({ description: 'Contract question (i.e. "Will this happen on this date?")' }),
  ),
  side: t.Optional(t.String({ description: '"Y" or "N", yes or no contract.' })),
  strike_label: t.Optional(t.String({ description: 'Strike label to display.' })),
  strike: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Contract strike.' }),
  ),
  exchange: t.Optional(t.String({ description: 'Contract exchange.' })),
  expiration: t.Optional(t.String({ description: 'Contract expiration date in YYYYMMDD format.' })),
  symbol: t.Optional(t.String({ description: 'Contract symbol.' })),
  category: t.Optional(
    t.String({
      description: 'The affiliated market category declared in /forecast/category/tree.',
    }),
  ),
  logo_category: t.Optional(
    t.String({ description: 'Logo category to use in logo service to get image.' }),
  ),
  measured_period: t.Optional(t.String({ description: 'measured period' })),
  market_name: t.Optional(t.String({ description: "name of contract's market." })),
  underlying_conid: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Immediate underlier to contract (i.e. future conid for FOPs)',
    }),
  ),
  payout: t.Optional(t.Number({ format: 'double', description: 'Ratio of payout scaling.' })),
})

export const ForecastMarketResponseSchema = t.Object({
  market_name: t.Optional(t.String({ description: 'Market contract identifier.' })),
  exchange: t.Optional(
    t.String({ description: 'Exchange that was passed in request or determined internally.' }),
  ),
  symbol: t.Optional(t.String({ description: 'Market symbol.' })),
  logo_category: t.Optional(
    t.String({ description: 'Logo category to use in logo service to retrieve image.' }),
  ),
  exclude_historical_data: t.Optional(
    t.Boolean({
      description: 'Indicates whether UI should or should not display underlying chart.',
    }),
  ),
  payout: t.Optional(t.Number({ format: 'double', description: 'Ratio of payout scaling.' })),
  contracts: t.Optional(
    t.Array(
      t.Object({
        conid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Market contract identifier.',
          }),
        ),
        side: t.Optional(t.String({ description: '"Y" or "N" denoting a Yes or No contract.' })),
        expiration: t.Optional(
          t.String({ description: 'Contract expiration date in YYYYMMDD format.' }),
        ),
        strike: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Contract strike price.',
          }),
        ),
        strike_label: t.Optional(t.String({ description: 'Strike label to display.' })),
        expiry_label: t.Optional(
          t.String({ description: 'Label UI to show for the expiration tabs.' }),
        ),
        underlying_conid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Immediate underlier to contract (i.e. future conid for FOPs).',
          }),
        ),
        time_specifier: t.Optional(t.String({ description: 'Specified date of expiration.' })),
      }),
      { description: 'List of contracts matching the requested market.' },
    ),
  ),
})

export const ForecastRulesResponseSchema = t.Object({
  asset_class: t.Optional(t.String({ description: 'Product asset class.' })),
  description: t.Optional(t.String({ description: 'Long product description.' })),
  market_name: t.Optional(t.String({ description: "Name of the contract's market." })),
  measured_period: t.Optional(t.String({ description: 'Measured period of the contract.' })),
  threshold: t.Optional(
    t.String({ description: 'Either strike or strike label depending on contract type.' }),
  ),
  source_agency: t.Optional(t.String({ description: "Name of the contract's source agency." })),
  data_and_resolution_link: t.Optional(
    t.String({ description: 'Link to data from source agency.' }),
  ),
  last_trade_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last trade time in epoch seconds.',
    }),
  ),
  product_code: t.Optional(t.String({ description: 'Product code (symbol).' })),
  market_rules_link: t.Optional(t.String({ description: 'Link to market rules document.' })),
  release_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Release time in epoch seconds.',
    }),
  ),
  payout_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Payout time in epoch seconds.',
    }),
  ),
  payout: t.Optional(t.String({ description: 'Formatted payout amount.' })),
  price_increment: t.Optional(t.String({ description: 'Formatted price increment amount.' })),
  exchange_timezone: t.Optional(t.String({ description: 'Exchange timezone.' })),
})

export const ForecastSchedulesResponseSchema = t.Object({
  timezone: t.Optional(t.String({ description: 'Exchange timezone of event contract.' })),
  trading_schedules: t.Optional(
    t.Array(
      t.Object({
        day_of_week: t.Optional(
          t.String({
            description: 'Provides the day of the week corresponding to the trading schedule.',
          }),
        ),
        trading_times: t.Optional(
          t.Array(
            t.Object({
              open: t.Optional(
                t.String({ description: 'The opening time for the given trading session.' }),
              ),
              close: t.Optional(
                t.String({ description: 'The closing time for the given trading session.' }),
              ),
            }),
            {
              description:
                'List containing the opening times for the event contract. Multiple trading blocks may be returned if the contract has an intraday trading closure.',
            },
          ),
        ),
      }),
      { description: 'List containing trading objects for each date.' },
    ),
  ),
})

export const FyiEnableDeviceOptionSchema = t.Object({
  deviceName: t.Optional(t.String()),
  deviceId: t.Optional(t.String()),
  uiName: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean({ description: 'enable or disable device' })),
})

export const FyiSettingsSchema = t.Array(
  t.Object({
    A: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Returns ony if the subscription can be disabled/enabled manually. See /fyi/settings/{typecode} for how to enable/disable.\n',
      }),
    ),
    FC: t.Optional(
      t.String({ description: 'Fyi code for enabling or disabling the notification.' }),
    ),
    H: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Disclaimer if the notification was read.',
      }),
    ),
    FD: t.Optional(t.String({ description: 'Returns a detailed description of the topic.' })),
    FN: t.Optional(
      t.String({ description: 'Returns a human readable title for the notification.' }),
    ),
  }),
)

export const FyiVTSchema = t.Object({
  V: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns 1 to state message was acknowledged.',
    }),
  ),
  T: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the time in ms to complete the edit.',
    }),
  ),
})

export const GetInvestedAccountsSummarySchema = t.Object({
  accountList: t.Optional(
    t.Array(
      t.Object({
        account: t.Optional(t.String({ description: 'Account identifier (account number)' })),
        accountModelNlv: t.Optional(
          t.String({
            description: 'Net liquidation value for positions in the current model portfolio',
          }),
        ),
        accountOtherModelsNlv: t.Optional(
          t.String({
            description: 'Net liquidation value for positions in other model portfolios',
          }),
        ),
        alias: t.Optional(
          t.String({ description: 'User-defined alias for the account (empty string if not set)' }),
        ),
        baseCcyAccount: t.Optional(
          t.String({ description: 'Base currency for this account (ISO 4217 currency code)' }),
        ),
        baseCcyAccountPrecision: t.Optional(
          t.String({ description: 'Precision for the account base currency (decimal places)' }),
        ),
        exchangeRate: t.Optional(
          t.Number({
            format: 'double',
            description: 'Exchange rate from account base currency to master base currency',
          }),
        ),
        cashInIndependentNlv: t.Optional(
          t.String({ description: 'Individual cash net liquidation value in base currency' }),
        ),
        positionsInIndependentNlv: t.Optional(
          t.String({ description: 'Individual position net liquidation value in base currency' }),
        ),
        nlv: t.Optional(
          t.String({
            description: 'Total net liquidation value (cash + positions) in base currency',
          }),
        ),
      }),
      {
        description:
          'Array of account details with net liquidation values and currency information',
      },
    ),
  ),
  baseCcyMaster: t.Optional(
    t.String({ description: 'Base currency for the master account (ISO 4217 currency code)' }),
  ),
  baseCcyMasterPrecision: t.Optional(
    t.String({ description: 'Precision for the master account base currency (decimal places)' }),
  ),
  model: t.Optional(
    t.String({ description: 'Model portfolio identifier associated with this account list' }),
  ),
  reqID: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique request identifier for tracking API calls',
    }),
  ),
  subscriptionStatus: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Market data subscription status (1 = active, 0 = inactive)',
      default: undefined,
    }),
  ),
})

export const IndividualPositionSchema = t.Object(
  {
    acctId: t.Optional(
      t.String({
        description: 'IB accountId of an account with a position in the requested conid.',
      }),
    ),
    allExchanges: t.Optional(
      t.String({ description: 'Comma separated all exchanges on which the instrument trades.' }),
    ),
    assetClass: t.Optional(t.String({ description: 'Asset class of the requested instrument.' })),
    avgCost: t.Optional(t.Number({ description: "The account's average cost for its position." })),
    avgPrice: t.Optional(
      t.Number({ description: "The account's average price for its position." }),
    ),
    baseAvgCost: t.Optional(
      t.Number({ description: "Average cost in the account's base currency." }),
    ),
    baseAvgPrice: t.Optional(
      t.Number({ description: "Average price in the account's base currency." }),
    ),
    baseMktPrice: t.Optional(
      t.Number({ description: "Market price of instrument in the account's base currency." }),
    ),
    baseMktValue: t.Optional(
      t.Number({ description: "Market value of the position in the account's base currency." }),
    ),
    baseRealizedPnl: t.Optional(
      t.Number({ description: "Realized PnL for the instrument in the account's base currency." }),
    ),
    baseUnrealizedPnl: t.Optional(
      t.Number({
        description: "Unrealized PnL for the instrument in the account's base currency.",
      }),
    ),
    chineseName: t.Optional(t.String({ description: 'Chinese name of the instrument.' })),
    conExchMap: t.Optional(t.Array(t.Unknown())),
    conid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'IB contract ID for the instrument.',
      }),
    ),
    contractDesc: t.Optional(
      t.String({ description: 'Human-readable description of the instrument.' }),
    ),
    countryCode: t.Optional(
      t.String({ description: 'Country in which the instrument is issued.' }),
    ),
    currency: t.Optional(t.String({ description: 'Currency in which the instrument trades.' })),
    displayRule: t.Optional(
      t.Object(
        {
          displayRuleStep: t.Optional(
            t.Array(
              t.Object(
                {
                  decimalDigits: t.Optional(
                    t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      description: 'Number of decimal digits to display.',
                    }),
                  ),
                  lowerEdge: t.Optional(
                    t.Number({
                      description: 'Lower edge from which the display rule is effective.',
                    }),
                  ),
                  wholeDigits: t.Optional(
                    t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      description: 'Number of integer digits to display.',
                    }),
                  ),
                },
                { description: 'A single display rule increment.' },
              ),
              { description: 'Array containing objects corresponding to display rule increments.' },
            ),
          ),
          magnification: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Magnifier applied to pricing, if applicable.',
            }),
          ),
        },
        {
          description:
            'Object defining minimum increments used in displaying market data for the instrument.',
        },
      ),
    ),
    exchs: t.Optional(t.Union([t.Object({}), t.Null()])),
    exerciseStyle: t.Optional(
      t.Union([t.String({ description: 'Style of exercise for options.' }), t.Null()]),
    ),
    expiry: t.Optional(
      t.Union([t.String({ description: 'Expiration of instrument, if applicable.' }), t.Null()]),
    ),
    fullName: t.Optional(t.String({ description: 'Full display name of the instrument.' })),
    group: t.Optional(t.String({ description: 'Industry sub-categorization of the instrument.' })),
    hasOptions: t.Optional(
      t.Boolean({
        description:
          'Indicates whether instrument has options contracts available for trading at IB.',
      }),
    ),
    incrementRules: t.Optional(
      t.Array(
        t.Object(
          {
            increment: t.Optional(t.Number({ description: 'The pricing increment.' })),
            lowerEdge: t.Optional(
              t.Number({
                description: 'Lower edge from which the price increment rule is effective.',
              }),
            ),
          },
          { description: 'Objects describing a single increment rule.' },
        ),
        {
          description:
            'Array containing increment rules used when pricing orders for the instrument.',
        },
      ),
    ),
    isEventContract: t.Optional(
      t.Boolean({ description: 'Indicates whether the instrument is an Event Contract.' }),
    ),
    isUS: t.Optional(
      t.Boolean({ description: 'Indicates whether the instrument is issued in the US.' }),
    ),
    lastTradingDay: t.Optional(
      t.String({
        description: 'Last day of trading in the instrument, if applicable. Formatted `YYYYMMDD`.',
      }),
    ),
    listingExchange: t.Optional(
      t.String({
        description:
          'The exchange on which the instrument is listed, or the primary exchange recognized by IB for the instrument.',
      }),
    ),
    mktPrice: t.Optional(
      t.Number({
        description: "Current market price of the instrument, in the instrument's currency.",
      }),
    ),
    mktValue: t.Optional(
      t.Number({
        description:
          "Current market value of the account's position in the instrument, in the instrument's currency.",
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Name of the model portfolio in which the account is invested that contributes this position.',
      }),
    ),
    multiplier: t.Optional(t.Number({ description: "Instrument's multiplier, if applicable." })),
    name: t.Optional(
      t.String({
        description: 'Formal name of the entity or asset to which the instrument relates.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum number of accounts that can be returned in a single request.',
      }),
    ),
    position: t.Optional(t.Number({ description: 'Size of position in units of instrument.' })),
    putOrCall: t.Optional(
      t.UnionEnum(['P', 'C'], {
        description: 'The right of an options contract, if applicable.',
        default: undefined,
      }),
    ),
    realizedPnl: t.Optional(
      t.Number({ description: "Realized PnL for the instrument in the instrument's currency." }),
    ),
    sector: t.Optional(
      t.String({ description: 'Industry sector categorization of the instrument.' }),
    ),
    sectorGroup: t.Optional(
      t.String({ description: 'Industry sub-categorization of the instrument.' }),
    ),
    strike: t.Optional(
      t.String({ description: 'Strike price, if applicable. Returned as string.' }),
    ),
    ticker: t.Optional(t.String({ description: 'Symbol associated with the instrument.' })),
    time: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Time taken to retrieve position data in milliseconds.',
      }),
    ),
    type: t.Optional(
      t.String({
        description: 'Description of instrument, used to differentiate classes, if applicable.',
      }),
    ),
    undConid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Contract ID of underlying instrument, if applicable.',
      }),
    ),
    unrealizedPnl: t.Optional(
      t.Number({ description: 'Unrealized PnL for the instrument in the account.' }),
    ),
  },
  { description: "A specific account's position in the requested conid." },
)

export const IndividualPositionArraySchema = t.Array(IndividualPositionSchema)

export const SingleHistoricalBarBidAskSchema = t.Object(
  {
    o: t.Optional(
      t.Number({
        description: 'Opening value of the bar. Indicates the time average bid during the bar.',
      }),
    ),
    c: t.Optional(
      t.Number({
        description: 'Closing value of the bar. Indicates the time average ask during the bar.',
      }),
    ),
    h: t.Optional(
      t.Number({
        description: 'High value of the bar. Indicates the highest ask price during the bar.',
      }),
    ),
    l: t.Optional(
      t.Number({
        description: 'Low value of the bar. Indicates the lowest bid price during the bar.',
      }),
    ),
    v: t.Optional(t.Number({ description: 'Volume value of the bar. Always returns 0.' })),
    t: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of the start (chronologically earlier) of the bar.',
      }),
    ),
  },
  { description: 'Object containing Bid and Ask data for a single OHLC bar.' },
)

export const IserverHistoryBidAskResponseSchema = t.Object(
  {
    serverId: t.Optional(t.String({ description: 'Internal use. Identifier of the request.' })),
    symbol: t.Optional(t.String({ description: 'Symbol of the request instrument.' })),
    text: t.Optional(t.String({ description: 'Description or company name of the instrument.' })),
    priceFactor: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Used to scale Client Portal chart Y-axis.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    high: t.Optional(
      t.String({
        description:
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    low: t.Optional(
      t.String({
        description:
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    timePeriod: t.Optional(t.String({ description: 'The client-specified period value.' })),
    barLength: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The client-specified bar width, represented in seconds.',
      }),
    ),
    mdAvailability: t.Optional(
      t.String({
        description:
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
      }),
    ),
    outsideRth: t.Optional(
      t.Boolean({
        description:
          'Indicates whether data from outside regular trading hours is included in the response.',
      }),
    ),
    tradingDayDuration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "Length of instrument's trading day in seconds.",
      }),
    ),
    volumeFactor: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Used to scale volume histograms.',
      }),
    ),
    priceDisplayRule: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Governs application of pricing display rule.',
      }),
    ),
    priceDisplayValue: t.Optional(
      t.String({ description: 'Internal use. Governs rendering of displayed pricing.' }),
    ),
    chartPanStartTime: t.Optional(
      t.String({
        description:
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    direction: t.Optional(
      t.Literal(-1, {
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      }),
    ),
    negativeCapable: t.Optional(
      t.Boolean({ description: 'Indicates whether instrument is capable of negative pricing.' }),
    ),
    messageVersion: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Reflects the version of the response schema used.',
      }),
    ),
    travelTime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal time in flight to serve the request.',
      }),
    ),
    data: t.Optional(
      t.Array(SingleHistoricalBarBidAskSchema, {
        description: 'Array containing OHLC bars for the requested period.',
      }),
    ),
    points: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of the number of bars returned in the data array.',
      }),
    ),
    mktDataDelay: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      }),
    ),
  },
  { description: 'Object containing the requested historical data and related metadata.' },
)

export const SingleHistoricalBarLastSchema = t.Object(
  {
    o: t.Optional(
      t.Number({
        description: 'Opening value of the bar. Indicates first traded price of the bar.',
      }),
    ),
    c: t.Optional(
      t.Number({
        description: 'Closing value of the bar. Indicates the final traded price of the bar.',
      }),
    ),
    h: t.Optional(
      t.Number({
        description: 'High value of the bar. Indicates the highest traded price of the bar.',
      }),
    ),
    l: t.Optional(
      t.Number({
        description: 'Low value of the bar. Indicates the lowest traded price of the bar.',
      }),
    ),
    v: t.Optional(
      t.Number({ description: 'Volume value of the bar, returned only for "Last" barType.' }),
    ),
    t: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of the start (chronologically earlier) of the bar.',
      }),
    ),
  },
  { description: 'Object containing Last or Trades data for a single OHLC bar.' },
)

export const IserverHistoryLastResponseSchema = t.Object(
  {
    serverId: t.Optional(t.String({ description: 'Internal use. Identifier of the request.' })),
    symbol: t.Optional(t.String({ description: 'Symbol of the request instrument.' })),
    text: t.Optional(t.String({ description: 'Description or company name of the instrument.' })),
    priceFactor: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Used to scale Client Portal chart Y-axis.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    high: t.Optional(
      t.String({
        description:
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    low: t.Optional(
      t.String({
        description:
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    timePeriod: t.Optional(t.String({ description: 'The client-specified period value.' })),
    barLength: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The client-specified bar width, represented in seconds.',
      }),
    ),
    mdAvailability: t.Optional(
      t.String({
        description:
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
      }),
    ),
    outsideRth: t.Optional(
      t.Boolean({
        description:
          'Indicates whether data from outside regular trading hours is included in the response.',
      }),
    ),
    tradingDayDuration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "Length of instrument's trading day in seconds.",
      }),
    ),
    volumeFactor: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Used to scale volume histograms.',
      }),
    ),
    priceDisplayRule: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Governs application of pricing display rule.',
      }),
    ),
    priceDisplayValue: t.Optional(
      t.String({ description: 'Internal use. Governs rendering of displayed pricing.' }),
    ),
    chartPanStartTime: t.Optional(
      t.String({
        description:
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    direction: t.Optional(
      t.Literal(-1, {
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      }),
    ),
    negativeCapable: t.Optional(
      t.Boolean({ description: 'Indicates whether instrument is capable of negative pricing.' }),
    ),
    messageVersion: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Reflects the version of the response schema used.',
      }),
    ),
    travelTime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal time in flight to serve the request.',
      }),
    ),
    data: t.Optional(
      t.Array(SingleHistoricalBarLastSchema, {
        description: 'Array containing OHLC bars for the requested period.',
      }),
    ),
    points: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of the number of bars returned in the data array.',
      }),
    ),
    mktDataDelay: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      }),
    ),
  },
  { description: 'Object containing the requested historical data and related metadata.' },
)

export const SingleHistoricalBarMidpointSchema = t.Object(
  {
    o: t.Optional(
      t.Number({
        description:
          'Opening value of the bar. Indicates the starting midpoint price traded price during the bar.',
      }),
    ),
    c: t.Optional(
      t.Number({
        description:
          'Closing value of the bar. Indicates the last midpoint price traded price during the bar.',
      }),
    ),
    h: t.Optional(
      t.Number({
        description:
          'High value of the bar. Indicates the highest midpoint price traded price during the bar.',
      }),
    ),
    l: t.Optional(
      t.Number({
        description:
          'Low value of the bar. Indicates the lowest midpoint price traded price during the bar.',
      }),
    ),
    v: t.Optional(t.Number({ description: 'Volume value of the bar. Always returns 0.' })),
    t: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of the start (chronologically earlier) of the bar.',
      }),
    ),
  },
  { description: 'Object containing Midpoint data for a single OHLC bar.' },
)

export const IserverHistoryMidpointResponseSchema = t.Object(
  {
    serverId: t.Optional(t.String({ description: 'Internal use. Identifier of the request.' })),
    symbol: t.Optional(t.String({ description: 'Symbol of the request instrument.' })),
    text: t.Optional(t.String({ description: 'Description or company name of the instrument.' })),
    priceFactor: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Used to scale Client Portal chart Y-axis.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    high: t.Optional(
      t.String({
        description:
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    low: t.Optional(
      t.String({
        description:
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    timePeriod: t.Optional(t.String({ description: 'The client-specified period value.' })),
    barLength: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The client-specified bar width, represented in seconds.',
      }),
    ),
    mdAvailability: t.Optional(
      t.String({
        description:
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
      }),
    ),
    outsideRth: t.Optional(
      t.Boolean({
        description:
          'Indicates whether data from outside regular trading hours is included in the response.',
      }),
    ),
    tradingDayDuration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "Length of instrument's trading day in seconds.",
      }),
    ),
    volumeFactor: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Used to scale volume histograms.',
      }),
    ),
    priceDisplayRule: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Governs application of pricing display rule.',
      }),
    ),
    priceDisplayValue: t.Optional(
      t.String({ description: 'Internal use. Governs rendering of displayed pricing.' }),
    ),
    chartPanStartTime: t.Optional(
      t.String({
        description:
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    direction: t.Optional(
      t.Literal(-1, {
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      }),
    ),
    negativeCapable: t.Optional(
      t.Boolean({ description: 'Indicates whether instrument is capable of negative pricing.' }),
    ),
    messageVersion: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal use. Reflects the version of the response schema used.',
      }),
    ),
    travelTime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Internal time in flight to serve the request.',
      }),
    ),
    data: t.Optional(
      t.Array(SingleHistoricalBarMidpointSchema, {
        description: 'Array containing OHLC bars for the requested period.',
      }),
    ),
    points: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Count of the number of bars returned in the data array.',
      }),
    ),
    mktDataDelay: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      }),
    ),
  },
  { description: 'Object containing the requested historical data and related metadata.' },
)

export const IserverScannerParamsSchema = t.Object({
  scan_type_list: t.Optional(
    t.Array(
      t.Object({
        display_name: t.Optional(
          t.String({ description: 'Human readable name for the scanner "type"' }),
        ),
        code: t.Optional(t.String({ description: 'Value used for the market scanner request.' })),
        instruments: t.Optional(
          t.Array(t.Unknown(), {
            description: 'Returns all instruments the scanner type can be used with.',
          }),
        ),
      }),
      { description: 'Contains all values used as the scanner "type" in the request.' },
    ),
  ),
  instrument_list: t.Optional(
    t.Array(
      t.Object({
        display_name: t.Optional(
          t.String({ description: 'Human readable representation of the instrument type.' }),
        ),
        type: t.Optional(t.String({ description: 'Value used for the market scanner request.' })),
        filters: t.Optional(
          t.Array(t.Unknown(), {
            description:
              'Returns an array of all filters uniquely avaliable to that instrument type.',
          }),
        ),
      }),
      { description: 'Contains all values relevant to the scanner "instrument" request field.' },
    ),
  ),
  filter_list: t.Optional(
    t.Array(
      t.Object({
        group: t.Optional(
          t.String({ description: 'Returns the group of filters the request is affiliated with.' }),
        ),
        display_name: t.Optional(
          t.String({ description: 'Returns the human-readable identifier for the filter.' }),
        ),
        code: t.Optional(t.String({ description: 'Value used for the market scanner request.' })),
        type: t.Optional(
          t.String({
            description:
              'Returns the type of value to be used in the request. This can indicate a range based value, or if it should be a single value.',
          }),
        ),
        combo_values: t.Optional(
          t.Array(
            t.Object({ default: t.Optional(t.Boolean()), vendor: t.Optional(t.Object({})) }),
            { description: 'combo values when type equals to combo' },
          ),
        ),
      }),
    ),
  ),
  location_tree: t.Optional(
    t.Array(
      t.Object({
        display_name: t.Optional(
          t.String({
            description: 'Returns the overarching instrument type to designate the location.',
          }),
        ),
        type: t.Optional(
          t.String({
            description: 'Returns the code value of the market scanner instrument type value.',
          }),
        ),
        locations: t.Optional(
          t.Array(
            t.Object({
              display_name: t.Optional(
                t.String({
                  description:
                    "Returns the human-readable value of the market scanner's location value.",
                }),
              ),
              type: t.Optional(
                t.String({
                  description: 'Returns the code value of the market scanner location value.',
                }),
              ),
              locations: t.Optional(
                t.Array(
                  t.Object({ display_name: t.Optional(t.String()), type: t.Optional(t.String()) }),
                ),
              ),
            }),
          ),
        ),
      }),
      {
        description:
          'Contains all values relevant to the location field of the market scanner request.',
      },
    ),
  ),
})

export const IserverScannerRunRequestSchema = t.Object({
  instrument: t.Optional(
    t.String({
      description:
        'Instrument type as the target of the market scanner request. Found in the "instrument_list" section of the /iserver/scanner/params response.',
    }),
  ),
  type: t.Optional(
    t.String({
      description:
        'Scanner value the market scanner is sorted by. Based on the "scan_type_list" section of the /iserver/scanner/params response.',
    }),
  ),
  location: t.Optional(
    t.String({
      description:
        'Location value the market scanner is searching through. Based on the "location_tree" section of the /iserver/scanner/params response.',
    }),
  ),
  filter: t.Optional(
    t.Array(
      t.Object({
        code: t.Optional(
          t.String({
            description:
              'Code value of the filter. Based on the "code" value within the "filter_list" section of the /iserver/scanner/params response.',
          }),
        ),
        value: t.Optional(
          t.Union(
            [
              t.String(),
              t.Integer({ format: 'int64', maximum: 9007199254740991 }),
              t.Boolean(),
              t.Number(),
            ],
            { description: 'Value corresponding to the input for "code".' },
          ),
        ),
      }),
      { description: 'Contains any additional filters that should apply to response.' },
    ),
  ),
})

export const IserverScannerRunResponseSchema = t.Object({
  contracts: t.Optional(
    t.Array(
      t.Object({
        server_id: t.Optional(
          t.String({
            description:
              "Contract's index in relation to the market scanner type's sorting priority.",
          }),
        ),
        column_name: t.Optional(
          t.String({ description: 'Always returned for the first contract.' }),
        ),
        symbol: t.Optional(t.String({ description: "Returns the contract's ticker symbol." })),
        conidex: t.Optional(t.String({ description: 'Returns the contract ID of the contract.' })),
        con_id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Returns the contract ID of the contract.',
          }),
        ),
        available_chart_periods: t.Optional(t.String({ description: 'Internal Use Only' })),
        company_name: t.Optional(t.String({ description: 'Returns the company long name.' })),
        contract_description_1: t.Optional(
          t.String({
            description:
              'For derivatives like Futures, the local symbol of the contract will be returned.',
          }),
        ),
        listing_exchange: t.Optional(
          t.String({ description: 'Returns the primary listing exchange of the contract.' }),
        ),
        sec_type: t.Optional(
          t.String({ description: 'Returns the security type of the contract.' }),
        ),
      }),
      { description: 'Contains contracts related to the market scanner request.' },
    ),
  ),
  scan_data_column_name: t.Optional(t.String({ description: 'Internal Use Only' })),
})

export const IserverSnapshotSchema = t.Array(t.Unknown(), {
  description: 'Returns an object for each conId requested.',
})

export const LedgerSchema = t.Record(
  t.String(),
  t.Object(
    {
      acctcode: t.Optional(t.String({ description: 'The Account ID of the requested account.' })),
      cashbalance: t.Optional(
        t.Number({ description: "The given account's cash balance in this currency." }),
      ),
      cashbalancefxsegment: t.Optional(
        t.Number({
          description:
            "The given account's cash balance in its dedicated forex segment in this currency, if applicable.",
        }),
      ),
      commoditymarketvalue: t.Optional(
        t.Number({
          description: "Market value of the given account's commodity positions in this currency.",
        }),
      ),
      corporatebondsmarketvalue: t.Optional(
        t.Number({
          description:
            "Market value of the given account's corporate bond positions in this currency.",
        }),
      ),
      currency: t.Optional(
        t.String({
          description:
            "Three-letter name of the currency reflected by this object, or 'BASE' for the account's base currency.",
        }),
      ),
      dividends: t.Optional(
        t.Number({
          description:
            "The given account's receivable (not yet disbursed) dividend balance in this currency.",
        }),
      ),
      exchangerate: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "Exchange rate of this currency relative to the account's base currency.",
        }),
      ),
      funds: t.Optional(
        t.Number({
          description: "The value of the given account's mutual fund holdings in this currency.",
        }),
      ),
      futuremarketvalue: t.Optional(
        t.Number({
          description: "Market value of the given account's futures positions in this currency.",
        }),
      ),
      futureoptionmarketvalue: t.Optional(
        t.Number({
          description:
            "Market value of the given account's futures options positions in this currency.",
        }),
      ),
      futuresonlypnl: t.Optional(
        t.Number({ description: "PnL of the given account's futures positions in this currency." }),
      ),
      interest: t.Optional(
        t.Number({
          description: "The given account's receivable interest balance in this currency.",
        }),
      ),
      issueroptionsmarketvalue: t.Optional(
        t.Number({
          description:
            "Market value of the given account's issuer options positions in this currency.",
        }),
      ),
      key: t.Optional(
        t.Literal('LedgerList', {
          description: "Identifies the nature of data. Always takes values 'LedgerList'.",
        }),
      ),
      moneyfunds: t.Optional(
        t.Number({
          description:
            "The value of the given account's money market fund holdings in this currency.",
        }),
      ),
      netliquidationvalue: t.Optional(
        t.Number({
          description: "The given account's net liquidation value of positions in this currency.",
        }),
      ),
      realizedpnl: t.Optional(
        t.Number({
          description: "The given account's realized PnL for positions in this currency.",
        }),
      ),
      secondkey: t.Optional(
        t.String({
          description:
            "Additional identifier of the currency reflected in this object. Always matches 'currency' field.",
        }),
      ),
      sessionid: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      settledcash: t.Optional(
        t.Number({ description: "The given account's settled cash balance in this currency." }),
      ),
      severity: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      stockmarketvalue: t.Optional(
        t.Number({
          description: "Market value of the given account's stock positions in this currency.",
        }),
      ),
      stockoptionmarketvalue: t.Optional(
        t.Number({
          description:
            "Market value of the given account's stock options positions in this currency.",
        }),
      ),
      tbillsmarketvalue: t.Optional(
        t.Number({
          description:
            "Market value of the given account's treasury bill positions in this currency.",
        }),
      ),
      tbondsmarketvalue: t.Optional(
        t.Number({
          description:
            "Market value of the given account's treasury bond positions in this currency.",
        }),
      ),
      timestamp: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Timestamp of retrievable of this account ledger data.',
        }),
      ),
      unrealizedpnl: t.Optional(
        t.Number({
          description: "The given account's unrealied PnL for positions in this currency.",
        }),
      ),
      warrantsmarketvalue: t.Optional(
        t.Number({
          description: "Market value of the given account's warrant positions in this currency.",
        }),
      ),
    },
    {
      description:
        "Object describing the account's balances in its base currency, by asset class and account segments. Will be duplicated by another object in response bearing the currency's name.",
    },
  ),
  {
    description:
      "Contains objects reflecting all currencies in which the account's positions trade.",
  },
)

export const LiveOrdersResponseSchema = t.Object({
  orders: t.Optional(
    t.Array(
      t.Object(
        {
          account: t.Optional(
            t.String({ description: 'IB account ID to which the order was placed.' }),
          ),
          acct: t.Optional(
            t.String({ description: 'IB account ID to which the order was placed.' }),
          ),
          avgPrice: t.Optional(
            t.String({ description: 'Average price of fills against the order, if any.' }),
          ),
          bgColor: t.Optional(
            t.String({ description: "Internal use. IB's UI background color in hex." }),
          ),
          cashCcy: t.Optional(
            t.String({
              description: "Currency of the order ticket's Cash Quantity, if applicable.",
            }),
          ),
          companyName: t.Optional(
            t.String({
              description:
                'Name of business associated with instrument, or otherwise description of instrument.',
            }),
          ),
          conid: t.Optional(t.String({ description: "Contract ID of the order's instrument." })),
          conidex: t.Optional(
            t.String({
              description: 'Contract ID and routing destination in format 123456@EXCHANGE.',
            }),
          ),
          description1: t.Optional(
            t.String({
              description: 'Descriptive text, or additional details that specific the instrument.',
            }),
          ),
          description2: t.Optional(
            t.String({
              description:
                'Only present for derivatives. Shows Expiry, Strike, Right, And Exchange information.',
            }),
          ),
          exchange: t.Optional(
            t.String({ description: 'Routing destination of the order ticket.' }),
          ),
          fgColor: t.Optional(
            t.String({ description: "Internal use. IB's UI foreground color in hex." }),
          ),
          filledQuantity: t.Optional(
            t.String({ description: 'Quantity filled in units of the instrument.' }),
          ),
          isEventTrading: t.Optional(
            t.UnionEnum(['0', '1'], {
              description: 'Indicates whether the order ticket is an Event Trading order.',
              default: undefined,
            }),
          ),
          lastExecutionTime: t.Optional(
            t.String({
              description: 'Time of last execution against the order in format YYMMDDhhmmss.',
            }),
          ),
          lastExecutionTime_r: t.Optional(
            t.String({ description: 'Unix timestamp of the last execution against the order.' }),
          ),
          listingExchange: t.Optional(
            t.String({ description: 'Exchange on which the instrument is listed.' }),
          ),
          orderDesc: t.Optional(
            t.String({ description: 'Human-readable shorthand rendering of the order ticket.' }),
          ),
          orderId: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'IB-assigned order identifier.',
            }),
          ),
          orderType: t.Optional(t.String({ description: 'Order type of a working order ticket.' })),
          order_cancellation_by_system_reason: t.Optional(
            t.String({
              description:
                'Only present for Cancelled orders. Provides the reason for order to have been cancelled or rejected by the system.\n',
            }),
          ),
          order_ccp_status: t.Optional(t.String({ description: 'IB internal order status.' })),
          origOrderType: t.Optional(t.String({ description: 'Order type of a filled order.' })),
          price: t.Optional(
            t.String({ description: 'Price of the order, if applicable to the order type.' }),
          ),
          remainingQuantity: t.Optional(
            t.String({
              description: 'Quantity remaining to be filled in units of the instrument.',
            }),
          ),
          secType: t.Optional(t.String({ description: 'Asset class of the instrument.' })),
          side: t.Optional(t.String({ description: 'Side of the order.' })),
          sizeAndFills: t.Optional(
            t.String({
              description:
                'Human-readable shorthand rendering of the filled and total quantities of the order.',
            }),
          ),
          status: t.Optional(
            t.UnionEnum(
              [
                'Inactive',
                'PendingSubmit',
                'PreSubmitted',
                'Submitted',
                'Filled',
                'PendingCancel',
                'Cancelled',
                'WarnState',
              ],
              { description: 'Status of the order ticket.', default: undefined },
            ),
          ),
          supportsTaxOpt: t.Optional(
            t.UnionEnum(['0', '1'], {
              description:
                "Indicates whether the order is supported by IB's Tax Optimization tool.",
              default: undefined,
            }),
          ),
          taxOptimizerId: t.Optional(
            t.String({
              description:
                'Tax Optimizer id, identifies set of tax lots selected, for gains and losses management.',
            }),
          ),
          ticker: t.Optional(
            t.String({ description: 'Symbol or base product code of the instrument.' }),
          ),
          timeInForce: t.Optional(t.String({ description: 'Time of force of the order.' })),
          totalCashSize: t.Optional(
            t.String({ description: 'Total size of a cash quantity order.' }),
          ),
          totalSize: t.Optional(
            t.String({ description: "Total size of an order in the instrument's units." }),
          ),
        },
        { description: 'Object representing one order.' },
      ),
      {
        description:
          'Array of orders that are currently working, or were filled/cancelled in the current brokerage session.',
      },
    ),
  ),
  snapshot: t.Optional(t.Boolean({ description: 'Whether the response is a snapshot.' })),
})

export const MdFieldsSchema = t.String({
  example: '55,31,84,86',
  description:
    "Market Data fields enumerating tick ids to their respective value. May provide a comma-separated series of fields. A maximum of 50 fields may be specified at one time.\n  * `31` - Last Price. The last price at which the contract traded. May contain one of the following prefixes: C - Previous day's closing price. H - Trading has halted.\n  * `55` - Symbol. \n  * `58` - Text. \n  * `70` - High. Current day high price\n  * `71` - Low. Current day low price\n  * `73` - Market Value. The current market value of your position in the security. Market Value is calculated with real time market data (even when not subscribed to market data).\n  * `74` - Avg Price. The average price of the position.\n  * `75` - Unrealized PnL. Unrealized profit or loss. Unrealized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `76` - Formatted position. \n  * `77` - Formatted Unrealized PnL. \n  * `78` - Daily PnL. Your profit or loss of the day since prior close. Daily PnL is calculated with real time market data (even when not subscribed to market data).\n  * `79` - Realized PnL. Realized profit or loss. Realized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `80` - Unrealized PnL %. Unrealized profit or loss expressed in percentage.\n  * `82` - Change. The difference between the last price and the close on the previous trading day\n  * `83` - Change %. The difference between the last price and the close on the previous trading day in percentage.\n  * `84` - Bid Price. The highest-priced bid on the contract.\n  * `85` - Ask Size. The number of contracts or shares offered at the ask price. For US stocks\n  * `86` - Ask Price. The lowest-priced offer on the contract.\n  * `87` - Volume. Volume for the day\n  * `88` - Bid Size. The number of contracts or shares bid for at the bid price. For US stocks\n  * `201` - Right. Declares the Right of the Option, Call or Put.\n  * `6004` - Exchange. \n  * `6008` - Conid. Contract identifier from IBKR's database.\n  * `6070` - SecType. The asset class of the instrument.\n  * `6072` - Months. \n  * `6073` - Regular Expiry. \n  * `6119` - Marker for market data delivery method (similar to request id). \n  * `6457` - Underlying Conid. Use /trsrv/secdef to get more information about the security. \n  * `6508` - Service Params.. \n  * `6509` - Market Data Availability. The field may contain three chars. First char defines: R = RealTime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed, i - incomplete, v - VDR Exempt (Vendor Display Rule 603c). Second char defines: P = Snapshot, p = Consolidated. Third char defines: B = Book. RealTime Data is relayed back in real time without delay, market data subscription(s) are required. Delayed - Data is relayed back 15-20 min delayed. Frozen - Last recorded data at market close.  relayed back in real time. Frozen Delayed - Last recorded data at market close, relayed back delayed. Not Subscribed - User does not have the required market data subscription(s) to relay back either real time or delayed data. Snapshot - Snapshot request is available for contract. Consolidated - Market data is aggregated across multiple exchanges or venues. Book - Top of the book data is available for contract.\n  * `7051` - Company name. \n  * `7057` - Ask Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7058` - Last Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7059` - Last Size. The number of unites traded at the last price\n  * `7068` - Bid Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7084` - Implied Vol./Hist. Vol %. The ratio of the implied volatility over the historical volatility, expressed as a percentage.\n  * `7085` - Total Put option open interest divided by the Call option open interest for the trading day. May only be used on underlyings.\n  * `7086` - Put/Call Volume. Put option volume/call option volume for the trading day.\n  * `7087` - Hist. Vol. %. 30-day real-time historical volatility.\n  * `7088` - Hist. Vol. Close %. Shows the historical volatility based on previous close price.\n  * `7089` - Opt. Volume. Option Volume\n  * `7094` - Conid + Exchange.\n  * `7184` - canBeTraded. If contract is a trade-able instrument. Returns 1(true) or 0(false).\n  * `7219` - Contract Description.\n  * `7220` - Contract Description.\n  * `7221` - Listing Exchange.\n  * `7280` - Industry. Displays the type of industry under which the underlying company can be categorized.\n  * `7281` - Category. Displays a more detailed level of description within the industry under which the underlying company can be categorized.\n  * `7282` - Average Volume. The average daily trading volume over 90 days.\n  * `7283` - Option Implied Vol. %. A prediction of how volatile an underlying will be in the future.At the market volatility estimated for a maturity thirty calendar days forward of the current trading day, and based on option prices from two consecutive expiration months. To query the Implied Vol. % of a specific strike refer to field 7633.\n  * `7284` - Historical volatility %. Deprecated\n  * `7285` - Put/Call Ratio.\n  * `7292` - Cost Basis. Your current position in this security multiplied by the average price and multiplier.        \n  * `7293` - 52 Week High. The highest price for the past 52 weeks.\n  * `7294` - 52 Week Low. The lowest price for the past 52 weeks.\n  * `7295` - Open. Today's opening price.\n  * `7296` - Close. Today's closing price.\n  * `7308` - Delta. The ratio of the change in the price of the option to the corresponding change in the price of the underlying.\n  * `7309` - Gamma. The rate of change for the delta with respect to the underlying asset's price.\n  * `7310` - Theta. A measure of the rate of decline the value of an option due to the passage of time.\n  * `7311` - Vega. The amount that the price of an option changes compared to a 1% change in the volatility.\n  * `7607` - Opt. Volume Change %. Today's option volume as a percentage of the average option volume.\n  * `7633` - Implied Vol. %. The implied volatility for the specific strike of the option in percentage. To query the Option Implied Vol. % from the underlying refer to field 7283.\n  * `7635` - Mark. The mark price is\n  * `7636` - Shortable Shares. Number of shares available for shorting.\n  * `7637` - Fee Rate. Interest rate charged on borrowed shares.\n  * `7638` - Option Open Interest. Available for Underlyings and Derivatives.\n  * `7639` - % of Mark Value. Displays the market value of the contract as a percentage of the total market value of the account. Mark Value is calculated with real time market data (even when not subscribed to market data).\n  * `7644` - Shortable. Describes the level of difficulty with which the security can be sold short.       \n  * `7671` - Dividends. This value is the total of the expected dividend payments over the next twelve months per share.\n  * `7672` - Dividends TTM. This value is the total of the expected dividend payments over the last twelve months per share.\n  * `7674` - EMA(200). Exponential moving average (N=200).\n  * `7675` - EMA(100). Exponential moving average (N=100).\n  * `7676` - EMA(50). Exponential moving average (N=50).\n  * `7677` - EMA(20). Exponential moving average (N=20).\n  * `7678` - Price/EMA(200). Price to Exponential moving average (N=200) ratio -1\n  * `7679` - Price/EMA(100). Price to Exponential moving average (N=100) ratio -1\n  * `7724` - Price/EMA(50). Price to Exponential moving average (N=50) ratio -1\n  * `7681` - Price/EMA(20). Price to Exponential moving average (N=20) ratio -1\n  * `7682` - Change Since Open. The difference between the last price and the open price.\n  * `7683` - Upcoming Event. Shows the next major company event. Requires Wall Street Horizon subscription.\n  * `7684` - Upcoming Event Date. The date of the next major company event. Requires Wall Street Horizon subscription. \n  * `7685` - Upcoming Analyst Meeting. The date and time of the next scheduled analyst meeting. Requires Wall Street Horizon subscription.\n  * `7686` - Upcoming Earnings. The date and time of the next scheduled earnings/earnings call event. Requires Wall Street Horizon subscription.\n  * `7687` - Upcoming Misc Event. The date and time of the next shareholder meeting\n  * `7688` - Recent Analyst Meeting. The date and time of the most recent analyst meeting. Requires Wall Street Horizon subscription.\n  * `7689` - Recent Earnings. The date and time of the most recent earnings/earning call event. Requires Wall Street Horizon subscription.\n  * `7690` - Recent Misc Event. The date and time of the most recent shareholder meeting\n  * `7694` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7695` - Break Even. Break even points\n  * `7696` - SPX Delta. Beta Weighted Delta is calculated using the formula; Delta x dollar adjusted beta\n  * `7697` - Futures Open Interest. Total number of outstanding futures contracts\n  * `7698` - Last Yield. Implied yield of the bond if it is purchased at the current last price. Last yield is calculated using the Last price on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7699` - Bid Yield. Implied yield of the bond if it is purchased at the current bid price. Bid yield is calculated using the Ask on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7700` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7702` - Probability of Max Loss. Customer implied probability of maximum potential loss.\n  * `7703` - Profit Probability. Customer implied probability of any gain.\n  * `7704` - Organization Type.\n  * `7705` - Debt Class.\n  * `7706` - Ratings. Ratings issued for bond contract.\n  * `7707` - Bond State Code.\n  * `7708` - Bond Type.\n  * `7714` - Last Trading Date.\n  * `7715` - Issue Date.\n  * `7720` - Ask Yield. Implied yield of the bond if it is purchased at the current offer. Ask yield is calculated using the Bid on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7741` - Prior Close. Yesterday's closing price\n  * `7762` - Volume Long. High precision volume for the day. For formatted volume refer to field 87.\n  * `7768` - hasTradingPermissions. if user has trading permissions for specified contract. Returns 1(true) or 0(false).\n  * `7899` - Stock Type. Determines the stock type. Includes: Common, CORP, ADR, ETF, ETN, EFN, REIT, CEF, ETMF.\n  * `7920` - Daily PnL Raw. Your profit or loss of the day since prior close. Daily PnL is calculated with real-time market data (even when not subscribed to market data).\n  * `7921` - Cost Basis Raw. Your current position in this security multiplied by the average price and and multiplier.\n  * `7943` - Rebate Rate. Fed funds or other currency-relevant Benchmark rate minus the interest rate charged on borrowed shares.\n",
})

export const ModelListResponseSchema = t.Object({
  baseCcy: t.Optional(t.String({ description: 'Base currency of the established model.' })),
  masterAccount: t.Optional(
    t.String({ description: 'Advisor account responsible for the model.' }),
  ),
  models: t.Optional(
    t.Array(
      t.Object({
        bootstrapped: t.Optional(
          t.Boolean({
            description: 'Used internally for client portal designation. Should be ignored.',
          }),
        ),
        customIndex: t.Optional(
          t.Boolean({ description: 'Used internally for client portal. Should be ignored.' }),
        ),
        desc: t.Optional(
          t.String({ description: 'Personal description of model to read in IBKR GUI elements.' }),
        ),
        isStatic: t.Optional(
          t.Boolean({
            description:
              'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          }),
        ),
        mismatch: t.Optional(
          t.Boolean({
            description: 'Notes if the Actual allocation has become misalligned with the Target.',
          }),
        ),
        model: t.Optional(t.String({ description: 'Name of the model.' })),
        nlv: t.Optional(t.Number({ description: 'Market value of the model.' })),
        numAccounts: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Lists the number of accounts held within the model.',
          }),
        ),
      }),
      { description: 'List of all models held under the masterAccount.' },
    ),
  ),
  reqID: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 540607,
      description: 'Request identifier to uniquely track a request.',
    }),
  ),
  subscriptionStatus: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Describes if the model is in polling mode.',
    }),
  ),
})

export const ModelPositionResponseSchema = t.Object({
  cash: t.Optional(
    t.Array(
      t.Object({
        actual: t.Optional(
          t.Number({ description: 'Actual percent of the model held in the postion.' }),
        ),
        ccy: t.Optional(t.String({ description: 'Currency symbol.' })),
        exchangeRate: t.Optional(
          t.Number({
            description: 'Exchange rate of the account base currency to the model base currency.',
          }),
        ),
        instrumentImbalance: t.Optional(
          t.Number({
            description:
              'Describes the percentage of imbalance of the actual allocation from the model.',
          }),
        ),
        mv: t.Optional(t.Number({ description: 'Market value of the position.' })),
        target: t.Optional(
          t.Number({ description: 'Target percentage of the model to hold in the position.' }),
        ),
      }),
      { description: 'An object representing each currency held in the model.' },
    ),
  ),
  mismatched: t.Optional(
    t.Boolean({
      description: 'Notes if the Actual allocation has become misalligned with the Target.',
    }),
  ),
  model: t.Optional(t.String({ description: 'Name of the model.' })),
  nlv: t.Optional(t.Number({ description: 'Market value of the model.' })),
  positionList: t.Optional(
    t.Array(
      t.Object({
        actual: t.Optional(
          t.Number({ description: 'Actual percent of the model held in the postion.' }),
        ),
        actualRangeMax: t.Optional(
          t.Number({ description: 'Maximum accepted tolerance above the target.' }),
        ),
        actualRangeMin: t.Optional(
          t.Number({ description: 'Minimum accepted tolerance below the target.' }),
        ),
        ccy: t.Optional(t.String({ description: 'Currency symbol.' })),
        conid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Contract identifier for the instrument.',
          }),
        ),
        dlv: t.Optional(t.Number({ description: 'Displayed liquidation value.' })),
        exchangeRate: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Used internally for client portal. Should be ignored.',
          }),
        ),
        flags: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Used internally for client portal. Should be ignored.',
          }),
        ),
        instrumentImbalance: t.Optional(
          t.Number({
            description:
              'Describes the percentage of imbalance of the actual allocation from the model.',
          }),
        ),
        instrument: t.Optional(t.String({ description: 'Symbol of the position.' })),
        mismatchType: t.Optional(
          t.Number({ description: 'Used internally for client portal. Should be ignored.' }),
        ),
        mv: t.Optional(t.Number({ description: 'Market Value.' })),
        position: t.Optional(
          t.Number({ description: 'The total size of the position held in the model.' }),
        ),
        target: t.Optional(
          t.Number({
            description: 'The desired allocation percentage of the position in the model.',
          }),
        ),
      }),
      { description: 'List of object containing each equity in the model.' },
    ),
  ),
  positionTs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Epoch timestamp when the position was retrieved.',
    }),
  ),
  reqID: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Request identifier to uniquely track a request.',
    }),
  ),
  stkOnly: t.Optional(t.Boolean({ description: 'Describes if the model contains only stocks.' })),
  subscriptionStatus: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Describes if the model is in polling mode.',
    }),
  ),
  totalDlv: t.Optional(t.Number({ description: 'Diplayed total liquidation value of the model.' })),
  totalMv: t.Optional(t.Number({ description: 'Market value of the entire position.' })),
})

export const ModelPresetsResponseSchema = t.Object({
  avoidNegativeCashInIndependent: t.Optional(
    t.Boolean({ description: 'Avoid negative offsetting cash in Independent' }),
  ),
  closeDivestIndependentPosition: t.Optional(
    t.Boolean({ description: 'Close out the full position while divesting.' }),
  ),
  fullyInvestExistingLongPositions: t.Optional(
    t.Boolean({ description: 'Use the maximum avialble funds to increase long positions.' }),
  ),
  keepModelOpen: t.Optional(
    t.Boolean({ description: 'Keep model open for fully divested accounts.' }),
  ),
  preferCrossWithIndependent: t.Optional(
    t.Boolean({ description: 'Transfer positions to Independent instead of liquidating.' }),
  ),
  preferTransferFromIndependent: t.Optional(
    t.Boolean({ description: 'Transfer positions from Independent structure when possible.' }),
  ),
  reqID: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Request identifier to uniquely track a request.',
    }),
  ),
  roundAllocationQuantityToExchangeBoardLot: t.Optional(
    t.Boolean({ description: 'Determine if allocation quantities should be handled by lot size.' }),
  ),
  subscriptionStatus: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Describes if the model is in polling mode.',
    }),
  ),
  useNonBaseCcy: t.Optional(t.Boolean({ description: 'Use non-base balances when available.' })),
  useToleranceRange: t.Optional(
    t.Boolean({ description: 'Designate of tolerance ranges should be used for rebalancing.' }),
  ),
})

export const ModelSummaryResponseSchema = t.Object({
  bootstrapped: t.Optional(
    t.Boolean({ description: 'Used internally for client portal designation. Should be ignored.' }),
  ),
  customIndex: t.Optional(
    t.Boolean({ description: 'Used internally for client portal. Should be ignored.' }),
  ),
  desc: t.Optional(
    t.String({ description: 'Personal description of model to read in IBKR GUI elements.' }),
  ),
  isStatic: t.Optional(
    t.Boolean({
      description:
        'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
    }),
  ),
  mismatch: t.Optional(
    t.Boolean({
      description: 'Notes if the Actual allocation has become misalligned with the Target.',
    }),
  ),
  model: t.Optional(t.String({ description: 'Name of the model.' })),
  nlv: t.Optional(t.Number({ description: 'Net Liquidation of the model.' })),
  numAccounts: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Lists the number of accounts held within the model.',
    }),
  ),
  reqID: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 540609,
      description: 'Request identifier to uniquely track a request.',
    }),
  ),
  subscriptionStatus: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Describes if the model is in polling mode.',
    }),
  ),
})

export const NotificationReadAcknowledgeSchema = t.Object({
  V: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns 1 to state message was acknowledged.',
    }),
  ),
  T: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the time in ms to complete the edit.',
    }),
  ),
  P: t.Optional(
    t.Object(
      {
        R: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Returns if the message was read (1) or unread (0).',
          }),
        ),
        ID: t.Optional(t.String({ description: 'Returns the ID for the notification.' })),
      },
      { description: 'Returns details about the notification read status.' },
    ),
  ),
})

export const NotificationsSchema = t.Array(
  t.Object({
    R: t.Optional(
      t.String({
        description:
          'Return if the notification was read or not. Value Format: 0: Disabled; 1: Enabled.\n',
      }),
    ),
    D: t.Optional(t.String({ description: 'Notification date as an epoch string.' })),
    MS: t.Optional(t.String({ description: 'Title of notification.' })),
    MD: t.Optional(t.String({ description: 'Content of notification.' })),
    ID: t.Optional(t.String({ description: 'Unique way to reference the notification.' })),
    HT: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0, description: 'HT' }),
    ),
    FC: t.Optional(
      t.String({
        description:
          'FYI code, we can use it to find whether the disclaimer is accepted or not in settings',
      }),
    ),
  }),
)

export const OrderCancelSuccessSchema = t.Object(
  {
    msg: t.Optional(
      t.Literal('Request was submitted', {
        description: "Indicates success with value 'Request was submitted'",
      }),
    ),
    order_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'IB order ID of the order ticket requested for cancellation.',
      }),
    ),
    conid: t.Optional(
      t.String({ description: "IB contract ID of the order ticket's instrument." }),
    ),
    account: t.Optional(
      t.Union([
        t.String({ description: 'IB account to which the order was originally set to clear.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "Acknowledges IB's acceptance of the request to cancel the order. Does not report whether the cancellation can or will ultimately be enacted.",
  },
)

export const OrderPreviewSchema = t.Object(
  {
    amount: t.Optional(
      t.Object(
        {
          amount: t.Optional(
            t.String({
              description:
                'Projected cost of the order, current reference price times total quantity.',
            }),
          ),
          commission: t.Optional(
            t.String({ description: 'Projected commissions and fees associated with the order.' }),
          ),
          total: t.Optional(
            t.String({ description: 'Sum of projected cost and commission values for the order.' }),
          ),
        },
        { description: 'Describes the projected costs associated with the order ticket.' },
      ),
    ),
    equity: t.Optional(
      t.Object(
        {
          current: t.Optional(t.String({ description: 'Current equity.' })),
          change: t.Optional(
            t.String({ description: 'Difference between current and projected equity values.' }),
          ),
          after: t.Optional(
            t.String({ description: 'Projected equity after execution of the order.' }),
          ),
        },
        { description: "Describes the projected change to the account's equity." },
      ),
    ),
    initial: t.Optional(
      t.Object(
        {
          current: t.Optional(t.String({ description: 'Current initial margin.' })),
          change: t.Optional(
            t.String({
              description: 'Difference between current and projected initial margin values.',
            }),
          ),
          after: t.Optional(
            t.String({ description: 'Projected initial margin after execution of the order.' }),
          ),
        },
        { description: 'Describes the projected change to initial margin.' },
      ),
    ),
    maintenance: t.Optional(
      t.Object(
        {
          current: t.Optional(t.String({ description: 'Current maintenance margin.' })),
          change: t.Optional(
            t.String({
              description: 'Difference between current and projected maintenance margin values.',
            }),
          ),
          after: t.Optional(
            t.String({ description: 'Projected maintenance margin after execution of the order.' }),
          ),
        },
        { description: 'Describes the projected change to maintenance margin.' },
      ),
    ),
    position: t.Optional(
      t.Object(
        {
          current: t.Optional(t.String({ description: 'Current position in the instrument.' })),
          change: t.Optional(
            t.String({ description: 'Difference between current and projected position sizes.' }),
          ),
          after: t.Optional(
            t.String({ description: 'Projected position size after execution of the order.' }),
          ),
        },
        {
          description:
            "Describes the projected change to the account's position in the instrument.",
        },
      ),
    ),
    warn: t.Optional(
      t.String({
        description: 'Human-readable text of warning message, if applicable. Otherwise null.',
      }),
    ),
    error: t.Optional(
      t.Union([
        t.String({
          description: 'Human-readable text of an error message, if applicable. Otherwise null.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Projected costs and changes to margin and equity values in the account, if the order ticket were executed in full.',
  },
)

export const OrderReplyMessageSchema = t.Array(
  t.Object(
    {
      id: t.Optional(
        t.String({
          description:
            "The replyId UUID of the order ticket's emitted order reply messages, used to confirm them and proceed. Use the POST /iserver/reply/{replyId} endpoint to confirm an order reply message.\n",
        }),
      ),
      isSuppressed: t.Optional(
        t.Boolean({ description: "Internal use. Always delivers value 'false'." }),
      ),
      message: t.Optional(
        t.Array(t.String({ description: 'A single human-readable order reply message.' }), {
          description:
            'An array containing the human-readable text of all order reply messages emitted for the order ticket.',
        }),
      ),
      messageIds: t.Optional(
        t.Array(t.String({ description: 'A single messageId identifier.' }), {
          description:
            "An array containing identifiers that categorize the types of order reply messages that have been emitted.  Elements of this array are ordered so that indicies match the corresponding human-readable text strings in the 'message' array. A messageId can typically be passed in the POST /iserver/questions/suppress endpoint to auto-accept a given warning message.\n",
        }),
      ),
    },
    {
      description:
        'An object containing order reply messages emitted against a single order ticket.',
    },
  ),
  {
    description:
      "An array containing objects that each deliver the order reply messages emitted against one order ticket in the submission request's array.  Indicies of the order reply message objects in this array correspond to the indicies of the order tickets in the submission request's array.\n",
  },
)

export const OrderReplyNotFoundSchema = t.Object(
  {
    error: t.Optional(
      t.String({ description: 'Message indicating that order reply id was not found.' }),
    ),
  },
  { description: 'Indicates that the order reply ID does not exist.' },
)

export const OrderStatusSchema = t.Object(
  {
    sub_type: t.Optional(t.Union([t.String({ description: 'Internal use only.' }), t.Null()])),
    request_id: t.Optional(
      t.String({
        description: 'Internal use only. IB-assigned identifier for the status request.',
      }),
    ),
    server_id: t.Optional(
      t.String({
        description:
          'IB-assigned meta-identifier used to associate rejected and resubmitted orders following Server Prompts.',
      }),
    ),
    order_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The IB-assigned order identifier of the order, as provided in the request path.',
      }),
    ),
    conidex: t.Optional(
      t.String({ description: 'Contract ID and routing destination in format 123456@EXCHANGE.' }),
    ),
    conid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "Contract ID of the order's instrument.",
      }),
    ),
    symbol: t.Optional(t.String({ description: "Symbol of the order ticket's instrument." })),
    side: t.Optional(
      t.UnionEnum(['BUY', 'SELL'], {
        description: 'Side of the order ticket.',
        default: undefined,
      }),
    ),
    contract_description_1: t.Optional(
      t.String({ description: "Human-readable description of the order's instrument." }),
    ),
    listing_exchange: t.Optional(
      t.String({ description: "Primary listing exchange of the order ticket's instrument." }),
    ),
    option_acct: t.Optional(t.String({ description: 'Internal use only.' })),
    company_name: t.Optional(
      t.String({ description: 'Name of the company or asset associated with the instrument.' }),
    ),
    size: t.Optional(
      t.String({
        description:
          'Remaining unfilled size of the order ticket. Will reflect 0.0 if order is filled in full, cancelled, or otherwise resolved and no longer working.',
      }),
    ),
    total_size: t.Optional(t.String({ description: 'The total size of the order ticket.' })),
    currency: t.Optional(
      t.String({
        description: 'The currency in which the instrument trades and executions are conducted.',
      }),
    ),
    account: t.Optional(
      t.String({ description: 'The account receiving executions against this order ticket.' }),
    ),
    order_type: t.Optional(t.String({ description: "The order's  IB order type." })),
    cum_fill: t.Optional(
      t.String({
        description: 'Cumulative filled quantity of the instrument against the order ticket.',
      }),
    ),
    order_status: t.Optional(
      t.UnionEnum(
        [
          'Inactive',
          'PendingSubmit',
          'PreSubmitted',
          'Submitted',
          'Filled',
          'PendingCancel',
          'Cancelled',
          'WarnState',
        ],
        { description: 'Status of the order ticket.', default: undefined },
      ),
    ),
    order_ccp_status: t.Optional(t.String({ description: 'IB internal order status.' })),
    order_status_description: t.Optional(
      t.String({
        description: "Human-readable rendering of the order's status meant for presentation in UI.",
      }),
    ),
    tif: t.Optional(
      t.UnionEnum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'], {
        description: 'Time in force of the order ticket.',
        default: undefined,
      }),
    ),
    fgColor: t.Optional(
      t.String({ description: "Internal use. IB's UI foreground color in hex." }),
    ),
    bgColor: t.Optional(
      t.String({ description: "Internal use. IB's UI background color in hex." }),
    ),
    order_not_editable: t.Optional(
      t.Boolean({ description: 'Indicates whether the order ticket can be modified.' }),
    ),
    editable_fields: t.Optional(
      t.String({
        description: 'Indicates which fields of the order ticket can be modified currently.',
      }),
    ),
    cannot_cancel_order: t.Optional(
      t.Boolean({ description: 'Indicates whether the order ticket can be cancelled.' }),
    ),
    deactivate_order: t.Optional(
      t.Boolean({ description: 'Indicates whether the order ticket can be deactivated.' }),
    ),
    sec_type: t.Optional(
      t.UnionEnum(['STK', 'OPT', 'FUT', 'FOP', 'CASH', 'CRYPTO', 'BOND', 'WAR', 'FUND'], {
        description: 'IB asset class identifier.',
        default: undefined,
      }),
    ),
    available_chart_periods: t.Optional(
      t.String({
        description: 'Internal use. Indicates chart periods available for the instrument.',
      }),
    ),
    order_description: t.Optional(
      t.String({
        description:
          'Human-readable description of the status or current result of the order ticket, meant for UI presentation.',
      }),
    ),
    order_description_with_contract: t.Optional(
      t.String({
        description:
          'Human-readable description of the status or current result of the order ticket, meant for UI presentation. Includes instrument name.',
      }),
    ),
    alert_active: t.Optional(
      t.UnionEnum([0, 1], {
        description: 'Indicates that an alert is active for the order ticket.',
        default: undefined,
      }),
    ),
    child_order_type: t.Optional(
      t.UnionEnum(['0', 'A', 'B'], {
        description:
          'Indicates if the order ticket is hedged, and if so, in what way. 0 = No hedge, A = Attached child hedge order, B = Beta/portfolio hedge',
        default: undefined,
      }),
    ),
    order_clearing_account: t.Optional(
      t.String({ description: 'The IB account to which the order ticket clears.' }),
    ),
    size_and_fills: t.Optional(
      t.String({
        description: 'A string reflecting the cumulative fills and total size of the order.',
      }),
    ),
    exit_strategy_display_price: t.Optional(
      t.String({
        description:
          'Internal use. The UI-displayed price associated with a Client Portal exist strategy.',
      }),
    ),
    exit_strategy_chart_description: t.Optional(
      t.String({
        description:
          'Internal use. A string describing an active Client Portal exit strategy, or the result of its execution.',
      }),
    ),
    average_price: t.Optional(
      t.String({ description: 'Average price of fills against the order, if any.' }),
    ),
    exit_strategy_tool_availability: t.Optional(
      t.String({
        description:
          'Internal use. Indicates the availability of Client Portal exit strategy tool for the order.',
      }),
    ),
    allowed_duplicate_opposite: t.Optional(
      t.Boolean({
        description: 'Indicates whether an identical order on the opposite side can be placed.',
      }),
    ),
    order_time: t.Optional(
      t.String({ description: "Time of the order's submission in format YYMMDDhhmmss." }),
    ),
  },
  { description: 'Object containing information about the status of an order ticket.' },
)

export const OrderSubmitErrorSchema = t.Object(
  {
    error: t.Optional(
      t.String({ description: 'Message indicating that order submission was not successful.' }),
    ),
  },
  { description: 'Indicates that the order reply message or submission was not accepted.' },
)

export const OrderSubmitSuccessSchema = t.Array(
  t.Object(
    {
      order_id: t.Optional(
        t.String({
          description: 'The order ID assigned to your order ticket by IB. Contains only numerals.',
        }),
      ),
      order_status: t.Optional(
        t.String({ description: 'Status describing where the order stands in its lifecycle.' }),
      ),
      encrypt_message: t.Optional(t.String({ description: 'Internal use only.' })),
    },
    { description: 'Result of successful submission of one order ticket.' },
  ),
  { description: 'A successful submission of one or more order tickets.' },
)

export const SingleOrderSubmissionRequestSchema = t.Object(
  {
    acctId: t.Optional(t.String({ description: 'Receiving account of the order ticket.' })),
    conid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'IB contract ID of the instrument.',
    }),
    conidex: t.Optional(
      t.String({
        description: 'Contract ID and routing destination together in format 123456@EXCHANGE.',
      }),
    ),
    secType: t.Optional(t.String({ description: 'IB asset class identifier.' })),
    cOID: t.Optional(
      t.String({
        description:
          'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
      }),
    ),
    parentId: t.Optional(
      t.String({
        description:
          'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
      }),
    ),
    listingExchange: t.Optional(
      t.String({ description: 'The listing exchange of the instrument.' }),
    ),
    isSingleGroup: t.Optional(
      t.Boolean({
        description:
          'Indicates that all orders in the containing array are to be treated as an OCA group.',
      }),
    ),
    outsideRTH: t.Optional(
      t.Boolean({
        description:
          'Instructs IB to permit the order to execute outside of regular trading hours.',
      }),
    ),
    allOrNone: t.Optional(
      t.Boolean({
        description: 'Instructs IB to execute the order  entirely or not execute at all.',
      }),
    ),
    auxPrice: t.Optional(
      t.Number({
        description: 'Additional price value used in certain order types, such as stop orders.',
      }),
    ),
    ticker: t.Optional(t.String({ description: 'Ticker symbol of the instrument.' })),
    trailingAmt: t.Optional(t.Number({ description: 'Offset used with Trailing orders.' })),
    trailingType: t.Optional(
      t.UnionEnum(['amt', '%'], {
        description: 'Specifies the type of trailing used with a Trailing order.',
        default: undefined,
      }),
    ),
    referrer: t.Optional(
      t.String({ description: 'IB internal identifier for order entry UI element.' }),
    ),
    cashQty: t.Optional(
      t.Number({ description: 'Quantity of currency used with cash quantity orders.' }),
    ),
    useAdaptive: t.Optional(
      t.Boolean({ description: 'Instructs IB to apply the Price Management Algo.' }),
    ),
    isCcyConv: t.Optional(
      t.Boolean({
        description:
          'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
      }),
    ),
    orderType: t.String({ description: 'IB order type identifier.' }),
    price: t.Optional(t.Number({ description: 'Price of the order ticket, where applicable.' })),
    side: t.UnionEnum(['BUY', 'SELL'], {
      description: 'Side of the order ticket.',
      default: undefined,
    }),
    tif: t.UnionEnum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'], {
      description: 'Time in force of the order ticket.',
      default: undefined,
    }),
    quantity: t.Number({ description: 'Quantity of the order ticket in units of the instrument.' }),
    strategy: t.Optional(t.String({ description: 'The name of an execution algorithm.' })),
    strategyParameters: t.Optional(
      t.Object(
        {
          PLACEHOLDER: t.Optional(
            t.String({
              description:
                'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
            }),
          ),
        },
        { description: 'Parameters governing the selected algorithm, if applicable.' },
      ),
    ),
    extOperator: t.Optional(
      t.String({ description: 'ExtOperator is used to identify external operator' }),
    ),
    manualIndicator: t.Optional(
      t.Boolean({
        description:
          'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
      }),
    ),
    taxOptimizerId: t.Optional(
      t.String({
        description: 'Identifies set of tax lots selected, for gains and losses management.',
      }),
    ),
    jsonPayload: t.Optional(
      t.Object({
        allocation_profile: t.Optional(
          t.Object(
            {
              alloc_type: t.Optional(
                t.UnionEnum(['SHARE', 'CASH'], {
                  description:
                    'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
                  default: undefined,
                }),
              ),
              allocations: t.Optional(
                t.Array(
                  t.Object({
                    account: t.Optional(
                      t.String({ description: 'Account to allocate trades to.' }),
                    ),
                    amount: t.Optional(
                      t.Number({
                        description: 'Allocation to the given account based on the alloc_type.',
                      }),
                    ),
                  }),
                  {
                    description:
                      'List of accounts to allocate a trade and the affiliated quantity.',
                  },
                ),
              ),
            },
            {
              description:
                'The assigned contents for how the order should be allocated amongst subaccount(s).',
            },
          ),
        ),
      }),
    ),
  },
  { description: 'A single order ticket.' },
)

export const OrdersSubmissionRequestSchema = t.Object({
  orders: t.Optional(
    t.Array(SingleOrderSubmissionRequestSchema, {
      description:
        'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
    }),
  ),
})

export const PerformanceResponseSchema = t.Object({
  currencyType: t.Optional(
    t.String({
      description:
        'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
    }),
  ),
  rc: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the data identifier (Internal Use Only).',
    }),
  ),
  nav: t.Optional(
    t.Object(
      {
        data: t.Optional(
          t.Array(
            t.Object({
              idType: t.Optional(
                t.String({ description: 'Returns how identifiers are determined.' }),
              ),
              navs: t.Optional(
                t.Array(t.Unknown(), {
                  description:
                    'Returns sequential data points corresponding to the net asset value between the "start" and "end" days.',
                }),
              ),
              start: t.Optional(
                t.String({ description: 'Returns the first available date for data.' }),
              ),
              end: t.Optional(
                t.String({ description: 'Returns the end of the available frequency.' }),
              ),
              id: t.Optional(t.String({ description: 'Returns the account identifier.' })),
              startNAV: t.Optional(
                t.Object(
                  {
                    date: t.Optional(
                      t.String({ description: 'Returns the starting date for the request.' }),
                    ),
                    val: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: 'Returns the Net Asset Value of the account.',
                      }),
                    ),
                  },
                  { description: 'Returns the intiial NAV available.' },
                ),
              ),
              baseCurrency: t.Optional(
                t.String({ description: 'Returns the base currency used in the account.' }),
              ),
            }),
            { description: "Contains the affiliated 'nav' data." },
          ),
        ),
        freq: t.Optional(
          t.String({ description: 'Displays the values corresponding to a given frequency.' }),
        ),
        dates: t.Optional(
          t.Array(t.Unknown(), {
            description:
              'Returns the array of dates formatted as strings corresponding to your frequency, the length should be same as the length of returns inside data.',
          }),
        ),
      },
      {
        description:
          'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
      },
    ),
  ),
  nd: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the total data points.',
    }),
  ),
  cps: t.Optional(
    t.Object(
      {
        data: t.Optional(
          t.Array(
            t.Object({
              idType: t.Optional(
                t.String({ description: 'Returns the key value of the request.' }),
              ),
              start: t.Optional(
                t.String({ description: 'Returns the starting value of the value range.' }),
              ),
              end: t.Optional(
                t.String({ description: 'Returns the ending value of the value range.' }),
              ),
              returns: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'Returns all cps values in order between the start and end times.',
                }),
              ),
              id: t.Optional(t.String({ description: 'Returns the account identifier.' })),
              baseCurrency: t.Optional(
                t.String({ description: 'Returns the base curency for the account.' }),
              ),
            }),
            { description: 'Returns the array of cps data available.' },
          ),
        ),
        freq: t.Optional(
          t.String({ description: 'Returns the determining frequency of the data range.' }),
        ),
        dates: t.Optional(
          t.Array(t.Unknown(), {
            description: 'Returns the dates corresponding to the frequency of data.',
          }),
        ),
      },
      { description: 'Returns the object containing the Cumulative performance data.' },
    ),
  ),
  tpps: t.Optional(
    t.Object(
      {
        data: t.Optional(
          t.Array(
            t.Object({
              idType: t.Optional(
                t.String({ description: 'Returns the key value of the request.' }),
              ),
              start: t.Optional(
                t.String({ description: 'Returns the starting value of the value range.' }),
              ),
              end: t.Optional(
                t.String({ description: 'Returns the ending value of the value range.' }),
              ),
              returns: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'Returns all cps values in order between the start and end times.',
                }),
              ),
              id: t.Optional(t.String({ description: 'Returns the account identifier.' })),
              baseCurrency: t.Optional(
                t.String({ description: 'Returns the base curency for the account.' }),
              ),
            }),
            { description: 'Object containing all data about tpps.' },
          ),
        ),
        freq: t.Optional(
          t.String({ description: 'Returns the determining frequency of the data range.' }),
        ),
        dates: t.Optional(
          t.Array(t.Unknown(), {
            description: 'Returns the dates corresponding to the frequency of data.',
          }),
        ),
      },
      { description: 'Returns the time period performance data.' },
    ),
  ),
  id: t.Optional(t.String({ description: 'Returns the request identifier, getPerformanceData.' })),
  included: t.Optional(
    t.Array(t.Unknown(), { description: 'Returns an array containing accounts reviewed.' }),
  ),
  pm: t.Optional(
    t.String({ description: 'Portfolio Measure. Used to indicate TWR or MWR values returned.' }),
  ),
})

export const PnlPartitionedResponseSchema = t.Object({
  upnl: t.Optional(
    t.Object(
      {
        'U1234567.Core': t.Optional(
          t.Object(
            {
              rowType: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'Returns the positional value of the returned account. Always returns 1 for individual accounts.',
                }),
              ),
              dpl: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'Daily PnL for the specified account profile.',
                }),
              ),
              nl: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'Net Liquidity for the specified account profile.',
                }),
              ),
              upl: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'Unrealized PnL for the specified account profile.',
                }),
              ),
              el: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'Excess Liquidity for the specified account profile.',
                }),
              ),
              mv: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'Margin value for the specified account profile.',
                }),
              ),
            },
            { description: "The account or model's Profit and Loss." },
          ),
        ),
      },
      {
        description: 'Refers to the U accounts PnL. This does reference Realized Profit and Loss.',
      },
    ),
  ),
})

export const Portfolio2PositionsSchema = t.Array(
  t.Object({
    assetClass: t.Optional(t.String({ description: 'Asset class of the requested instrument.' })),
    avgCost: t.Optional(t.Unknown()),
    avgPrice: t.Optional(
      t.Number({ description: "The account's average price for its position." }),
    ),
    conid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'IB contract ID for the instrument.',
      }),
    ),
    currency: t.Optional(t.String({ description: 'Currency in which the instrument trades.' })),
    description: t.Optional(t.String({ description: "Contract's local symbol" })),
    group: t.Optional(t.String({ description: 'Industry sub-categorization of the instrument.' })),
    isLastToLoq: t.Optional(t.Boolean()),
    marketPrice: t.Optional(
      t.Number({
        description: "Current market price of the instrument, in the instrument's currency.",
      }),
    ),
    marketValue: t.Optional(
      t.Number({
        description:
          "Current market value of the account's position in the instrument, in the instrument's currency.",
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Name of the model portfolio in which the account is invested that contributes this position.',
      }),
    ),
    position: t.Optional(t.Number({ description: 'Size of position in units of instrument.' })),
    realizedPnl: t.Optional(
      t.Number({ description: "Realized PnL for the instrument in the instrument's currency." }),
    ),
    secType: t.Optional(t.String({ description: 'The security type of the instrument.' })),
    sector: t.Optional(
      t.String({ description: 'Industry sector categorization of the instrument.' }),
    ),
    timestamp: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Time taken to retrieve position data in milliseconds.',
      }),
    ),
    unrealizedPnl: t.Optional(
      t.Number({ description: 'Unrealized PnL for the instrument in the account.' }),
    ),
  }),
  { description: 'Array of position objects, each defining a position held in the account.' },
)

export const PortfolioAllocationsSchema = t.Object({
  assetClass: t.Optional(
    t.Object(
      {
        long: t.Optional(
          t.Record(
            t.String(),
            t.Number({
              description: 'Value of long position in account for specific asset class.',
            }),
            {
              description:
                'Object containing value of long positions in the account aggregated by asset class.',
            },
          ),
        ),
        short: t.Optional(
          t.Record(
            t.String(),
            t.Number({
              description: 'Value of short positions in account for specfic asset class.',
            }),
            {
              description:
                'Object containing value of short positions in the account aggregated by asset class.',
            },
          ),
        ),
      },
      {
        description: 'Object containing values of positions sorted by long/short and asset class.',
      },
    ),
  ),
  group: t.Optional(
    t.Object(
      {
        long: t.Optional(
          t.Record(
            t.String(),
            t.Number({
              description: 'Value of long positions in account for specfic Sector Group.',
            }),
            {
              description:
                'Object containing value of long positions in the account aggregated by Sector Group.',
            },
          ),
        ),
        short: t.Optional(
          t.Record(
            t.String(),
            t.Number({
              description: 'Value of short positions in account for specfic Sector Group.',
            }),
            {
              description:
                'Object containing value of short positions in the account aggregated by Sector Group.',
            },
          ),
        ),
      },
      {
        description: 'Object containing values of positions sorted by long/short and Sector Group.',
      },
    ),
  ),
  sector: t.Optional(
    t.Object(
      {
        long: t.Optional(
          t.Record(
            t.String(),
            t.Number({ description: 'Value of long positions in account for specfic Sector.' }),
            {
              description:
                'Object containing value of long positions in the account aggregated by Sector.',
            },
          ),
        ),
        short: t.Optional(
          t.Record(
            t.String(),
            t.Number({ description: 'Value of short positions in account for specfic Sector.' }),
            {
              description:
                'Object containing value of short positions in the account aggregated by Sector.',
            },
          ),
        ),
      },
      { description: 'Object containing values of positions sorted by long/short and Sector.' },
    ),
  ),
})

export const PortfolioSummaryValueSchema = t.Object({
  amount: t.Optional(t.Number({ description: 'Numerical data for the associated key.' })),
  currency: t.Optional(
    t.Number({
      description: "The currency in which the value of the 'amount' field is denominated.",
    }),
  ),
  isNull: t.Optional(
    t.Boolean({
      description:
        "Indicates whether the associated key's value does not exist, as opposed to a value of zero.",
    }),
  ),
  severity: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'severity' }),
  ),
  timestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix epoch timestamp of returned data in milliseconds.',
    }),
  ),
  value: t.Optional(
    t.String({ description: 'String and boolean (non-numerical) data for the associated key.' }),
  ),
})

export const PortfolioSummarySchema = t.Object({
  accountcode: t.Optional(
    t.Intersect([
      t.Object({}, { description: 'The Account ID of the requested account. (value)' }),
      PortfolioSummaryValueSchema,
    ]),
  ),
  accountready: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Indicates whether the account is fully open and tradable. (value)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  accounttype: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Identifies the type of client with which the account is associated, such as an individual or LLC. (value)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  accruedcash: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Amount of cash accrued (not yet disbursed) for all segments in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'accruedcash-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Amount of cash accrued (not yet disbursed) for the commodities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'accruedcash-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Amount of cash accrued (not yet disbursed) for the securities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  accrueddividend: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Amount of dividends accrued (not yet disbursed) for all segments in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'accrueddividend-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Amount of dividends accrued (not yet disbursed) for the commodities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'accrueddividend-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Amount of dividends accrued (not yet disbursed) for the securities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  availablefunds: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Available funds (ELV minus Initial Margin) for all segments in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'availablefunds-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Available funds (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'availablefunds-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Available funds (ELV minus Initial Margin) for the securities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  availabletotrade: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Funds available for trading (ELV minus Initial Margin) for all segments in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'availabletotrade-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Funds available for trading (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'availabletotrade-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Funds available for trading (ELV minus Initial Margin) for the securities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  availabletowithdraw: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Funds available for withdrawal for all segments in the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'availabletowithdraw-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Funds available for withdrawal for the commodities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'availabletowithdraw-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Funds available for withdrawal for the securities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  billable: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Billable commissions for all segments in the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'billable-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description: 'Billable commissions for the commodities segment in the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'billable-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Billable commissions for the securities segment in the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  buyingpower: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Buying power (maximum value of securities that can be bought without adding funds) for the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'columnprio-c': t.Optional(
    t.Intersect([t.Object({}, { description: 'columnprio-c' }), PortfolioSummaryValueSchema]),
  ),
  'columnprio-s': t.Optional(
    t.Intersect([t.Object({}, { description: 'columnprio-s' }), PortfolioSummaryValueSchema]),
  ),
  cushion: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Margin cushion as a decimal ratio, (ELV-Maintenance)/ELV. (value)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  daytradesremaining: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Number of day trades currently still available for 4-day pattern day trader period. (value)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'daytradesremainingt+1': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Number of day trades available tomorrow for 4-day pattern day trader period. (value)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'daytradesremainingt+2': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Number of day trades available in two days for 4-day pattern day trader period. (value)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'daytradesremainingt+3': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Number of day trades available in three days for 4-day pattern day trader period. (value)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'daytradesremainingt+4': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Number of day trades available in four days for 4-day pattern day trader period. (value)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'daytradingstatus-s': t.Optional(
    t.Intersect([t.Object({}, { description: 'daytradingstatus-s' }), PortfolioSummaryValueSchema]),
  ),
  depositoncredithold: t.Optional(
    t.Intersect([
      t.Object({}, { description: 'Indicates whether a deposit is on credit hold. (value)' }),
      PortfolioSummaryValueSchema,
    ]),
  ),
  equitywithloanvalue: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Equity with Loan Value for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'equitywithloanvalue-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Equity with Loan Value for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'equitywithloanvalue-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description: 'Equity with Loan Value for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  excessliquidity: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'excessliquidity-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'excessliquidity-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  fullavailablefunds: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Full available funds for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'fullavailablefunds-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full available funds (NLV minus Initial Margin) for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'fullavailablefunds-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full available funds (ELV minus Initial Margin) for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  fullexcessliquidity: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'fullexcessliquidity-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'fullexcessliquidity-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  fullinitmarginreq: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description: 'Full Initial Margin requirement for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'fullinitmarginreq-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full Initial Margin requirement for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'fullinitmarginreq-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full Initial Margin requirement for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  fullmaintmarginreq: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full Maintenance Margin requirement for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'fullmaintmarginreq-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full Maintenance Margin requirement for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'fullmaintmarginreq-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Full Maintenance Margin requirement for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  grosspositionvalue: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Gross Position Value (sum of Long and Short position values for stocks and options) for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'grosspositionvalue-s': t.Optional(
    t.Intersect([
      t.Object({}, { description: 'grosspositionvalue-s' }),
      PortfolioSummaryValueSchema,
    ]),
  ),
  guarantee: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'For accounts that clear away, value of Guarantee for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'guarantee-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'For accounts that clear away, value of Guarantee for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'guarantee-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'For accounts that clear away, value of Guarantee for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  highestseverity: t.Optional(
    t.Intersect([t.Object({}, { description: 'highestseverity' }), PortfolioSummaryValueSchema]),
  ),
  indianstockhaircut: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Indian Stock Haircut value for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'indianstockhaircut-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Indian Stock Haircut value for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'indianstockhaircut-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Indian Stock Haircut value for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  initmarginreq: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Initial Margin requirement for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'initmarginreq-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Initial Margin requirement for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'initmarginreq-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Initial Margin requirement for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'leverage-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description: 'Leverage ratio (GPV/NLV) of the securities segment of the account. (value)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  lookaheadavailablefunds: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Look-ahead Available Funds for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'lookaheadavailablefunds-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Available Funds for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'lookaheadavailablefunds-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Available Funds for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  lookaheadexcessliquidity: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Look-ahead Excess Liquidity for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'lookaheadexcessliquidity-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Excess Liquidity for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'lookaheadexcessliquidity-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Excess Liquidity for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  lookaheadinitmarginreq: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Intial Margin requirement (as of next margin period) for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'lookaheadinitmarginreq-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Intial Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'lookaheadinitmarginreq-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Intial Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  lookaheadmaintmarginreq: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Maintenance Margin requirement (as of next margin period) for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'lookaheadmaintmarginreq-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Maintenance Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'lookaheadmaintmarginreq-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Look-ahead Maintenance Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  lookaheadnextchange: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Unix epoch timestamp in seconds of start of next margin period. (value)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  maintmarginreq: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Maintenance Margin requirement for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'maintmarginreq-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Maintenance Margin requirement for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'maintmarginreq-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Maintenance Margin requirement for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  netliquidation: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Net Liquidation Value (NLV) for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'netliquidation-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Net Liquidation Value (sum of values of cash and commodities options) for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'netliquidation-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Net Liquidation Value (sum of values of cash, stocks, securities options, bonds) for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  netliquidationuncertainty: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Uncertainty of Net Liquidation Value associated with after-hours price changes. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  nlvandmargininreview: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Indicates whether the NLV and/or margin values for the account are in review. (value)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  pasharesvalue: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Personal Account shares value for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'pasharesvalue-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Personal Account shares value for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'pasharesvalue-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Personal Account shares value for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  physicalcertificatevalue: t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Physical Certificate value for all segments of the account. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'physicalcertificatevalue-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Physical Certificate value for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'physicalcertificatevalue-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Physical Certificate value for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  postexpirationexcess: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Projected at-expiration Excess Liquidity for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'postexpirationexcess-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Projected at-expiration Excess Liquidity for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'postexpirationexcess-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Projected at-expiration Excess Liquidity for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  postexpirationmargin: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Projected at-expiration margin requirement for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'postexpirationmargin-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Projected at-expiration margin requirement for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'postexpirationmargin-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Projected at-expiration margin requirement for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  previousdayequitywithloanvalue: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for all segments of the account. (amount)",
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'previousdayequitywithloanvalue-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for the securities segment of the account. (amount)",
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  regtequity: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Value of equity computed under Reg-T rules for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'regtequity-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Value of equity computed under Reg-T rules for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  regtmargin: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Margin computed under Reg-T rules for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'regtmargin-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Margin computed under Reg-T rules for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'segmenttitle-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            "Human-readable title of the commodities account segment to which the '-c' postfix character refers. (value)",
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'segmenttitle-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            "Human-readable title of the securities account segment to which the '-s' postfix character refers. (value)",
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  sma: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            "Value of the Reg-T Special Memoradum Account for all account segments, reflecting credit extended when the market value of the account's positions increases. (amount)",
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'sma-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            "Value of the Reg-T Special Memoradum Account for the securities account segment, reflecting credit extended when the market value of the account's positions increases. (amount)",
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  totalcashvalue: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Total cash value for all segments of the account (cash balance plus Futures PnL). (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'totalcashvalue-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        { description: 'Cash value of Futures PnL for the commodities account segment. (amount)' },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'totalcashvalue-s': t.Optional(
    t.Intersect([
      t.Object({}, { description: 'Cash balance in the securities account segment. (amount)' }),
      PortfolioSummaryValueSchema,
    ]),
  ),
  totaldebitcardpendingcharges: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description: 'Total pending debit card charges for all segments of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'totaldebitcardpendingcharges-c': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Total pending debit card charges for the commodities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'totaldebitcardpendingcharges-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Total pending debit card charges for the securities segment of the account. (amount)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  'tradingtype-s': t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            'Identifier used internally to reflect the trading capabilities of the account, with respect to asset classes. (value)',
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
  whatifpmenabled: t.Optional(
    t.Intersect([
      t.Object(
        {},
        {
          description:
            "Indicates whether 'whatif' order preview functionality is enabled for a Portfolio-Margined account. (value)",
        },
      ),
      PortfolioSummaryValueSchema,
    ]),
  ),
})

export const PresetsSchema = t.Object({
  group_auto_close_positions: t.Optional(
    t.Boolean({
      description:
        'Determines if allocation groups should prioritize closing positions over equal distribution.',
    }),
  ),
  default_method_for_all: t.Optional(
    t.UnionEnum(['AvailableEquity', 'E', 'N', 'C', 'P', 'R', 'S'], {
      description:
        'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
      default: undefined,
    }),
  ),
  profiles_auto_close_positions: t.Optional(
    t.Boolean({
      description:
        'Determines if allocation profiles should prioritize closing positions over equal distribution.',
    }),
  ),
  strict_credit_check: t.Optional(
    t.Boolean({
      description:
        'Determines if the system should always check user credit before beginning the order process every time, or only at the time of order placement and execution.',
    }),
  ),
  group_proportional_allocation: t.Optional(
    t.Boolean({
      description:
        'Determines if the system should keep allocation groups proportional for scaling.',
    }),
  ),
})

export const RebalanceAllocationSchema = t.Object(
  {
    account: t.Optional(
      t.String({
        description:
          'Account identifier the allocation applies to (may be qualified with the model name).',
      }),
    ),
    batchNumber: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Batch grouping used to order the submitted transfers.',
      }),
    ),
    cashQty: t.Optional(t.String({ description: 'Cash-denominated quantity for the allocation.' })),
    closePosition: t.Optional(
      t.Boolean({ description: 'True if this allocation fully closes the position.' }),
    ),
    conid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Contract identifier for the instrument being allocated.',
      }),
    ),
    fxHedgeConid: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Contract identifier for the FX hedge, when applicable.',
        }),
        t.Null(),
      ]),
    ),
    fxHedgeQuantity: t.Optional(
      t.Union([t.String({ description: 'Quantity of the FX hedge, when applicable.' }), t.Null()]),
    ),
    isCashQty: t.Optional(
      t.Boolean({
        description:
          'True if the allocation is expressed as a cash amount rather than a share quantity.',
      }),
    ),
    quantity: t.Optional(t.String({ description: 'Share quantity for the allocation.' })),
    secType: t.Optional(t.String({ description: 'Security type (e.g. `STK`).' })),
  },
  { description: 'Individual allocation instruction produced by the rebalancer.' },
)

export const RebalanceAllocationTotalSchema = t.Object(
  {
    conid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Contract identifier for the instrument.',
      }),
    ),
    secType: t.Optional(t.String({ description: 'Security type (e.g. `STK`).' })),
    totalBuy: t.Optional(
      t.Union([t.String({ description: 'Total shares to buy across all accounts.' }), t.Null()]),
    ),
    totalCashQtyBuy: t.Optional(
      t.Union([
        t.String({ description: 'Total cash-denominated buy quantity across all accounts.' }),
        t.Null(),
      ]),
    ),
    totalCashQtySell: t.Optional(
      t.Union([
        t.String({ description: 'Total cash-denominated sell quantity across all accounts.' }),
        t.Null(),
      ]),
    ),
    totalSell: t.Optional(
      t.Union([t.String({ description: 'Total shares to sell across all accounts.' }), t.Null()]),
    ),
  },
  { description: 'Aggregate buy/sell totals for a single instrument in the rebalance preview.' },
)

export const RebalanceAllocationPreviewSchema = t.Object(
  {
    accountsCanTradeFractions: t.Optional(
      t.Array(t.String(), { description: 'Accounts eligible to trade fractional shares.' }),
    ),
    allocationTotals: t.Optional(
      t.Array(RebalanceAllocationTotalSchema, {
        description: 'Aggregate buy/sell totals per instrument.',
      }),
    ),
    allocations: t.Optional(
      t.Array(RebalanceAllocationSchema, {
        description: 'Individual allocation instructions produced by the rebalancer.',
      }),
    ),
    baseCcy: t.Optional(t.String({ description: 'Base currency of the model.' })),
    contractsAllocEnabled: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'Contract identifiers for which allocation is enabled.',
      }),
    ),
    contractsCashQtyEnabled: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'Contract identifiers for which cash-quantity allocation is enabled.',
      }),
    ),
    contractsFracEligible: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'Contract identifiers eligible for fractional-share allocation.',
      }),
    ),
    errors: t.Optional(
      t.Array(t.String(), {
        description:
          'List of errors produced by the rebalancer. Empty when the preview is successful.',
      }),
    ),
    miPositionTransfers: t.Optional(
      t.Array(t.Object({}), {
        description: 'Position transfers scheduled between managed-independent accounts.',
      }),
    ),
    model: t.Optional(t.String({ description: 'Name of the model that was rebalanced.' })),
    positionTransfers: t.Optional(
      t.Array(t.Object({}), {
        description: 'Position transfers scheduled between the model and its accounts.',
      }),
    ),
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Request identifier echoed from the originating request.',
      }),
    ),
    subscriptionStatus: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Describes if the model is in polling mode.',
      }),
    ),
    transfersInstructionId: t.Optional(
      t.String({
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      }),
    ),
    warnings: t.Optional(
      t.Array(t.String(), { description: 'Non-fatal warnings produced by the rebalancer.' }),
    ),
  },
  {
    description:
      'Fully computed rebalance allocation preview returned by `/fa/model/rebalance/to-specific-targets`. Includes per-account allocations, per-instrument totals, transfer plans, and any warnings/errors produced by the rebalancer.\n',
  },
)

export const RebalanceSubscriptionResponseSchema = t.Object(
  {
    reqID: t.Optional(
      t.String({
        example: '398899',
        description: 'Request identifier echoed from the originating request.',
      }),
    ),
    subscriptionKey: t.Optional(
      t.String({
        example: '1',
        description: 'Subscription key to include on follow-up poll requests.',
      }),
    ),
    subscriptionStatus: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description:
          'Polling state indicator.\n * `0` - Result is still being computed; continue polling.\n * `1` - Result is ready.\n',
      }),
    ),
  },
  {
    description:
      'Envelope returned by the polling-style rebalance endpoints (`/fa/model/rebalance/to-existing-targets` and `/fa/model/rebalance/to-new-targets`). Callers should re-issue the request supplying the returned `subscriptionKey` until `subscriptionStatus` transitions out of the pending state.\n',
  },
)

export const ScheduleResponseSchema = t.Object({
  exchange_time_zone: t.Optional(
    t.String({ description: 'Returns the time zone the exchange trades in.' }),
  ),
  schedules: t.Optional(
    t.Object(
      {
        date: t.Optional(
          t.Object(
            {
              extended_hours: t.Optional(
                t.Array(
                  t.Object({
                    cancel_daily_orders: t.Optional(
                      t.Boolean({
                        description: "Determines if DAY orders are canceled after 'closing' time.",
                      }),
                    ),
                    closing: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: "Epoch timestamp of the exchange's close.",
                      }),
                    ),
                    opening: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: "Epoch timestamp of the exchange's open.",
                      }),
                    ),
                  }),
                ),
              ),
              liquid_hours: t.Optional(
                t.Array(
                  t.Object({
                    closing: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: "Epoch timestamp of the exchange's close.",
                      }),
                    ),
                    opening: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: "Epoch timestamp of the exchange's open.",
                      }),
                    ),
                  }),
                ),
              ),
            },
            {
              description:
                'object containing the  of hours objects detailing extended and liquid trading.',
            },
          ),
        ),
      },
      { description: 'Returns a series of date objects of the given contract.' },
    ),
  ),
})

export const SecDefInfoResponseSchema = t.Object({
  conid: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Contract Identifier of the given contract.',
    }),
  ),
  ticker: t.Optional(t.String({ description: 'Ticker symbol for the given contract' })),
  secType: t.Optional(t.String({ description: 'Security type for the given contract.' })),
  listingExchange: t.Optional(
    t.String({ description: 'Primary listing exchange for the given contract.' }),
  ),
  exchange: t.Optional(t.String({ description: 'Exchange requesting data for.' })),
  companyName: t.Optional(t.String({ description: 'Name of the company for the given contract.' })),
  currency: t.Optional(
    t.String({ description: 'Traded currency allowed for the given contract.' }),
  ),
  validExchanges: t.Optional(
    t.String({
      description:
        'Series of all valid exchanges the contract can be traded on in a single comma-separated string.',
    }),
  ),
  priceRendering: t.Optional(t.Union([t.String(), t.Null()])),
  maturityDate: t.Optional(
    t.Union([t.String({ description: 'Date of expiration for the given contract.' }), t.Null()]),
  ),
  right: t.Optional(
    t.UnionEnum(['P', 'C'], {
      description:
        'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
      default: undefined,
    }),
  ),
  strike: t.Optional(
    t.Number({ description: 'Returns the given strike value for the given contract.' }),
  ),
})

export const SecdefSearchResponseSchema = t.Array(
  t.Object({
    bondid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'applicable for bonds',
      }),
    ),
    conid: t.Optional(t.String({ description: 'Contract identifier for the unique contract.' })),
    companyHeader: t.Optional(t.String({ description: 'Company Name - Exchange' })),
    companyName: t.Optional(
      t.Union([t.String({ description: 'Formal name of the company.' }), t.Null()]),
    ),
    symbol: t.Optional(t.String({ description: 'Underlying ticker symbol.' })),
    description: t.Optional(t.String({ description: 'Primary exchange of the contract' })),
    restricted: t.Optional(
      t.Union([
        t.Boolean({ description: 'Returns if the contract is available for trading.' }),
        t.Null(),
      ]),
    ),
    fop: t.Optional(
      t.Union([
        t.String({ description: 'Returns a string of dates, separated by semicolons.' }),
        t.Null(),
      ]),
    ),
    opt: t.Optional(
      t.Union([
        t.String({ description: 'Returns a string of dates, separated by semicolons.' }),
        t.Null(),
      ]),
    ),
    war: t.Optional(
      t.Union([
        t.String({ description: 'Returns a string of dates, separated by semicolons.' }),
        t.Null(),
      ]),
    ),
    sections: t.Optional(
      t.Array(
        t.Object({
          secType: t.Optional(t.String()),
          months: t.Optional(t.String({ description: 'semicolon separated list of months' })),
          exchange: t.Optional(t.String({ description: 'semicolon separated list of exchanges' })),
        }),
      ),
    ),
    issuers: t.Optional(
      t.Array(t.Object({ id: t.Optional(t.String()), name: t.Optional(t.String()) })),
    ),
  }),
)

export const SetAccountResponseSchema = t.Object({
  set: t.Optional(t.Boolean({ description: 'Confirms that the account change was set' })),
  acctId: t.Optional(t.String({ description: 'Confirms the account switched to.' })),
})

export const User2Schema = t.Object({
  roleId: t.Optional(
    t.String({ description: 'The role of the username as it relates to the account' }),
  ),
  hasRightCodeInd: t.Optional(t.Boolean({ description: 'Internally used' })),
  userName: t.Optional(
    t.String({ description: 'Identifies the username for the designated entity.' }),
  ),
  entity: t.Optional(
    t.Object(
      {
        entityName: t.Optional(
          t.String({
            description: "The full entity's name, concatenating the first and last name fields",
          }),
        ),
        entityType: t.Optional(
          t.UnionEnum(['INDIVIDUAL', 'Joint', 'ORG'], {
            description: 'The type of entity assigned to the user',
            default: undefined,
          }),
        ),
        firstName: t.Optional(t.String({ description: 'The first name of the user' })),
        lastName: t.Optional(t.String({ description: 'The last name of the user' })),
      },
      { description: 'Provide information about the particular entity' },
    ),
  ),
})

export const SignatureAndOwnersSchema = t.Object({
  accountId: t.Optional(t.String({ description: 'Account identifier' })),
  users: t.Optional(t.Array(User2Schema)),
  applicant: t.Optional(
    t.Object({
      signatures: t.Optional(
        t.Array(t.String(), { description: 'All names attached to the account' }),
      ),
    }),
  ),
})

export const SingleWatchlistEntrySchema = t.Object(
  {
    ST: t.Optional(
      t.UnionEnum(['STK', 'OPT', 'FUT', 'BOND', 'FUND', 'WAR', 'CASH', 'CRYPTO'], {
        description: 'All-capital, shorthand security type identifier of the instrument.',
        default: undefined,
      }),
    ),
    C: t.Optional(t.String({ description: 'Instrument conid as a string.' })),
    conid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'IB contract ID of the instrument.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Complete display name of the instrument.' })),
    fullName: t.Optional(
      t.String({ description: 'Full display presentation of the instrument symbol.' }),
    ),
    assetClass: t.Optional(
      t.UnionEnum(['STK', 'OPT', 'FUT', 'BOND', 'FUND', 'WAR', 'CASH', 'CRYPTO'], {
        description: 'All-capital, shorthand security type identifier of the instrument.',
        default: undefined,
      }),
    ),
    ticker: t.Optional(t.String({ description: 'Symbol of the instrument.' })),
    chineseName: t.Optional(
      t.String({ description: 'Rendering of the instrument name in Chinese.' }),
    ),
  },
  { description: 'Object containing watchlist entry for a single instrument.' },
)

export const SingleWatchlistSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Identifier of the watchlist.' })),
    hash: t.Optional(t.String({ description: 'Internal use. Unique hash of the watchlist.' })),
    name: t.Optional(t.String({ description: 'Human-readable display name of the watchlist.' })),
    readOnly: t.Optional(
      t.Boolean({ description: 'Indicates whether the watchlist can be edited.' }),
    ),
    instruments: t.Optional(
      t.Array(SingleWatchlistEntrySchema, {
        description: 'Array of instruments contained in the watchlist.',
      }),
    ),
  },
  { description: 'Object detailing a single watchlist.' },
)

export const SsoValidateResponseSchema = t.Object({
  USER_ID: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Internal user identifier.',
    }),
  ),
  USER_NAME: t.Optional(t.String({ description: 'current username logged in for the session.' })),
  RESULT: t.Optional(
    t.Boolean({
      description:
        'Confirms if validation was successful. True if session was validated; false if not.',
    }),
  ),
  AUTH_TIME: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the time of authentication in epoch time.',
    }),
  ),
  SF_ENABLED: t.Optional(t.Boolean({ description: '(Internal use only)' })),
  IS_FREE_TRIAL: t.Optional(
    t.Boolean({ description: 'Returns if the account is a trial account or a funded account.' }),
  ),
  CREDENTIAL: t.Optional(
    t.String({ description: 'Returns the underlying username of the account.' }),
  ),
  IP: t.Optional(
    t.String({ description: 'Internal use only. Does not reflect the IP address of the user.' }),
  ),
  EXPIRES: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the time until SSO session expiration in milliseconds.',
    }),
  ),
  QUALIFIED_FOR_MOBILE_AUTH: t.Optional(
    t.Boolean({ description: 'Returns if the customer requires two factor authentication.' }),
  ),
  LANDING_APP: t.Optional(t.String({ description: 'Used for Client Portal (Internal use only)' })),
  IS_MASTER: t.Optional(
    t.Boolean({
      description: 'Returns whether the account is a master account (true) or subaccount (false).',
    }),
  ),
  lastAccessed: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the last time the user was accessed in epoch time.',
    }),
  ),
  loginType: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the login type. 1 for Live, 2 for Paper',
    }),
  ),
  PAPER_USER_NAME: t.Optional(
    t.String({ description: 'Returns the paper username for the account.' }),
  ),
  features: t.Optional(
    t.Object(
      {
        envs: t.Optional(
          t.String({
            description: 'Returns the connecting environment to distinguish production or paper.',
          }),
        ),
        wlms: t.Optional(t.Boolean({ description: 'Internal Use Only' })),
        realtime: t.Optional(
          t.Boolean({ description: 'Returns if realtime market data is available' }),
        ),
        bond: t.Optional(t.Boolean({ description: 'Returns if bonds can be traded.' })),
        optionChains: t.Optional(
          t.Boolean({ description: 'Returns if option chains can be retrieved in the account.' }),
        ),
        calendar: t.Optional(
          t.Boolean({ description: 'Returns if trading calendars are enabled' }),
        ),
        newMf: t.Optional(t.Boolean({ description: 'Internal Use Only' })),
      },
      { description: 'Returns supported features such as bonds and option trading.' },
    ),
  ),
  region: t.Optional(t.String({ description: 'Returns the region connected to internally.' })),
})

export const StocksSchema = t.Record(
  t.String(),
  t.Array(
    t.Object(
      {
        name: t.Optional(t.String({ description: 'Full company name for the given contract.' })),
        chineseName: t.Optional(
          t.String({ description: 'Chinese name for the given company as unicode.' }),
        ),
        assetClass: t.Optional(t.String({ description: 'Asset class for the given company.' })),
        contracts: t.Optional(
          t.Array(
            t.Object({
              conid: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description: 'Contract ID for the specific contract.',
                }),
              ),
              exchange: t.Optional(
                t.String({ description: 'Primary exchange for the given contract.' }),
              ),
              isUS: t.Optional(
                t.Boolean({
                  description: 'States whether the contract is hosted in the United States or not.',
                }),
              ),
            }),
            {
              description:
                'A series of arrays pertaining to the same company listed by "name". Typically differentiated based on currency of the primary exchange.\n',
            },
          ),
        ),
      },
      { description: 'Contains a series of objects for each symbol that matches the requested' },
    ),
  ),
)

export const SubAccountsSchema = t.Object({
  accounts: t.Optional(
    t.Array(
      t.Object({
        data: t.Optional(
          t.Array(
            t.Object({
              value: t.Optional(
                t.String({ description: 'Contains the price value affiliated with the key.' }),
              ),
              key: t.Optional(
                t.UnionEnum(['AvailableEquity', 'NetLiquidation'], {
                  description:
                    'Defines the value of the object\n * `AvailableEquity` - Indicates the value relates to the Available Equity held within the account\n * `NetLiquidation` - Indicates the value relates to the Net Liquidation held within the account\n',
                  default: undefined,
                }),
              ),
            }),
            {
              description: 'Contains Net liquidation and available equity of the given account Id.',
            },
          ),
        ),
        name: t.Optional(
          t.String({ description: 'Returns the account ID affiliated with the balance data.' }),
        ),
      }),
      { description: 'An array containing all sub-accounts held by the advisor.' },
    ),
  ),
})

export const Subaccounts2ResponseSchema = t.Object({
  metadata: t.Optional(
    t.Object(
      {
        pageNum: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The active page number.',
          }),
        ),
        pageSize: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Items contained in the returning page.',
          }),
        ),
        total: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The total number of accounts returned for the page.',
          }),
        ),
      },
      { description: 'Metadata container describing the subaccounts.' },
    ),
  ),
  subaccounts: t.Optional(
    t.Array(AccountAttributesSchema, {
      description: 'List containing all subaccounts of the account structure.',
    }),
  ),
})

export const SuccessfulTickleResponseSchema = t.Object({
  session: t.Optional(t.String({ description: 'Returns the session token of the contract.' })),
  ssoExpires: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the number of milliseconds until the current sso session expires.',
    }),
  ),
  collission: t.Optional(t.Boolean({ description: '(Internal Use Only)' })),
  userId: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: '(Internal Use Only)' }),
  ),
  hmds: t.Optional(
    t.Object(
      {
        error: t.Optional(t.String({ description: 'Relays any internal connection errors.' })),
        authStatus: t.Optional(
          t.Array(t.Unknown(), { description: 'Returns authentication details.' }),
        ),
      },
      { description: 'Returns connection details for the historical market data server.' },
    ),
  ),
  iserver: t.Optional(t.Object({ authStatus: t.Optional(BrokerageSessionStatusSchema) })),
})

export const SummaryMarketValueResponseSchema = t.Object({
  currency: t.Optional(
    t.Object(
      {
        total_cash: t.Optional(
          t.String({ description: 'Lists the total cash held for the given currency.' }),
        ),
        settled_cash: t.Optional(
          t.String({
            description:
              'Cash recognized at the time of settlement minus the purchases at time of trade, commissions, taxes, and fees.',
          }),
        ),
        'MTD Interest': t.Optional(t.String({ description: 'Total Month-to-date interest.' })),
        stock: t.Optional(t.String({ description: 'Total cash value of stocks held.' })),
        options: t.Optional(t.String({ description: 'Total cash value of options held.' })),
        futures: t.Optional(t.String({ description: 'Total cash value of futures held.' })),
        future_options: t.Optional(
          t.String({ description: 'Total cash value of future options held.' }),
        ),
        funds: t.Optional(t.String({ description: 'Total cash value of funds held.' })),
        dividends_receivable: t.Optional(
          t.String({ description: 'Total cash value of receivable dividends.' }),
        ),
        mutual_funds: t.Optional(
          t.String({ description: 'Total cash value of mutual funds held.' }),
        ),
        money_market: t.Optional(
          t.String({ description: 'Total cash value of money market securities held.' }),
        ),
        bonds: t.Optional(t.String({ description: 'Total cash value of bonds held.' })),
        'Govt Bonds': t.Optional(
          t.String({ description: 'Total cash value of goverment bonds held.' }),
        ),
        t_bills: t.Optional(t.String({ description: 'Total cash value of t-bill bonds held.' })),
        warrants: t.Optional(t.String({ description: 'Total cash value of warrants held.' })),
        issuer_option: t.Optional(
          t.String({ description: 'Total cash value of issuer options held.' }),
        ),
        commodity: t.Optional(t.String({ description: 'Total cash value of commodities held.' })),
        'Notional CFD': t.Optional(
          t.String({ description: 'Total cash value of notional CFDs held.' }),
        ),
        cfd: t.Optional(t.String({ description: 'Total cash value of CFDs held.' })),
        Cryptocurrency: t.Optional(
          t.String({ description: 'Total cash value of Cryptocurrencies held.' }),
        ),
        net_liquidation: t.Optional(
          t.String({ description: 'Total cash value of your net liquidty.' }),
        ),
        unrealized_pnl: t.Optional(
          t.String({ description: 'Total daily unrealized profit and loss.' }),
        ),
        realized_pnl: t.Optional(
          t.String({ description: 'Total daily realized profit and loss.' }),
        ),
        'Exchange Rate': t.Optional(
          t.String({ description: 'Exchange rate of the labeled currency to the base currency.' }),
        ),
      },
      {
        description:
          'Returns an object containing market value details of the currency and positions held using that currency.',
      },
    ),
  ),
})

export const SummaryOfAccountBalancesResponseSchema = t.Object({
  total: t.Optional(
    t.Object(
      {
        net_liquidation: t.Optional(
          t.String({
            description: 'The basis for determining the price of the assets in your account.',
          }),
        ),
        'Nt Lqdtn Uncrtnty': t.Optional(
          t.String({
            description:
              'Displays the uncertainty of the Net Liquidating Value associated with after-hours price changes.',
          }),
        ),
        equity_with_loan: t.Optional(
          t.String({
            description:
              '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
          }),
        ),
        'Prvs Dy Eqty Wth Ln Vl': t.Optional(
          t.String({ description: 'The accounts equity balance including loan value.' }),
        ),
        sec_gross_pos_val: t.Optional(
          t.String({
            description:
              'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
          }),
        ),
        cash: t.Optional(t.String({ description: 'Total cash balance in the account' })),
        'MTD Interest': t.Optional(t.String({ description: 'Total Month-to-date interest.' })),
        'Pndng Dbt Crd Chrgs': t.Optional(
          t.String({ description: 'Any pending charges for the IBKR debit account.' }),
        ),
      },
      { description: 'Contains total balance details for the account.' },
    ),
  ),
  commodities: t.Optional(
    t.Object(
      {
        net_liquidation: t.Optional(
          t.String({
            description: 'The basis for determining the price of the assets in your account.',
          }),
        ),
        equity_with_loan: t.Optional(
          t.String({
            description:
              '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
          }),
        ),
        cash: t.Optional(t.String({ description: 'Total cash balance in the account' })),
        'MTD Interest': t.Optional(t.String({ description: 'Total Month-to-date interest.' })),
        'Pndng Dbt Crd Chrgs': t.Optional(
          t.String({ description: 'Any pending charges for the IBKR debit account.' }),
        ),
      },
      { description: 'Contains Commodity-specific balance details.' },
    ),
  ),
  securities: t.Optional(
    t.Object(
      {
        net_liquidation: t.Optional(
          t.String({
            description: 'The basis for determining the price of the assets in your account.',
          }),
        ),
        equity_with_loan: t.Optional(
          t.String({
            description:
              '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
          }),
        ),
        'Prvs Dy Eqty Wth Ln Vl': t.Optional(
          t.String({ description: 'The accounts equity balance including loan value.' }),
        ),
        sec_gross_pos_val: t.Optional(
          t.String({
            description:
              'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
          }),
        ),
        cash: t.Optional(t.String({ description: 'Total cash balance in the account' })),
        'MTD Interest': t.Optional(t.String({ description: 'Total Month-to-date interest.' })),
        'Pndng Dbt Crd Chrgs': t.Optional(
          t.String({ description: 'Any pending charges for the IBKR debit account.' }),
        ),
      },
      { description: 'Contains Security-specific balance details.' },
    ),
  ),
})

export const SummaryOfAccountMarginResponseSchema = t.Object({
  total: t.Optional(
    t.Object({
      current_initial: t.Optional(
        t.String({ description: 'The minimum amount required to open a new position.' }),
      ),
      'Prdctd Pst-xpry Mrgn @ Opn': t.Optional(
        t.String({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        }),
      ),
      current_maint: t.Optional(
        t.String({ description: 'The amount of equity required to maintain your positions.' }),
      ),
      projected_liquidity_inital_margin: t.Optional(
        t.String({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        }),
      ),
      'Prjctd Lk Ahd Mntnnc Mrgn': t.Optional(
        t.String({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        }),
      ),
      projected_overnight_initial_margin: t.Optional(
        t.String({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
      'Prjctd Ovrnght Mntnnc Mrgn': t.Optional(
        t.String({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
    }),
  ),
  'Crypto at Paxos': t.Optional(
    t.Object({
      current_initial: t.Optional(
        t.String({ description: 'The minimum amount required to open a new position.' }),
      ),
      'Prdctd Pst-xpry Mrgn @ Opn': t.Optional(
        t.String({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        }),
      ),
      current_maint: t.Optional(
        t.String({ description: 'The amount of equity required to maintain your positions.' }),
      ),
      projected_liquidity_inital_margin: t.Optional(
        t.String({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        }),
      ),
      'Prjctd Lk Ahd Mntnnc Mrgn': t.Optional(
        t.String({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        }),
      ),
      projected_overnight_initial_margin: t.Optional(
        t.String({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
      'Prjctd Ovrnght Mntnnc Mrgn': t.Optional(
        t.String({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
    }),
  ),
  commodities: t.Optional(
    t.Object({
      'RegT Margin': t.Optional(t.String({ description: 'The current RegT margin in use.' })),
      current_initial: t.Optional(
        t.String({ description: 'The minimum amount required to open a new position.' }),
      ),
      'Prdctd Pst-xpry Mrgn @ Opn': t.Optional(
        t.String({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        }),
      ),
      current_maint: t.Optional(
        t.String({ description: 'The amount of equity required to maintain your positions.' }),
      ),
      projected_liquidity_inital_margin: t.Optional(
        t.String({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        }),
      ),
      'Prjctd Lk Ahd Mntnnc Mrgn': t.Optional(
        t.String({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        }),
      ),
      projected_overnight_initial_margin: t.Optional(
        t.String({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
      'Prjctd Ovrnght Mntnnc Mrgn': t.Optional(
        t.String({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
    }),
  ),
  securities: t.Optional(
    t.Object({
      current_initial: t.Optional(
        t.String({ description: 'The minimum amount required to open a new position.' }),
      ),
      'Prdctd Pst-xpry Mrgn @ Opn': t.Optional(
        t.String({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        }),
      ),
      current_maint: t.Optional(
        t.String({ description: 'The amount of equity required to maintain your positions.' }),
      ),
      projected_liquidity_inital_margin: t.Optional(
        t.String({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        }),
      ),
      'Prjctd Lk Ahd Mntnnc Mrgn': t.Optional(
        t.String({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        }),
      ),
      projected_overnight_initial_margin: t.Optional(
        t.String({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
      'Prjctd Ovrnght Mntnnc Mrgn': t.Optional(
        t.String({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.  \n',
        }),
      ),
    }),
  ),
})

export const TickleResponseSchema = t.Union([
  SuccessfulTickleResponseSchema,
  FailedTickleResponseSchema,
])

export const TradesResponseSchema = t.Array(
  t.Object(
    {
      execution_id: t.Optional(t.String({ description: 'IB-assigned execution identifier.' })),
      symbol: t.Optional(
        t.String({ description: 'Symbol of the instrument involved in the execution.' }),
      ),
      supports_tax_opt: t.Optional(
        t.UnionEnum(['0', '1'], {
          description: "Indicates whether the order is supported by IB's Tax Optimization tool.",
          default: undefined,
        }),
      ),
      side: t.Optional(
        t.UnionEnum(['B', 'S', 'N', 'X', 'L', 'A', 'F', 'E', 'U'], {
          description:
            'Side of the execution. \n * `"B"`: Buy\n * `"S"`: Sell\n * `"N"`: Net - Shares netted from trading Event Contracts.\n * `"X"`: Expiration - Event Contract expired.\n * `"L"` : Lapse\n * `"A"` : Assigned\n * `"F"` : Fund exchange\n * `"E"` : Exercise\n * `"U"` : Automated Exercise\n',
          default: undefined,
        }),
      ),
      order_description: t.Optional(
        t.String({ description: 'Human-readable description of the outcome of the execution.' }),
      ),
      trade_time: t.Optional(
        t.String({
          description: 'UTC date and time of the execution in format YYYYMMDD-hh:mm:ss.',
        }),
      ),
      trade_time_r: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp of the execution time in milliseconds.',
        }),
      ),
      size: t.Optional(
        t.Number({ description: 'The size of the execution in units of the instrument.' }),
      ),
      price: t.Optional(t.String({ description: 'The price at which the execution occurred.' })),
      order_ref: t.Optional(
        t.String({
          description:
            'The client-provided customer order identifier. Specified via cOID during order submission in the Web API.',
        }),
      ),
      submitter: t.Optional(
        t.String({
          description:
            'The IB username that originated the order ticket against which the execution occurred.',
        }),
      ),
      exchange: t.Optional(
        t.String({ description: 'The exchange or other venue on which the execution occurred.' }),
      ),
      commission: t.Optional(
        t.String({ description: 'Commissions incurred by the execution. May also include' }),
      ),
      net_amount: t.Optional(t.Number({ description: 'net_amount' })),
      account: t.Optional(
        t.String({ description: 'The IB account ID of the account that received the execution.' }),
      ),
      accountCode: t.Optional(
        t.String({ description: 'The IB account ID of the account that received the execution.' }),
      ),
      account_allocation_name: t.Optional(
        t.String({ description: 'The IB account ID of the account that received the execution.' }),
      ),
      company_name: t.Optional(
        t.String({
          description:
            'Name of business associated with instrument, or otherwise description of instrument.',
        }),
      ),
      contract_description_1: t.Optional(
        t.String({ description: "Human-readable description of the order's instrument." }),
      ),
      sec_type: t.Optional(
        t.UnionEnum(['STK', 'OPT', 'FUT', 'FOP', 'CASH', 'CRYPTO', 'BOND', 'WAR', 'FUND'], {
          description: 'IB asset class identifier.',
          default: undefined,
        }),
      ),
      listing_exchange: t.Optional(
        t.String({ description: 'The primary exchange on which the instrument is listed.' }),
      ),
      conid: t.Optional(t.String({ description: "Contract ID of the order's instrument." })),
      conidEx: t.Optional(
        t.String({ description: 'Contract ID and routing destination in format 123456@EXCHANGE.' }),
      ),
      clearing_id: t.Optional(
        t.String({
          description:
            'Identifier of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
        }),
      ),
      clearing_name: t.Optional(
        t.String({
          description:
            'Name of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
        }),
      ),
      liquidation_trade: t.Optional(
        t.UnionEnum(['0', '1'], {
          description: 'Indicates whether the trade is the result of a liquidiation by IB.',
          default: undefined,
        }),
      ),
      is_event_trading: t.Optional(
        t.UnionEnum(['0', '1'], {
          description: 'Indicates whether the order ticket is an Event Trading order.',
          default: undefined,
        }),
      ),
      order_id: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Order ID' }),
      ),
    },
    { description: 'Object containing details of a single execution.' },
  ),
  { description: 'Array of objects representing executions.' },
)

export const TradingScheduleSchema = t.Array(
  t.Object({
    id: t.Optional(t.String({ description: 'Exchange parameter id' })),
    tradeVenueId: t.Optional(
      t.String({ description: 'Reference on a trade venue of given exchange parameter' }),
    ),
    exchange: t.Optional(t.String({ description: 'short exchange name' })),
    description: t.Optional(t.String({ description: 'exchange description' })),
    timezone: t.Optional(
      t.String({
        description: 'References the time zone corresponding to the listed dates and times.',
      }),
    ),
    schedules: t.Optional(
      t.Array(
        t.Object({
          clearingCycleEndTime: t.Optional(
            t.String({ description: 'End time of clearing cycle.' }),
          ),
          tradingScheduleDate: t.Optional(
            t.String({
              description:
                'Date of the clearing schedule. 20000101 stands for any Sat, 20000102 stands for any Sun, … 20000107 stands for any Fri.  Any other date stands for itself.\n',
            }),
          ),
          sessions: t.Optional(
            t.Array(
              t.Object({
                openingTime: t.Optional(
                  t.String({ description: 'Opening date time of the session.' }),
                ),
                closingTime: t.Optional(
                  t.String({ description: 'Closing date time of the sesion.' }),
                ),
                prop: t.Optional(
                  t.String({
                    example: 'LIQUID',
                    description:
                      "If the whole trading day is considered LIQUID then the value 'LIQUID' is returned.",
                  }),
                ),
              }),
              {
                description:
                  "Lists the avialble trading sessions. This displays the regular trading hours. If the LIQUID hours differs from the total trading day then a separate 'session' tag is returned.",
              },
            ),
          ),
          tradingTimes: t.Optional(
            t.Array(
              t.Object({
                openingTime: t.Optional(
                  t.String({ description: 'Opening time of the trading day.' }),
                ),
                closingTime: t.Optional(
                  t.String({ description: 'Closing time of the trading day.' }),
                ),
                prop: t.Optional(t.String({ example: 'LIQUID' })),
                cancelDayOrders: t.Optional(
                  t.String({ example: 'Y', description: 'Cancel time for day orders.' }),
                ),
              }),
              { description: 'Object containing trading times.' },
            ),
          ),
        }),
        {
          description:
            "Always contains at least one 'tradingTime' and zero or more 'sessionTime' tags",
        },
      ),
    ),
  }),
  { description: "trading's schedules" },
)

export const TransactionsResponseSchema = t.Object({
  rc: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Client portal use only',
    }),
  ),
  nd: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Client portal use only',
    }),
  ),
  rpnl: t.Optional(
    t.Object(
      {
        data: t.Optional(
          t.Array(t.Unknown(), { description: 'Returns an array of realized pnl objects.' }),
        ),
        items: t.Optional(
          t.Object({
            date: t.Optional(t.String({ description: 'Specifies the date for the transaction.' })),
            cur: t.Optional(
              t.String({ description: 'Specifies the currency of the realized value.' }),
            ),
            fxRate: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Returns the foreign exchnage rate.',
              }),
            ),
            side: t.Optional(
              t.UnionEnum(['L', 'G'], {
                description: 'Determines if the day was a loss or gain * `L` - LOSS * `G` - GAIN\n',
                default: undefined,
              }),
            ),
            acctid: t.Optional(
              t.String({ description: 'Returns the account ID the trade transacted on.' }),
            ),
            amt: t.Optional(
              t.String({ description: 'Returns the amount gained or lost on the day.' }),
            ),
            conid: t.Optional(
              t.String({ description: 'Returns the contract ID of the transaction.' }),
            ),
          }),
        ),
        amt: t.Optional(
          t.String({
            description: 'Provides the total amount gained or lost from all days returned',
          }),
        ),
      },
      {
        description: 'Returns the object containing the realized pnl for the contract on the date.',
      },
    ),
  ),
  currency: t.Optional(t.String({ description: 'Returns the currency the account is traded in.' })),
  from: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the epoch time for the start of requests.',
    }),
  ),
  id: t.Optional(t.String({ description: 'Returns the request identifier, getTransactions.' })),
  to: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Returns the epoch time for the end of requests.',
    }),
  ),
  includesRealTime: t.Optional(
    t.Boolean({ description: 'Returns if the trades are up to date or not.' }),
  ),
  transactions: t.Optional(
    t.Array(
      t.Object({
        date: t.Optional(
          t.String({ description: 'Reutrns the human-readable datetime of the transaction.' }),
        ),
        cur: t.Optional(
          t.String({ description: 'Returns the currency of the traded insturment.' }),
        ),
        fxRate: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Returns the forex conversion rate.',
          }),
        ),
        pr: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Returns the price per share of the transaction.',
          }),
        ),
        qty: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Returns the total quantity traded. Will display a negative value for sell orders, and a positive value for buy orders.\n',
          }),
        ),
        acctid: t.Optional(
          t.String({ description: 'Returns the account which made the transaction.' }),
        ),
        amt: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Returns the total value of the trade.',
          }),
        ),
        conid: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Returns the contract identifier.',
          }),
        ),
        type: t.Optional(t.String({ description: 'Returns the order side.' })),
        desc: t.Optional(t.String({ description: 'Returns the long name for the company.' })),
      }),
      { description: 'Lists all supported transaction values.' },
    ),
  ),
})

export const TrsrvSecDefResponseSchema = t.Object(
  {
    secdef: t.Optional(
      t.Array(
        t.Object({
          conid: t.Optional(
            t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The conID' }),
          ),
          currency: t.Optional(t.String({ description: 'The traded currency for the contract.' })),
          time: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Amount of time in ms to generate the data.',
            }),
          ),
          chineseName: t.Optional(
            t.String({ description: 'The Chinese characters for the symbol.' }),
          ),
          allExchanges: t.Optional(
            t.String({ description: 'A series of exchanges the given symbol can trade on.' }),
          ),
          listingExchange: t.Optional(
            t.String({ description: 'The primary or listing exchange the contract is hosted on.' }),
          ),
          countryCode: t.Optional(
            t.String({ description: 'The country code the contract is traded on.' }),
          ),
          name: t.Optional(t.String({ description: 'The company name.' })),
          assetClass: t.Optional(
            t.String({ description: 'The asset class or security type of the contract.' }),
          ),
          expiry: t.Optional(
            t.Union([
              t.String({
                description: 'The expiry of the contract. Returns null for non-expiry instruments.',
              }),
              t.Null(),
            ]),
          ),
          lastTradingDay: t.Optional(
            t.Union([t.String({ description: 'The last trading day of the contract.' }), t.Null()]),
          ),
          group: t.Optional(
            t.String({ description: 'The group or industry the contract is affilated with.' }),
          ),
          putOrCall: t.Optional(
            t.Union([t.String({ description: 'a Put or Call option.' }), t.Null()]),
          ),
          sector: t.Optional(t.String({ description: "The contract's sector." })),
          sectorGroup: t.Optional(t.String({ description: "The sector's group." })),
          strike: t.Optional(t.String({ description: 'The strike of the contract.' })),
          ticker: t.Optional(
            t.String({ description: 'The ticker symbol of the traded contract.' }),
          ),
          undConid: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: "The contract's underlyer.",
            }),
          ),
          multiplier: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'The contract multiplier.',
            }),
          ),
          type: t.Optional(t.String({ description: 'Stock type.' })),
          hasOptions: t.Optional(
            t.Boolean({ description: 'contract has tradable options contracts.' }),
          ),
          fullName: t.Optional(
            t.String({ description: 'Returns symbol name for requested contract.' }),
          ),
          isUS: t.Optional(t.Boolean({ description: 'The contract is US based or not.' })),
          incrementRules: t.Optional(
            t.Array(
              t.Object({
                lowerEdge: t.Optional(
                  t.Number({
                    example: 0,
                    description:
                      'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
                  }),
                ),
                increment: t.Optional(
                  t.Number({
                    example: 0,
                    description:
                      'The price of the instrument must be submitted as a mulitple of the increment value.',
                  }),
                ),
              }),
              {
                description:
                  'Indicates increment rule values including lowerEdge and increment value.',
              },
            ),
          ),
          displayRule: t.Optional(
            t.Array(
              t.Object({
                magnification: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description:
                      'If the displayed contract information is multiplied based on a given magnitude, the value will be reflected here.',
                  }),
                ),
                displayRuleStep: t.Optional(
                  t.Array(
                    t.Object({
                      decimalDigits: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description:
                            'Displays the total number of digits used after the decimal value.',
                        }),
                      ),
                      lowerEdge: t.Optional(
                        t.Number({
                          description:
                            'The lowerEdge display value to correspond to increment rules.',
                        }),
                      ),
                      wholeDigits: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description:
                            'Displays valid display prices for before and after the decimal value.',
                        }),
                      ),
                    }),
                  ),
                ),
              }),
              {
                description:
                  'Returns rules regarding incrementation for order placement. Not functional for all exchanges. Please see /iserver/contract/rules for more accurate rule details.',
              },
            ),
          ),
          isEventContract: t.Optional(
            t.Boolean({ description: 'The contract is an event contract or not.' }),
          ),
          pageSize: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Returns the content size of the request.',
            }),
          ),
        }),
      ),
    ),
  },
  { description: "a contract's security definition" },
)

export const TwsInvestDivestAllocationSchema = t.Object(
  {
    account: t.Optional(t.String({ description: 'Account the allocation applies to.' })),
    batchNumber: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Batch grouping used to order the submitted transfers.',
      }),
    ),
    cashQty: t.Optional(t.String({ description: 'Cash-denominated quantity for the allocation.' })),
    closePosition: t.Optional(
      t.Boolean({ description: 'True if this allocation fully closes the position.' }),
    ),
    conid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Contract identifier for the instrument being allocated.',
      }),
    ),
    isCashQty: t.Optional(
      t.Boolean({
        description:
          'True if the allocation is expressed as a cash amount rather than a share quantity.',
      }),
    ),
    model: t.Optional(t.String({ description: 'Destination model for the allocation.' })),
    price: t.Optional(t.String({ description: 'Price used to compute the allocation.' })),
    quantity: t.Optional(t.String({ description: 'Share quantity for the allocation.' })),
    relatedRequestAccount: t.Optional(
      t.String({ description: 'Account associated with the related upstream request.' }),
    ),
    relatedRequestID: t.Optional(
      t.String({
        description: 'Identifier of the related upstream request that produced this allocation.',
      }),
    ),
    secType: t.Optional(t.String({ description: 'Security type (e.g. `STK`).' })),
  },
  { description: 'Allocation instruction produced by the TWS invest/divest planner.' },
)

export const TwsInvestDivestResponseSchema = t.Object(
  {
    allocations: t.Optional(
      t.Array(TwsInvestDivestAllocationSchema, {
        description:
          'Per-instrument allocation instructions produced by the invest/divest planner.',
      }),
    ),
    cashTransfers: t.Optional(
      t.Array(TwsInvestDivestCashTransferSchema, {
        description:
          'Cash movements between source and destination models required to fund the plan.',
      }),
    ),
    errors: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Errors produced by the planner. `null` when the plan is successful.',
        }),
        t.Null(),
      ]),
    ),
    positionTransfers: t.Optional(
      t.Array(t.Object({}), {
        description: 'Position transfers scheduled between the source and destination models.',
      }),
    ),
    reqID: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Request identifier echoed from the originating request.',
      }),
    ),
    subscriptionStatus: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Describes if the model is in polling mode.',
      }),
    ),
    transfersInstructionId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      }),
    ),
  },
  {
    description:
      'Response envelope returned by `/fa/model/tws-invest-divest`, containing the computed allocation plan, cash transfers between models, and any errors or pending position transfers.\n',
  },
)

export const TypecodesSchema = t.UnionEnum(
  [
    'BA',
    'CA',
    'DA',
    'EA',
    'MF',
    'OE',
    'PR',
    'SE',
    'SG',
    'SM',
    'T2',
    'TO',
    'UA',
    'M8',
    'PS',
    'DL',
    'PT',
    'CB',
    'MS',
    'TD',
    'ST',
    'TI',
    'CT',
  ],
  {
    description:
      'Many FYI endpoints reference a "typecode" value. The table below lists the available codes and what they correspond to.\n  * `BA` - Borrow Availability\n  * `CA` - Comparable Algo\n  * `DA` - Dividends Advisory\n  * `EA` - Upcoming Earnings\n  * `MF` - Mutual Fund Advisory\n  * `OE` - Option Expiration\n  * `PR` - Portfolio Builder Rebalance\n  * `SE` - Suspend Order on Economic Event\n  * `SG` - Short Term Gain turning Long Term\n  * `SM` - System Messages\n  * `T2` - Assignment Realizing Long-Term Gains\n  * `TO` - Takeover\n  * `UA` - User Alert\n  * `M8` - M871 Trades\n  * `PS` - Platform Use Suggestions\n  * `DL` - Unexercised Option Loss Prevention Reminder\n  * `PT` - Position Transfer\n  * `CB` - Missing Cost Basis\n  * `MS` - Milestones\n  * `TD` - MiFID || 10% Deprecation Notice\n  * `ST` - Save Taxes\n  * `TI` - Trade Idea\n  * `CT` - Cash Transfer\n',
    default: undefined,
  },
)

export const UserAccountsResponseSchema = t.Object({
  accounts: t.Optional(
    t.Array(t.String({ description: 'An accessible accountId' }), {
      description: 'Returns an array of all accessible accountIds.',
    }),
  ),
  acctProps: t.Optional(
    t.Object(
      {
        U1234567: t.Optional(
          t.Object({
            hasChildAccounts: t.Optional(t.Boolean()),
            supportsCashQty: t.Optional(t.Boolean()),
            liteUnderPro: t.Optional(t.Boolean()),
            noFXConv: t.Optional(t.Boolean()),
            isProp: t.Optional(t.Boolean()),
            supportsFractions: t.Optional(t.Boolean()),
            allowCustomerTime: t.Optional(t.Boolean()),
            autoFx: t.Optional(t.Boolean()),
          }),
        ),
      },
      { description: "Returns an json object for each accessible account's properties." },
    ),
  ),
  aliases: t.Optional(t.Object({ U1234567: t.Optional(t.String()) })),
  allowFeatures: t.Optional(
    t.Object({
      showGFIS: t.Optional(t.Boolean()),
      showEUCostReport: t.Optional(t.Boolean()),
      allowEventContract: t.Optional(t.Boolean()),
      allowFXConv: t.Optional(t.Boolean()),
      allowFinancialLens: t.Optional(t.Boolean()),
      allowMTA: t.Optional(t.Boolean()),
      allowTypeAhead: t.Optional(t.Boolean()),
      allowEventTrading: t.Optional(t.Boolean()),
      snapshotRefreshTimeout: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, example: 30 }),
      ),
      liteUser: t.Optional(t.Boolean()),
      showWebNews: t.Optional(t.Boolean()),
      research: t.Optional(t.Boolean()),
      debugPnl: t.Optional(t.Boolean()),
      showTaxOpt: t.Optional(t.Boolean()),
      showImpactDashboard: t.Optional(t.Boolean()),
      allowDynAccount: t.Optional(t.Boolean()),
      allowCrypto: t.Optional(t.Boolean()),
      allowedAssetTypes: t.Optional(t.String()),
      restrictTradeSubscription: t.Optional(t.Boolean()),
      showUkUserLabels: t.Optional(t.Boolean()),
      sideBySide: t.Optional(t.Boolean()),
    }),
  ),
  chartPeriods: t.Optional(
    t.Object({
      STK: t.Optional(t.Array(t.String())),
      CFD: t.Optional(t.Array(t.String())),
      OPT: t.Optional(t.Array(t.String())),
      FOP: t.Optional(t.Array(t.String())),
      WAR: t.Optional(t.Array(t.String())),
      IOPT: t.Optional(t.Array(t.String())),
      FUT: t.Optional(t.Array(t.String())),
      CASH: t.Optional(t.Array(t.String())),
      IND: t.Optional(t.Array(t.String())),
      BOND: t.Optional(t.Array(t.String())),
      FUND: t.Optional(t.Array(t.String())),
      CMDTY: t.Optional(t.Array(t.String())),
      PHYSS: t.Optional(t.Array(t.String())),
      CRYPTO: t.Optional(t.Array(t.String())),
    }),
  ),
  groups: t.Optional(t.Array(t.String())),
  profiles: t.Optional(t.Array(t.String())),
  selectedAccount: t.Optional(t.String()),
  serverInfo: t.Optional(
    t.Object({ serverName: t.Optional(t.String()), serverVersion: t.Optional(t.String()) }),
  ),
  sessionId: t.Optional(t.String()),
  isFt: t.Optional(t.Boolean()),
  isPaper: t.Optional(t.Boolean()),
})

export const UtcDateTimeSchema = t.String({
  example: '20231018-16:00:00',
  description: 'UTC datetime string in format YYYYMMDD-hh:mm:ss.',
})

export const WatchlistDeleteSuccessSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        deleted: t.Optional(t.String({ description: 'Watchlist ID of the deleted watchlist.' })),
      }),
    ),
    action: t.Optional(
      t.Literal('context', { description: "Internal use. Always has value 'context'." }),
    ),
    MID: t.Optional(
      t.String({
        description: 'Internal use. Number of times endpoint has been visited during session.',
      }),
    ),
  },
  { description: 'Object detailing the successful deletion of a watchlist.' },
)

export const WatchlistsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Object(
        {
          scanners_only: t.Optional(
            t.Boolean({ description: 'Indicates if query results contain only market scanners.' }),
          ),
          show_scanners: t.Optional(
            t.Boolean({
              description: 'Indicates if market scanners are included in query results.',
            }),
          ),
          bulk_delete: t.Optional(
            t.Boolean({ description: "Indicates if username's watchlists can be bulk-deleted." }),
          ),
          user_lists: t.Optional(
            t.Array(
              t.Object(
                {
                  is_open: t.Optional(
                    t.Boolean({
                      description: 'Internal use. Indicates if the watchlist is currently in use.',
                    }),
                  ),
                  read_only: t.Optional(
                    t.Boolean({ description: 'Indicates if the watchlist can be edited.' }),
                  ),
                  name: t.Optional(t.String({ description: 'Display name of the watchlist.' })),
                  modified: t.Optional(
                    t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      description:
                        'Unix timestamp in milliseconds of the last modification of the watchlist.',
                    }),
                  ),
                  id: t.Optional(t.String({ description: 'Watchlist ID of the watchlist.' })),
                  type: t.Optional(
                    t.Literal('watchlist', { description: "Always has value 'watchlist'." }),
                  ),
                },
                { description: 'Details of a single watchlist.' },
              ),
              {
                description:
                  'Array of objects detailing the watchlists saved for the username in use in the current Web API session.',
              },
            ),
          ),
        },
        { description: 'Contains the watchlist query results.' },
      ),
    ),
    action: t.Optional(
      t.Literal('content', { description: "Internal use. Always has value 'content'." }),
    ),
    MID: t.Optional(
      t.String({
        description: 'Internal use. Number of times endpoint has been visited during session.',
      }),
    ),
  },
  {
    description:
      'Object containing a successful query for watchlists saved for the username in use in the current Web API session.',
  },
)
