import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ACHDetailsSchema = z.object({
  custInitAch: z.boolean().exactOptional(),
  bankName: z.string().exactOptional(),
})

export type ACHDetails = z.infer<typeof ACHDetailsSchema>

export const AUSExposureDetailsTypeSchema = z.object({
  ausExposureRelationship: z.string().exactOptional(),
  personName: z.string().exactOptional(),
  licenseNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AUSExposureDetailsType = z.infer<typeof AUSExposureDetailsTypeSchema>

export const AbandonAccountSchema = z.object({ accountId: z.string().exactOptional() })

export type AbandonAccount = z.infer<typeof AbandonAccountSchema>

export const AcatsPositionV2Schema = z.xor([
  z.object({ conid: z.number().meta({ examples: [459200101] }) }),
  z.object({
    tradingInstrumentDescription: z
      .looseObject({
        securityIdType: z.enum(['CUSIP', 'ISIN', 'CASH']).meta({ examples: ['ISIN'] }),
        securityId: z.string().meta({ examples: ['459200101'] }),
        assetType: z
          .enum(['STK', 'CASH', 'UNKNOWN', 'BILL', 'BOND', 'FUND', 'OPT', 'WAR'])
          .meta({ examples: ['STK'] }),
      })
      .refine((val) => Object.keys(val).length <= 3),
  }),
])

export type AcatsPositionV2 = z.infer<typeof AcatsPositionV2Schema>

export const AccountConfigurationTypeSchema = z.object({
  type: z.string().exactOptional(),
  value: z.boolean().exactOptional(),
})

export type AccountConfigurationType = z.infer<typeof AccountConfigurationTypeSchema>

export const TradingPermissionSchema = z.object({
  assetClass: z
    .enum([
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
    ])
    .exactOptional(),
  exchangeGroup: z.string().exactOptional(),
  country: z
    .enum([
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
    ])
    .exactOptional(),
  product: z
    .enum([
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
    ])
    .exactOptional(),
})

export type TradingPermission = z.infer<typeof TradingPermissionSchema>

export const CommissionConfigSchema = z.object({
  style: z.enum(['Bundled', 'Unbundled']).exactOptional(),
  type: z.enum(['Commodities', 'Securities']).exactOptional(),
})

export type CommissionConfig = z.infer<typeof CommissionConfigSchema>

export const ExchangeAccessSchema = z.object({
  assetClass: z
    .enum([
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
    ])
    .exactOptional(),
  exchange: z.enum(['NYSE', 'AMEX', 'NASDAQ', 'CBOE', 'ISE', 'BOX', 'PHLX', 'PSE']).exactOptional(),
})

export type ExchangeAccess = z.infer<typeof ExchangeAccessSchema>

export const DVPInstructionSchema = z.object({
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  externalAccountID: z.string().exactOptional(),
  accountID: z.string().exactOptional(),
  name: z.string().exactOptional(),
  type: z.enum(['DTCID', 'NSCC', 'CMTA', 'GUS', 'OCCSSF']).exactOptional(),
  role: z.enum(['E', 'C', 'B']).exactOptional(),
  agentID: z.string().exactOptional(),
  firmID: z.string().exactOptional(),
  agentName: z.string().exactOptional(),
  accountName: z.string().exactOptional(),
  dayDoID: z.string().exactOptional(),
  txGroupCode: z.enum(['G', 'Z', 'R', 'N']).exactOptional(),
  brokerCode: z.string().exactOptional(),
  assetClass: z
    .enum([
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
    ])
    .exactOptional(),
  exchange: z.enum(['NYSE', 'AMEX', 'NASDAQ', 'CBOE', 'ISE', 'BOX', 'PHLX', 'PSE']).exactOptional(),
  prepayTax: z.boolean().exactOptional(),
  prepayCommission: z.boolean().exactOptional(),
  expiry: z.iso.date().exactOptional(),
  default: z.boolean().exactOptional(),
})

export type DVPInstruction = z.infer<typeof DVPInstructionSchema>

export const OrderValueLimitsSchema = z.object({
  maxOrderValue: z.number().exactOptional(),
  maxGrossValue: z.number().exactOptional(),
  maxNetValue: z.number().exactOptional(),
  netContractLimit: z.number().exactOptional(),
})

export type OrderValueLimits = z.infer<typeof OrderValueLimitsSchema>

export const EFPQuantityLimitsSchema = z.object({
  maxNominalEfpPerOrder: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  maxNetEfpTrades: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  maxGrossEfpTrades: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type EFPQuantityLimits = z.infer<typeof EFPQuantityLimitsSchema>

export const OrderQuantityLimitSchema = z.object({
  asset: z
    .enum([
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
    ])
    .exactOptional(),
  quantity: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OrderQuantityLimit = z.infer<typeof OrderQuantityLimitSchema>

export const DayQuantityLimitSchema = z.object({
  asset: z
    .enum([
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
    ])
    .exactOptional(),
  quantity: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type DayQuantityLimit = z.infer<typeof DayQuantityLimitSchema>

export const TradingLimitsSchema = z.object({
  orderValueLimits: OrderValueLimitsSchema.exactOptional(),
  efpQuantityLimits: EFPQuantityLimitsSchema.exactOptional(),
  orderQuantityLimits: z.array(OrderQuantityLimitSchema).exactOptional(),
  dayQuantityLimits: z.array(DayQuantityLimitSchema).exactOptional(),
})

export type TradingLimits = z.infer<typeof TradingLimitsSchema>

export const MarkupStaircaseTypeSchema = z.object({
  amount: z.number().exactOptional(),
  break: z.number().exactOptional(),
})

export type MarkupStaircaseType = z.infer<typeof MarkupStaircaseTypeSchema>

export const CommissionMarkupTypeSchema = z.object({
  stairs: z.array(MarkupStaircaseTypeSchema).exactOptional(),
  code: z.string().exactOptional(),
  minimum: z.number().exactOptional(),
  maximum: z.number().exactOptional(),
  type: z.enum(['FA', 'FM', 'PM']).exactOptional(),
  amount: z.number().exactOptional(),
  plusCost: z.boolean().exactOptional(),
  ticketCharge: z.number().exactOptional(),
})

export type CommissionMarkupType = z.infer<typeof CommissionMarkupTypeSchema>

export const CommissionScheduleTypeSchema = z.object({
  markups: z.array(CommissionMarkupTypeSchema).exactOptional(),
  pricingStructure: z.enum(['FIXED', 'TIERED']).exactOptional(),
})

export type CommissionScheduleType = z.infer<typeof CommissionScheduleTypeSchema>

export const AnnualBlendedPercentageSchema = z.object({
  blendedFrom: z.string().exactOptional(),
  blendedTo: z.string().exactOptional(),
  percentage: z.string().exactOptional(),
})

export type AnnualBlendedPercentage = z.infer<typeof AnnualBlendedPercentageSchema>

export const NAVRangeTypeSchema = z.object({
  min: z.number().exactOptional(),
  max: z.number().exactOptional(),
  maxFee: z.number().exactOptional(),
})

export type NAVRangeType = z.infer<typeof NAVRangeTypeSchema>

export const AutomatedWrapFeeDetailsTypeSchema = z.object({
  perTradeMarkups: CommissionScheduleTypeSchema.exactOptional(),
  annualBlendedPercentages: z.array(AnnualBlendedPercentageSchema).exactOptional(),
  navRanges: z.array(NAVRangeTypeSchema).exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
  maxFee: z.number().exactOptional(),
  numContracts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  postFrequency: z.string().exactOptional(),
  percentOfNLVCap: z.string().exactOptional(),
  percentOfNLVCapQ: z.string().exactOptional(),
})

export type AutomatedWrapFeeDetailsType = z.infer<typeof AutomatedWrapFeeDetailsTypeSchema>

export const HighWaterMarkConfigurationTypeSchema = z.object({
  numberOfPeriods: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  prorateForWithdrawals: z.boolean().exactOptional(),
})

export type HighWaterMarkConfigurationType = z.infer<typeof HighWaterMarkConfigurationTypeSchema>

export const PreviousLossesTypeSchema = z.object({
  loss: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  quarter: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  year: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  currency: z.string().exactOptional(),
})

export type PreviousLossesType = z.infer<typeof PreviousLossesTypeSchema>

export const HighWaterMarkTypeSchema = z.object({
  hwm: HighWaterMarkConfigurationTypeSchema.exactOptional(),
  previousLosses: z.array(PreviousLossesTypeSchema).exactOptional(),
})

export type HighWaterMarkType = z.infer<typeof HighWaterMarkTypeSchema>

export const AdvisorWrapFeesTypeSchema = z.object({
  automatedFeesDetails: z.array(AutomatedWrapFeeDetailsTypeSchema).exactOptional(),
  highWaterMarkConfigHwma: HighWaterMarkTypeSchema.exactOptional(),
  highWaterMarkConfigHwmq: HighWaterMarkTypeSchema.exactOptional(),
  strategy: z.enum(['AUTOMATED', 'DIRECTBILLING', 'NO_FEE']).exactOptional(),
  chargeAdvisor: z.boolean().exactOptional(),
  chargeOtherFeesToAdvisor: z.boolean().exactOptional(),
})

export type AdvisorWrapFeesType = z.infer<typeof AdvisorWrapFeesTypeSchema>

export const InterestMarkupTypeSchema = z.object({
  currency: z
    .enum([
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
    ])
    .exactOptional(),
  debitMarkup: z.number().exactOptional(),
  ibDebitMarkup: z.number().exactOptional(),
  creditMarkdown: z.number().exactOptional(),
  shortCreditMarkdown: z.number().exactOptional(),
  shortCfdCreditMarkdown: z.number().exactOptional(),
  longCfdDebitMarkdown: z.number().exactOptional(),
  shortIndexCfdCreditMarkdown: z.number().exactOptional(),
  longIndexCfdDebitMarkdown: z.number().exactOptional(),
  shortFxCfdMarkup: z.number().exactOptional(),
  longFxCfdMarkdown: z.number().exactOptional(),
})

export type InterestMarkupType = z.infer<typeof InterestMarkupTypeSchema>

export const IndividualNameSchema = z.object({
  salutation: z.enum(['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Mx.', 'Ind.']).exactOptional(),
  first: z.string().exactOptional(),
  last: z.string().exactOptional(),
  middle: z.string().exactOptional(),
  suffix: z.enum(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V']).exactOptional(),
  title: z.string().exactOptional(),
})

export type IndividualName = z.infer<typeof IndividualNameSchema>

export const ResidenceAddressSchema = z
  .object({
    street1: z
      .string()
      .meta({ description: 'Street which applicant resides', examples: ['1 Tester Street'] })
      .exactOptional(),
    street2: z.string().meta({ description: 'Street which applicant resides' }).exactOptional(),
    city: z
      .string()
      .meta({ description: 'City which the applicant resides.', examples: ['London'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'State/Province which the applicant resides.', examples: ['GB-ENG'] })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'Country which the applicant resides.', examples: ['GBR'] })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'Postal / Zip code.For countries that do not provide postal code, please enter 00000',
        examples: ['SW10 9QL'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Provide the residential address where the applicant physically resides. <br><ul><li>If the mailing address is different from the address provided in Residence element, THEN you will also include MailingAddress element.</li><li>Post Office Box is not accepted for Residential Address.</li><li>Our system validates street_1 and street_2 included within Residence attribute to ensure Post Office Box address is not provided.</li><li>An error will be thrown if the below combinations are included within street_1 OR street_2:</li><ul><li>PB</li><li>PO Box</li><li>Post Office Box</li><li>P.O. Box</li><li>In care of</li><li>General Delivery</li><li>Regular Expression to validate street_1 and street_2:</li></ul></ul>English: (?:P(?:ost(?:al)?)?[\\.\\-\\s]*(?:(?:O(?:ffice)?[\\.\\s]*)?B(?:ox|in|\\b|\\d)|o(?:ffice|\\b)(?:[-\\s]*\\d)|code)|box[-\\s]*\\d)<br>Chinese Simplified: PO Box    (?i)\\b((邮政信箱) [0-9]*)\\bChinese Traditional: PO Box   (?i)\\b((郵政信箱) [0-9]*)\\b',
  })

export type ResidenceAddress = z.infer<typeof ResidenceAddressSchema>

export const AddressSchema = z.object({
  street1: z.string().exactOptional(),
  street2: z.string().exactOptional(),
  city: z.string().exactOptional(),
  state: z.string().exactOptional(),
  country: z.string().exactOptional(),
  postalCode: z.string().exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const PhoneInfoSchema = z.object({
  type: z
    .enum([
      'Work',
      'Home',
      'Fax',
      'Mobile',
      'Mobile (work)',
      'Mobile (other)',
      'Business',
      'Other (voice)',
    ])
    .exactOptional(),
  number: z.string().exactOptional(),
  country: z.string().exactOptional(),
  verified: z.boolean().exactOptional(),
})

export type PhoneInfo = z.infer<typeof PhoneInfoSchema>

export const IdentityDocumentSchema = z
  .object({
    issuingCountry: z
      .string()
      .meta({ description: 'ISO alpha-3 country code of the issuing country.', examples: ['AUS'] }),
    docType: z
      .enum([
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
      ])
      .meta({ description: 'Type of identity document.' }),
    docId: z.string().meta({ description: 'Primary document number.' }),
    docId2: z
      .string()
      .meta({
        description:
          'Secondary document number, required when the document type mandates a secondary number.',
      })
      .exactOptional(),
    issuingState: z
      .string()
      .meta({
        description:
          'State or province code of issuance (ISO 3166-2). Required for DRIVERS_LICENSE issued by AUS.',
      })
      .exactOptional(),
    cardColor: z
      .enum(['BLUE', 'GREEN', 'YELLOW'])
      .meta({
        description:
          'Colour of the MEDICARE_CARD. Required for MEDICARE_CARD, ignored for other document types.',
      })
      .exactOptional(),
    expirationDate: z.iso
      .date()
      .meta({ description: 'Expiration date of the identity document.' })
      .exactOptional(),
  })
  .meta({ description: 'List of identity documents for MiFIR compliance.' })

export type IdentityDocument = z.infer<typeof IdentityDocumentSchema>

export const IdentificationSchema = z
  .object({
    citizenship: z
      .string()
      .meta({
        description:
          "Citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
        examples: ['AUS'],
      })
      .exactOptional(),
    citizenship2: z
      .string()
      .meta({
        description:
          "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
      })
      .exactOptional(),
    citizenship3: z
      .string()
      .meta({
        description:
          "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
      })
      .exactOptional(),
    ssn: z
      .string()
      .meta({ description: 'Social security number, required for US Residents and citizens.' })
      .exactOptional(),
    sin: z
      .string()
      .meta({ description: 'Social insurance number, required for Canada Residents and citizens.' })
      .exactOptional(),
    driversLicense: z
      .string()
      .meta({
        description:
          'Drivers License<br>Pattern for AUS: ^.{0,64}$<br>Pattern for NZL: ^[A-Z]{2}\\d{6}$',
        examples: ['989444798'],
      })
      .exactOptional(),
    passport: z.string().meta({ description: 'Passport' }).exactOptional(),
    alienCard: z.string().meta({ description: 'Alien Card' }).exactOptional(),
    hkTravelPermit: z.string().meta({ description: 'HK and Macao Travel Permit' }).exactOptional(),
    medicareCard: z
      .string()
      .meta({ description: 'Only applicable for Australia residents.' })
      .exactOptional(),
    cardColor: z
      .enum(['BLUE', 'GREEN', 'YELLOW'])
      .meta({ description: 'Required if MedicareCard is provided.' })
      .exactOptional(),
    medicareReference: z
      .string()
      .meta({ description: 'Required if MedicareCard is provided.' })
      .exactOptional(),
    nationalCard: z
      .string()
      .meta({
        description:
          'National Identification Card<br>Pattern by Country-<br> ARG: ^\\d{8}$<br>AUS: ^(\\d{8}|\\d{9})$<br>BRA: ^\\d{11}$<br>CHN: ^\\d{17}(\\d|X)$<br>DNK: ^\\d{10}$<br>ESP: ^\\d{8}[A-Z]$<br>FRA: ^\\d{15}$<br>FRA: ^\\d{4}([A-Z]|\\d){3}\\d{5}$<br>ITA: ^([A-Z]{2}\\d{7}|\\d{7}[A-Z]{2}|[A-Z]{2}\\d{5}[A-Z]{2})$<br>ITA: ^[A-Z]{6}\\d{2}[A-Z]\\d{2}[A-Z]\\d{3}[A-Z]$<br>MEX: ^[A-Z]{4}\\d{6}[A-Z]{6}\\d{2}$<br>MYZ: ^\\d{12}$<br>RUS: ^\\d{10}$<br>RUS: ^\\d{9}$<br>SGP: ^[A-Z]\\d{7}[A-Z]$<br>SWE: ^(\\d{10}|\\d{12})$<br>TUR: ^\\d{11}$<br>ZAF: ^\\d{13}$',
      })
      .exactOptional(),
    issuingCountry: z
      .string()
      .meta({ description: 'Issuing country of the ID document.', examples: ['AUS'] })
      .exactOptional(),
    issuingState: z
      .string()
      .meta({ description: 'Issuing state of the ID document.' })
      .exactOptional(),
    rta: z
      .string()
      .meta({ description: 'Only applicable IF ID_Type=DriversLicense AND IssuingCountry=AUS' })
      .exactOptional(),
    legalResidenceCountry: z.string().exactOptional(),
    legalResidenceState: z.string().exactOptional(),
    educationalQualification: z.string().exactOptional(),
    fathersName: z.string().exactOptional(),
    greenCard: z.boolean().exactOptional(),
    panNumber: z
      .string()
      .meta({ description: 'India PanCard, required for India Residents and citizens.' })
      .exactOptional(),
    taxId: z
      .string()
      .meta({ description: 'Tax ID TIN within <TaxResidencies>foreign_tax_id within <W8Ben>' })
      .exactOptional(),
    proofOfAgeCard: z.string().exactOptional(),
    expire: z
      .boolean()
      .meta({ description: 'Indicate IF ID document has an ExpirationDate.' })
      .exactOptional(),
    expirationDate: z.iso
      .date()
      .meta({ description: 'Provide expiration date of the ID document. Cannot be past date.' })
      .exactOptional(),
    identityDocuments: z
      .array(IdentityDocumentSchema)
      .meta({ description: 'List of identity documents for MiFIR compliance.' })
      .exactOptional(),
  })
  .meta({ description: 'Identification information of the associated person.' })

export type Identification = z.infer<typeof IdentificationSchema>

export const EmploymentDetailsSchema = z.object({
  employer: z.string().exactOptional(),
  occupation: z.string().exactOptional(),
  description: z.string().exactOptional(),
  employerBusiness: z.string().exactOptional(),
  employerAddress: AddressSchema.exactOptional(),
  employerPhone: z.string().exactOptional(),
  emplCountryResCountryDetails: z.string().exactOptional(),
  businessDescription: z.string().exactOptional(),
})

export type EmploymentDetails = z.infer<typeof EmploymentDetailsSchema>

export const TaxResidencySchema = z.object({
  country: z.string().exactOptional(),
  tin: z.string().exactOptional(),
  tinType: z.enum(['SSN', 'EIN', 'NonUS_NationalId']).exactOptional(),
})

export type TaxResidency = z.infer<typeof TaxResidencySchema>

export const LocalTaxFormSchema = z.object({
  taxAuthority: z
    .enum(['ISRAEL_TA', 'CANADA_TA', 'RUSSIA_TA', 'SWEDEN_TA', 'AUSTRALIA_TA'])
    .exactOptional(),
  qualified: z.boolean().exactOptional(),
  treatyCountry: z.string().exactOptional(),
})

export type LocalTaxForm = z.infer<typeof LocalTaxFormSchema>

export const FormW9Schema = z.object({
  localTaxForms: z.array(LocalTaxFormSchema).exactOptional(),
  name: z.string().exactOptional(),
  businessName: z.string().exactOptional(),
  customerType: z
    .enum(['Individual', 'Corporation', 'Partnership', 'LLC', 'Other'])
    .exactOptional(),
  taxClassification: z.string().exactOptional(),
  otherCustomerType: z.string().exactOptional(),
  tin: z.string().exactOptional(),
  tinType: z.enum(['SSN', 'EIN', 'NonUS_NationalId']).exactOptional(),
  cert1: z.boolean().exactOptional(),
  cert2: z.boolean().exactOptional(),
  cert3: z.boolean().exactOptional(),
  cert4: z.boolean().exactOptional(),
  signatureType: z.enum(['Electronic', 'Physical']).exactOptional(),
  blankForm: z.boolean().exactOptional(),
  taxFormFile: z.string().exactOptional(),
  proprietaryFormNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type FormW9 = z.infer<typeof FormW9Schema>

export const FormW8BENSchema = z.object({
  localTaxForms: z.array(LocalTaxFormSchema).exactOptional(),
  name: z.string().exactOptional(),
  tin: z.string().exactOptional(),
  foreignTaxId: z.string().exactOptional(),
  tinOrExplanationRequired: z.boolean().exactOptional(),
  explanation: z
    .enum(['US_TIN', 'TIN_NOT_DISCLOSED', 'TIN_NOT_REQUIRED', 'TIN_NOT_ISSUED'])
    .exactOptional(),
  referenceNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  part29ACountry: z.string().exactOptional(),
  cert: z.boolean().exactOptional(),
  signatureType: z.enum(['Electronic', 'Physical']).exactOptional(),
  blankForm: z.boolean().exactOptional(),
  taxFormFile: z.string().exactOptional(),
  proprietaryFormNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  electronicFormat: z.boolean().exactOptional(),
  submitDate: z.string().exactOptional(),
})

export type FormW8BEN = z.infer<typeof FormW8BENSchema>

export const FormCRSSchema = z.object({
  controllingPersonDesignation: z
    .enum(['SENIOR_MGMT_OFFICER', 'BY_OWNERSHIP', 'BY_OTHER_MEANS'])
    .exactOptional(),
  oecdStatus: z
    .enum([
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
    ])
    .exactOptional(),
})

export type FormCRS = z.infer<typeof FormCRSSchema>

export const ProhibitedQuestionnaireDetailSchema = z.object({
  code: z
    .enum([
      'PASSPORT',
      'CITIZENSHIP',
      'BUSINESSDEALINGS',
      'FINANCIALACCOUNTS',
      'RESIDENT',
      'MULTI',
      'BIRTH',
    ])
    .exactOptional(),
  status: z.boolean().exactOptional(),
  details: z.string().exactOptional(),
})

export type ProhibitedQuestionnaireDetail = z.infer<typeof ProhibitedQuestionnaireDetailSchema>

export const ProhibitedCountryQuestionnaireListSchema = z.object({
  prohibitedQuestionnaireDetail: z.array(ProhibitedQuestionnaireDetailSchema).exactOptional(),
  accountId: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  entityId: z.string().exactOptional(),
})

export type ProhibitedCountryQuestionnaireList = z.infer<
  typeof ProhibitedCountryQuestionnaireListSchema
>

export const TitleSchema = z.object({
  value: z.string().exactOptional(),
  code: z
    .enum([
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
    ])
    .exactOptional(),
})

export type Title = z.infer<typeof TitleSchema>

export const IRADecedentSchema = z.object({
  name: IndividualNameSchema.exactOptional(),
  nativeName: IndividualNameSchema.exactOptional(),
  birthName: IndividualNameSchema.exactOptional(),
  motherMaidenName: IndividualNameSchema.exactOptional(),
  dateOfBirth: z
    .string()
    .meta({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      examples: ['1990-08-14'],
    })
    .exactOptional(),
  countryOfBirth: z.string().exactOptional(),
  cityOfBirth: z.string().exactOptional(),
  gender: z.enum(['M', 'F', 'Male', 'Female']).exactOptional(),
  maritalStatus: z.enum(['S', 'M', 'W', 'D', 'C']).exactOptional(),
  numDependents: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  residenceAddress: ResidenceAddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  email: z.string().exactOptional(),
  identification: IdentificationSchema.exactOptional(),
  employmentType: z.string().exactOptional(),
  employmentDetails: EmploymentDetailsSchema.exactOptional(),
  employeeTitle: z.string().exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  w9: FormW9Schema.exactOptional(),
  w8Ben: FormW8BENSchema.exactOptional(),
  crs: FormCRSSchema.exactOptional(),
  prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
  authorizedToSignOnBehalfOfOwner: z.boolean().exactOptional(),
  authorizedTrader: z.boolean().exactOptional(),
  usTaxResident: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
  primaryTrustee: z.boolean().exactOptional(),
  dateOfDeath: z.iso.date().exactOptional(),
  title: TitleSchema.exactOptional(),
  inheritorType: z.enum(['S', 'I', 'T', 'O']).exactOptional(),
  relationship: z.enum(['Other', 'Trust', 'Spouse', 'Individual']).exactOptional(),
})

export type IRADecedent = z.infer<typeof IRADecedentSchema>

export const IRAPrimaryBeneficiarySchema = z.object({
  name: IndividualNameSchema.exactOptional(),
  nativeName: IndividualNameSchema.exactOptional(),
  birthName: IndividualNameSchema.exactOptional(),
  motherMaidenName: IndividualNameSchema.exactOptional(),
  dateOfBirth: z
    .string()
    .meta({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      examples: ['1990-08-14'],
    })
    .exactOptional(),
  countryOfBirth: z.string().exactOptional(),
  cityOfBirth: z.string().exactOptional(),
  gender: z.enum(['M', 'F', 'Male', 'Female']).exactOptional(),
  maritalStatus: z.enum(['S', 'M', 'W', 'D', 'C']).exactOptional(),
  numDependents: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  residenceAddress: ResidenceAddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  email: z.string().exactOptional(),
  identification: IdentificationSchema.exactOptional(),
  employmentType: z.string().exactOptional(),
  employmentDetails: EmploymentDetailsSchema.exactOptional(),
  employeeTitle: z.string().exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  w9: FormW9Schema.exactOptional(),
  w8Ben: FormW8BENSchema.exactOptional(),
  crs: FormCRSSchema.exactOptional(),
  prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
  authorizedToSignOnBehalfOfOwner: z.boolean().exactOptional(),
  authorizedTrader: z.boolean().exactOptional(),
  usTaxResident: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
  primaryTrustee: z.boolean().exactOptional(),
  ownershipPercentage: z.number().exactOptional(),
  title: TitleSchema.exactOptional(),
  relationship: z
    .enum([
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
    ])
    .exactOptional(),
})

export type IRAPrimaryBeneficiary = z.infer<typeof IRAPrimaryBeneficiarySchema>

export const IndividualSchema = z.object({
  name: IndividualNameSchema.exactOptional(),
  nativeName: IndividualNameSchema.exactOptional(),
  birthName: IndividualNameSchema.exactOptional(),
  motherMaidenName: IndividualNameSchema.exactOptional(),
  dateOfBirth: z
    .string()
    .meta({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      examples: ['1990-08-14'],
    })
    .exactOptional(),
  countryOfBirth: z.string().exactOptional(),
  cityOfBirth: z.string().exactOptional(),
  gender: z.enum(['M', 'F', 'Male', 'Female']).exactOptional(),
  maritalStatus: z.enum(['S', 'M', 'W', 'D', 'C']).exactOptional(),
  numDependents: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  residenceAddress: ResidenceAddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  email: z.string().exactOptional(),
  identification: IdentificationSchema.exactOptional(),
  employmentType: z.string().exactOptional(),
  employmentDetails: EmploymentDetailsSchema.exactOptional(),
  employeeTitle: z.string().exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  w9: FormW9Schema.exactOptional(),
  w8Ben: FormW8BENSchema.exactOptional(),
  crs: FormCRSSchema.exactOptional(),
  prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
  authorizedToSignOnBehalfOfOwner: z.boolean().exactOptional(),
  authorizedTrader: z.boolean().exactOptional(),
  usTaxResident: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
  primaryTrustee: z.boolean().exactOptional(),
})

export type Individual = z.infer<typeof IndividualSchema>

export const IRAPrimaryBeneficiaryEntitySchema = z.object({
  name: z.string().exactOptional(),
  address: AddressSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  ownershipPercentage: z.number().exactOptional(),
  title: TitleSchema.exactOptional(),
  relationship: z
    .enum([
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
    ])
    .exactOptional(),
  executor: IndividualSchema.exactOptional(),
  executionDate: z.iso.date().exactOptional(),
  articleOfWill: z.string().exactOptional(),
  entityType: z.enum(['Trust', 'Estate', 'Charity']).exactOptional(),
  charityNumber: z.string().exactOptional(),
})

export type IRAPrimaryBeneficiaryEntity = z.infer<typeof IRAPrimaryBeneficiaryEntitySchema>

export const IRAContingentBeneficiarySchema = z.object({
  name: IndividualNameSchema.exactOptional(),
  nativeName: IndividualNameSchema.exactOptional(),
  birthName: IndividualNameSchema.exactOptional(),
  motherMaidenName: IndividualNameSchema.exactOptional(),
  dateOfBirth: z
    .string()
    .meta({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      examples: ['1990-08-14'],
    })
    .exactOptional(),
  countryOfBirth: z.string().exactOptional(),
  cityOfBirth: z.string().exactOptional(),
  gender: z.enum(['M', 'F', 'Male', 'Female']).exactOptional(),
  maritalStatus: z.enum(['S', 'M', 'W', 'D', 'C']).exactOptional(),
  numDependents: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  residenceAddress: ResidenceAddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  email: z.string().exactOptional(),
  identification: IdentificationSchema.exactOptional(),
  employmentType: z.string().exactOptional(),
  employmentDetails: EmploymentDetailsSchema.exactOptional(),
  employeeTitle: z.string().exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  w9: FormW9Schema.exactOptional(),
  w8Ben: FormW8BENSchema.exactOptional(),
  crs: FormCRSSchema.exactOptional(),
  prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
  authorizedToSignOnBehalfOfOwner: z.boolean().exactOptional(),
  authorizedTrader: z.boolean().exactOptional(),
  usTaxResident: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
  primaryTrustee: z.boolean().exactOptional(),
  ownershipPercentage: z.number().exactOptional(),
  title: TitleSchema.exactOptional(),
  relationship: z
    .enum([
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
    ])
    .exactOptional(),
})

export type IRAContingentBeneficiary = z.infer<typeof IRAContingentBeneficiarySchema>

export const IRAContingentBeneficiaryEntitySchema = z.object({
  name: z.string().exactOptional(),
  address: AddressSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  ownershipPercentage: z.number().exactOptional(),
  title: TitleSchema.exactOptional(),
  relationship: z
    .enum([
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
    ])
    .exactOptional(),
  executor: IndividualSchema.exactOptional(),
  executionDate: z.iso.date().exactOptional(),
  articleOfWill: z.string().exactOptional(),
  entityType: z.enum(['Trust', 'Estate', 'Charity']).exactOptional(),
})

export type IRAContingentBeneficiaryEntity = z.infer<typeof IRAContingentBeneficiaryEntitySchema>

export const IRABeneficiariesTypeSchema = z.object({
  primaryBeneficiaries: z.array(IRAPrimaryBeneficiarySchema).exactOptional(),
  primaryBeneficiaryEntities: z.array(IRAPrimaryBeneficiaryEntitySchema).exactOptional(),
  contingentBeneficiaries: z.array(IRAContingentBeneficiarySchema).exactOptional(),
  contingentBeneficiaryEntities: z.array(IRAContingentBeneficiaryEntitySchema).exactOptional(),
  spousePrimaryBeneficary: z.boolean().exactOptional(),
  successor: z.boolean().exactOptional(),
})

export type IRABeneficiariesType = z.infer<typeof IRABeneficiariesTypeSchema>

export const PartialStockPositionSchema = z.object({
  symbol: z.string().exactOptional(),
  numberOfShares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all: z.boolean().exactOptional(),
  position: z.enum(['LONG', 'SHORT']).exactOptional(),
  exchange: z.string().exactOptional(),
})

export type PartialStockPosition = z.infer<typeof PartialStockPositionSchema>

export const PartialBondPositionSchema = z.object({
  cusipNumber: z.string().exactOptional(),
  numberOfBonds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all: z.boolean().exactOptional(),
})

export type PartialBondPosition = z.infer<typeof PartialBondPositionSchema>

export const PartialOptionPositionSchema = z.object({
  symbol: z.string().exactOptional(),
  numberOfContracts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all: z.boolean().exactOptional(),
  position: z.enum(['LONG', 'SHORT']).exactOptional(),
  optionType: z.enum(['CALL', 'PUT']).exactOptional(),
  strikePrice: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  expirationDate: z.string().exactOptional(),
})

export type PartialOptionPosition = z.infer<typeof PartialOptionPositionSchema>

export const PartialWarrantPositionSchema = z.object({
  symbol: z.string().exactOptional(),
  numberOfShares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all: z.boolean().exactOptional(),
  position: z.enum(['LONG', 'SHORT']).exactOptional(),
  optionType: z.enum(['CALL', 'PUT']).exactOptional(),
  strikePrice: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  expirationDate: z.string().exactOptional(),
})

export type PartialWarrantPosition = z.infer<typeof PartialWarrantPositionSchema>

export const PartialFundPositionSchema = z.object({
  symbol: z.string().exactOptional(),
  numberOfShares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all: z.boolean().exactOptional(),
})

export type PartialFundPosition = z.infer<typeof PartialFundPositionSchema>

export const PartialCashPositionSchema = z.object({
  amount: z.float32().exactOptional(),
  marginLoan: z.boolean().exactOptional(),
  fullCash: z.boolean().exactOptional(),
})

export type PartialCashPosition = z.infer<typeof PartialCashPositionSchema>

export const ExtPositionsTransferTypeSchema = z.object({
  partialStockPositions: z.array(PartialStockPositionSchema).exactOptional(),
  partialBondPositions: z.array(PartialBondPositionSchema).exactOptional(),
  partialOptionPositions: z.array(PartialOptionPositionSchema).exactOptional(),
  partialWarrantPositions: z.array(PartialWarrantPositionSchema).exactOptional(),
  partialFundPositions: z.array(PartialFundPositionSchema).exactOptional(),
  partialCashPositions: z.array(PartialCashPositionSchema).exactOptional(),
  type: z.enum(['FULL', 'PARTIAL']).exactOptional(),
  subType: z.enum(['ACATS', 'ATON']).exactOptional(),
  brokerId: z.string().exactOptional(),
  brokerName: z.string().exactOptional(),
  accountAtBroker: z.string().exactOptional(),
  srcIRAType: z
    .enum([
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
    ])
    .exactOptional(),
  marginLoan: z.boolean().exactOptional(),
  shortPos: z.boolean().exactOptional(),
  optionPos: z.boolean().exactOptional(),
  ibAccount: z.string().exactOptional(),
  thirdPartyType: z.string().exactOptional(),
  approximateAccountValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  ssn: z.string().exactOptional(),
  ein: z.string().exactOptional(),
  signature: z.string().exactOptional(),
  authorizeToRemoveFund: z.boolean().exactOptional(),
})

export type ExtPositionsTransferType = z.infer<typeof ExtPositionsTransferTypeSchema>

export const CheckDetailsSchema = z.object({
  checkNumber: z.string().exactOptional(),
  routingNumber: z.string().exactOptional(),
  accountNumber: z.string().exactOptional(),
})

export type CheckDetails = z.infer<typeof CheckDetailsSchema>

export const WireDetailsSchema = z.object({
  bankName: z.string().exactOptional(),
  bankAccountNumber: z.string().exactOptional(),
  bankCode: z.string().exactOptional(),
  routingNumber: z.string().exactOptional(),
  instruction: z.string().exactOptional(),
  countryCode: z.string().exactOptional(),
  referenceNumber: z.string().exactOptional(),
})

export type WireDetails = z.infer<typeof WireDetailsSchema>

export const IRADepositDetailsSchema = z.object({
  depositType: z.enum(['contribution', 'rollover']).exactOptional(),
  taxYear: z.enum(['current', 'prior']).exactOptional(),
  fromIraType: z
    .enum([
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
    ])
    .exactOptional(),
})

export type IRADepositDetails = z.infer<typeof IRADepositDetailsSchema>

export const DepositNotificationSchema = z.object({
  checkDetails: CheckDetailsSchema.exactOptional(),
  wireDetails: WireDetailsSchema.exactOptional(),
  achDetails: ACHDetailsSchema.exactOptional(),
  iraDepositDetails: IRADepositDetailsSchema.exactOptional(),
  type: z.enum(['CHECK', 'WIRE', 'ACH', 'SKIP_DEPOSIT']).exactOptional(),
  amount: z.number().exactOptional(),
  currency: z
    .enum([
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
    ])
    .exactOptional(),
  ibAccount: z.string().exactOptional(),
})

export type DepositNotification = z.infer<typeof DepositNotificationSchema>

export const LegalEntityIdentificationSchema = z.object({
  placeOfBusinessAddress: AddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  identification: z.string().exactOptional(),
  identificationCountry: z.string().exactOptional(),
  formationCountry: z.string().exactOptional(),
  formationType: z.enum(['PUBLIC', 'PRIVATE', 'OTHER']).exactOptional(),
  exchangeCode: z.string().exactOptional(),
  exchangeSymbol: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
})

export type LegalEntityIdentification = z.infer<typeof LegalEntityIdentificationSchema>

export const LegalEntitySchema = z.object({
  name: z.string().exactOptional(),
  address: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  email: z.string().exactOptional(),
  legalEntityIdentification: LegalEntityIdentificationSchema.exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  usTaxResident: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
})

export type LegalEntity = z.infer<typeof LegalEntitySchema>

export const CustodianTypeSchema = z.object({
  individual: IndividualSchema.exactOptional(),
  legalEntity: LegalEntitySchema.exactOptional(),
  employee: IndividualSchema.exactOptional(),
})

export type CustodianType = z.infer<typeof CustodianTypeSchema>

export const RepDetailSchema = z.object({
  repId: z.string().exactOptional(),
  percentage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RepDetail = z.infer<typeof RepDetailSchema>

export const AccountRepSchema = z.object({
  repDetails: z.array(RepDetailSchema).exactOptional(),
  included: z.boolean().exactOptional(),
})

export type AccountRep = z.infer<typeof AccountRepSchema>

export const AccountSchema = z.object({
  accountConfiguration: AccountConfigurationTypeSchema.exactOptional(),
  investmentObjectives: z
    .array(z.enum(['Trading', 'Growth', 'Speculation', 'Hedging', 'Preservation', 'Income']))
    .exactOptional(),
  brokerageServiceCodes: z.array(z.enum(['IBClearing', 'IBExecution', 'IBPrime'])).exactOptional(),
  capabilities: z
    .array(
      z.enum([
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
      ]),
    )
    .exactOptional(),
  optionLevel: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  tradingPermissions: z.array(TradingPermissionSchema).exactOptional(),
  commissionConfigs: z.array(CommissionConfigSchema).exactOptional(),
  allExchangeAccess: z.array(ExchangeAccessSchema).exactOptional(),
  dvpInstructions: z.array(DVPInstructionSchema).exactOptional(),
  tradingLimits: TradingLimitsSchema.exactOptional(),
  advisorWrapFees: AdvisorWrapFeesTypeSchema.exactOptional(),
  feesTemplateName: z.string().exactOptional(),
  clientCommissionSchedule: CommissionScheduleTypeSchema.exactOptional(),
  clientInterestMarkupSchedules: z.array(InterestMarkupTypeSchema).exactOptional(),
  decendent: IRADecedentSchema.exactOptional(),
  iraBeneficiaries: IRABeneficiariesTypeSchema.exactOptional(),
  extPositionsTransfers: z.array(ExtPositionsTransferTypeSchema).exactOptional(),
  depositNotification: DepositNotificationSchema.exactOptional(),
  custodian: CustodianTypeSchema.exactOptional(),
  successorCustodian: CustodianTypeSchema.exactOptional(),
  accountRep: AccountRepSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  propertyProfile: z.string().exactOptional(),
  baseCurrency: z
    .enum([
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
    ])
    .exactOptional(),
  employeePlan: z.string().exactOptional(),
  multiCurrency: z.boolean().exactOptional(),
  migration: z.boolean().exactOptional(),
  sourceAccountId: z.string().exactOptional(),
  margin: z.string().exactOptional(),
  ira: z.boolean().exactOptional(),
  iraType: z
    .enum([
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
    ])
    .exactOptional(),
  iraOfficialTitle: z.string().exactOptional(),
  clientActiveTrading: z.boolean().exactOptional(),
  duplicate: z.boolean().exactOptional(),
  numberOfDuplicates: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  stockYieldProgram: z.boolean().exactOptional(),
  alias: z.string().exactOptional(),
  accountType: z.enum(['Investment', 'Trading', 'SMSF']).exactOptional(),
  drip: z.boolean().exactOptional(),
  qiSubType: z.enum(['ISA', 'JISA', 'SIPP']).exactOptional(),
})

export type Account = z.infer<typeof AccountSchema>

export const AccountCloseSchema = z.object({
  accountId: z.string().exactOptional(),
  closeReason: z.string().exactOptional(),
})

export type AccountClose = z.infer<typeof AccountCloseSchema>

export const AccountConfigurationSchema = z.object({
  accountId: z.string().exactOptional(),
  type: z.string().exactOptional(),
  value: z.boolean().exactOptional(),
})

export type AccountConfiguration = z.infer<typeof AccountConfigurationSchema>

export const AccountDataSchema = z.object({
  accountId: z.string().exactOptional(),
  masterAccountId: z.string().exactOptional(),
  mainAccount: z.string().exactOptional(),
  sourceAccountId: z.string().exactOptional(),
  primaryUser: z.string().exactOptional(),
  clearingStatus: z.string().exactOptional(),
  clearingStatusDescription: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
  optionLevel: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  baseCurrency: z.string().exactOptional(),
  dateBegun: z.iso.datetime({ offset: true }).exactOptional(),
  dateApproved: z.iso.datetime({ offset: true }).exactOptional(),
  dateOpened: z.iso.datetime({ offset: true }).exactOptional(),
  dateFunded: z.iso.datetime({ offset: true }).exactOptional(),
  dateClosed: z.iso.datetime({ offset: true }).exactOptional(),
  dateLinked: z.iso.datetime({ offset: true }).exactOptional(),
  dateDelinked: z.iso.datetime({ offset: true }).exactOptional(),
  accountTitle: z.string().exactOptional(),
  officialTitle: z.string().exactOptional(),
  accountAlias: z.string().exactOptional(),
  emailAddress: z.string().exactOptional(),
  margin: z.string().exactOptional(),
  applicantType: z.string().exactOptional(),
  subType: z.string().exactOptional(),
  stockYieldProgram: z.record(z.string(), z.string()).exactOptional(),
  feeTemplate: z.record(z.string(), z.string()).exactOptional(),
  capabilities: z
    .record(
      z.string(),
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    )
    .exactOptional(),
  limitedOptionTrading: z.string().exactOptional(),
  investmentObjectives: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  dividendReinvestment: z.record(z.string(), z.boolean()).exactOptional(),
  externalId: z.string().exactOptional(),
  mifidCategory: z.string().exactOptional(),
  mifirStatus: z.string().exactOptional(),
  equity: z.number().exactOptional(),
  household: z.string().exactOptional(),
  propertyProfile: z.string().exactOptional(),
  processType: z.string().exactOptional(),
  riskScore: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  class_action_program: z.string().exactOptional(),
  trustType: z.string().exactOptional(),
  orgType: z.string().exactOptional(),
  businessDescription: z.string().exactOptional(),
  usTaxPurposeType: z.string().exactOptional(),
  tradeIntentionType: z.string().exactOptional(),
  registeredAddress: z.record(z.string(), z.string()).exactOptional(),
  mailing: z.record(z.string(), z.string()).exactOptional(),
  countryOfCorporation: z.string().exactOptional(),
  lei: z.string().exactOptional(),
  taxIds: z.array(z.record(z.string(), z.string())).exactOptional(),
  taxTreatyDetails: z.array(z.record(z.string(), z.string())).exactOptional(),
  signatures: z.array(z.string()).exactOptional(),
})

export type AccountData = z.infer<typeof AccountDataSchema>

export const ErrorResponseSchema = z.object({
  status: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  error: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const AssociatedPersonSchema = z.object({
  entityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  externalCode: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  middleInitial: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  suffix: z.string().exactOptional(),
  username: z.string().exactOptional(),
  passwordDate: z.string().exactOptional(),
  userStatus: z.string().exactOptional(),
  userStatusTrading: z.string().exactOptional(),
  lastLogin: z.string().exactOptional(),
  gender: z.string().exactOptional(),
  maritalStatus: z.string().exactOptional(),
  salutation: z.string().exactOptional(),
  ownershipPercentage: z.number().exactOptional(),
  email: z.string().exactOptional(),
  countryOfCitizenship: z.string().exactOptional(),
  countryOfBirth: z.string().exactOptional(),
  dateOfBirth: z.string().exactOptional(),
  motersMaidenName: z.string().exactOptional(),
  numberOfDependents: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  securityDevice: z.string().exactOptional(),
  commercial: z.string().exactOptional(),
  countryOfLegalResidence: z.string().exactOptional(),
  stateOfLegalResidence: z.string().exactOptional(),
  mdSubscriberStatus: z.string().exactOptional(),
  phones: z.record(z.string(), z.string()).exactOptional(),
  residence: z.record(z.string(), z.string()).exactOptional(),
  mailing: z.record(z.string(), z.string()).exactOptional(),
  associations: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  identityDocuments: z.array(z.record(z.string(), z.string())).exactOptional(),
  employmentType: z.string().exactOptional(),
  employmentDetails: z.record(z.string(), z.object({})).exactOptional(),
  subscribedServices: z.array(z.record(z.string(), z.object({}))).exactOptional(),
  taxTreatyDetails: z.array(z.record(z.string(), z.string())).exactOptional(),
})

export type AssociatedPerson = z.infer<typeof AssociatedPersonSchema>

export const AssociatedEntitySchema = z.object({
  entityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  externalCode: z.string().exactOptional(),
  name: z.string().exactOptional(),
  email: z.string().exactOptional(),
  organizationCountry: z.string().exactOptional(),
  phones: z.record(z.string(), z.string()).exactOptional(),
  residence: z.record(z.string(), z.string()).exactOptional(),
  mailing: z.record(z.string(), z.string()).exactOptional(),
  associations: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  identityDocuments: z.array(z.record(z.string(), z.string())).exactOptional(),
  taxTreatyDetails: z.array(z.record(z.string(), z.string())).exactOptional(),
  AssociatedPersons: z.array(AssociatedPersonSchema).exactOptional(),
})

export type AssociatedEntity = z.infer<typeof AssociatedEntitySchema>

export const IndividualIRABeneSchema = z.object({
  firstName: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  dateOfBirth: z.string().exactOptional(),
  type: z.string().exactOptional(),
  identification: z.record(z.string(), z.string()).exactOptional(),
  location: z.record(z.string(), z.string()).exactOptional(),
  relationship: z.string().exactOptional(),
  ownership: z.number().exactOptional(),
  perStripes: z.string().exactOptional(),
})

export type IndividualIRABene = z.infer<typeof IndividualIRABeneSchema>

export const EntityIRABeneSchema = z.object({
  name: z.string().exactOptional(),
  entityType: z.string().exactOptional(),
  type: z.string().exactOptional(),
  location: z.record(z.string(), z.string()).exactOptional(),
  articleOfWill: z.string().exactOptional(),
})

export type EntityIRABene = z.infer<typeof EntityIRABeneSchema>

export const RestrictionInfoSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  byIB: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
})

export type RestrictionInfo = z.infer<typeof RestrictionInfoSchema>

export const AccountDetailsResponseSchema = z.object({
  error: ErrorResponseSchema.exactOptional(),
  hasError: z.boolean().exactOptional(),
  errorDescription: z.string().exactOptional(),
  account: AccountDataSchema.exactOptional(),
  associatedPersons: z.array(AssociatedPersonSchema).exactOptional(),
  associatedEntities: z.array(AssociatedEntitySchema).exactOptional(),
  withHoldingStatement: z.record(z.string(), z.string()).exactOptional(),
  marketData: z.array(z.record(z.string(), z.string())).exactOptional(),
  financialInformation: z.record(z.string(), z.object({})).exactOptional(),
  sourcesOfWealth: z.array(z.record(z.string(), z.object({}))).exactOptional(),
  tradeBundles: z.array(z.string()).exactOptional(),
  individualIRABeneficiaries: z.array(IndividualIRABeneSchema).exactOptional(),
  entityIRABeneficiaries: z.array(EntityIRABeneSchema).exactOptional(),
  decedents: z.array(z.record(z.string(), z.string())).exactOptional(),
  restrictions: z
    .array(RestrictionInfoSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type AccountDetailsResponse = z.infer<typeof AccountDetailsResponseSchema>

export const UpdateExternalIdSchema = z.object({
  accountId: z.string().exactOptional(),
  newExternalId: z.string().exactOptional(),
})

export type UpdateExternalId = z.infer<typeof UpdateExternalIdSchema>

export const UpdatePropertyProfileSchema = z.object({
  accountId: z.string().exactOptional(),
  propertyProfile: z.string().exactOptional(),
})

export type UpdatePropertyProfile = z.infer<typeof UpdatePropertyProfileSchema>

export const UpdateAccountAliasSchema = z.object({
  accountId: z.string().exactOptional(),
  accountAlias: z.string().exactOptional(),
})

export type UpdateAccountAlias = z.infer<typeof UpdateAccountAliasSchema>

export const ChangeBaseCurrencySchema = z.object({
  accountId: z.string().exactOptional(),
  newBaseCurrency: z.string().exactOptional(),
})

export type ChangeBaseCurrency = z.infer<typeof ChangeBaseCurrencySchema>

export const UserDetailsSchema = z.object({
  name: IndividualNameSchema.exactOptional(),
  nativeName: IndividualNameSchema.exactOptional(),
  birthName: IndividualNameSchema.exactOptional(),
  motherMaidenName: IndividualNameSchema.exactOptional(),
  dateOfBirth: z
    .string()
    .meta({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      examples: ['1990-08-14'],
    })
    .exactOptional(),
  countryOfBirth: z.string().exactOptional(),
  cityOfBirth: z.string().exactOptional(),
  gender: z.enum(['M', 'F', 'Male', 'Female']).exactOptional(),
  maritalStatus: z.enum(['S', 'M', 'W', 'D', 'C']).exactOptional(),
  numDependents: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  residenceAddress: ResidenceAddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  email: z.string().exactOptional(),
  identification: IdentificationSchema.exactOptional(),
  employmentType: z.string().exactOptional(),
  employmentDetails: EmploymentDetailsSchema.exactOptional(),
  employeeTitle: z.string().exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  w9: FormW9Schema.exactOptional(),
  w8Ben: FormW8BENSchema.exactOptional(),
  crs: FormCRSSchema.exactOptional(),
  prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
  authorizedToSignOnBehalfOfOwner: z.boolean().exactOptional(),
  authorizedTrader: z.boolean().exactOptional(),
  usTaxResident: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
  primaryTrustee: z.boolean().exactOptional(),
  ownershipPercentage: z.number().exactOptional(),
  title: z.array(TitleSchema).exactOptional(),
  authorizedPerson: z.boolean().exactOptional(),
  referenceUsername: z.string().exactOptional(),
})

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const AddNewUserSchema = z.object({
  accountId: z.string().exactOptional(),
  prefix: z.string().exactOptional(),
  userDetails: UserDetailsSchema.exactOptional(),
  userName: z.string().exactOptional(),
  inputLanguage: z
    .enum(['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'])
    .exactOptional(),
  translation: z.boolean().exactOptional(),
})

export type AddNewUser = z.infer<typeof AddNewUserSchema>

export const AddLEVFXCapabilitySchema = z.object({ accountId: z.string().exactOptional() })

export type AddLEVFXCapability = z.infer<typeof AddLEVFXCapabilitySchema>

export const AddMiFIRDataSchema = z.object({
  accountId: z.string().exactOptional(),
  title: z.string().exactOptional(),
  identifications: z.array(IdentificationSchema).exactOptional(),
})

export type AddMiFIRData = z.infer<typeof AddMiFIRDataSchema>

export const AttachedFileTypeSchema = z
  .object({
    fileName: z
      .string()
      .meta({
        description:
          'File name of the PDF document submitted to IBKR. fileName included within the documents request must match the fileName of the PDF file that is included within the signed request. <br> &bull;    Acceptable Formats: .jpeg, .jpg, .pdf, .png <br> &bull;    Max size: 10 MB',
        examples: ['Form5001.pdf'],
      }),
    fileLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Length of the PDF form', examples: [432177] }),
    sha1Checksum: z
      .string()
      .meta({
        description:
          "SHA-1 is crypto algorithm that is used to verify that a file has been unaltered. This is done by producing a checksum before the file has been transmitted, and then once it reaches it's destination. ",
        examples: ['03D899BA757F617C907A1F021D7046AC1DAC8707'],
      }),
  })
  .meta({
    examples: [
      {
        fileName: 'Form5001.pdf',
        fileLength: 432177,
        sha1Checksum: '03D899BA757F617C907A1F021D7046AC1DAC8707',
      },
    ],
  })

export type AttachedFileType = z.infer<typeof AttachedFileTypeSchema>

export const FilePayloadSchema = z.object({
  mimeType: z.string().meta({ description: 'Format of the file.', examples: ['application/pdf'] }),
  data: z
    .string()
    .meta({
      description: 'Includes document encoded in base64.',
      examples: ["pm.collectionVariables.get('form5001')"],
    }),
})

export type FilePayload = z.infer<typeof FilePayloadSchema>

export const DocumentSchema = z.object({
  signedBy: z
    .array(
      z
        .string()
        .meta({
          description:
            'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
          examples: ['Jane L Doe'],
        }),
    )
    .meta({
      description:
        'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
      examples: ['Jane L Doe'],
    })
    .exactOptional(),
  attachedFile: AttachedFileTypeSchema,
  formNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Form number of the pendingTask OR Document submitted.' }),
  validAddress: z
    .boolean()
    .meta({
      description:
        'If Driver License is provided as proofOfIdentityType AND validAddress=true, single document can be used to satisfy Proof of Identity and Proof of Address.',
    })
    .exactOptional(),
  execLoginTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Login timestamp for the session (when the client logged in and acknowledged the agreement).',
      examples: [-1186971863],
    }),
  execTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Timestamp of the execution of the agreement by the customer (i.e. the time that the client signed the agreement).',
      examples: [-1186971863],
    }),
  documentType: z
    .enum([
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
    ])
    .meta({
      description: 'Acceptable documents will vary based on the formNumber.',
      examples: ['Brokerage Statement'],
    })
    .exactOptional(),
  signature: z.string().exactOptional(),
  externalAccountId: z.string().exactOptional(),
  externalIndividualId: z
    .string()
    .meta({
      description:
        'Identifier at the external entity for the individual executing the agreement. Must be an individual listed on the application. Ignored for INDIVIDUAL applications as the agreements must be executed by the Account Holder. Required for JOINT accounts created via ECA for POI and POA submission. For the JOINT holder created via ECA, external id of the account holder needs to be provided for which POI/POA is being submitted.',
      examples: ['Test_22'],
    })
    .exactOptional(),
  proofOfIdentityType: z
    .enum([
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
    ])
    .meta({
      description: 'Description of document submitted to satisfy Proof of Identity.',
      examples: ['Driver License'],
    })
    .exactOptional(),
  expirationDate: z.iso
    .date()
    .meta({ description: 'Expiration date of the ID Document.' })
    .exactOptional(),
  proofOfAddressType: z
    .enum([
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
    ])
    .meta({
      description: 'Description of document submitted to satisfy Proof of Address.',
      examples: ['Bank Statement'],
    })
    .exactOptional(),
  payload: FilePayloadSchema.exactOptional(),
})

export type Document = z.infer<typeof DocumentSchema>

export const DocumentSubmissionSchema = z.object({
  documents: z.array(DocumentSchema).exactOptional(),
  accountId: z.string().exactOptional(),
  inputLanguage: z
    .enum(['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'])
    .exactOptional(),
  translation: z.boolean().exactOptional(),
})

export type DocumentSubmission = z.infer<typeof DocumentSubmissionSchema>

export const AddTradingPermissionsSchema = z.object({
  tradingPermissions: z.array(TradingPermissionSchema).exactOptional(),
  documentSubmission: DocumentSubmissionSchema.exactOptional(),
  accountId: z.string().exactOptional(),
  optionLevel: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AddTradingPermissions = z.infer<typeof AddTradingPermissionsSchema>

export const RemoveTradingPermissionsSchema = z.object({
  tradingPermissions: z.array(TradingPermissionSchema).exactOptional(),
  accountId: z.string().exactOptional(),
})

export type RemoveTradingPermissions = z.infer<typeof RemoveTradingPermissionsSchema>

export const ChangeMarginTypeSchema = z.object({
  documentSubmission: DocumentSubmissionSchema.exactOptional(),
  accountId: z.string().exactOptional(),
  operation: z.string().exactOptional(),
  newMargin: z.string().exactOptional(),
})

export type ChangeMarginType = z.infer<typeof ChangeMarginTypeSchema>

export const AddCLPCapabilitySchema = z.object({
  accountId: z.string().exactOptional(),
  documents: z.array(DocumentSchema).exactOptional(),
})

export type AddCLPCapability = z.infer<typeof AddCLPCapabilitySchema>

export const AssetExperienceSchema = z.object({
  assetClass: z
    .enum([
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
    ])
    .exactOptional(),
  yearsTrading: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  tradesPerYear: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  knowledgeLevel: z.enum(['Extensive', 'Good', 'Limited', 'None']).exactOptional(),
})

export type AssetExperience = z.infer<typeof AssetExperienceSchema>

export const SourceOfIncomeTypeSchema = z.object({
  sourceType: z
    .enum([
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
    ])
    .exactOptional(),
  percentage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
})

export type SourceOfIncomeType = z.infer<typeof SourceOfIncomeTypeSchema>

export const SourceOfWealthTypeSchema = z.object({
  sourceType: z
    .enum([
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
    ])
    .exactOptional(),
  percentage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  usedForFunds: z.boolean().exactOptional(),
  description: z.string().exactOptional(),
})

export type SourceOfWealthType = z.infer<typeof SourceOfWealthTypeSchema>

export const SOIQuestionnaireSchema = z.object({ details: z.string().exactOptional() })

export type SOIQuestionnaire = z.infer<typeof SOIQuestionnaireSchema>

export const QuestionnaireTypeSchema = z.object({
  formNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  detail: z.string().exactOptional(),
})

export type QuestionnaireType = z.infer<typeof QuestionnaireTypeSchema>

export const FinancialInformationSchema = z.object({
  investmentExperience: z.array(AssetExperienceSchema).exactOptional(),
  investmentObjectives: z
    .array(z.enum(['Trading', 'Growth', 'Speculation', 'Hedging', 'Preservation', 'Income']))
    .exactOptional(),
  additionalSourcesOfIncome: z.array(SourceOfIncomeTypeSchema).exactOptional(),
  sourcesOfWealth: z.array(SourceOfWealthTypeSchema).exactOptional(),
  soiQuestionnaire: SOIQuestionnaireSchema.exactOptional(),
  questionnaires: z.array(QuestionnaireTypeSchema).exactOptional(),
  netWorth: z.number().exactOptional(),
  liquidNetWorth: z.number().exactOptional(),
  annualNetIncome: z.number().exactOptional(),
  totalAssets: z.number().exactOptional(),
  sourceOfFunds: z.string().exactOptional(),
  translated: z.boolean().exactOptional(),
})

export type FinancialInformation = z.infer<typeof FinancialInformationSchema>

export const ChangeFinancialInformationSchema = z.object({
  accountId: z.string().exactOptional(),
  referenceUserName: z.string().exactOptional(),
  newFinancialInformation: FinancialInformationSchema.exactOptional(),
})

export type ChangeFinancialInformation = z.infer<typeof ChangeFinancialInformationSchema>

export const ResetAbandonedAccountSchema = z.object({ accountId: z.string().exactOptional() })

export type ResetAbandonedAccount = z.infer<typeof ResetAbandonedAccountSchema>

export const UpdateEmailSchema = z.object({
  email: z.string().exactOptional(),
  token: z.string().exactOptional(),
  access: z.boolean().exactOptional(),
  externalId: z.string().exactOptional(),
  entityId: z.string().exactOptional(),
})

export type UpdateEmail = z.infer<typeof UpdateEmailSchema>

export const UpdatePasswordSchema = z.object({
  encryptedPassword: z.string().exactOptional(),
  encryptedKeyName: z.string().exactOptional(),
  token: z.string().exactOptional(),
})

export type UpdatePassword = z.infer<typeof UpdatePasswordSchema>

export const UpdateCredentialsSchema = z.object({
  updateEmail: UpdateEmailSchema.exactOptional(),
  updatePassword: UpdatePasswordSchema.exactOptional(),
  accountId: z.string().exactOptional(),
  referenceUserName: z.string().exactOptional(),
})

export type UpdateCredentials = z.infer<typeof UpdateCredentialsSchema>

export const RepresentativeDetailSchema = z.object({
  representativeId: z.string().exactOptional(),
  percentage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RepresentativeDetail = z.infer<typeof RepresentativeDetailSchema>

export const UpdateAccountRepresentativesSchema = z.object({
  representativeDetails: z.array(RepresentativeDetailSchema).exactOptional(),
  accountId: z.string().exactOptional(),
})

export type UpdateAccountRepresentatives = z.infer<typeof UpdateAccountRepresentativesSchema>

export const CompleteLoginMessageSchema = z.object({
  loginMessageIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  accountId: z.string().exactOptional(),
})

export type CompleteLoginMessage = z.infer<typeof CompleteLoginMessageSchema>

export const ReopenAccountSchema = z.object({ accountId: z.string().exactOptional() })

export type ReopenAccount = z.infer<typeof ReopenAccountSchema>

export const EnrollInSYEPSchema = z.object({
  accountId: z.string().exactOptional(),
  documents: z.array(DocumentSchema).exactOptional(),
})

export type EnrollInSYEP = z.infer<typeof EnrollInSYEPSchema>

export const LeaveSYEPSchema = z.object({ accountId: z.string().exactOptional() })

export type LeaveSYEP = z.infer<typeof LeaveSYEPSchema>

export const EnrollInDRIPSchema = z.object({ accountId: z.string().exactOptional() })

export type EnrollInDRIP = z.infer<typeof EnrollInDRIPSchema>

export const LeaveDRIPSchema = z.object({ accountId: z.string().exactOptional() })

export type LeaveDRIP = z.infer<typeof LeaveDRIPSchema>

export const TaxPayerDetailsSchema = z.object({
  w8Ben: FormW8BENSchema.exactOptional(),
  userName: z.string().exactOptional(),
})

export type TaxPayerDetails = z.infer<typeof TaxPayerDetailsSchema>

export const UpdateW8BENSchema = z
  .object({
    taxPayerDetails: TaxPayerDetailsSchema.exactOptional(),
    documents: z.array(DocumentSchema).exactOptional(),
    inputLanguage: z
      .enum(['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'])
      .exactOptional(),
    translation: z.boolean().exactOptional(),
    accountId: z.string().exactOptional(),
  })
  .meta({ description: 'Use UpdateTaxForm instead.', deprecated: true })

export type UpdateW8BEN = z.infer<typeof UpdateW8BENSchema>

export const EnableAccountInBrokerageSchema = z
  .object({ accountId: z.string().exactOptional() })
  .meta({ deprecated: true })

export type EnableAccountInBrokerage = z.infer<typeof EnableAccountInBrokerageSchema>

export const DisableAccountInBrokerageSchema = z
  .object({ accountId: z.string().exactOptional() })
  .meta({ deprecated: true })

export type DisableAccountInBrokerage = z.infer<typeof DisableAccountInBrokerageSchema>

export const LinkDuplicateAccountSchema = z
  .object({
    accountId: z.string().exactOptional(),
    externalAccountId: z.string().exactOptional(),
    clientActiveTrading: z.boolean().exactOptional(),
  })
  .meta({ deprecated: true })

export type LinkDuplicateAccount = z.infer<typeof LinkDuplicateAccountSchema>

export const DuplicateAccountSchema = z.object({
  accountId: z.string().exactOptional(),
  numberOfDuplicates: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type DuplicateAccount = z.infer<typeof DuplicateAccountSchema>

export const ProcessDocumentsSchema = z.object({
  documents: z.array(DocumentSchema).exactOptional(),
  inputLanguage: z
    .enum(['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'])
    .exactOptional(),
  translation: z.boolean().exactOptional(),
})

export type ProcessDocuments = z.infer<typeof ProcessDocumentsSchema>

export const UpdateBCANSchema = z.object({
  accountId: z.string().exactOptional(),
  bcan: z.string().exactOptional(),
  ceNumber: z.string().exactOptional(),
})

export type UpdateBCAN = z.infer<typeof UpdateBCANSchema>

export const ProhibitedCountryQuestionnaireSchema = z.object({
  prohibitedQuestionnaireDetails: z.array(ProhibitedQuestionnaireDetailSchema).exactOptional(),
  accountId: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  entityId: z.string().exactOptional(),
})

export type ProhibitedCountryQuestionnaire = z.infer<typeof ProhibitedCountryQuestionnaireSchema>

export const UpdateWithholdingStatementSchema = z.object({
  accountId: z.string().exactOptional(),
  fatcaCompliantType: z
    .enum(['FATCA_COMPLIANT', 'NON_CONSENTING_US_ACCOUNT', 'NON_COOPERATIVE_ACCOUNT'])
    .exactOptional(),
  usIncomeTax: z.boolean().exactOptional(),
  treatyCountry: z.string().exactOptional(),
  certW8Imy: z.boolean().exactOptional(),
  effectiveDate: z.iso.date().exactOptional(),
})

export type UpdateWithholdingStatement = z.infer<typeof UpdateWithholdingStatementSchema>

export const QualifiedPurchaserDetailsSchema = z.object({
  code: z.enum(['InvestmentCompanyAct', 'DiscretionaryBasis']).exactOptional(),
  status: z.boolean().exactOptional(),
})

export type QualifiedPurchaserDetails = z.infer<typeof QualifiedPurchaserDetailsSchema>

export const QualifiedPurchaserSchema = z.object({
  qualifiedPurchaserDetails: z.array(QualifiedPurchaserDetailsSchema).exactOptional(),
  status: z.boolean().exactOptional(),
})

export type QualifiedPurchaser = z.infer<typeof QualifiedPurchaserSchema>

export const EligibleContractParticipantDetailsSchema = z.object({
  code: z.enum(['DiscretionaryBasis', 'HighRisk']).exactOptional(),
  status: z.boolean().exactOptional(),
})

export type EligibleContractParticipantDetails = z.infer<
  typeof EligibleContractParticipantDetailsSchema
>

export const EligibleContractParticipantSchema = z.object({
  eligibleContractParticipantDetails: z
    .array(EligibleContractParticipantDetailsSchema)
    .exactOptional(),
  status: z.boolean().exactOptional(),
})

export type EligibleContractParticipant = z.infer<typeof EligibleContractParticipantSchema>

export const AccreditedInvestorSchema = z.object({
  qualifiedPurchaser: QualifiedPurchaserSchema.exactOptional(),
  eligibleContractParticipant: EligibleContractParticipantSchema.exactOptional(),
  signedBy: z.array(z.string()).exactOptional(),
  accountId: z.string().exactOptional(),
  status: z.boolean().exactOptional(),
  signature: z.string().exactOptional(),
})

export type AccreditedInvestor = z.infer<typeof AccreditedInvestorSchema>

export const AssociatedIndividualSchema = z.object({
  name: IndividualNameSchema.exactOptional(),
  nativeName: IndividualNameSchema.exactOptional(),
  birthName: IndividualNameSchema.exactOptional(),
  motherMaidenName: IndividualNameSchema.exactOptional(),
  dateOfBirth: z
    .string()
    .meta({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      examples: ['1990-08-14'],
    })
    .exactOptional(),
  countryOfBirth: z.string().exactOptional(),
  cityOfBirth: z.string().exactOptional(),
  gender: z.enum(['M', 'F', 'Male', 'Female']).exactOptional(),
  maritalStatus: z.enum(['S', 'M', 'W', 'D', 'C']).exactOptional(),
  numDependents: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  residenceAddress: ResidenceAddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  email: z.string().exactOptional(),
  identification: IdentificationSchema.exactOptional(),
  employmentType: z.string().exactOptional(),
  employmentDetails: EmploymentDetailsSchema.exactOptional(),
  employeeTitle: z.string().exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  w9: FormW9Schema.exactOptional(),
  w8Ben: FormW8BENSchema.exactOptional(),
  crs: FormCRSSchema.exactOptional(),
  prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
  authorizedToSignOnBehalfOfOwner: z.boolean().exactOptional(),
  authorizedTrader: z.boolean().exactOptional(),
  usTaxResident: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
  primaryTrustee: z.boolean().exactOptional(),
  ownerType: z.enum(['INDIVIDUAL', 'LEGAL_ENTITY', 'TRUST']).exactOptional(),
  ownershipPercentage: z.number().exactOptional(),
  titles: z.array(TitleSchema).exactOptional(),
  authorizedPerson: z.boolean().exactOptional(),
  referenceUsername: z.string().exactOptional(),
})

export type AssociatedIndividual = z.infer<typeof AssociatedIndividualSchema>

export const ChangeAccountHolderDetailSchema = z.object({
  newAccountHolderDetails: z.array(AssociatedIndividualSchema).exactOptional(),
  documents: DocumentSubmissionSchema.exactOptional(),
  accountId: z.string().exactOptional(),
  referenceUserName: z.string().exactOptional(),
  inputLanguage: z
    .enum(['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'])
    .exactOptional(),
  translation: z.boolean().exactOptional(),
})

export type ChangeAccountHolderDetail = z.infer<typeof ChangeAccountHolderDetailSchema>

export const UpdateUserAccessRightsSchema = z.object({
  subAccounts: z.array(z.string()).exactOptional(),
  repId: z.string().exactOptional(),
  action: z.string().exactOptional(),
})

export type UpdateUserAccessRights = z.infer<typeof UpdateUserAccessRightsSchema>

export const AddRelationshipSchema = z.object({
  name: z
    .enum([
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
    ])
    .exactOptional(),
  ownershipPercentage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AddRelationship = z.infer<typeof AddRelationshipSchema>

export const OrganizationIdentificationSchema = z.object({
  placeOfBusinessAddress: AddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  name: z.string().exactOptional(),
  businessDescription: z.string().exactOptional(),
  websiteAddress: z.string().exactOptional(),
  identification: z.string().exactOptional(),
  identificationCountry: z.string().exactOptional(),
  formationCountry: z.string().exactOptional(),
  formationState: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
})

export type OrganizationIdentification = z.infer<typeof OrganizationIdentificationSchema>

export const RegulatoryDetailSchema = z.object({
  code: z
    .enum([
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
    ])
    .exactOptional(),
  status: z.boolean().exactOptional(),
  details: z.string().exactOptional(),
  detail: z.string().exactOptional(),
  externalIndividualId: z.string().exactOptional(),
})

export type RegulatoryDetail = z.infer<typeof RegulatoryDetailSchema>

export const SelfRegulatedMembershipTypeSchema = z.object({
  exchanges: z.string().exactOptional(),
  organizations: z.string().exactOptional(),
})

export type SelfRegulatedMembershipType = z.infer<typeof SelfRegulatedMembershipTypeSchema>

export const AffiliationDetailsTypeSchema = z.object({
  affiliationRelationship: z.enum(['Self', 'Spouse', 'Parent', 'Child', 'Other']).exactOptional(),
  personName: z.string().exactOptional(),
  companyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  company: z.string().exactOptional(),
  companyMailingAddress: AddressSchema.exactOptional(),
  companyPhone: z.string().exactOptional(),
  companyEmailAddress: z.string().exactOptional(),
  duplicateStmtRequired: z.boolean().exactOptional(),
})

export type AffiliationDetailsType = z.infer<typeof AffiliationDetailsTypeSchema>

export const PublicCompanyInfoTypeSchema = z.object({
  exchangeTradedOn: z.string().exactOptional(),
  quotedSymbol: z.string().exactOptional(),
})

export type PublicCompanyInfoType = z.infer<typeof PublicCompanyInfoTypeSchema>

export const ORGRegulatorTypeSchema = z.object({
  regulatorName: z.string().exactOptional(),
  regulatorCountry: z.string().exactOptional(),
  regulatedInCapacity: z.string().exactOptional(),
  regulatorId: z.string().exactOptional(),
})

export type ORGRegulatorType = z.infer<typeof ORGRegulatorTypeSchema>

export const ORGRegulatoryInfoTypeSchema = z.object({
  publicCompanyInfo: PublicCompanyInfoTypeSchema.exactOptional(),
  orgRegulators: z.array(ORGRegulatorTypeSchema).exactOptional(),
  regulated: z.boolean().exactOptional(),
  public: z.boolean().exactOptional(),
})

export type ORGRegulatoryInfoType = z.infer<typeof ORGRegulatoryInfoTypeSchema>

export const PoliticalMilitaryDiplomaticDetailsTypeSchema = z.object({
  personName: z.string().exactOptional(),
  title: z.string().exactOptional(),
  organization: z.string().exactOptional(),
  country: z.string().exactOptional(),
})

export type PoliticalMilitaryDiplomaticDetailsType = z.infer<
  typeof PoliticalMilitaryDiplomaticDetailsTypeSchema
>

export const RegulatoryInformationSchema = z.object({
  regulatoryDetails: z.array(RegulatoryDetailSchema).exactOptional(),
  regulatoryDetail: z.array(RegulatoryDetailSchema).exactOptional(),
  selfRegulatedMembership: SelfRegulatedMembershipTypeSchema.exactOptional(),
  affiliationDetails: AffiliationDetailsTypeSchema.exactOptional(),
  financialOrgTypes: z.array(z.string()).exactOptional(),
  orgRegulatoryInfo: ORGRegulatoryInfoTypeSchema.exactOptional(),
  ausExposureDetails: AUSExposureDetailsTypeSchema.exactOptional(),
  controllerExchangeCode: z.string().exactOptional(),
  politicalMilitaryDiplomaticDetails: PoliticalMilitaryDiplomaticDetailsTypeSchema.exactOptional(),
  translated: z.boolean().exactOptional(),
})

export type RegulatoryInformation = z.infer<typeof RegulatoryInformationSchema>

export const AssociatedEntitiesSchema = z.object({
  associatedIndividuals: z.array(AssociatedIndividualSchema).exactOptional(),
  associatedEntities: z.array(AssociatedEntitySchema).exactOptional(),
})

export type AssociatedEntities = z.infer<typeof AssociatedEntitiesSchema>

export const OrganizationSchema = z.object({
  identification: OrganizationIdentificationSchema.exactOptional(),
  regulatoryInformation: RegulatoryInformationSchema.exactOptional(),
  associatedEntities: AssociatedEntitiesSchema.exactOptional(),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const AddEntitySchema = z.object({
  addRelationships: z.array(AddRelationshipSchema).exactOptional(),
  individual: IndividualSchema.exactOptional(),
  legalEntity: LegalEntitySchema.exactOptional(),
  organization: OrganizationSchema.exactOptional(),
  documents: z.array(DocumentSchema).exactOptional(),
})

export type AddEntity = z.infer<typeof AddEntitySchema>

export const DeleteRelationshipSchema = z.object({
  name: z
    .enum([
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
    ])
    .exactOptional(),
})

export type DeleteRelationship = z.infer<typeof DeleteRelationshipSchema>

export const TrustIdentificationSchema = z.object({
  address: AddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  typeOfTrust: z
    .enum(['IRREVOC', 'SMSF', 'REVOCABLE', 'TESTAMENTARY', 'RETIREMENT', 'ERISA', 'OTHER'])
    .exactOptional(),
  purposeOfTrust: z.string().exactOptional(),
  dateFormed: z.iso.date().exactOptional(),
  formationCountry: z.string().exactOptional(),
  formationState: z.string().exactOptional(),
  registrationNumber: z.string().exactOptional(),
  registrationType: z.enum(['SSN', 'EIN', 'NonUS_NationalId']).exactOptional(),
  registrationCountry: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
})

export type TrustIdentification = z.infer<typeof TrustIdentificationSchema>

export const TrustSchema = z.object({
  identification: TrustIdentificationSchema.exactOptional(),
  regulatoryInformation: RegulatoryInformationSchema.exactOptional(),
})

export type Trust = z.infer<typeof TrustSchema>

export const UpdateEntitySchema = z.object({
  addRelationships: z.array(AddRelationshipSchema).exactOptional(),
  deleteRelationships: z.array(DeleteRelationshipSchema).exactOptional(),
  individual: IndividualSchema.exactOptional(),
  legalEntity: LegalEntitySchema.exactOptional(),
  trust: TrustSchema.exactOptional(),
  organization: OrganizationSchema.exactOptional(),
  documents: z.array(DocumentSchema).exactOptional(),
  ibEntityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  externalId: z.string().exactOptional(),
})

export type UpdateEntity = z.infer<typeof UpdateEntitySchema>

export const DeleteEntitySchema = z.object({
  ibEntityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  externalId: z.string().exactOptional(),
})

export type DeleteEntity = z.infer<typeof DeleteEntitySchema>

export const InformationChangeSchema = z.object({
  addEntities: z.array(AddEntitySchema).exactOptional(),
  updateEntities: z.array(UpdateEntitySchema).exactOptional(),
  deleteEntities: z.array(DeleteEntitySchema).exactOptional(),
  ibAccountId: z.string().exactOptional(),
})

export type InformationChange = z.infer<typeof InformationChangeSchema>

export const PrimaryContributorTypeSchema = z.object({
  firstName: z.string().exactOptional(),
  middleInitial: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  suffix: z.enum(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V']).exactOptional(),
  employer: z.string().exactOptional(),
  occupation: z.string().exactOptional(),
  address: AddressSchema.exactOptional(),
  sourceOfFunds: z.string().exactOptional(),
})

export type PrimaryContributorType = z.infer<typeof PrimaryContributorTypeSchema>

export const AdministratorTypeSchema = z.object({
  firstName: z.string().exactOptional(),
  middleInitial: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  suffix: z.enum(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V']).exactOptional(),
  address: AddressSchema.exactOptional(),
})

export type AdministratorType = z.infer<typeof AdministratorTypeSchema>

export const AdministratorContactPersonTypeSchema = z.object({
  firstName: z.string().exactOptional(),
  middleInitial: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  suffix: z.enum(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V']).exactOptional(),
  phoneNumber: z.string().exactOptional(),
})

export type AdministratorContactPersonType = z.infer<typeof AdministratorContactPersonTypeSchema>

export const AccountSupportTypeSchema = z.object({
  businessDescription: z.string().exactOptional(),
  primaryContributor: PrimaryContributorTypeSchema.exactOptional(),
  administrator: AdministratorTypeSchema.exactOptional(),
  administratorContactPerson: AdministratorContactPersonTypeSchema.exactOptional(),
  ownersResideUS: z.boolean().exactOptional(),
  solicitOwnersResideUS: z.boolean().exactOptional(),
  acceptOwnersResideUS: z.boolean().exactOptional(),
  type: z
    .enum([
      'FINANCIALINSTITUTION',
      'PROPRIETARYTRADING',
      'FAMILYINVVEHICLE',
      'OPERATINGBUSINESS',
      'BROKERDEALER',
      'LICENSEDADVISOR',
    ])
    .exactOptional(),
})

export type AccountSupportType = z.infer<typeof AccountSupportTypeSchema>

export const AccreditedInvestorInformationSchema = z.object({
  q1: z.boolean().exactOptional(),
  q2: z.boolean().exactOptional(),
  q3: z.boolean().exactOptional(),
  q4: z.boolean().exactOptional(),
  q5: z.boolean().exactOptional(),
})

export type AccreditedInvestorInformation = z.infer<typeof AccreditedInvestorInformationSchema>

export const ManagingOwnerSchema = z.object({
  externalId: z.string().exactOptional(),
  is25PercentOwner: z.boolean().exactOptional(),
})

export type ManagingOwner = z.infer<typeof ManagingOwnerSchema>

export const RegulatedMembershipSchema = z.object({
  organizationCode: z.string().exactOptional(),
  membershipId: z.string().exactOptional(),
})

export type RegulatedMembership = z.infer<typeof RegulatedMembershipSchema>

export const FormW8BENESchema = z.object({
  substantialUsOwnerExternalIds: z.array(z.string()).exactOptional(),
  name: z.string().exactOptional(),
  countryOfOrganization: z.string().exactOptional(),
  disregardedEntityName: z.string().exactOptional(),
  entityType: z
    .enum([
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
    ])
    .exactOptional(),
  fatcaStatus: z
    .enum([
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
    ])
    .exactOptional(),
  usTin: z.string().exactOptional(),
  giin: z.string().exactOptional(),
  foreignTin: z.string().exactOptional(),
  tinOrExplanationRequired: z.boolean().exactOptional(),
  explanation: z
    .enum(['US_TIN', 'TIN_NOT_DISCLOSED', 'TIN_NOT_REQUIRED', 'TIN_NOT_ISSUED'])
    .exactOptional(),
  referenceNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  submitDate: z.string().exactOptional(),
  box11Status: z
    .enum([
      'LIMITED_BRANCH',
      'US_BRANCH',
      'PARTICIPATING_FFI',
      'REPORTING_MODEL_1_FFI',
      'REPORTING_MODEL_2_FFI',
    ])
    .exactOptional(),
  part314A: z.boolean().exactOptional(),
  part314ACountry: z.string().exactOptional(),
  part314B: z
    .enum([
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
    ])
    .exactOptional(),
  part314C: z.boolean().exactOptional(),
  part416: z.string().exactOptional(),
  part417I: z.boolean().exactOptional(),
  part417Ii: z.boolean().exactOptional(),
  part518: z.boolean().exactOptional(),
  part619: z.boolean().exactOptional(),
  part720: z.string().exactOptional(),
  part721: z.boolean().exactOptional(),
  part822: z.boolean().exactOptional(),
  part923: z.boolean().exactOptional(),
  part1024A: z.boolean().exactOptional(),
  part1024B: z.boolean().exactOptional(),
  part1024C: z.boolean().exactOptional(),
  part1024D: z.boolean().exactOptional(),
  part1125A: z.boolean().exactOptional(),
  part1125B: z.boolean().exactOptional(),
  part1125C: z.boolean().exactOptional(),
  part1226: z.boolean().exactOptional(),
  part1226Desc1: z.string().exactOptional(),
  part1226Desc2: z.string().exactOptional(),
  part1226Desc3: z
    .enum([
      'CollectiveInvestmentVehicle',
      'ExemptBeneficialOwner-RetirementPlan',
      'FinancialInstitutionwithlocalClientBase',
      'InvestmentAdvisorsandManagers',
      'LocalBank',
      'SponsoredCloselyHeldInvestmentVehicle',
      'SponsoredInvestmentEntity',
      'TrusteeDocumentedTrust',
    ])
    .exactOptional(),
  part1226Desc4: z.string().exactOptional(),
  part1327: z.boolean().exactOptional(),
  part1428A: z.boolean().exactOptional(),
  part1428B: z.boolean().exactOptional(),
  part1529A: z.boolean().exactOptional(),
  part1529B: z.boolean().exactOptional(),
  part1529C: z.boolean().exactOptional(),
  part1529D: z.boolean().exactOptional(),
  part1529E: z.boolean().exactOptional(),
  part1529F: z.boolean().exactOptional(),
  part1630: z.boolean().exactOptional(),
  part1731: z.boolean().exactOptional(),
  part1832: z.boolean().exactOptional(),
  part1933: z.boolean().exactOptional(),
  part2034: z.boolean().exactOptional(),
  part2135: z.boolean().exactOptional(),
  part2135Date: z.string().exactOptional(),
  part2236: z.boolean().exactOptional(),
  part2337A: z.boolean().exactOptional(),
  part2337ADesc: z.string().exactOptional(),
  part2337B: z.boolean().exactOptional(),
  part2337BDesc1: z.string().exactOptional(),
  part2337BDesc2: z.string().exactOptional(),
  part2438: z.boolean().exactOptional(),
  part2539: z.boolean().exactOptional(),
  part2640A: z.boolean().exactOptional(),
  part2640B: z.boolean().exactOptional(),
  part2640C: z.boolean().exactOptional(),
  part2741: z.boolean().exactOptional(),
  part2842: z.string().exactOptional(),
  part2843: z.boolean().exactOptional(),
  cert: z.boolean().exactOptional(),
  signatureType: z.enum(['Electronic', 'Physical']).exactOptional(),
  blankForm: z.boolean().exactOptional(),
  taxFormFile: z.string().exactOptional(),
  proprietaryFormNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  electronicFormat: z.boolean().exactOptional(),
})

export type FormW8BENE = z.infer<typeof FormW8BENESchema>

export const FormW8IMYSchema = z.object({
  name: z.string().exactOptional(),
  countryOfIncorporation: z.string().exactOptional(),
  disregardedEntityName: z.string().exactOptional(),
  entityType: z
    .enum([
      'QUALIFIED_INTERMEDIARY',
      'NONQUALIFIED_INTERMEDIARY',
      'TERRITORY_FINANCIAL',
      'US_BRANCH',
      'WITHHOLDING_FOREIGN_PARTNERSHIP',
      'WITHHOLDING_FOREIGN_TRUST',
      'NONWITHHOLDING_FOREIGN_PARTNERSHIP',
      'NONWITHHOLDING_FOREIGN_SIMPLE_TRUST',
      'NONWITHHOLDING_FOREIGN_GRANTOR_TRUST',
    ])
    .exactOptional(),
  fatcaStatus: z
    .enum([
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
    ])
    .exactOptional(),
  usTin: z.string().exactOptional(),
  usTinType: z.enum(['QI-EIN', 'WP-EIN', 'WT-EIN', 'EIN', 'SSN', 'ITIN']).exactOptional(),
  giin: z.string().exactOptional(),
  referenceNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  box11Status: z
    .enum([
      'LIMITED_BRANCH',
      'US_BRANCH',
      'PARTICIPATING_FFI',
      'REPORTING_MODEL_1_FFI',
      'REPORTING_MODEL_2_FFI',
    ])
    .exactOptional(),
  part314A: z.boolean().exactOptional(),
  part314B: z.boolean().exactOptional(),
  part314C: z.boolean().exactOptional(),
  part314CDesc: z.string().exactOptional(),
  part314D: z.boolean().exactOptional(),
  part314DDesc: z.string().exactOptional(),
  part314E: z.boolean().exactOptional(),
  part314EDesc: z.string().exactOptional(),
  part314EI: z.boolean().exactOptional(),
  part314EIi: z.boolean().exactOptional(),
  part415A: z.boolean().exactOptional(),
  part415B: z.boolean().exactOptional(),
  part415C: z.boolean().exactOptional(),
  part415D: z.boolean().exactOptional(),
  part516A: z.boolean().exactOptional(),
  part516B: z.boolean().exactOptional(),
  part516C: z.boolean().exactOptional(),
  part617A: z.boolean().exactOptional(),
  part617B: z.boolean().exactOptional(),
  part617C: z.boolean().exactOptional(),
  part718: z.boolean().exactOptional(),
  part819: z.boolean().exactOptional(),
  part920: z.boolean().exactOptional(),
  part1021: z.string().exactOptional(),
  part1021A: z.string().exactOptional(),
  part1021B: z.boolean().exactOptional(),
  part1021C: z.boolean().exactOptional(),
  part1122A: z.boolean().exactOptional(),
  part1122B: z.boolean().exactOptional(),
  part1122C: z.boolean().exactOptional(),
  part1223: z.boolean().exactOptional(),
  part1324: z.boolean().exactOptional(),
  part1425A: z.string().exactOptional(),
  part1425B: z.boolean().exactOptional(),
  part1526: z.boolean().exactOptional(),
  part1627A: z.boolean().exactOptional(),
  part1627B: z.boolean().exactOptional(),
  part1627C: z.boolean().exactOptional(),
  part1728: z.boolean().exactOptional(),
  part1829: z.boolean().exactOptional(),
  part1829Desc1: z.string().exactOptional(),
  part1829Desc2: z.string().exactOptional(),
  part1829Desc3: z.string().exactOptional(),
  part1930A: z.boolean().exactOptional(),
  part1930B: z.boolean().exactOptional(),
  part1930C: z.boolean().exactOptional(),
  part1930D: z.boolean().exactOptional(),
  part1930E: z.boolean().exactOptional(),
  part1930F: z.boolean().exactOptional(),
  part2031: z.boolean().exactOptional(),
  part2132: z.boolean().exactOptional(),
  part2132Desc: z.string().exactOptional(),
  part2233: z.boolean().exactOptional(),
  part2233Desc: z.string().exactOptional(),
  part2334A: z.boolean().exactOptional(),
  part2334ADesc: z.string().exactOptional(),
  part2334B: z.boolean().exactOptional(),
  part2334BDesc: z.string().exactOptional(),
  part2435: z.boolean().exactOptional(),
  part2536: z.boolean().exactOptional(),
  part2637: z.boolean().exactOptional(),
  part2738: z.string().exactOptional(),
  part2739: z.boolean().exactOptional(),
  cert: z.boolean().exactOptional(),
})

export type FormW8IMY = z.infer<typeof FormW8IMYSchema>

export const WithholdingStatementTypeSchema = z.object({
  accountId: z.string().exactOptional(),
  fatcaCompliantType: z
    .enum(['FATCA_COMPLIANT', 'NON_CONSENTING_US_ACCOUNT', 'NON_COOPERATIVE_ACCOUNT'])
    .exactOptional(),
  usBackupWithholding: z.boolean().exactOptional(),
  treatyCountry: z.string().exactOptional(),
  corporation: z.boolean().exactOptional(),
  flowThrough: z.boolean().exactOptional(),
  effectiveDate: z.iso.date().exactOptional(),
  dividendRate: z.float32().exactOptional(),
  interestRate: z.float32().exactOptional(),
  usOtherRate: z.float32().exactOptional(),
  eciRate: z.float32().exactOptional(),
})

export type WithholdingStatementType = z.infer<typeof WithholdingStatementTypeSchema>

export const OrganizationApplicantSchema = z.object({
  identifications: z.array(OrganizationIdentificationSchema).exactOptional(),
  accountSupport: AccountSupportTypeSchema.exactOptional(),
  financialInformation: z.array(FinancialInformationSchema).exactOptional(),
  accreditedInvestorInformation: AccreditedInvestorInformationSchema.exactOptional(),
  regulatoryInformation: z.array(RegulatoryInformationSchema).exactOptional(),
  managingOwner: ManagingOwnerSchema.exactOptional(),
  associatedEntities: AssociatedEntitiesSchema.exactOptional(),
  regulatedMemberships: z.array(RegulatedMembershipSchema).exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  w8BenE: FormW8BENESchema.exactOptional(),
  w8IMY: FormW8IMYSchema.exactOptional(),
  withholdingStatement: WithholdingStatementTypeSchema.exactOptional(),
  typeOfTrading: z.enum(['FIRM', 'CUSTOMER']).exactOptional(),
  type: z.enum(['LLC', 'CORPORATION', 'PARTNERSHIP', 'UNINCORPORATED BUSINESS']).exactOptional(),
  orgUsSubsidiary: z.boolean().exactOptional(),
  qualifiedIntermediary: z.boolean().exactOptional(),
  assumedPrimaryReporting: z.boolean().exactOptional(),
  acceptedPrimaryWithholding: z.boolean().exactOptional(),
  usTaxPurposeType: z.enum(['C', 'P', 'E']).exactOptional(),
  propAccount: z
    .boolean()
    .meta({ description: 'Indicates if an org is a PAB (Prop Account) account or not.' })
    .exactOptional(),
  lei: z.string().exactOptional(),
  noLeiConfirmation: z.boolean().exactOptional(),
})

export type OrganizationApplicant = z.infer<typeof OrganizationApplicantSchema>

export const IndividualTaxInformationSchema = z.object({
  w9: FormW9Schema.exactOptional(),
  w8Ben: FormW8BENSchema.exactOptional(),
  crs: FormCRSSchema.exactOptional(),
  w8BenE: FormW8BENESchema.exactOptional(),
})

export type IndividualTaxInformation = z.infer<typeof IndividualTaxInformationSchema>

export const IndividualApplicantSchema = z.object({
  accountHolderDetails: z.array(AssociatedIndividualSchema).exactOptional(),
  associatedIndividual: AssociatedIndividualSchema.exactOptional(),
  financialInformation: z.array(FinancialInformationSchema).exactOptional(),
  regulatoryInformation: z.array(RegulatoryInformationSchema).exactOptional(),
  regulatedMemberships: z.array(RegulatedMembershipSchema).exactOptional(),
  accreditedInvestorInformation: AccreditedInvestorInformationSchema.exactOptional(),
  taxInformation: IndividualTaxInformationSchema.exactOptional(),
  withholdingStatement: WithholdingStatementTypeSchema.exactOptional(),
})

export type IndividualApplicant = z.infer<typeof IndividualApplicantSchema>

export const JointApplicantSchema = z.object({
  firstHolderDetails: z.array(AssociatedIndividualSchema).exactOptional(),
  secondHolderDetails: z.array(AssociatedIndividualSchema).exactOptional(),
  financialInformation: z.array(FinancialInformationSchema).exactOptional(),
  regulatoryInformation: z.array(RegulatoryInformationSchema).exactOptional(),
  regulatedMemberships: z.array(RegulatedMembershipSchema).exactOptional(),
  accreditedInvestorInformation: AccreditedInvestorInformationSchema.exactOptional(),
  taxInformation: IndividualTaxInformationSchema.exactOptional(),
  withholdingStatement: WithholdingStatementTypeSchema.exactOptional(),
  type: z
    .enum(['community', 'joint_tenants', 'tenants_common', 'tbe', 'au_joint_account'])
    .exactOptional(),
})

export type JointApplicant = z.infer<typeof JointApplicantSchema>

export const TrusteeIndividualSchema = z.object({
  name: IndividualNameSchema.exactOptional(),
  nativeName: IndividualNameSchema.exactOptional(),
  birthName: IndividualNameSchema.exactOptional(),
  motherMaidenName: IndividualNameSchema.exactOptional(),
  dateOfBirth: z
    .string()
    .meta({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      examples: ['1990-08-14'],
    })
    .exactOptional(),
  countryOfBirth: z.string().exactOptional(),
  cityOfBirth: z.string().exactOptional(),
  gender: z.enum(['M', 'F', 'Male', 'Female']).exactOptional(),
  maritalStatus: z.enum(['S', 'M', 'W', 'D', 'C']).exactOptional(),
  numDependents: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  residenceAddress: ResidenceAddressSchema.exactOptional(),
  mailingAddress: AddressSchema.exactOptional(),
  phones: z.array(PhoneInfoSchema).exactOptional(),
  email: z.string().exactOptional(),
  identification: IdentificationSchema.exactOptional(),
  employmentType: z.string().exactOptional(),
  employmentDetails: EmploymentDetailsSchema.exactOptional(),
  employeeTitle: z.string().exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  w9: FormW9Schema.exactOptional(),
  w8Ben: FormW8BENSchema.exactOptional(),
  crs: FormCRSSchema.exactOptional(),
  prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  sameMailAddress: z.boolean().exactOptional(),
  authorizedToSignOnBehalfOfOwner: z.boolean().exactOptional(),
  authorizedTrader: z.boolean().exactOptional(),
  usTaxResident: z.boolean().exactOptional(),
  translated: z.boolean().exactOptional(),
  primaryTrustee: z.boolean().exactOptional(),
  nfaRegistered: z.boolean().exactOptional(),
  nfaRegistrationNumber: z.string().exactOptional(),
})

export type TrusteeIndividual = z.infer<typeof TrusteeIndividualSchema>

export const TrusteeEntityTypeSchema = z.object({
  legalEntity: LegalEntitySchema.exactOptional(),
  employees: z.array(IndividualSchema).exactOptional(),
})

export type TrusteeEntityType = z.infer<typeof TrusteeEntityTypeSchema>

export const TrusteesTypeSchema = z.object({
  individuals: z.array(TrusteeIndividualSchema).exactOptional(),
  entities: z.array(TrusteeEntityTypeSchema).exactOptional(),
})

export type TrusteesType = z.infer<typeof TrusteesTypeSchema>

export const AssociationTypeEntitiesSchema = z.object({
  individual: z.array(AssociatedIndividualSchema).exactOptional(),
  legalEntity: z.array(LegalEntitySchema).exactOptional(),
})

export type AssociationTypeEntities = z.infer<typeof AssociationTypeEntitiesSchema>

export const TrustApplicantSchema = z.object({
  identification: z.array(TrustIdentificationSchema).exactOptional(),
  financialInformation: z.array(FinancialInformationSchema).exactOptional(),
  regulatoryInformation: z.array(RegulatoryInformationSchema).exactOptional(),
  regulatedMemberships: z.array(RegulatedMembershipSchema).exactOptional(),
  accreditedInvestorInformation: AccreditedInvestorInformationSchema.exactOptional(),
  trustees: TrusteesTypeSchema.exactOptional(),
  beneficiaries: AssociationTypeEntitiesSchema.exactOptional(),
  grantors: AssociationTypeEntitiesSchema.exactOptional(),
  taxResidencies: z.array(TaxResidencySchema).exactOptional(),
  w8BenE: FormW8BENESchema.exactOptional(),
  w8IMY: FormW8IMYSchema.exactOptional(),
  withholdingStatement: WithholdingStatementTypeSchema.exactOptional(),
  thirdPartyManagement: z.boolean().exactOptional(),
  trustType: z
    .enum(['COMPLEX_TRUST', 'SINGLE_TRUST', 'GRANTOR_TRUST', 'US_TAXABLE_TRUST'])
    .exactOptional(),
})

export type TrustApplicant = z.infer<typeof TrustApplicantSchema>

export const CustomerSchema = z.object({
  organization: OrganizationApplicantSchema.exactOptional(),
  accountHolder: IndividualApplicantSchema.exactOptional(),
  jointHolders: JointApplicantSchema.exactOptional(),
  trust: TrustApplicantSchema.exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  transferUsMicroCapStock: z.boolean().exactOptional(),
  type: z.enum(['INDIVIDUAL', 'JOINT', 'TRUST', 'UGMA', 'UTMA', 'ORG', 'IRA']).exactOptional(),
  prefix: z.string().exactOptional(),
  userName: z.string().exactOptional(),
  userNameAlias: z.string().exactOptional(),
  userNameSource: z.string().exactOptional(),
  email: z.string().exactOptional(),
  mdStatusNonPro: z.boolean().exactOptional(),
  preferredPrimaryLanguage: z.string().exactOptional(),
  preferredSecondaryLanguage: z.string().exactOptional(),
  legalResidenceCountry: z.string().exactOptional(),
  taxTreatyCountry: z.string().exactOptional(),
  meetAmlStandard: z.string().exactOptional(),
  meetsAmlStandard: z.string().exactOptional(),
  directTradingAccess: z.boolean().exactOptional(),
  originCountry: z.string().exactOptional(),
  terminationAge: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  governingState: z.string().exactOptional(),
  optForDebitCard: z.boolean().exactOptional(),
  roboFaClient: z.boolean().exactOptional(),
  independentAccount: z.boolean().exactOptional(),
  paperAccount: z.boolean().exactOptional(),
})

export type Customer = z.infer<typeof CustomerSchema>

export const UserPrivilegeSchema = z.object({
  externalAccountId: z.string().exactOptional(),
  privilege: z.enum(['OWNER', 'TRADER', 'CUSTOM', 'NONE']).exactOptional(),
})

export type UserPrivilege = z.infer<typeof UserPrivilegeSchema>

export const UserSchema = z.object({
  userPrivileges: z.array(UserPrivilegeSchema).exactOptional(),
  mdServices: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  id: z.string().exactOptional(),
  externalUserId: z.string().exactOptional(),
  externalIndividualId: z.string().exactOptional(),
  encryptedPassword: z.string().exactOptional(),
  encryptedKeyName: z.string().exactOptional(),
  prefix: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const AddAdditionalAccountSchema = z.object({
  customer: CustomerSchema.exactOptional(),
  account: AccountSchema.exactOptional(),
  documents: z.array(DocumentSchema).exactOptional(),
  users: z.array(UserSchema).exactOptional(),
  accountId: z.string().exactOptional(),
})

export type AddAdditionalAccount = z.infer<typeof AddAdditionalAccountSchema>

export const AllocateVANSchema = z.object({
  accountId: z.string().exactOptional(),
  currency: z
    .enum([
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
    ])
    .exactOptional(),
  countryCode: z.string().exactOptional(),
})

export type AllocateVAN = z.infer<typeof AllocateVANSchema>

export const CreateUserSchema = z.object({
  accountId: z.string().exactOptional(),
  prefix: z.string().exactOptional(),
  userName: z.string().exactOptional(),
  id: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  authorizedTrader: z.boolean().exactOptional(),
})

export type CreateUser = z.infer<typeof CreateUserSchema>

export const UpdateTaxFormSchema = z.object({
  localTaxForms: z.array(LocalTaxFormSchema).exactOptional(),
  w8Ben: FormW8BENSchema.exactOptional(),
  w8BenE: FormW8BENESchema.exactOptional(),
  w9: FormW9Schema.exactOptional(),
  translation: z.boolean().exactOptional(),
  inputLanguage: z
    .enum(['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'])
    .exactOptional(),
  accountId: z.string().exactOptional(),
  documents: z.array(DocumentSchema).exactOptional(),
  entityId: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
})

export type UpdateTaxForm = z.infer<typeof UpdateTaxFormSchema>

export const AnswerDetailSchema = z.object({
  name: z.string().exactOptional(),
  detail: z.string().exactOptional(),
})

export type AnswerDetail = z.infer<typeof AnswerDetailSchema>

export const AnswerSchema = z.object({
  answerDetail: z.array(AnswerDetailSchema).exactOptional(),
  detail: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  questionId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Answer = z.infer<typeof AnswerSchema>

export const QuestionnaireSchema = z.object({
  answers: z.array(AnswerSchema).exactOptional(),
  formNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Questionnaire = z.infer<typeof QuestionnaireSchema>

export const QuestionnairesWithAccountSchema = z.object({
  questionnaire: z.array(QuestionnaireSchema).exactOptional(),
  accountId: z.string().exactOptional(),
})

export type QuestionnairesWithAccount = z.infer<typeof QuestionnairesWithAccountSchema>

export const DetailsSchema = z.object({
  question: z.string().exactOptional(),
  answer: z.string().exactOptional(),
})

export type Details = z.infer<typeof DetailsSchema>

export const SecurityQuestionsSchema = z.object({
  details: z.array(DetailsSchema).exactOptional(),
  referenceUserName: z.string().exactOptional(),
  inputLanguage: z
    .enum(['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'])
    .exactOptional(),
})

export type SecurityQuestions = z.infer<typeof SecurityQuestionsSchema>

export const ApplyFeeTemplateSchema = z.object({
  accountId: z.string().exactOptional(),
  templateName: z.string().exactOptional(),
})

export type ApplyFeeTemplate = z.infer<typeof ApplyFeeTemplateSchema>

export const ServiceSchema = z.object({
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  action: z.enum(['ADD', 'REMOVE']).exactOptional(),
})

export type Service = z.infer<typeof ServiceSchema>

export const ManageMarketDataSubscriptionsSchema = z.object({
  service: z.array(ServiceSchema).exactOptional(),
  referenceUserName: z.string().exactOptional(),
})

export type ManageMarketDataSubscriptions = z.infer<typeof ManageMarketDataSubscriptionsSchema>

export const TaskSchema = z.object({
  formNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.boolean().exactOptional(),
})

export type Task = z.infer<typeof TaskSchema>

export const QuizQuestionnairesSchema = z.object({
  questionnaire: z.array(QuestionnaireSchema).exactOptional(),
  accountId: z.string().exactOptional(),
  task: z.array(TaskSchema).exactOptional(),
})

export type QuizQuestionnaires = z.infer<typeof QuizQuestionnairesSchema>

export const AccountManagementRequestsSchema = z.object({
  updateExternalId: UpdateExternalIdSchema.exactOptional(),
  updatePropertyProfile: UpdatePropertyProfileSchema.exactOptional(),
  updateAccountAlias: UpdateAccountAliasSchema.exactOptional(),
  changeBaseCurrency: ChangeBaseCurrencySchema.exactOptional(),
  abandonAccount: AbandonAccountSchema.exactOptional(),
  addNewUser: AddNewUserSchema.exactOptional(),
  addLevFxCapability: AddLEVFXCapabilitySchema.exactOptional(),
  addMiFirData: AddMiFIRDataSchema.exactOptional(),
  addTradingPermissions: AddTradingPermissionsSchema.exactOptional(),
  removeTradingPermissions: RemoveTradingPermissionsSchema.exactOptional(),
  changeMarginType: ChangeMarginTypeSchema.exactOptional(),
  addCLPCapability: AddCLPCapabilitySchema.exactOptional(),
  changeFinancialInformation: ChangeFinancialInformationSchema.exactOptional(),
  resetAbandonedAccount: ResetAbandonedAccountSchema.exactOptional(),
  updateCredentials: z.array(UpdateCredentialsSchema).exactOptional(),
  updateAccountRepresentatives: UpdateAccountRepresentativesSchema.exactOptional(),
  completeLoginMessage: CompleteLoginMessageSchema.exactOptional(),
  reopenAccount: ReopenAccountSchema.exactOptional(),
  enrollInSyep: EnrollInSYEPSchema.exactOptional(),
  leaveSyep: LeaveSYEPSchema.exactOptional(),
  enrollInDrip: EnrollInDRIPSchema.exactOptional(),
  leaveDrip: LeaveDRIPSchema.exactOptional(),
  updateW8Ben: UpdateW8BENSchema.exactOptional(),
  enableAccountInBrokerage: EnableAccountInBrokerageSchema.exactOptional(),
  disableAccountInBrokerage: DisableAccountInBrokerageSchema.exactOptional(),
  linkDuplicateAccount: LinkDuplicateAccountSchema.exactOptional(),
  duplicateAccount: DuplicateAccountSchema.exactOptional(),
  documentSubmission: DocumentSubmissionSchema.exactOptional(),
  processDocuments: ProcessDocumentsSchema.exactOptional(),
  updateBcan: UpdateBCANSchema.exactOptional(),
  prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireSchema.exactOptional(),
  updateWithholdingStatement: UpdateWithholdingStatementSchema.exactOptional(),
  accreditedInvestor: AccreditedInvestorSchema.exactOptional(),
  changeAccountHolderDetail: ChangeAccountHolderDetailSchema.exactOptional(),
  updateUserAccessRights: UpdateUserAccessRightsSchema.exactOptional(),
  informationChange: InformationChangeSchema.exactOptional(),
  addAdditionalAccount: AddAdditionalAccountSchema.exactOptional(),
  accountConfiguration: AccountConfigurationSchema.exactOptional(),
  allocateVan: AllocateVANSchema.exactOptional(),
  createUser: CreateUserSchema.exactOptional(),
  updateTaxForm: UpdateTaxFormSchema.exactOptional(),
  questionnaires: QuestionnairesWithAccountSchema.exactOptional(),
  securityQuestions: SecurityQuestionsSchema.exactOptional(),
  applyFeeTemplate: ApplyFeeTemplateSchema.exactOptional(),
  accountClose: AccountCloseSchema.exactOptional(),
  manageMarketDataSubscriptions: z.array(ManageMarketDataSubscriptionsSchema).exactOptional(),
  quizQuestionnaires: QuizQuestionnairesSchema.exactOptional(),
})

export type AccountManagementRequests = z.infer<typeof AccountManagementRequestsSchema>

export const AccountManagementRequestsPayloadSchema = z.object({
  accountManagementRequests: AccountManagementRequestsSchema.exactOptional(),
})

export type AccountManagementRequestsPayload = z.infer<
  typeof AccountManagementRequestsPayloadSchema
>

export const AccountRestrictionsResponseSchema = z
  .object({
    status: z.string().meta({ description: 'Always `ok` on success.', examples: ['ok'] }),
    accountId: z.string().meta({ description: 'Echoed from the request.', examples: ['U1000000'] }),
    restrictionIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Restriction IDs for the account. Empty array when none.' }),
      )
      .meta({ description: 'Restriction IDs for the account. Empty array when none.' }),
  })
  .meta({ description: 'Response body for GET /external/restridsforacct' })

export type AccountRestrictionsResponse = z.infer<typeof AccountRestrictionsResponseSchema>

export const AccountStatusResponseSchema = z.object({
  dateOpened: z.iso.datetime({ offset: true }).exactOptional(),
  dateStarted: z.iso.datetime({ offset: true }).exactOptional(),
  dateClosed: z.iso.datetime({ offset: true }).exactOptional(),
  accountId: z.string().exactOptional(),
  status: z.string().exactOptional(),
  description: z.string().exactOptional(),
  masterAccountId: z.string().exactOptional(),
  adminAccountId: z.string().exactOptional(),
  state: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type AccountStatusResponse = z.infer<typeof AccountStatusResponseSchema>

export const AccountStatusBulkResponseSchema = z.object({
  accounts: z.array(AccountStatusResponseSchema).exactOptional(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AccountStatusBulkResponse = z.infer<typeof AccountStatusBulkResponseSchema>

export const AccountStatusRequestSchema = z.object({
  startDate: z.iso.date(),
  endDate: z.iso.date(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .exactOptional(),
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .exactOptional(),
  status: z
    .enum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'])
    .exactOptional(),
})

export type AccountStatusRequest = z.infer<typeof AccountStatusRequestSchema>

export const AchInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    bankInstructionCode: z
      .enum(['CAACH', 'USACH'])
      .meta({ description: 'Code identifying the type of bank instruction.', examples: ['USACH'] }),
    achType: z
      .enum(['DEBIT', 'CREDIT', 'DEBIT_CREDIT'])
      .meta({
        description: 'ACH authorization type (DEBIT, CREDIT, or DEBIT_CREDIT).',
        examples: ['DEBIT_CREDIT'],
      }),
    bankInstructionName: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'Name identifying the saved bank instruction / destination.',
        examples: ['TestInstr'],
      }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U223454'],
      }),
    clientAccountInfo: z
      .looseObject({
        bankRoutingNumber: z
          .string()
          .min(1)
          .max(24)
          .meta({ description: 'Bank routing number.', examples: ['202012983'] }),
        bankAccountNumber: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: 'Bank account number.', examples: ['101267576983'] }),
        bankName: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'Name of the bank.', examples: ['JPM Chase'] }),
        bankAccountTypeCode: z
          .union([z.literal('0'), z.literal('1'), z.literal('2')])
          .meta({
            description:
              'Type of bank account: 1 = Checking, 2 = Savings. If unspecified, defaults to Checking.',
            examples: [1],
          }),
      })
      .refine((val) => Object.keys(val).length >= 4)
      .refine((val) => Object.keys(val).length <= 4)
      .meta({ description: 'External bank account details for the ACH instruction.' }),
  })
  .refine((val) => Object.keys(val).length >= 7)
  .refine((val) => Object.keys(val).length <= 7)
  .meta({
    description:
      'Request to create an ACH bank instruction linking an external US or Canada bank account.',
  })

export type AchInstruction = z.infer<typeof AchInstructionSchema>

export const AmRequestStatusResponseSchema = z.object({
  requestId: z.string().exactOptional(),
  requestType: z.string().exactOptional(),
  status: z.string().exactOptional(),
  message: z.string().exactOptional(),
  acctId: z.string().exactOptional(),
})

export type AmRequestStatusResponse = z.infer<typeof AmRequestStatusResponseSchema>

export const AnswerResponseSchema = z.object({
  answerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  answer: z.string().exactOptional(),
  dependentQuestionId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dependentAnswerId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  multiAnswerDetail: z.array(z.string()).exactOptional(),
})

export type AnswerResponse = z.infer<typeof AnswerResponseSchema>

export const QuestionnairesSchema = z.object({
  questionnaire: z.array(QuestionnaireSchema).exactOptional(),
})

export type Questionnaires = z.infer<typeof QuestionnairesSchema>

export const ApplicationSchema = z.object({
  customer: CustomerSchema.exactOptional(),
  accounts: z.array(AccountSchema).exactOptional(),
  users: z.array(UserSchema).exactOptional(),
  documents: z.array(DocumentSchema).exactOptional(),
  additionalAccounts: z.array(AddAdditionalAccountSchema).exactOptional(),
  masterAccountId: z.string().exactOptional(),
  id: z.string().exactOptional(),
  inputLanguage: z
    .enum(['en', 'zh-Hans', 'ja', 'ru', 'fr', 'pt', 'es', 'it', 'ar-AE', 'de', 'he-IL', 'hu'])
    .exactOptional(),
  translation: z.boolean().exactOptional(),
  paperAccount: z.boolean().exactOptional(),
  questionnaires: QuestionnairesSchema.exactOptional(),
})

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationPayloadSchema = z.object({ application: ApplicationSchema.exactOptional() })

export type ApplicationPayload = z.infer<typeof ApplicationPayloadSchema>

export const ArrayNodeSchema = z.object({})

export type ArrayNode = z.infer<typeof ArrayNodeSchema>

export const OpenBankingInstructionResultDetailsSchema = z.object({
  bankInstructionName: z
    .string()
    .meta({ examples: ['Starling(1111)'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ examples: ['DEBIT'] })
    .exactOptional(),
  currency: z
    .string()
    .meta({ examples: ['EUR'] })
    .exactOptional(),
  bankRoutingNumber: z
    .string()
    .meta({ examples: ['MONGBFDFXXX'] })
    .exactOptional(),
  bankAccountNumber: z
    .string()
    .meta({ examples: ['*****1111'] })
    .exactOptional(),
  serviceProvider: z
    .literal('PLAID')
    .meta({ examples: ['PLAID'] })
    .exactOptional(),
  providerResponse: z
    .object({
      hostedlinkUrl: z
        .string()
        .meta({ examples: ['https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss'] })
        .exactOptional(),
      linkToken: z
        .string()
        .meta({ examples: ['link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff'] })
        .exactOptional(),
    })
    .meta({
      description:
        'Provider-specific data. For PLAID, populated with hostedlinkUrl/linkToken only while account linkage is pending; absent once the account is linked.',
    })
    .exactOptional(),
})

export type OpenBankingInstructionResultDetails = z.infer<
  typeof OpenBankingInstructionResultDetailsSchema
>

export const WithdrawalInstructionResultDetailsSchema = z.object({
  bankInstructionName: z
    .string()
    .meta({ examples: ['Starling - LVP'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ examples: ['CREDIT'] })
    .exactOptional(),
  currency: z
    .string()
    .meta({ examples: ['GBP'] })
    .exactOptional(),
  bankRoutingNumber: z
    .string()
    .meta({ examples: ['MONZGB2LXXX'] })
    .exactOptional(),
  bankAccountNumber: z
    .string()
    .meta({ examples: ['*****1111'] })
    .exactOptional(),
})

export type WithdrawalInstructionResultDetails = z.infer<
  typeof WithdrawalInstructionResultDetailsSchema
>

export const DepositDetailsSchema = z.object({
  amount: z
    .number()
    .meta({ examples: [100] })
    .exactOptional(),
  currency: z
    .string()
    .meta({ examples: ['USD'] })
    .exactOptional(),
  whenAvailable: z.iso.date().exactOptional(),
  openBanking: z
    .object({
      serviceProvider: z
        .literal('PLAID')
        .meta({ examples: ['PLAID'] })
        .exactOptional(),
      providerResponse: z
        .object({
          paymentId: z
            .string()
            .meta({ examples: ['payment-sandbox-3c4c4c1c-9c1a-4d4d-8c1a-9c1a4d4d8c1a'] })
            .exactOptional(),
          hostedlinkUrl: z
            .string()
            .meta({ examples: ['https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss'] })
            .exactOptional(),
          linkToken: z
            .string()
            .meta({ examples: ['link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff'] })
            .exactOptional(),
        })
        .meta({
          description: 'Provider-specific data returned once the Plaid payment has been initiated.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Present only when bankInstructionMethod is OPEN_BANKING.' })
    .exactOptional(),
})

export type DepositDetails = z.infer<typeof DepositDetailsSchema>

export const InstructionResultSchema = z
  .object({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    instructionType: z
      .enum([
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
      ])
      .meta({ description: 'Type of the instruction.', examples: ['INTERNAL_CASH_TRANSFER'] }),
    instructionStatus: z
      .enum(['PENDING', 'PROCESSED', 'REJECTED', 'PENDING_VERIFICATION'])
      .meta({ description: 'Processing state of the instruction.', examples: ['PENDING'] }),
    instructionId: z
      .number()
      .meta({
        description: 'Funds and Banking identifier of the instruction.',
        examples: [45123654],
      }),
    ibReferenceId: z
      .number()
      .meta({
        description: 'Interactive Brokers global identifier of the request.',
        examples: [23456745],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Human-readable note about the result (e.g. polling guidance).',
        examples: ['Please poll for status after 10 minutes'],
      })
      .exactOptional(),
    processedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp at which the instruction was processed.' })
      .exactOptional(),
    details: z
      .union([OpenBankingInstructionResultDetailsSchema, WithdrawalInstructionResultDetailsSchema])
      .meta({
        description:
          'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
      })
      .exactOptional(),
    depositDetails: DepositDetailsSchema.meta({
      description: 'Present only for the DEPOSIT instruction type.',
    }).exactOptional(),
  })
  .meta({ description: 'Result of a submitted instruction.' })

export type InstructionResult = z.infer<typeof InstructionResultSchema>

export const InstructionResponseSchema = z
  .object({
    status: z.number().meta({ description: 'HTTP status code for the request.', examples: [202] }),
    instructionSetId: z
      .number()
      .meta({
        description: 'Identifier of the instruction set grouping the submitted instructions.',
        examples: [-1988905739],
      }),
    instructionResult: InstructionResultSchema.meta({
      description: 'Result of the submitted instruction.',
    }).exactOptional(),
  })
  .meta({ description: 'Response acknowledging a submitted instruction.' })

export type InstructionResponse = z.infer<typeof InstructionResponseSchema>

export const AsynchronousInstructionResponseSchema = InstructionResponseSchema.meta({
  description: 'Response acknowledging an asynchronously processed instruction.',
})

export type AsynchronousInstructionResponse = z.infer<typeof AsynchronousInstructionResponseSchema>

export const AsynchronousInstructionSetResponseSchema = z
  .object({
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'HTTP status code for the request.', examples: [202] }),
    instructionSetId: z
      .number()
      .meta({
        description: 'Identifier of the instruction set grouping the submitted instructions.',
        examples: [-1988905739],
      }),
    instructionResults: z
      .array(
        z.object({
          status: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Processing status.', examples: [202] }),
          instructionSetId: z
            .number()
            .meta({
              description: 'Identifier of the instruction set grouping the submitted instructions.',
              examples: [9094],
            }),
          instructionResult: InstructionResultSchema.meta({
            description: 'Result of the submitted instruction.',
          }),
        }),
      )
      .meta({ description: 'Per-instruction results for the bulk request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response acknowledging an asynchronously processed set of instructions.' })

export type AsynchronousInstructionSetResponse = z.infer<
  typeof AsynchronousInstructionSetResponseSchema
>

export const Au10TixDetailResponseSchema = z.object({
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
  expiryDate: z.iso.datetime({ offset: true }).exactOptional(),
  error: ErrorResponseSchema.exactOptional(),
  hasError: z.boolean().exactOptional(),
  errorDescription: z.string().exactOptional(),
  url: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  entityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z.string().exactOptional(),
})

export type Au10TixDetailResponse = z.infer<typeof Au10TixDetailResponseSchema>

export const AvailableStatementDatesDataSchema = z.object({
  dataType: z
    .string()
    .meta({ examples: ['String'] })
    .exactOptional(),
  value: z
    .object({
      daily: z
        .object({
          startDate: z.string().meta({ description: 'daily report start date' }).exactOptional(),
          endDate: z.string().meta({ description: 'daily report end date' }).exactOptional(),
        })
        .exactOptional(),
      monthly: z
        .array(z.string())
        .meta({ description: 'monthly available reports' })
        .exactOptional(),
      annual: z.array(z.string()).meta({ description: 'annual available reports' }).exactOptional(),
    })
    .exactOptional(),
})

export type AvailableStatementDatesData = z.infer<typeof AvailableStatementDatesDataSchema>

export const TaxFormTypeSchema = z.object({
  isForm: z.boolean().exactOptional(),
  taxFormName: z
    .string()
    .meta({ examples: ['1099'] })
    .exactOptional(),
  formats: z
    .array(z.string().meta({ examples: ['PDF'] }))
    .meta({ description: 'available tax form formats' })
    .exactOptional(),
})

export type TaxFormType = z.infer<typeof TaxFormTypeSchema>

export const AvailableTaxFormsDataSchema = z.object({
  dataType: z
    .string()
    .meta({ examples: ['String'] })
    .exactOptional(),
  value: z
    .object({
      forms: z
        .array(TaxFormTypeSchema)
        .meta({ description: 'available tax forms' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type AvailableTaxFormsData = z.infer<typeof AvailableTaxFormsDataSchema>

export const BulkMultiStatusResponseSchema = z
  .object({
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'HTTP status code for the bulk request.', examples: [207] }),
    instructionSetId: z
      .number()
      .meta({
        description: 'Identifier of the instruction set grouping the submitted instructions.',
        examples: [-1988905739],
      }),
    instructionResults: z
      .array(z.any())
      .meta({ description: 'Per-instruction results for the bulk request.' })
      .exactOptional(),
  })
  .meta({ description: 'Multi-status response for a bulk instruction request.' })

export type BulkMultiStatusResponse = z.infer<typeof BulkMultiStatusResponseSchema>

export const InstructionErrorResultSchema = InstructionResultSchema.meta({
  description: 'Instruction result carrying error details for a rejected instruction.',
})

export type InstructionErrorResult = z.infer<typeof InstructionErrorResultSchema>

export const BusinessRejectResponseSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'URI reference identifying the problem type.', examples: ['/simple'] }),
    title: z
      .string()
      .meta({
        description: 'Short, human-readable summary of the problem.',
        examples: ['Business Error'],
      }),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'HTTP status code (422).', examples: [422] }),
    instructionSetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Identifier of the instruction set grouping the submitted instructions.',
        examples: [8389943],
      }),
    instructionResult: InstructionErrorResultSchema.meta({
      description: 'Result of the submitted instruction.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Error response returned when an instruction is rejected for a business reason (HTTP 422).',
  })

export type BusinessRejectResponse = z.infer<typeof BusinessRejectResponseSchema>

export const CSVResponseSchema = z
  .object({
    success: z.boolean().meta({ description: 'Indicates whether the operation succeeded.' }),
    requestId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Echoed from the request. Absent only on early apply failures (inactive body token, missing payload) where the `requestId` has not yet been parsed.',
        examples: [1],
      })
      .exactOptional(),
    message: z
      .xor([
        z.string().meta({ examples: ['OK'] }),
        z.object({}).meta({ description: 'Structured bridge validation error detail.' }),
      ])
      .meta({
        description:
          '`OK` on success. On failure, either a plain string describing the error or a JSON object for structured bridge validation errors.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for all CSV endpoints. Always returned with HTTP 200.' })

export type CSVResponse = z.infer<typeof CSVResponseSchema>

export const CancelInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    instructionId: z
      .number()
      .meta({
        description: 'Funds and Banking identifier of the instruction to cancel.',
        examples: [43085477],
      }),
    reason: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Free-text reason for the request.', examples: ['Testing'] }),
  })
  .refine((val) => Object.keys(val).length >= 3)
  .refine((val) => Object.keys(val).length <= 3)
  .meta({ description: 'Request to cancel a previously submitted instruction.' })

export type CancelInstruction = z.infer<typeof CancelInstructionSchema>

export const CashAmountV2Schema = z
  .looseObject({
    currency: z
      .string()
      .min(1)
      .max(16)
      .meta({ examples: ['USD'] }),
    amount: z
      .number()
      .meta({
        description:
          'Send as a positive figure. A MARGIN_LOAN is recorded as a negative amount. Omit when transferAll is true, as the whole balance is transferred.',
        examples: [1500],
      })
      .exactOptional(),
    type: z
      .enum(['BALANCE', 'MARGIN_LOAN'])
      .meta({
        description: 'Mandatory for ACATS and ATON, optional for other transfer methods.',
        examples: ['BALANCE'],
      })
      .exactOptional(),
    transferAll: z
      .boolean()
      .meta({
        description: 'Transfer the whole balance in this currency. Optional, defaults to false.',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .refine((val) => Object.keys(val).length <= 4)

export type CashAmountV2 = z.infer<typeof CashAmountV2Schema>

export const TradingInstrumentRefSchema = z
  .xor([
    z.object({
      conid: z
        .number()
        .meta({
          description: 'Interactive Brokers contract identifier of the instrument.',
          examples: [459200101],
        }),
    }),
    z.object({
      tradingInstrumentDescription: z
        .looseObject({
          securityIdType: z
            .enum(['CUSIP', 'ISIN', 'CASH'])
            .meta({
              description: 'Type of the security identifier (CUSIP, ISIN, or CASH).',
              examples: ['ISIN'],
            }),
          securityId: z
            .string()
            .meta({ description: 'Security identifier value.', examples: ['459200101'] }),
          assetType: z
            .enum(['STK', 'CASH', 'UNKNOWN', 'BILL', 'BOND', 'FUND', 'OPT', 'WAR'])
            .meta({ description: 'Asset class of the instrument.', examples: ['STK'] }),
        })
        .refine((val) => Object.keys(val).length <= 3)
        .meta({
          description:
            'Instrument identified by security id and asset type (used when no contract id is supplied).',
        }),
    }),
  ])
  .meta({ description: 'Identifies a security by contract id or by security id and asset type.' })

export type TradingInstrumentRef = z.infer<typeof TradingInstrumentRefSchema>

export const ContraBrokerInfoRefSchema = z
  .looseObject({
    accountType: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description: 'Type of the contra broker account. One of: INDIVIDUAL, ORG, POOL, COMPANY.',
        examples: ['ORG'],
      }),
    brokerName: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'Name of the external broker; must exactly match a value from the GET participating brokers API.',
        examples: ['JP MORGAN'],
      }),
    depositoryId: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Depository / DTC identifier of the contra broker.',
        examples: ['1234'],
      })
      .exactOptional(),
    brokerAccountId: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Account identifier held at the contra broker.',
        examples: ['as3456567678578N'],
      }),
    country: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'Country of the contra broker.', examples: ['United States'] }),
    contactName: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'Name of the contra broker contact.', examples: ['as'] })
      .exactOptional(),
    contactEmail: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Email address of the contra broker contact.',
        examples: ['a@gmail.com'],
      }),
    contactPhone: z
      .string()
      .min(1)
      .max(16)
      .meta({
        description: 'Phone number of the contra broker contact.',
        examples: ['2039126155'],
      }),
    accountTitle: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description: 'Title of the account.',
        examples: ['Equatex U.S. Inc. For the Benefit of the Plan Participants of UBS AG'],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 6)
  .refine((val) => Object.keys(val).length <= 9)
  .meta({ description: 'Details of the contra (external) broker for the transfer.' })

export type ContraBrokerInfoRef = z.infer<typeof ContraBrokerInfoRefSchema>

export const NonDisclosedDetailRefSchema = z
  .looseObject({
    tradeDate: z
      .string()
      .meta({ description: 'Trade date of the transfer.', examples: ['2023-07-08'] }),
    settleDate: z
      .string()
      .meta({ description: 'Settlement date of the transfer.', examples: ['2023-07-18'] }),
    psetBic: z
      .string()
      .min(0)
      .max(64)
      .meta({ description: 'Place-of-settlement BIC/SWIFT code.', examples: ['DTCYUS33XXX'] })
      .exactOptional(),
    reagDeagBic: z
      .string()
      .min(0)
      .max(64)
      .meta({ description: 'Receiving/delivering agent BIC/SWIFT code.', examples: ['CH100164'] })
      .exactOptional(),
    buyerSellBic: z
      .string()
      .min(0)
      .max(64)
      .meta({ description: 'Buyer/seller BIC/SWIFT code.', examples: ['320043'] })
      .exactOptional(),
    memberAccountId: z
      .string()
      .min(0)
      .max(64)
      .meta({
        description: 'Member account identifier at the settlement location.',
        examples: ['123456'],
      })
      .exactOptional(),
    safeKeepingAccountId: z
      .string()
      .min(0)
      .max(64)
      .meta({
        description: 'Safekeeping account identifier at the settlement location.',
        examples: ['123456'],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 2)
  .refine((val) => Object.keys(val).length <= 8)
  .meta({ description: 'Non-disclosed settlement details for the transfer.' })

export type NonDisclosedDetailRef = z.infer<typeof NonDisclosedDetailRefSchema>

export const ComplexAssetTransferInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    direction: z
      .enum(['IN', 'OUT'])
      .meta({ description: 'Direction of the transfer (IN or OUT).', examples: ['IN'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U46377'],
      }),
    accountIdAtCurrentBroker: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: "Client's account identifier at the current (contra) broker.",
        examples: ['7NXXXX0'],
      })
      .exactOptional(),
    quantity: z.number().meta({ description: 'Quantity of the instrument.', examples: [1000] }),
    tradingInstrument: TradingInstrumentRefSchema,
    contraBrokerInfo: ContraBrokerInfoRefSchema,
    nonDisclosedDetail: NonDisclosedDetailRefSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 6)
  .refine((val) => Object.keys(val).length <= 8)
  .meta({
    description:
      'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  })

export type ComplexAssetTransferInstruction = z.infer<typeof ComplexAssetTransferInstructionSchema>

export const TradingInstrumentV2Schema = z
  .xor([
    z.object({
      conid: z
        .number()
        .meta({
          description: 'Interactive Brokers contract identifier of the instrument.',
          examples: [459200101],
        }),
    }),
    z.object({
      tradingInstrumentDescription: z
        .looseObject({
          securityIdType: z
            .enum(['CUSIP', 'ISIN', 'CASH'])
            .meta({
              description: 'Type of the security identifier (CUSIP, ISIN, or CASH).',
              examples: ['ISIN'],
            }),
          securityId: z
            .string()
            .meta({ description: 'Security identifier value.', examples: ['459200101'] }),
          assetType: z
            .enum(['STK', 'CASH', 'UNKNOWN', 'BILL', 'BOND', 'FUND', 'OPT', 'WAR'])
            .meta({ description: 'Asset class of the instrument.', examples: ['STK'] }),
        })
        .refine((val) => Object.keys(val).length <= 3)
        .meta({
          description:
            'Instrument identified by security id and asset type (used when no contract id is supplied).',
        }),
    }),
  ])
  .meta({
    description: 'Identifies a security by contract id or by security id and asset type (v2).',
  })

export type TradingInstrumentV2 = z.infer<typeof TradingInstrumentV2Schema>

export const ComplexAssetTransferInstructionV2Schema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    direction: z
      .enum(['IN', 'OUT'])
      .meta({ description: 'Direction of the transfer (IN or OUT).', examples: ['IN'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U46377'],
      }),
    accountIdAtCurrentBroker: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: "Client's account identifier at the current (contra) broker.",
        examples: ['7NXXXX0'],
      })
      .exactOptional(),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
    positions: z
      .array(TradingInstrumentV2Schema)
      .meta({ description: 'Positions to be transferred.' }),
    contraBrokerInfo: ContraBrokerInfoRefSchema,
    nonDisclosedDetail: NonDisclosedDetailRefSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 5)
  .refine((val) => Object.keys(val).length <= 8)
  .meta({
    description:
      'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  })

export type ComplexAssetTransferInstructionV2 = z.infer<
  typeof ComplexAssetTransferInstructionV2Schema
>

export const CountrySchema = z.object({
  country: z.string().exactOptional(),
  fee: z.number().exactOptional(),
  currency: z.string().exactOptional(),
  countryCode: z.string().exactOptional(),
  disabled: z.boolean().exactOptional(),
})

export type Country = z.infer<typeof CountrySchema>

export const CreateBrowserSessionRequestSchema = z.object({
  credential: z.string().meta({ examples: ['ddowney2'] }),
  ip: z.string().meta({ examples: ['10.10.10.10'] }),
})

export type CreateBrowserSessionRequest = z.infer<typeof CreateBrowserSessionRequestSchema>

export const CreateBrowserSessionResponseSchema = z
  .looseObject({
    active: z.boolean().exactOptional(),
    url: z
      .string()
      .meta({ examples: ['https://www.interactivebrokers.com/sso/...'] })
      .exactOptional(),
  })
  .refine((val) => ['access_token'].every((key) => key in val))

export type CreateBrowserSessionResponse = z.infer<typeof CreateBrowserSessionResponseSchema>

export const CreateSessionRequestSchema = z.object({
  credential: z.string().meta({ examples: ['ddowney2'] }),
  ip: z.string().meta({ examples: ['10.10.10.10'] }),
  service: z.string().exactOptional(),
  alternativeIps: z
    .array(z.string().meta({ examples: ['10.10.10.11'] }))
    .meta({ examples: [['10.10.10.11', '10.10.10.12']] })
    .exactOptional(),
})

export type CreateSessionRequest = z.infer<typeof CreateSessionRequestSchema>

export const CreateSessionResponseSchema = z.object({
  active: z.boolean().exactOptional(),
  access_token: z.string().meta({ examples: ['eyJ0eXAiOiJKV1...'] }),
  token_type: z
    .string()
    .meta({ examples: ['Bearer'] })
    .exactOptional(),
})

export type CreateSessionResponse = z.infer<typeof CreateSessionResponseSchema>

export const DeleteBankInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U399192'],
      }),
    bankInstructionName: z
      .string()
      .min(1)
      .max(150)
      .meta({
        description: 'Name identifying the saved bank instruction / destination.',
        examples: ['Test-instruction'],
      }),
    bankInstructionMethod: z
      .enum(['WIRE', 'ACH'])
      .meta({
        description: 'Funding method / payment rail for the bank instruction.',
        examples: ['WIRE'],
      }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
  })
  .refine((val) => Object.keys(val).length >= 5)
  .refine((val) => Object.keys(val).length <= 5)
  .meta({ description: 'Request to delete a saved bank instruction.' })

export type DeleteBankInstruction = z.infer<typeof DeleteBankInstructionSchema>

export const RecurringInstructionDetailRefSchema = z
  .looseObject({
    instructionName: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'Name of the recurring instruction.', examples: ['Arkansas-Test'] }),
    frequency: z
      .enum(['MONTHLY', 'QUARTERLY', 'YEARLY'])
      .meta({
        description: 'Frequency at which the recurring instruction runs.',
        examples: ['MONTHLY'],
      }),
    startDate: z
      .string()
      .meta({ description: 'Start date of the recurring schedule.', examples: ['2023-10-16'] }),
    endDate: z
      .string()
      .meta({ description: 'End date of the recurring schedule.', examples: ['2023-10-16'] })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 3)
  .refine((val) => Object.keys(val).length <= 4)
  .meta({ description: 'Recurring schedule configuration for the instruction.' })

export type RecurringInstructionDetailRef = z.infer<typeof RecurringInstructionDetailRefSchema>

export const DepositFundsInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U46377'],
      }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
    amount: z
      .number()
      .multipleOf(0.01)
      .meta({ description: 'Monetary amount for the transaction.', examples: [100] }),
    bankInstructionMethod: z
      .enum(['ACH', 'WIRE', 'eDDA', 'OPEN_BANKING'])
      .meta({
        description: 'Funding method / payment rail for the bank instruction.',
        examples: ['WIRE'],
      }),
    openBanking: z
      .object({
        serviceProvider: z
          .literal('PLAID')
          .meta({ description: 'Open banking service provider.', examples: ['PLAID'] }),
        plaidOptions: z
          .object({
            completionRedirectUri: z
              .string()
              .min(0)
              .meta({
                description:
                  "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
                examples: ['wonderwallet://hosted-link-complete'],
              })
              .exactOptional(),
            linkDisplayName: z
              .string()
              .meta({
                description: 'Client Name displayed on Plaid Link UI',
                examples: ['WonderWallet'],
              })
              .exactOptional(),
            isMobileApp: z
              .boolean()
              .meta({ description: 'Whether the Plaid Link session runs inside a mobile app.' })
              .exactOptional(),
          })
          .meta({ description: 'Plaid-specific options.' })
          .exactOptional(),
      })
      .meta({ description: 'Open banking configuration for the deposit.' })
      .exactOptional(),
    sendingInstitution: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description: 'Name of the institution sending the funds.',
        examples: ['Sending Institution name'],
      })
      .exactOptional(),
    identifier: z
      .string()
      .min(0)
      .max(64)
      .meta({
        description:
          "Represents the remitter's bank account number. This field is mandatory for WIRE deposits with following currencies: ILS, AED, AUD, and INR.",
        examples: ['AC523456'],
      })
      .exactOptional(),
    specialInstruction: z
      .string()
      .min(0)
      .max(128)
      .meta({ description: 'Free-text special handling instruction.', examples: ['U46377'] })
      .exactOptional(),
    bankInstructionName: z
      .string()
      .min(0)
      .max(150)
      .meta({
        description: 'Name identifying the saved bank instruction / destination.',
        examples: ['Instruction'],
      })
      .exactOptional(),
    senderInstitutionName: z
      .string()
      .min(0)
      .max(128)
      .meta({
        description: "Name of the sender's institution.",
        examples: ['Senders Institution name'],
      })
      .exactOptional(),
    iraDepositDetail: z
      .object({
        iraContributionType: z
          .enum([
            'ROLLOVER',
            'LATE_ROLLOVER',
            'DIRECT_ROLLOVER',
            'CONTRIBUTION',
            'SPOUSAL_CONTRIBUTION',
            'EMPLOYER_SEP_CONTRIBUTION',
          ])
          .meta({ description: 'Type of IRA contribution.', examples: ['ROLLOVER'] }),
        iraTaxYearType: z
          .enum(['CURRENT', 'PRIOR'])
          .meta({
            description: 'Tax year the IRA contribution applies to (CURRENT or PRIOR).',
            examples: ['CURRENT'],
          }),
        fromIraType: z
          .enum([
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
          ])
          .meta({
            description: 'Source IRA type the funds originate from.',
            examples: ['TRADITIONAL'],
          }),
      })
      .meta({ description: 'IRA (US Individual Retirement Account) deposit details.' })
      .exactOptional(),
    recurringInstructionDetail: RecurringInstructionDetailRefSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 5)
  .refine((val) => Object.keys(val).length <= 13)
  .meta({
    description:
      'Request to deposit funds into an Interactive Brokers account via ACH, Wire, eDDA, or Open Banking.',
  })

export type DepositFundsInstruction = z.infer<typeof DepositFundsInstructionSchema>

export const PollingInstructionResultSchema = z
  .object({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    instructionType: z
      .enum([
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
      ])
      .meta({ description: 'Type of the instruction.', examples: ['INTERNAL_CASH_TRANSFER'] }),
    instructionStatus: z
      .enum(['PENDING', 'REJECTED', 'PROCESSED'])
      .meta({ description: 'Processing state of the instruction.', examples: ['PENDING'] }),
    instructionId: z
      .number()
      .meta({
        description: 'Funds and Banking identifier of the instruction.',
        examples: [45123654],
      }),
    ibReferenceId: z
      .number()
      .meta({
        description: 'Interactive Brokers global identifier of the request.',
        examples: [23456745],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Human-readable note about the result.',
        examples: ['Please poll for status after 10 minutes'],
      })
      .exactOptional(),
    details: z
      .union([OpenBankingInstructionResultDetailsSchema, WithdrawalInstructionResultDetailsSchema])
      .meta({
        description:
          'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
      })
      .exactOptional(),
    depositDetails: DepositDetailsSchema.meta({
      description: 'Present only for the DEPOSIT instruction type.',
    }).exactOptional(),
    error: z
      .object({
        errorCode: z.string().meta({ description: 'Machine-readable error code.' }),
        errorMessage: z.string().meta({ description: 'Human-readable error message.' }),
      })
      .meta({ description: 'Error details returned when the instruction is rejected.' })
      .exactOptional(),
    processedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp at which the instruction was processed.' })
      .exactOptional(),
  })
  .meta({ description: 'Result of polling a submitted instruction.' })

export type PollingInstructionResult = z.infer<typeof PollingInstructionResultSchema>

export const InstructionPollingResponseSchema = z
  .object({
    status: z.number().meta({ description: 'HTTP status code for the request.', examples: [202] }),
    instructionSetId: z
      .number()
      .meta({
        description: 'Identifier of the instruction set grouping the submitted instructions.',
        examples: [-1988905739],
      }),
    instructionResult: PollingInstructionResultSchema.meta({
      description: 'Result of the submitted instruction.',
    }).exactOptional(),
  })
  .meta({ description: 'Polling response for a submitted instruction.' })

export type InstructionPollingResponse = z.infer<typeof InstructionPollingResponseSchema>

export const DepositFundsPollingResultSchema = z
  .intersection(
    PollingInstructionResultSchema,
    z.object({ depositDetails: DepositDetailsSchema.exactOptional() }),
  )
  .meta({ description: 'Result of polling a deposit funds instruction.' })

export type DepositFundsPollingResult = z.infer<typeof DepositFundsPollingResultSchema>

export const DepositFundsPollingResponseSchema = z
  .intersection(
    InstructionPollingResponseSchema,
    z.object({ instructionResult: DepositFundsPollingResultSchema.exactOptional() }),
  )
  .meta({ description: 'Polling response for a deposit funds instruction.' })

export type DepositFundsPollingResponse = z.infer<typeof DepositFundsPollingResponseSchema>

export const TaxVoucherDTOSchema = z.object({
  requestId: z.string().exactOptional(),
  custAcctId: z.string().exactOptional(),
  corpactionId: z.string().exactOptional(),
  requestState: z.string().exactOptional(),
  fee: z.number().exactOptional(),
  divAmount: z.number().exactOptional(),
  withHeldAmount: z.number().exactOptional(),
  quantity: z.number().exactOptional(),
  countryCode: z.string().exactOptional(),
  year: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  migratedCustAcctId: z.string().exactOptional(),
})

export type TaxVoucherDTO = z.infer<typeof TaxVoucherDTOSchema>

export const DividendDTOSchema = z.object({
  currency: z.string().exactOptional(),
  exDate: z.string().exactOptional(),
  payDate: z.string().exactOptional(),
  corpactionId: z.string().exactOptional(),
  country: z.string().exactOptional(),
  isin: z.string().exactOptional(),
  securityDesc: z.string().exactOptional(),
  symbol: z.string().exactOptional(),
  voucher: TaxVoucherDTOSchema.exactOptional(),
})

export type DividendDTO = z.infer<typeof DividendDTOSchema>

export const DwacInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    direction: z
      .literal('IN')
      .meta({ description: 'Direction of the transfer (IN or OUT).', examples: ['IN'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U46377'],
      }),
    contraBrokerAccountId: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'Account identifier at the contra broker.', examples: ['12345678A'] }),
    contraBrokerTaxId: z
      .string()
      .min(1)
      .max(25)
      .meta({ description: 'Tax ID associated with the contra broker.', examples: ['123456789'] }),
    quantity: z.number().meta({ description: 'Quantity of the instrument.', examples: [1000] }),
    tradingInstrument: TradingInstrumentRefSchema,
    accountTitle: z
      .string()
      .min(0)
      .max(140)
      .meta({ description: 'Account title of the receiving account at IBKR.', examples: ['Title'] })
      .exactOptional(),
    referenceId: z
      .string()
      .min(0)
      .max(20)
      .meta({
        description: 'Client reference identifier for the instruction.',
        examples: ['refId'],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length <= 9)
  .meta({
    description: 'Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian).',
  })

export type DwacInstruction = z.infer<typeof DwacInstructionSchema>

export const DwacInstructionV2Schema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    direction: z
      .literal('IN')
      .meta({ description: 'Direction of the transfer (IN or OUT).', examples: ['IN'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U46377'],
      }),
    contraBrokerAccountId: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'Account identifier at the contra broker.', examples: ['12345678A'] }),
    contraBrokerTaxId: z
      .string()
      .min(1)
      .max(25)
      .meta({ description: 'Tax ID associated with the contra broker.', examples: ['123456789'] }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
    positions: z
      .array(TradingInstrumentV2Schema)
      .meta({ description: 'Positions to be transferred.' }),
    accountTitle: z
      .string()
      .min(0)
      .max(140)
      .meta({ description: 'Account title of the receiving account at IBKR.', examples: ['Title'] })
      .exactOptional(),
    referenceId: z
      .string()
      .min(0)
      .max(20)
      .meta({
        description: 'Client reference identifier for the instruction.',
        examples: ['refId'],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length <= 9)
  .meta({
    description: 'Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian, v2).',
  })

export type DwacInstructionV2 = z.infer<typeof DwacInstructionV2Schema>

export const EchoResponseSchema = z.object({
  requestMethod: z.enum(['GET', 'POST', 'PATCH', 'PUT']).meta({ examples: ['GET'] }),
  securityPolicy: z.enum(['HTTPS', 'SIGNED_JWT', 'ENCRYPTED_JWE']).meta({ examples: ['HTTPS'] }),
  queryParameters: z
    .object({})
    .meta({ examples: [{}] })
    .exactOptional(),
})

export type EchoResponse = z.infer<typeof EchoResponseSchema>

export const EddaInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    bankInstructionName: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'Name identifying the saved bank instruction / destination.',
        examples: ['Instruction Name'],
      }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['CNH'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U2323232'],
      }),
    bankBranchCode: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'Bank branch code.', examples: ['003'] }),
    bankAccountNumber: z
      .string()
      .min(1)
      .max(32)
      .meta({ description: 'Bank account number.', examples: ['132456'] }),
    bankClearingCode: z
      .string()
      .min(1)
      .max(3)
      .meta({
        description:
          'Bank clearing code; can be found in the participating bank list returned by the GET API.',
        examples: ['003'],
      }),
    debtorIdentificationDocumentType: z
      .enum(['hkId', 'passport', 'chinaId', 'hkMacaoEntryPermit'])
      .meta({ description: "Type of the debtor's identification document.", examples: ['hkId'] }),
  })
  .refine((val) => Object.keys(val).length >= 8)
  .refine((val) => Object.keys(val).length <= 8)
  .meta({
    description:
      'Request to set up an electronic Direct Debit Authorization (eDDA) bank instruction.',
  })

export type EddaInstruction = z.infer<typeof EddaInstructionSchema>

export const EnumerationResponseSchema = z.object({
  enumerationsType: z.string().exactOptional(),
  formNumber: z.string().exactOptional(),
  jsonData: ArrayNodeSchema.exactOptional(),
})

export type EnumerationResponse = z.infer<typeof EnumerationResponseSchema>

export const EnumerationTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      '<ul><li>exchange-bundles - query most up to date list of exchange-bundles for tradingPermissions</li><li>business-and-occupation - list of occupation and employerBusiness for employmentDetails</li><li>employee-track - query most up to date companyId for account. For affiliation details, if company has an existing IBKR Employee Track account</li><li>fin-info-ranges - query most up to date range IDs by currency for annualNetIncome, netWorth, liquidNetWorth</li><li>acats - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>aton - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>market-data - query most up to date values for brokerId and brokerName. Used if funding via ATON Canada extPositionsTransfers</li><li>edd-avt - query questions associated with EDD (Enhanced Due Diligence) or AVT (Additional Verification) tasks assigned to an account</li><li>prohibited-country - view list of prohibited countries. Applicants that reside in prohibited country are restricted from opening an account with IBKR. Error will be thrown IF legalResidenceCountry, OR country (included within Residence, mailingAddress and employerAddress, taxResidency node) is a prohibited country</li><li>employee-plans - view EPA that are linked to master account (applicable IF offering SEP IRA accounts)</li><li>questionnaires - obtain list of questionnaires</li><li>security-questions - obtain list of questions supported for IBKR security questions</li><li>quiz-questions - obtain list of questions associated with IBKR knowledge assessment</li><li>wire-instructions - obtain list of wire instructions</li><li>product-country-bundles - obtain list of product country bundles</li><li>countries - obtain list of countries</li><li>states - obtain list of states</li><li>identification - obtain catalog of required ID documents by country (including MiFIR rules). Pass type=mifir and one or more citizenship params to instead obtain the MiFIR-required ID document(s) for the given citizenship(s)</li></ul>',
  })

export type EnumerationType = z.infer<typeof EnumerationTypeSchema>

export const ExternalPositionTransferSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    type: z.literal('FULL').meta({ description: 'Transfer type (FULL).', examples: ['FULL'] }),
    subType: z
      .enum(['ACATS', 'ATON'])
      .meta({ description: 'Asset transfer protocol (ACATS or ATON).', examples: ['ACATS'] }),
    brokerId: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'Identifier of the external broker.', examples: ['0226'] }),
    brokerName: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'Name of the external broker; must exactly match a value from the GET participating brokers API.',
        examples: ['Wall Street Financial Group'],
      }),
    accountAtBroker: z
      .string()
      .min(1)
      .max(34)
      .meta({
        description: "Client's account number at the external broker.",
        examples: ['SOL12345'],
      }),
    sourceIRAType: z
      .enum(['RO', 'RI', 'RT', 'SP', 'ED', 'TH', 'RH', 'SH'])
      .meta({ description: 'Source IRA type code.', examples: ['RO'] })
      .exactOptional(),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U2323232'],
      }),
    signature: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Client signature authorizing the instruction. Expected to input the account title at IBKR.',
        examples: ['John Doe'],
      }),
  })
  .refine((val) => Object.keys(val).length <= 9)
  .meta({ description: 'Request to transfer positions from an external broker via ACATS or ATON.' })

export type ExternalPositionTransfer = z.infer<typeof ExternalPositionTransferSchema>

export const ExternalPositionTransferV2Schema = z
  .looseObject({
    clientInstructionId: z.number().meta({ examples: [1012983] }),
    type: z.enum(['FULL', 'PARTIAL']).meta({ examples: ['PARTIAL'] }),
    subType: z.enum(['ACATS', 'ATON']).meta({ examples: ['ACATS'] }),
    brokerId: z
      .string()
      .min(1)
      .max(20)
      .meta({ examples: ['0226'] }),
    brokerName: z
      .string()
      .min(1)
      .max(256)
      .meta({ examples: ['Wall Street Financial Group'] }),
    accountAtBroker: z
      .string()
      .min(1)
      .max(34)
      .meta({ examples: ['SOL12345'] }),
    sourceIRAType: z
      .enum(['RO', 'RI', 'RT', 'SP', 'ED', 'TH', 'RH', 'SH'])
      .meta({ examples: ['RO'] })
      .exactOptional(),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({ examples: ['U2323232'] }),
    signature: z
      .string()
      .min(1)
      .max(140)
      .meta({ examples: ['sample signature'] }),
    positions: z.array(AcatsPositionV2Schema).min(1),
    cash: z.array(CashAmountV2Schema).min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length <= 11)

export type ExternalPositionTransferV2 = z.infer<typeof ExternalPositionTransferV2Schema>

export const FileDataSchema = z.object({
  data: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
})

export type FileData = z.infer<typeof FileDataSchema>

export const FileDetailsResponseSchema = z.object({
  accountId: z.string().exactOptional(),
  requestFileName: z.string().exactOptional(),
  responseFileName: z.string().exactOptional(),
})

export type FileDetailsResponse = z.infer<typeof FileDetailsResponseSchema>

export const FopInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    direction: z
      .enum(['IN', 'OUT'])
      .meta({ description: 'Direction of the transfer (IN or OUT).', examples: ['IN'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U46377'],
      }),
    contraBrokerAccountId: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'Account identifier at the contra broker.', examples: ['12345678A'] }),
    contraBrokerDtcCode: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'DTC participant code of the contra broker.', examples: ['534'] }),
    quantity: z.number().meta({ description: 'Quantity of the instrument.', examples: [1000] }),
    tradingInstrument: TradingInstrumentRefSchema,
  })
  .refine((val) => Object.keys(val).length <= 7)
  .meta({ description: 'Request to transfer a position free of payment (FOP).' })

export type FopInstruction = z.infer<typeof FopInstructionSchema>

export const FopInstructionV2Schema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    direction: z
      .enum(['IN', 'OUT'])
      .meta({ description: 'Direction of the transfer (IN or OUT).', examples: ['IN'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U46377'],
      }),
    contraBrokerAccountId: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'Account identifier at the contra broker.', examples: ['12345678A'] }),
    contraBrokerDtcCode: z
      .string()
      .min(1)
      .max(20)
      .meta({ description: 'DTC participant code of the contra broker.', examples: ['534'] }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
    positions: z
      .array(TradingInstrumentV2Schema)
      .meta({ description: 'Positions to be transferred.' }),
  })
  .refine((val) => Object.keys(val).length <= 7)
  .meta({ description: 'Request to transfer a position free of payment (FOP, v2).' })

export type FopInstructionV2 = z.infer<typeof FopInstructionV2Schema>

export const ForbiddenInstructionResponseSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'URI reference identifying the problem type.',
        examples: ['/invalid-argument'],
      }),
    title: z
      .string()
      .meta({
        description: 'Short, human-readable summary of the problem.',
        examples: ['Bad Request'],
      }),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'HTTP status code.', examples: [400] }),
    detail: z
      .string()
      .meta({
        description: 'Human-readable explanation of the problem.',
        examples: ["Input is not a JSON Object or doesn't contain all expected fields"],
      }),
    instructionSetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Identifier of the instruction set grouping the submitted instructions.',
        examples: [8389943],
      }),
    instructionResult: InstructionErrorResultSchema.meta({
      description: 'Result of the submitted instruction.',
    }),
  })
  .meta({ description: 'Error response returned when the instruction is not permitted.' })

export type ForbiddenInstructionResponse = z.infer<typeof ForbiddenInstructionResponseSchema>

export const FormPayloadSchema = z.object({
  mimeType: z.string().exactOptional(),
  data: z.string().exactOptional(),
})

export type FormPayload = z.infer<typeof FormPayloadSchema>

export const QuestionnaireResponseSchema = z.object({
  questionId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  question: z.string().exactOptional(),
  isMandatoryToAnswer: z.boolean().exactOptional(),
  questionType: z.string().exactOptional(),
  answers: z.array(AnswerResponseSchema).exactOptional(),
})

export type QuestionnaireResponse = z.infer<typeof QuestionnaireResponseSchema>

export const FormDetailsSchema = z.object({
  formNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sha1Checksum: z.string().exactOptional(),
  dateModified: z.iso.datetime({ offset: true }).exactOptional(),
  fileName: z.string().exactOptional(),
  language: z.string().exactOptional(),
  formName: z.string().exactOptional(),
  payload: FormPayloadSchema.exactOptional(),
  apiSupportedTask: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
  action: z.string().exactOptional(),
  acceptableDocs: z.array(z.string()).exactOptional(),
  questionnaire: z.array(QuestionnaireResponseSchema).exactOptional(),
  error: ErrorResponseSchema.exactOptional(),
  hasError: z.boolean().exactOptional(),
  errorDescription: z.string().exactOptional(),
  fileLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type FormDetails = z.infer<typeof FormDetailsSchema>

export const FormFileResponseSchema = z.object({
  error: ErrorResponseSchema.exactOptional(),
  hasError: z.boolean().exactOptional(),
  errorDescription: z.string().exactOptional(),
  fileData: FileDataSchema.exactOptional(),
  formDetails: z.array(FormDetailsSchema).exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type FormFileResponse = z.infer<typeof FormFileResponseSchema>

export const GetAvailableStmtDatesResponseSchema = z.object({
  data: AvailableStatementDatesDataSchema.exactOptional(),
})

export type GetAvailableStmtDatesResponse = z.infer<typeof GetAvailableStmtDatesResponseSchema>

export const GetAvailableTaxFormsResponseSchema = z.object({
  data: AvailableTaxFormsDataSchema.exactOptional(),
})

export type GetAvailableTaxFormsResponse = z.infer<typeof GetAvailableTaxFormsResponseSchema>

export const GetAvailableTradeConfirmationDatesResponseSchema = z.object({
  data: z
    .object({
      dataType: z
        .string()
        .meta({ examples: ['String'] })
        .exactOptional(),
      value: z
        .array(z.string())
        .meta({ description: 'available trade confirmation dates' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetAvailableTradeConfirmationDatesResponse = z.infer<
  typeof GetAvailableTradeConfirmationDatesResponseSchema
>

export const GetBrokerListResponseSchema = z
  .object({
    instructionType: z
      .string()
      .meta({ description: 'Type of the instruction.', examples: ['COMPLEX_ASSET_TRANSFER'] }),
    brokers: z
      .array(z.string().min(1))
      .min(1)
      .meta({ description: 'List of supported broker names.' }),
  })
  .meta({ description: 'List of brokers supported for asset transfers.' })

export type GetBrokerListResponse = z.infer<typeof GetBrokerListResponseSchema>

export const GetParticipatingListResponseSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'Scheme/instruction type the participating bank list applies to.',
        examples: ['eDDA'],
      }),
    participatingBanks: z
      .array(
        z.object({
          institutionName: z
            .string()
            .meta({ description: 'Name of the institution.', examples: ['WELAB BANK LIMITED'] }),
          clearingCode: z
            .string()
            .meta({ description: 'Clearing code of the institution.', examples: ['390'] }),
          BIC: z
            .string()
            .meta({ description: 'BIC/SWIFT code of the institution.', examples: ['WEDIHKHHXXX'] }),
        }),
      )
      .meta({ description: 'List of participating banks.' }),
  })
  .meta({ description: 'List of banks participating in a scheme (e.g. eDDA).' })

export type GetParticipatingListResponse = z.infer<typeof GetParticipatingListResponseSchema>

export const GetStatementsResponseSchema = z.object({
  data: z
    .object({
      dataType: z
        .string()
        .meta({ description: 'the data type of the value after decoding' })
        .exactOptional(),
      encoding: z.string().meta({ description: 'encoding used for the value' }).exactOptional(),
      value: z
        .string()
        .meta({
          description:
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
        })
        .exactOptional(),
      mimeType: z
        .string()
        .meta({ description: 'mimeType of document after decoding and serializing the value' })
        .exactOptional(),
      gzip: z
        .boolean()
        .meta({
          description: 'content encoding flag. Represents whether the response is compressed',
        })
        .exactOptional(),
      accept: z
        .string()
        .meta({ description: 'specify response media types that are acceptable' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetStatementsResponse = z.infer<typeof GetStatementsResponseSchema>

export const InsufficientScopeResponseSchema = z.object({
  type: z.string().meta({ examples: ['/simple'] }),
  title: z.string().meta({ examples: ['Forbidden'] }),
  status: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [403] }),
  detail: z
    .string()
    .meta({ examples: ['The access token fails to have sufficient scope'] })
    .exactOptional(),
})

export type InsufficientScopeResponse = z.infer<typeof InsufficientScopeResponseSchema>

export const InternalCashTransferInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    sourceAccountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description: 'Interactive Brokers account the funds are transferred from.',
        examples: ['U46377'],
      }),
    targetAccountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description: 'Interactive Brokers account the funds are transferred to.',
        examples: ['U15667'],
      }),
    amount: z
      .number()
      .multipleOf(0.01)
      .meta({ description: 'Monetary amount for the transaction.', examples: [123] }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['GBP'] }),
    clientNote: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Optional free-text note attached to the transfer.',
        examples: ['Note'],
      })
      .exactOptional(),
    dateTimeToOccur: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 5)
  .refine((val) => Object.keys(val).length <= 7)
  .meta({ description: 'Request to transfer cash between two Interactive Brokers accounts.' })

export type InternalCashTransferInstruction = z.infer<typeof InternalCashTransferInstructionSchema>

export const InternalPositionTransferInstructionSchema = z
  .object({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    sourceAccountId: z
      .string()
      .min(1)
      .meta({
        description: 'Interactive Brokers account the asset is transferred from.',
        examples: ['U46377'],
      }),
    targetAccountId: z
      .string()
      .min(1)
      .meta({
        description: 'Interactive Brokers account the asset is transferred to.',
        examples: ['U463756'],
      }),
    transferQuantity: z
      .number()
      .meta({ description: 'Quantity of the instrument to transfer.', examples: [100] }),
    tradingInstrument: TradingInstrumentRefSchema,
    transferPrice: z
      .number()
      .multipleOf(1e-9)
      .meta({
        description: 'If transferPrice is provided then tradeDate and settleDate are also required',
        examples: [123],
      })
      .exactOptional(),
    tradeDate: z
      .string()
      .meta({
        description: 'If tradeDate is provided then settleDate is also required',
        examples: ['2025-02-17'],
      })
      .exactOptional(),
    settleDate: z
      .string()
      .meta({
        description: 'If settleDate is provided then tradeDate is also required',
        examples: ['2025-02-25'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to transfer a position between two Interactive Brokers accounts.' })

export type InternalPositionTransferInstruction = z.infer<
  typeof InternalPositionTransferInstructionSchema
>

export const InternalServerErrorResponseSchema = z.object({
  type: z.string().meta({ examples: ['/simple'] }),
  title: z.string().meta({ examples: ['Internal Server Error'] }),
  status: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [500] }),
})

export type InternalServerErrorResponse = z.infer<typeof InternalServerErrorResponseSchema>

export const InvalidAccessTokenResponseSchema = z.object({
  type: z.string().meta({ examples: ['/simple'] }),
  title: z.string().meta({ examples: ['Unauthorized'] }),
  status: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [401] }),
  detail: z
    .string()
    .meta({ examples: ['The access token request is invalid'] })
    .exactOptional(),
})

export type InvalidAccessTokenResponse = z.infer<typeof InvalidAccessTokenResponseSchema>

export const InvalidArgumentSchema = z.object({
  field: z.string().meta({ examples: ['accountId'] }),
  description: z
    .string()
    .meta({ examples: ['Missing required parameter'] })
    .exactOptional(),
})

export type InvalidArgument = z.infer<typeof InvalidArgumentSchema>

export const IsaTransferInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U1234567'],
      }),
    providerName: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'Name of the current ISA provider; must exactly match a provider name returned by the GET ISA providers API.',
        examples: ['Hargreaves Lansdown'],
      }),
    accountAtProvider: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: "Client's account reference at the ISA provider.",
        examples: ['HL-ACC-9999'],
      }),
    totalAmountTransferredInGBP: z
      .number()
      .min(0)
      .meta({ examples: [5000] }),
    authorizationType: z
      .xor([
        z
          .any()
          .meta({ description: 'Authorize IB to sell all your investments and transfers as cash' }),
        z
          .any()
          .meta({
            description:
              'Authorize IB to transfer eligible investments, sell ineligible investments and transfers as cash',
          }),
        z
          .any()
          .meta({
            description:
              'Expect IB to further consult with you on ineligible investments. Note that this might add significant delays to the transfer',
          }),
        z.any().meta({ description: 'Current ISA contains cash only' }),
      ])
      .meta({
        description: 'How the ISA transfer should be authorized/handled.',
        examples: ['SELL_INV_AND_TRANSFER_AS_CASH'],
      }),
    signature: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description: 'Client signature authorizing the instruction.',
        examples: ['John Doe'],
      }),
  })
  .refine((val) => Object.keys(val).length >= 7)
  .refine((val) => Object.keys(val).length <= 7)
  .meta({
    description: 'Request to transfer a UK ISA to Interactive Brokers from another ISA provider.',
  })

export type IsaTransferInstruction = z.infer<typeof IsaTransferInstructionSchema>

export const ListEntryParamsSchema = z
  .looseObject({
    symbol: z
      .string()
      .meta({
        description: 'Instrument identifier. Format depends on entry type.',
        examples: ['ISIN:US0000000000'],
      })
      .exactOptional(),
    symboldesc: z
      .string()
      .meta({
        description: 'Human-readable instrument description.',
        examples: ['Bond, Example Corp - Ultimate Issuer: Example Corp, ISIN: US0000000000'],
      })
      .exactOptional(),
    val: z
      .string()
      .meta({ description: 'Internal entity identifier.', examples: ['e0000001'] })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['symbol', 'symboldesc', 'val'].includes(key) || z.string().safeParse(value).success,
    ),
  )
  .meta({
    description:
      'Instrument identifier parameters. Keys depend on entry type: ISSUER/CONID entries use `symbol`, `symboldesc`, `val`; INDUSTRY entries use `indgroup`; other types may use different keys.',
  })

export type ListEntryParams = z.infer<typeof ListEntryParamsSchema>

export const ListEntrySchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Entry ID.', examples: [300001] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'Example values: ISSUER, CONID, SYMBOL, INDUSTRY.',
        examples: ['ISSUER'],
      })
      .exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Creation timestamp in epoch milliseconds.', examples: [-807049216] })
      .exactOptional(),
    params: ListEntryParamsSchema.exactOptional(),
  })
  .meta({ description: 'A single instrument entry in a list.' })

export type ListEntry = z.infer<typeof ListEntrySchema>

export const ListDetailsResponseSchema = z
  .object({
    status: z.string().meta({ description: 'Always `ok` on success.', examples: ['ok'] }),
    listId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(2147483647n))
      .meta({ description: 'Range 1–2147483647.', examples: [2001] }),
    type: z
      .string()
      .meta({
        description: 'Example values: SYMBOL, CONID, EXCHANGE, SECTOR, ISSUERORCONID.',
        examples: ['ISSUERORCONID'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'List name.', examples: ['My Issuer List'] })
      .exactOptional(),
    description: z.string().nullable().meta({ description: 'List description.' }).exactOptional(),
    entries: z
      .array(ListEntrySchema)
      .meta({ description: 'Instrument entries. Empty array when none.' }),
  })
  .meta({ description: 'Response body for GET /external/listdetails.' })

export type ListDetailsResponse = z.infer<typeof ListDetailsResponseSchema>

export const LoginMessageSchema = z.object({
  recordDate: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  username: z.string().exactOptional(),
  messageType: z.string().exactOptional(),
  contentId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z.string().exactOptional(),
  description: z.string().exactOptional(),
  tasks: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type LoginMessage = z.infer<typeof LoginMessageSchema>

export const LoginMessageRequestSchema = z.object({
  startDate: z.iso.date(),
  endDate: z.iso.date(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .exactOptional(),
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .exactOptional(),
  status: z
    .enum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'])
    .exactOptional(),
  type: z.string().exactOptional(),
})

export type LoginMessageRequest = z.infer<typeof LoginMessageRequestSchema>

export const LoginMessageResponseSchema = z.object({
  accountId: z.string().exactOptional(),
  clearingStatus: z.string().exactOptional(),
  clearingStatusDescription: z.string().exactOptional(),
  loginMessages: z.array(LoginMessageSchema).exactOptional(),
  loginMessagePresent: z.boolean().exactOptional(),
})

export type LoginMessageResponse = z.infer<typeof LoginMessageResponseSchema>

export const MasterListEntrySchema = z
  .object({
    listId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'List ID.', examples: [2001] })
      .exactOptional(),
    byOperator: z
      .boolean()
      .meta({
        description:
          '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single list ID with its creator-type flag.' })

export type MasterListEntry = z.infer<typeof MasterListEntrySchema>

export const MasterListIdsResponseSchema = z
  .object({
    status: z.string().meta({ description: 'Always `ok` on success.', examples: ['ok'] }),
    masterUserName: z
      .string()
      .meta({ description: 'Echoed from the request.', examples: ['user1'] }),
    lists: z
      .array(MasterListEntrySchema)
      .meta({
        description:
          "Lists created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
      }),
  })
  .meta({ description: 'Response body for GET /external/listids' })

export type MasterListIdsResponse = z.infer<typeof MasterListIdsResponseSchema>

export const MasterRestrictionEntrySchema = z
  .object({
    restrictionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Restriction ID.', examples: [1001] })
      .exactOptional(),
    byOperator: z
      .boolean()
      .meta({
        description:
          '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single restriction ID with its creator-type flag.' })

export type MasterRestrictionEntry = z.infer<typeof MasterRestrictionEntrySchema>

export const MasterRestrictionsResponseSchema = z
  .object({
    status: z.string().meta({ description: 'Always `ok` on success.', examples: ['ok'] }),
    masterUserName: z
      .string()
      .meta({ description: 'Echoed from the request.', examples: ['user1'] }),
    restrictions: z
      .array(MasterRestrictionEntrySchema)
      .meta({
        description:
          "Restrictions created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
      }),
  })
  .meta({ description: 'Response body for GET /external/restrids' })

export type MasterRestrictionsResponse = z.infer<typeof MasterRestrictionsResponseSchema>

export const MissingRequiredParameterResponseSchema = z.object({
  type: z.string().meta({ examples: ['/invalid-argument'] }),
  title: z.string().meta({ examples: ['Bad Request'] }),
  status: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [400] }),
  invalidArguments: z.array(InvalidArgumentSchema).exactOptional(),
})

export type MissingRequiredParameterResponse = z.infer<
  typeof MissingRequiredParameterResponseSchema
>

export const NoSuchInstructionResponseSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'URI reference identifying the problem type.', examples: ['/simple'] }),
    title: z
      .string()
      .meta({
        description: 'Short, human-readable summary of the problem.',
        examples: ['Not found'],
      }),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'HTTP status code (404).', examples: [404] }),
    detail: z
      .string()
      .meta({
        description: 'Human-readable explanation of the problem.',
        examples: ['No such instruction found'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error response returned when the referenced instruction does not exist (HTTP 404).',
  })

export type NoSuchInstructionResponse = z.infer<typeof NoSuchInstructionResponseSchema>

export const NoSuchInstructionSetResponseSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'URI reference identifying the problem type.', examples: ['/simple'] }),
    title: z
      .string()
      .meta({
        description: 'Short, human-readable summary of the problem.',
        examples: ['Not found'],
      }),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'HTTP status code (404).', examples: [404] }),
    detail: z
      .string()
      .meta({
        description: 'Human-readable explanation of the problem.',
        examples: ['No such instruction set found'],
      })
      .exactOptional(),
    instructionSetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Identifier of the instruction set grouping the submitted instructions.',
        examples: [8389943],
      }),
  })
  .meta({
    description:
      'Error response returned when the referenced instruction set does not exist (HTTP 404).',
  })

export type NoSuchInstructionSetResponse = z.infer<typeof NoSuchInstructionSetResponseSchema>

export const OpenBankingInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U223454'],
      }),
    serviceProvider: z
      .literal('PLAID')
      .meta({ description: 'Open banking service provider.', examples: ['PLAID'] }),
    plaidOptions: z
      .object({
        completionRedirectUri: z
          .string()
          .min(0)
          .meta({
            description:
              "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
            examples: ['wonderwallet://hosted-link-complete'],
          })
          .exactOptional(),
        linkDisplayName: z
          .string()
          .meta({
            description: 'Client Name displayed on Plaid Link UI',
            examples: ['WonderWallet'],
          })
          .exactOptional(),
        isMobileApp: z
          .boolean()
          .meta({ description: 'Whether the Plaid Link session runs inside a mobile app.' })
          .exactOptional(),
      })
      .meta({ description: 'Plaid-specific options.' })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 4)
  .refine((val) => Object.keys(val).length <= 5)
  .meta({ description: 'Request to link a bank account via an open banking provider.' })

export type OpenBankingInstruction = z.infer<typeof OpenBankingInstructionSchema>

export const PendingTaskSchema = z.object({
  taskNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  formNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  formName: z.string().exactOptional(),
  action: z.string().exactOptional(),
  externalId: z.string().exactOptional(),
  state: z.string().exactOptional(),
  documentRejectReason: z.array(z.string()).exactOptional(),
  url: z.string().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
  au10tixCreatedDate: z.iso.datetime({ offset: true }).exactOptional(),
  au10tixExpiryDate: z.iso.datetime({ offset: true }).exactOptional(),
  entityId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  onlineTask: z.boolean().exactOptional(),
  requiredForApproval: z.boolean().exactOptional(),
  requiredForTrading: z.boolean().exactOptional(),
  questionIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type PendingTask = z.infer<typeof PendingTaskSchema>

export const PendingTasksResponseSchema = z.object({
  empty: z.boolean().exactOptional(),
  error: ErrorResponseSchema.exactOptional(),
  hasError: z.boolean().exactOptional(),
  errorDescription: z.string().exactOptional(),
  accountId: z.string().exactOptional(),
  status: z.string().exactOptional(),
  description: z.string().exactOptional(),
  state: z.string().exactOptional(),
  pendingTasks: z.array(PendingTaskSchema).exactOptional(),
  pendingTaskPresent: z.boolean().exactOptional(),
})

export type PendingTasksResponse = z.infer<typeof PendingTasksResponseSchema>

export const PredefinedDestinationInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    bankInstructionName: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'Name identifying the saved bank instruction / destination.',
        examples: ['Instruction'],
      }),
    bankInstructionMethod: z
      .enum(['LVP', 'SEPA', 'WIRE', 'ACH', 'CPA'])
      .meta({
        description: 'Funding method / payment rail for the bank instruction.',
        examples: ['ACH'],
      }),
    accountId: z
      .string()
      .min(1)
      .max(10)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U2323232'],
      }),
    currency: z
      .string()
      .length(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
    financialInstitution: z
      .looseObject({
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'Name of the financial institution.', examples: ['SBI BANK'] }),
        branchCode: z
          .string()
          .min(0)
          .max(32)
          .meta({ description: 'Branch code of the financial institution.' })
          .exactOptional(),
        branchCodeType: z
          .enum(['BSB_AUD', 'BANK_CODE_CAD', 'NONE'])
          .meta({ description: 'Type of the branch code.', examples: ['BSB_AUD'] })
          .exactOptional(),
        identifier: z
          .string()
          .min(1)
          .max(24)
          .meta({
            description: 'Identifier of the financial institution (e.g. SWIFT/BIC or IFSC value).',
            examples: ['SBIN001000'],
          }),
        identifierType: z
          .enum(['BIC', 'IFSC'])
          .meta({
            description: 'Type of the institution identifier (BIC or IFSC).',
            examples: ['BIC'],
          }),
        clientAccountId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description: "Client's account identifier at the financial institution.",
            examples: ['132456789'],
          }),
      })
      .refine((val) => Object.keys(val).length >= 4)
      .refine((val) => Object.keys(val).length <= 6)
      .meta({ description: 'Destination financial institution details.' }),
  })
  .refine((val) => Object.keys(val).length <= 6)
  .meta({ description: 'Request to create a predefined withdrawal destination bank instruction.' })

export type PredefinedDestinationInstruction = z.infer<
  typeof PredefinedDestinationInstructionSchema
>

export const ProblemDetailResponseSchema = z.object({
  type: z.url().exactOptional(),
  title: z.string().exactOptional(),
  status: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  detail: z.string().exactOptional(),
  instance: z.url().exactOptional(),
})

export type ProblemDetailResponse = z.infer<typeof ProblemDetailResponseSchema>

export const ProcessDocumentsPayloadSchema = z.object({
  processDocuments: ProcessDocumentsSchema.exactOptional(),
})

export type ProcessDocumentsPayload = z.infer<typeof ProcessDocumentsPayloadSchema>

export const QueryBankInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    accountId: z
      .string()
      .min(1)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U399192'],
      }),
    bankInstructionMethod: z
      .enum(['ACH', 'WIRE', 'USACH', 'CAACH', 'SEPA', 'eDDA', 'eGIRO', 'OPEN_BANKING'])
      .meta({
        description: 'Funding method / payment rail for the bank instruction.',
        examples: ['WIRE'],
      }),
  })
  .refine((val) => Object.keys(val).length <= 3)
  .meta({ description: 'Request to query saved bank instructions for an account.' })

export type QueryBankInstruction = z.infer<typeof QueryBankInstructionSchema>

export const QueryBankInstructionResultSchema = InstructionResultSchema.meta({
  description: 'Saved bank instructions for an account.',
})

export type QueryBankInstructionResult = z.infer<typeof QueryBankInstructionResultSchema>

export const QueryBankInstructionResponseSchema = z
  .intersection(
    InstructionPollingResponseSchema,
    z.object({ instructionResult: QueryBankInstructionResultSchema.exactOptional() }),
  )
  .meta({ description: 'Response containing saved bank instructions for an account.' })

export type QueryBankInstructionResponse = z.infer<typeof QueryBankInstructionResponseSchema>

export const QueryIRAContributionsSchema = z
  .object({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    accountId: z
      .string()
      .min(1)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U399192'],
      }),
    year: z
      .string()
      .length(4)
      .meta({ description: 'Contribution tax year.', examples: ['2003'] }),
  })
  .meta({ description: 'Request to query IRA contribution limits and usage for an account.' })

export type QueryIRAContributions = z.infer<typeof QueryIRAContributionsSchema>

export const QueryIRAContributionsResultSchema = z
  .intersection(
    PollingInstructionResultSchema,
    z.object({
      accountId: z
        .string()
        .meta({
          description:
            'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        }),
      year: z.string().meta({ description: 'Contribution tax year.' }),
      iraType: z.string().meta({ description: 'Type of IRA.' }),
      contributions: z
        .array(
          z.object({
            maximumContributionLimit: z
              .number()
              .meta({ description: 'Maximum contribution allowed for the year.' }),
            yearToDateContribution: z
              .number()
              .meta({ description: 'Amount contributed year-to-date.' }),
            allowedContributionLimit: z
              .number()
              .meta({ description: 'Remaining allowed contribution.' }),
          }),
        )
        .meta({ description: 'List of contribution limit records.' }),
    }),
  )
  .meta({ description: 'IRA contribution limits and usage for an account.' })

export type QueryIRAContributionsResult = z.infer<typeof QueryIRAContributionsResultSchema>

export const QueryIRAContributionsResponseSchema = z
  .intersection(
    InstructionPollingResponseSchema,
    z.object({ instructionResult: QueryIRAContributionsResultSchema.exactOptional() }),
  )
  .meta({ description: 'Response containing IRA contribution information for an account.' })

export type QueryIRAContributionsResponse = z.infer<typeof QueryIRAContributionsResponseSchema>

export const QueryRecentInstructionResultSchema = z
  .intersection(
    PollingInstructionResultSchema,
    z.object({
      instructionHistory: z
        .object({
          historyMaxDepthNumberOfDays: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Maximum look-back window, in days.' }),
          historyMaxDepthNumberOfInstruction: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Maximum number of instructions returned.' }),
          result: z
            .object({
              clientInstructionId: z
                .number()
                .meta({
                  description:
                    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
                }),
              ibInstructionId: z
                .number()
                .meta({ description: 'Funds and Banking identifier of the instruction.' }),
              instructionType: z.string().meta({ description: 'Type of the instruction.' }),
              requestDate: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date-time when the instruction was requested.' }),
              status: z.string().meta({ description: 'Processing status.' }),
              instructionSetId: z
                .number()
                .meta({
                  description:
                    'Identifier of the instruction set grouping the submitted instructions.',
                }),
            })
            .meta({ description: 'List of matching records.' }),
        })
        .meta({ description: 'Recent instruction history.' }),
    }),
  )
  .meta({ description: 'Recent instructions for an account.' })

export type QueryRecentInstructionResult = z.infer<typeof QueryRecentInstructionResultSchema>

export const QueryRecentInstructionResponseSchema = z
  .intersection(
    InstructionPollingResponseSchema,
    z.object({ instructionResult: QueryRecentInstructionResultSchema.exactOptional() }),
  )
  .meta({ description: 'Response containing recent instructions for an account.' })

export type QueryRecentInstructionResponse = z.infer<typeof QueryRecentInstructionResponseSchema>

export const QueryRecentInstructionsSchema = z
  .object({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    accountId: z
      .string()
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U399192'],
      }),
    transactionHistory: z
      .object({
        daysToGoBack: z
          .number()
          .min(1)
          .meta({
            description: 'Number of days to look back for matching instructions.',
            examples: [5],
          }),
        transactionType: z
          .enum([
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
          ])
          .meta({ description: 'Type of the transaction.', examples: ['INTERNAL_CASH_TRANSFER'] })
          .exactOptional(),
      })
      .meta({ description: 'Filter/summary of the transaction history.' }),
  })
  .meta({ description: 'Request to query recent instructions for an account.' })

export type QueryRecentInstructions = z.infer<typeof QueryRecentInstructionsSchema>

export const QueryRecentRecurringEventResultSchema = InstructionResultSchema.meta({
  description: 'Recent occurrences of a recurring instruction.',
})

export type QueryRecentRecurringEventResult = z.infer<typeof QueryRecentRecurringEventResultSchema>

export const QueryRecentRecurringEventResponseSchema = z
  .intersection(
    InstructionPollingResponseSchema,
    z.object({ instructionResult: QueryRecentRecurringEventResultSchema.exactOptional() }),
  )
  .meta({ description: 'Response containing recent occurrences of a recurring instruction.' })

export type QueryRecentRecurringEventResponse = z.infer<
  typeof QueryRecentRecurringEventResponseSchema
>

export const QueryRecentRecurringEventsSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    ibReferenceId: z
      .number()
      .min(0)
      .meta({
        description: 'Interactive Brokers global identifier of the recurring instruction request.',
        examples: [-343872793],
      }),
    numberOfTransactions: z
      .number()
      .min(1)
      .meta({ description: 'Number of recent transactions to return.', examples: [15] })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length <= 3)
  .meta({ description: 'Request to query recent occurrences of a recurring instruction.' })

export type QueryRecentRecurringEvents = z.infer<typeof QueryRecentRecurringEventsSchema>

export const QueryRecurringInstructionsSchema = z
  .object({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    accountId: z
      .string()
      .min(1)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U399192'],
      }),
  })
  .meta({ description: 'Request to query recurring instructions for an account.' })

export type QueryRecurringInstructions = z.infer<typeof QueryRecurringInstructionsSchema>

export const QueryRecurringInstructionsResultSchema = InstructionResultSchema.meta({
  description: 'Recurring instructions for an account.',
})

export type QueryRecurringInstructionsResult = z.infer<
  typeof QueryRecurringInstructionsResultSchema
>

export const QueryRecurringInstructionsResponseSchema = z
  .object({ instructionResult: QueryRecurringInstructionsResultSchema.exactOptional() })
  .meta({ description: 'Response containing recurring instructions for an account.' })

export type QueryRecurringInstructionsResponse = z.infer<
  typeof QueryRecurringInstructionsResponseSchema
>

export const QueryWithdrawableAmountsInstructionResultSchema = z
  .intersection(
    PollingInstructionResultSchema,
    z.object({
      accountId: z
        .string()
        .meta({
          description:
            'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        }),
      currency: z.string().meta({ description: 'ISO 4217 currency code (e.g. "USD").' }),
      withdrawableAmount: z.number().meta({ description: 'Amount available to withdraw.' }),
      withdrawableAmountNoBorrow: z
        .number()
        .meta({ description: 'Amount available to withdraw, excluding borrowing.' }),
      allowedTransferAmountToMaster: z
        .number()
        .meta({ description: 'Amount allowed to transfer to the master account.' }),
      allowedTransferAmountToMasterNoBorrow: z
        .number()
        .meta({
          description: 'Amount allowed to transfer to the master account, excluding borrowing.',
        }),
    }),
  )
  .meta({ description: 'Withdrawable amounts for an account.' })

export type QueryWithdrawableAmountsInstructionResult = z.infer<
  typeof QueryWithdrawableAmountsInstructionResultSchema
>

export const QueryWithdrawableAmountsResponseSchema = z
  .intersection(
    InstructionPollingResponseSchema,
    z.object({
      instructionResult: QueryWithdrawableAmountsInstructionResultSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Response containing withdrawable amounts for an account.' })

export type QueryWithdrawableAmountsResponse = z.infer<
  typeof QueryWithdrawableAmountsResponseSchema
>

export const QueryWithdrawableAmountsWithoutOriginHoldResultSchema = z
  .intersection(
    PollingInstructionResultSchema,
    z.object({
      accountId: z
        .string()
        .meta({
          description:
            'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        }),
      currency: z.string().meta({ description: 'ISO 4217 currency code (e.g. "USD").' }),
      withdrawableAmountWithoutOriginationHold: z
        .number()
        .meta({
          description: 'Amount available to withdraw excluding funds under origination hold.',
        }),
      withdrawableAmountWithoutOriginationHoldNoBorrow: z
        .number()
        .meta({
          description: 'Amount available to withdraw excluding origination hold and borrowing.',
        }),
    }),
  )
  .meta({ description: 'Withdrawable amounts excluding origination hold.' })

export type QueryWithdrawableAmountsWithoutOriginHoldResult = z.infer<
  typeof QueryWithdrawableAmountsWithoutOriginHoldResultSchema
>

export const QueryWithdrawableAmountsWithoutOriginHoldResponseSchema = z
  .intersection(
    InstructionPollingResponseSchema,
    z.object({
      instructionResult: QueryWithdrawableAmountsWithoutOriginHoldResultSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Response containing withdrawable amounts excluding origination hold.' })

export type QueryWithdrawableAmountsWithoutOriginHoldResponse = z.infer<
  typeof QueryWithdrawableAmountsWithoutOriginHoldResponseSchema
>

export const QueryWithdrawableCashEquitySchema = z
  .object({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    accountId: z
      .string()
      .min(1)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U399192'],
      }),
    currency: z
      .string()
      .length(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
  })
  .meta({ description: 'Request to query withdrawable cash and equity for an account.' })

export type QueryWithdrawableCashEquity = z.infer<typeof QueryWithdrawableCashEquitySchema>

export const QueryWithdrawableCashEquityResultSchema = z
  .intersection(
    PollingInstructionResultSchema,
    z.object({
      accountId: z
        .string()
        .meta({
          description:
            'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        }),
      currency: z.string().meta({ description: 'ISO 4217 currency code (e.g. "USD").' }),
      withdrawableCashAmount: z
        .number()
        .meta({ description: 'Cash amount available to withdraw.' }),
      availableEquityValue: z
        .number()
        .meta({ description: 'Available equity value of the account.' }),
    }),
  )
  .meta({ description: 'Withdrawable cash and equity for an account.' })

export type QueryWithdrawableCashEquityResult = z.infer<
  typeof QueryWithdrawableCashEquityResultSchema
>

export const QueryWithdrawableCashEquityResponseSchema = z
  .intersection(
    InstructionPollingResponseSchema,
    z.object({ instructionResult: QueryWithdrawableCashEquityResultSchema.exactOptional() }),
  )
  .meta({ description: 'Response containing withdrawable cash and equity for an account.' })

export type QueryWithdrawableCashEquityResponse = z.infer<
  typeof QueryWithdrawableCashEquityResponseSchema
>

export const QueryWithdrawableFundsSchema = z
  .any()
  .meta({ description: 'Request to query withdrawable funds for an account.' })

export type QueryWithdrawableFunds = z.infer<typeof QueryWithdrawableFundsSchema>

export const RegistrationTaskSchema = z.object({
  externalId: z.string().exactOptional(),
  formNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  formName: z.string().exactOptional(),
  action: z.string().exactOptional(),
  dateCompleted: z.iso.datetime({ offset: true }).exactOptional(),
  state: z.string().exactOptional(),
  questionIds: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  warning: z.string().exactOptional(),
  isRequiredForApproval: z.boolean().exactOptional(),
  isCompleted: z.boolean().exactOptional(),
  isDeclined: z.boolean().exactOptional(),
})

export type RegistrationTask = z.infer<typeof RegistrationTaskSchema>

export const RegistrationTasksResponseSchema = z.object({
  registrationTaskPresent: z.boolean().exactOptional(),
  empty: z.boolean().exactOptional(),
  error: ErrorResponseSchema.exactOptional(),
  hasError: z.boolean().exactOptional(),
  errorDescription: z.string().exactOptional(),
  accountId: z.string().exactOptional(),
  status: z.string().exactOptional(),
  description: z.string().exactOptional(),
  state: z.string().exactOptional(),
  registrationTasks: z.array(RegistrationTaskSchema).exactOptional(),
})

export type RegistrationTasksResponse = z.infer<typeof RegistrationTasksResponseSchema>

export const RequestDetailSchema = z.object({
  requestId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dateSubmitted: z.string().exactOptional(),
  status: z.string().exactOptional(),
  accountID: z.string().exactOptional(),
  requestType: z.string().exactOptional(),
})

export type RequestDetail = z.infer<typeof RequestDetailSchema>

export const RequestDetailsRequestSchema = z.object({
  startDate: z.iso.date(),
  endDate: z.iso.date(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .exactOptional(),
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .exactOptional(),
  status: z
    .enum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'])
    .exactOptional(),
})

export type RequestDetailsRequest = z.infer<typeof RequestDetailsRequestSchema>

export const RequestDetailsResponseSchema = z.object({
  requestDetails: z.array(RequestDetailSchema).exactOptional(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RequestDetailsResponse = z.infer<typeof RequestDetailsResponseSchema>

export const RequestInfoResponseSchema = z.object({
  requestId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  executedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type RequestInfoResponse = z.infer<typeof RequestInfoResponseSchema>

export const RequiredFormsRequestSchema = z.object({
  residenceCountry: z.string().exactOptional(),
  accountType: z.string().exactOptional(),
  applicantType: z.string().exactOptional(),
  processType: z.string().exactOptional(),
  ira: z.boolean().exactOptional(),
  iraType: z.string().exactOptional(),
  requestedSYEP: z.boolean().exactOptional(),
  requestedFCBP: z.boolean().exactOptional(),
  additionalAccount: z.boolean().exactOptional(),
  additionalApplicant: z.boolean().exactOptional(),
  mifidCategory: z.string().exactOptional(),
  tradingPermissions: z.array(z.string()).exactOptional(),
  capability: z.array(z.string()).exactOptional(),
  faTradingAccount: z.boolean().exactOptional(),
})

export type RequiredFormsRequest = z.infer<typeof RequiredFormsRequestSchema>

export const RequiredFormsResponseSchema = z.object({
  forms: z.array(z.string()).exactOptional(),
  error: ErrorResponseSchema.exactOptional(),
  hasError: z.boolean().exactOptional(),
  errorDescription: z.string().exactOptional(),
})

export type RequiredFormsResponse = z.infer<typeof RequiredFormsResponseSchema>

export const ResponseFileResponseSchema = z.object({
  isProcessed: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  data: z.object({}).exactOptional(),
  error: ErrorResponseSchema.exactOptional(),
  hasError: z.boolean().exactOptional(),
  errorDescription: z.string().exactOptional(),
})

export type ResponseFileResponse = z.infer<typeof ResponseFileResponseSchema>

export const RuleParamSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'Rule parameter as a single key-value object. The key is the parameter name (e.g. `orderside`) and the value is the parameter value (e.g. `ALL`).',
    examples: [{ orderside: 'ALL' }],
  })

export type RuleParam = z.infer<typeof RuleParamSchema>

export const RestrictionRuleSchema = z
  .object({
    ruleId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Rule ID within the restriction.', examples: [5001] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Example values: CLOSINGONLY, RESTRICTALLORDERS, CONCENTRATIONLIMIT, RESTRICTEDASSETCLASS, ISSUER, CONID, UNDERLYING, WHITELIST.',
        examples: ['RESTRICTALLORDERS'],
      })
      .exactOptional(),
    validityType: z
      .string()
      .meta({ description: 'GTC = Good Till Cancelled, GTD = Good Till Date.', examples: ['GTC'] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ description: 'GTD rules only. Format: MM/dd/yyyy.', examples: ['01/01/2025'] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ description: 'GTD rules only. Format: MM/dd/yyyy.', examples: ['12/31/2025'] })
      .exactOptional(),
    params: z
      .array(RuleParamSchema)
      .meta({ description: 'Rule parameters. Absent when the rule has no parameters.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A single rule within a restriction. Field order: `ruleId`, `type`, `validityType`, `startDate`/`endDate` (GTD only), `params` (absent when empty).',
  })

export type RestrictionRule = z.infer<typeof RestrictionRuleSchema>

export const RestrictionDetailsResponseSchema = z
  .object({
    status: z.string().meta({ description: 'Always `ok` on success.', examples: ['ok'] }),
    restrictionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Echoed from the request.', examples: [1001] }),
    name: z
      .string()
      .meta({ description: 'Restriction name.', examples: ['My Restriction'] })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Restriction description.' })
      .exactOptional(),
    message: z
      .string()
      .nullable()
      .meta({ description: 'Shown to users when the restriction triggers.' })
      .exactOptional(),
    applicationType: z
      .string()
      .meta({ description: 'Example values: Restrict.', examples: ['Restrict'] })
      .exactOptional(),
    usageType: z
      .string()
      .meta({ description: 'Example values: Trading, Compliance, Monitor.', examples: ['Trading'] })
      .exactOptional(),
    allowOnly: z
      .string()
      .nullable()
      .meta({
        description:
          'Null when not applicable. The value `F` returned by the database is normalized to null.',
      })
      .exactOptional(),
    matchAll: z
      .string()
      .nullable()
      .meta({
        description:
          'Null when not applicable. The value `F` returned by the database is normalized to null.',
      })
      .exactOptional(),
    isWhiteList: z
      .string()
      .meta({ description: 'Whitelist flag.', examples: ['F'] })
      .exactOptional(),
    rules: z
      .array(RestrictionRuleSchema)
      .meta({ description: 'Rules attached to this restriction. Empty array when none.' }),
    tmFrequency: z
      .string()
      .meta({
        description: 'Trade-monitoring recurrence. Present only when configured.',
        examples: ['Daily'],
      })
      .exactOptional(),
    tmFirstDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Trade-monitoring start timestamp in epoch milliseconds. Present only when configured.',
        examples: [-807049216],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for GET /external/restrdetails.' })

export type RestrictionDetailsResponse = z.infer<typeof RestrictionDetailsResponseSchema>

export const RestrictionScopeResponseSchema = z
  .object({
    status: z.string().meta({ description: 'Always `ok` on success.', examples: ['ok'] }),
    restrictionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Echoed from the request.', examples: [1001] }),
    scope: z
      .string()
      .meta({
        description:
          "The restriction's scope. One of: `Active For Family`, `Active Except`, `Active For Some`, `Inactive`.",
        examples: ['Active For Family'],
      }),
    accountIds: z
      .array(
        z
          .string()
          .nullable()
          .meta({
            description:
              'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
          }),
      )
      .nullable()
      .meta({
        description:
          'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
      })
      .exactOptional(),
    truncated: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Present only for `Active For Some`. `true` if the account list was capped at the configured limit and more accounts exist beyond it; `false` if the full list was returned. Never present for other scopes (`Active Except` is always returned in full, uncapped).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response body for GET /external/restrictionscope' })

export type RestrictionScopeResponse = z.infer<typeof RestrictionScopeResponseSchema>

export const SignedJwtEchoRequestSchema = z.object({
  iss: z
    .string()
    .meta({ examples: ['prodtester'] })
    .exactOptional(),
})

export type SignedJwtEchoRequest = z.infer<typeof SignedJwtEchoRequestSchema>

export const StatusResponseSchema = z.object({
  requestId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  problemDetail: z.record(z.string(), z.object({})).meta({ writeOnly: true }).exactOptional(),
  dateSubmitted: z.iso.datetime({ offset: true }).exactOptional(),
  fileData: FileDataSchema.exactOptional(),
})

export type StatusResponse = z.infer<typeof StatusResponseSchema>

export const StmtRequestSchema = z.object({
  accountId: z.string().meta({ description: 'account id' }),
  accountIds: z
    .array(z.string())
    .meta({ description: "array of account id's", examples: [['U123', 'U456']] })
    .exactOptional(),
  startDate: z.string().meta({ description: 'from date' }),
  endDate: z.string().meta({ description: 'to date' }),
  multiAccountFormat: z
    .string()
    .meta({ description: 'possible values are consolidate, concatenate, or customConsolidate' })
    .exactOptional(),
  cryptoConsolIfAvailable: z
    .boolean()
    .default(false)
    .meta({
      description:
        'crypto consolidate flag, If request contains any accounts with crypto segment, will turn request into Crypto Consolidated',
    })
    .exactOptional(),
  mimeType: z
    .string()
    .meta({ description: 'output format', examples: ['application/pdf, text/html, or text/csv'] })
    .exactOptional(),
  language: z
    .string()
    .default('en')
    .meta({
      description: 'two character ISO language code',
      examples: ['en, fr defaults to en (english)'],
    })
    .exactOptional(),
  gzip: z
    .boolean()
    .default(false)
    .meta({ description: 'to gzip the whole response pass true' })
    .exactOptional(),
})

export type StmtRequest = z.infer<typeof StmtRequestSchema>

export const SynchronousInstructionResponseSchema = InstructionResponseSchema.meta({
  description: 'Response for a synchronously processed instruction.',
})

export type SynchronousInstructionResponse = z.infer<typeof SynchronousInstructionResponseSchema>

export const TaskActionSchema = z.object({
  formNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type TaskAction = z.infer<typeof TaskActionSchema>

export const TaskActionResponseSchema = z.object({
  accountId: z.string().exactOptional(),
  taskAction: z.array(TaskActionSchema).exactOptional(),
})

export type TaskActionResponse = z.infer<typeof TaskActionResponseSchema>

export const TaxFormRequestSchema = z.object({
  accountId: z.string().meta({ description: 'Account id', examples: ['UXXXX'] }),
  year: z.string().meta({ description: 'Tax Year', examples: ['2023'] }),
  type: z
    .string()
    .meta({
      description:
        'Tax Form Type (can retrieve available tax documents via /api/v1/tax-documents/available)',
      examples: ['ALL,1099,1099R,1042S,8949'],
    }),
  format: z.string().meta({ description: 'format', examples: ['HTML,CSV,PDF'] }),
  gzip: z
    .boolean()
    .default(false)
    .meta({ description: 'to gzip the whole response pass true' })
    .exactOptional(),
})

export type TaxFormRequest = z.infer<typeof TaxFormRequestSchema>

export const TaxFormResponseSchema = z.object({
  data: z
    .object({
      dataType: z
        .string()
        .meta({ description: 'the data type of the value after decoding' })
        .exactOptional(),
      encoding: z.string().meta({ description: 'encoding used for the value' }).exactOptional(),
      value: z
        .string()
        .meta({
          description:
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
        })
        .exactOptional(),
      mimeType: z
        .string()
        .meta({ description: 'mimeType of document after decoding and serializing the value' })
        .exactOptional(),
      gzip: z
        .boolean()
        .meta({
          description: 'content encoding flag. Represents whether the response is compressed',
        })
        .exactOptional(),
      accept: z
        .string()
        .meta({ description: 'specify response media types that are acceptable' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type TaxFormResponse = z.infer<typeof TaxFormResponseSchema>

export const TaxVoucherJWTListWrapperSchema = z.object({
  taxVoucherRequests: z.array(TaxVoucherDTOSchema).exactOptional(),
})

export type TaxVoucherJWTListWrapper = z.infer<typeof TaxVoucherJWTListWrapperSchema>

export const TokenRequestSchema = z.object({
  scope: z.string().exactOptional(),
  clientAuthenticationMethod: z
    .enum(['none', 'private_key_jwt', 'client_secret_basic', 'client_secret_post'])
    .exactOptional(),
  clientId: z.string().exactOptional(),
  clientSecret: z.string().exactOptional(),
  clientAssertion: z.string().exactOptional(),
  clientAssertionType: z.string().exactOptional(),
})

export type TokenRequest = z.infer<typeof TokenRequestSchema>

export const TokenResponseSchema = z.object({
  access_token: z.string().meta({ description: 'The serialized access token' }).exactOptional(),
  refresh_token: z
    .string()
    .meta({ description: 'The serialized refresh token if applicable' })
    .exactOptional(),
  id_token: z
    .string()
    .meta({ description: 'The serialized ID token if applicable' })
    .exactOptional(),
  token_type: z.string().meta({ description: 'The token type (e.g., Bearer)' }).exactOptional(),
  scope: z
    .string()
    .meta({ description: 'The space-delimited list of granted scopes' })
    .exactOptional(),
  expires_in: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of seconds from now until the access token expires' })
    .exactOptional(),
})

export type TokenResponse = z.infer<typeof TokenResponseSchema>

export const TradeConfirmationRequestSchema = z.object({
  accountId: z.string().meta({ description: 'accound id', examples: ['UXXXX'] }),
  startDate: z.string().meta({ description: 'from date', examples: ['20230102'] }),
  endDate: z.string().meta({ description: 'to date', examples: ['20230115'] }),
  mimeType: z
    .string()
    .meta({ description: 'output format', examples: ['application/pdf'] })
    .exactOptional(),
})

export type TradeConfirmationRequest = z.infer<typeof TradeConfirmationRequestSchema>

export const TradeConfirmationResponseSchema = z.object({
  data: z
    .object({
      dataType: z
        .string()
        .meta({ description: 'the data type of the value after decoding' })
        .exactOptional(),
      encoding: z.string().meta({ description: 'encoding used for the value' }).exactOptional(),
      value: z
        .string()
        .meta({
          description:
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
        })
        .exactOptional(),
      mimeType: z
        .string()
        .meta({ description: 'mimeType of document after decoding and serializing the value' })
        .exactOptional(),
      gzip: z
        .boolean()
        .meta({
          description: 'content encoding flag. Represents whether the response is compressed',
        })
        .exactOptional(),
      accept: z
        .string()
        .meta({ description: 'specify response media types that are acceptable' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type TradeConfirmationResponse = z.infer<typeof TradeConfirmationResponseSchema>

export const TraditionalBankInstructionVerificationSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    bankInstructionCode: z
      .enum(['USACH', 'CAACH', 'ACHUS', 'WIRE'])
      .meta({ description: 'Code identifying the type of bank instruction.', examples: ['ACHUS'] }),
    bankInstructionName: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'Name identifying the saved bank instruction / destination.',
        examples: ['TestInstr'],
      }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U453454'],
      }),
    pendingInstructionId: z
      .number()
      .meta({
        description: 'Funds and Banking identifier of the pending instruction being verified.',
        examples: [35354345],
      }),
    creditAmount1: z
      .number()
      .meta({
        description:
          'First micro-deposit amount used to verify the bank instruction; Order is not important.',
        examples: [1],
      }),
    creditAmount2: z
      .number()
      .meta({
        description:
          'Second micro-deposit amount used to verify the bank instruction; Order is not important.',
        examples: [2],
      }),
  })
  .refine((val) => Object.keys(val).length >= 7)
  .refine((val) => Object.keys(val).length <= 7)
  .meta({
    description: 'Request to verify a pending bank instruction using micro-deposit amounts.',
  })

export type TraditionalBankInstructionVerification = z.infer<
  typeof TraditionalBankInstructionVerificationSchema
>

export const UnauthorizedAccessResponseSchema = z.object({
  type: z.string().meta({ examples: ['/simple'] }),
  title: z.string().meta({ examples: ['Unauthorized'] }),
  status: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [402] }),
  detail: z
    .string()
    .meta({ examples: ['The request cannot be fulfilled for the account'] })
    .exactOptional(),
})

export type UnauthorizedAccessResponse = z.infer<typeof UnauthorizedAccessResponseSchema>

export const UserNameAvailableResponseSchema = z.object({
  error: ErrorResponseSchema.exactOptional(),
  hasError: z.boolean().exactOptional(),
  errorDescription: z.string().exactOptional(),
  isValid: z.boolean().exactOptional(),
  isAvailable: z.boolean().exactOptional(),
  suggestedUserName: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type UserNameAvailableResponse = z.infer<typeof UserNameAvailableResponseSchema>

export const UserRestrictionsResponseSchema = z
  .object({
    status: z.string().meta({ description: 'Always `ok` on success.', examples: ['ok'] }),
    userName: z
      .string()
      .meta({
        description:
          'Echoed from the request. If the supplied `userName` was an alias, the alias is returned as-is.',
        examples: ['user1'],
      }),
    restrictionIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Restriction IDs for the user. Empty array when none.' }),
      )
      .meta({ description: 'Restriction IDs for the user. Empty array when none.' }),
  })
  .meta({ description: 'Response body for GET /external/restridsforuser' })

export type UserRestrictionsResponse = z.infer<typeof UserRestrictionsResponseSchema>

export const WithdrawFundsInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U46377'],
      }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
    amount: z
      .number()
      .multipleOf(0.01)
      .meta({ description: 'Monetary amount for the transaction.', examples: [100] }),
    bankInstructionName: z
      .string()
      .min(1)
      .max(150)
      .meta({
        description: 'Name identifying the saved bank instruction / destination.',
        examples: ['Instruction'],
      }),
    bankInstructionMethod: z
      .enum(['ACH', 'WIRE', 'SEPA'])
      .meta({
        description: 'Funding method / payment rail for the bank instruction.',
        examples: ['WIRE'],
      }),
    dateTimeToOccur: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
      })
      .exactOptional(),
    iraWithdrawalDetail: z
      .looseObject({
        fedIncomeTaxPercentage: z
          .number()
          .meta({ description: 'Federal income tax withholding percentage.', examples: [12] }),
        stateIncomeTaxPercentage: z
          .number()
          .meta({ description: 'State income tax withholding percentage.', examples: [10] }),
        stateCd: z
          .string()
          .min(1)
          .max(2)
          .meta({ description: 'Two-letter US state code for tax withholding.', examples: ['TE'] }),
        iraWithholdType: z
          .enum([
            'DIRECT_ROLLOVER',
            'ROTH_DISTRIBUTION',
            'NORMAL',
            'EARLY',
            'DEATH',
            'EXCESS_CY',
            'EXCESS_PY',
            'EXCESS_SC',
          ])
          .meta({ description: 'IRA withholding/distribution type.', examples: ['NORMAL'] }),
      })
      .refine((val) => Object.keys(val).length >= 4)
      .refine((val) => Object.keys(val).length <= 4)
      .meta({
        description: 'IRA (US Individual Retirement Account) withdrawal tax/withholding details.',
      })
      .exactOptional(),
    recurringInstructionDetail: RecurringInstructionDetailRefSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 6)
  .refine((val) => Object.keys(val).length <= 9)
  .meta({ description: 'Request to withdraw funds from an Interactive Brokers account.' })

export type WithdrawFundsInstruction = z.infer<typeof WithdrawFundsInstructionSchema>

export const WithdrawalBankInstructionSchema = z
  .looseObject({
    clientInstructionId: z
      .number()
      .meta({
        description:
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        examples: [1012983],
      }),
    currency: z
      .string()
      .min(1)
      .max(3)
      .meta({ description: 'ISO 4217 currency code (e.g. "USD").', examples: ['USD'] }),
    accountId: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        examples: ['U223454'],
      }),
    sourceDepositInstruction: z
      .object({
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description: 'Name of the source deposit instruction.',
            examples: ['Test Instruction Name'],
          })
          .exactOptional(),
        type: z
          .literal('OPEN_BANKING')
          .meta({
            description:
              'Type of the source deposit instruction the withdrawal is based on (currently only OPEN_BANKING).',
            examples: ['OPEN_BANKING'],
          }),
        ibReferenceId: z
          .number()
          .meta({
            description: 'Interactive Brokers global identifier of the request.',
            examples: [459200101],
          })
          .exactOptional(),
      })
      .meta({ description: 'Existing deposit instruction the withdrawal link is based on.' }),
  })
  .refine((val) => Object.keys(val).length >= 4)
  .refine((val) => Object.keys(val).length <= 4)
  .meta({
    description:
      'Request to create a withdrawal bank instruction based on an existing deposit link.',
  })

export type WithdrawalBankInstruction = z.infer<typeof WithdrawalBankInstructionSchema>

export const AccountAttributesSchema = z.object({
  'PrepaidCrypto-P': z
    .boolean()
    .meta({
      description:
        'Indicates whether account has a prepaid crypto segment (Crypto Plus) with PAXOS.',
    })
    .exactOptional(),
  'PrepaidCrypto-Z': z
    .boolean()
    .meta({
      description:
        'Indicates whether account has a prepaid crypto segment (Crypto Plus) with ZEROHASH.',
    })
    .exactOptional(),
  accountAlias: z
    .string()
    .nullable()
    .meta({ description: 'User-defined alias assigned to the account for easy identification.' })
    .exactOptional(),
  accountId: z
    .string()
    .meta({ description: 'Indicates the identifying number for the account.' })
    .exactOptional(),
  accountStatus: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch timestamp of account opening.' })
    .exactOptional(),
  accountTitle: z
    .string()
    .meta({
      description:
        'A name assigned to the account, typically the account holder name or business entity.',
    })
    .exactOptional(),
  accountVan: z
    .string()
    .meta({
      description:
        "The account's virtual account number, or otherwise its IB accountId if no VAN is set.",
    })
    .exactOptional(),
  acctCustType: z
    .string()
    .meta({
      description:
        'Identifies the type of client with which the account is associated, such as an individual or LLC.',
    })
    .exactOptional(),
  brokerageAccess: z
    .boolean()
    .meta({
      description:
        'Indicates whether account can receive live orders (do not mix with paper trading).',
    })
    .exactOptional(),
  businessType: z
    .enum([
      'IB_SALES',
      'IB_PROSERVE',
      'FA',
      'FA_CLIENT',
      'INTR_BROK',
      'INTR_BROK_CLIENT',
      'FD_CLIENT',
      'INSTITUTIONAL',
      'IB_DEVELOPERS',
    ])
    .meta({
      description:
        'A descriptor of the nature of the account, reflecting the responsible group within IB.',
    })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description: 'Designated account category. Only used in non-standard account structures.',
    })
    .exactOptional(),
  clearingStatus: z
    .enum(['A', 'N', 'O', 'C', 'P', 'R', 'E', 'Q'])
    .meta({
      description:
        'Status of the account with respect to clearing at IB. O is open, P pending, N new, A abandoned, C closed, R rejected.',
    })
    .exactOptional(),
  covestor: z.boolean().meta({ description: 'Indicates a Covestor account.' }).exactOptional(),
  currency: z
    .enum([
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
    ])
    .meta({ description: 'Base currency of the account.' })
    .exactOptional(),
  desc: z
    .string()
    .meta({ description: 'Internal human-readable description of the account.' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description:
        'Displayed name of the account in UI. Will reflect either the accountId or accountAlias, if set.',
    })
    .exactOptional(),
  faClient: z
    .boolean()
    .meta({ description: 'Indicates that the account is managed by a financial advisor.' })
    .exactOptional(),
  ibEntity: z
    .enum(['IBLLC-US', 'IB-CAN', 'IB-UK', 'IB-IE', 'IB-AU', 'IB-HK', 'IB-IN', 'IB-JP', 'IB-SG'])
    .meta({ description: 'IB business entity under which the account resides.' })
    .exactOptional(),
  id: z.string().meta({ description: "The account's IB accountId." }).exactOptional(),
  noClientTrading: z
    .boolean()
    .meta({ description: 'Indicates that trading by the client is disabled in the account.' })
    .exactOptional(),
  parent: z
    .object({
      accountId: z
        .string()
        .meta({ description: 'Account ID of the parent account in a multiplex account structure.' })
        .exactOptional(),
      isMChild: z
        .boolean()
        .meta({ description: 'Indicates that the given account is a multiplex child account.' })
        .exactOptional(),
      isMParent: z
        .boolean()
        .meta({
          description: 'Indicates that the given account is itself a multiplex parent account.',
        })
        .exactOptional(),
      isMultiplex: z
        .boolean()
        .meta({ description: 'Indicates that the account is a multiplex account.' })
        .exactOptional(),
      mmc: z.array(z.any()).meta({ description: 'Money manager client.' }).exactOptional(),
    })
    .meta({
      description:
        'Describes account relations in partitioned or multiplexed (segemented) account structures.',
    })
    .exactOptional(),
  trackVirtualFXPortfolio: z
    .boolean()
    .meta({ description: 'Indicates that virtual forex positions are tracked in the account.' })
    .exactOptional(),
  tradingType: z
    .enum(['IRAMRGN', 'FUTNOPT', 'GPMRGN', 'PMRGN', 'STKCASH', 'STKMRGN', 'STKNOPT'])
    .meta({
      description:
        'Internal identifier used by IB to reflect the trading permissions of the account.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        'Indicates whether the account exists in production, paper, or demo environments.',
    })
    .exactOptional(),
})

export type AccountAttributes = z.infer<typeof AccountAttributesSchema>

export const AccountSummaryResponseSchema = z
  .object({
    accountType: z
      .string()
      .meta({
        description:
          'Describes the unique account type. For standard individual accounts, an empty string is returned.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'If the account is currently non-tradeable, a status message will be dispalyed.',
      })
      .exactOptional(),
    balance: z.number().meta({ description: 'Returns the total account balance.' }).exactOptional(),
    SMA: z.number().meta({ description: 'Simple Moving Average of the account.' }).exactOptional(),
    buyingPower: z
      .number()
      .meta({ description: 'Total buying power available for the account.' })
      .exactOptional(),
    availableFunds: z
      .number()
      .meta({
        description:
          'The amount of equity you have available for trading. For both the Securities and Commodities segments, this is calculated as: Equity with Loan Value – Initial Margin.',
      })
      .exactOptional(),
    excessLiquidity: z
      .number()
      .meta({
        description: 'The amount of cash in excess of the usual requirement in your account.',
      })
      .exactOptional(),
    netLiquidationValue: z
      .number()
      .meta({ description: 'The basis for determining the price of the assets in your account.' })
      .exactOptional(),
    equityWithLoanValue: z
      .number()
      .meta({
        description:
          'The basis for determining whether you have the necessary assets to either initiate or maintain security assets.',
      })
      .exactOptional(),
    regTLoan: z
      .number()
      .meta({
        description:
          'The Federal Reserve Board regulation governing the amount of credit that broker dealers may extend to clients who borrow money to buy securities on margin.',
      })
      .exactOptional(),
    securitiesGVP: z
      .number()
      .meta({
        description:
          'Absolute value of the Long Stock Value + Short Stock Value + Long Option Value + Short Option Value + Fund Value.',
      })
      .exactOptional(),
    totalCashValue: z
      .number()
      .meta({
        description:
          'Cash recognized at the time of trade + futures P&L. This value reflects real-time currency positions, including:\n *  Trades executed directly through the FX market.\n *  Trades executed as a result of automatic IB conversions, which occur when you trade a product in a non-base currency.\n *  Trades deliberately executed to close non-base currency positions using the FXCONV destination.\n',
      })
      .exactOptional(),
    accruedInterest: z
      .number()
      .meta({
        description:
          'Accrued interest is the interest accruing on a security since the previous coupon date. If a security is sold between two payment dates, the buyer usually compensates the seller for the interest accrued, either within the price or as a separate payment.',
      })
      .exactOptional(),
    regTMargin: z
      .number()
      .meta({
        description:
          'The initial margin requirements calculated under US Regulation T rules for both the securities and commodities segment of your account.',
      })
      .exactOptional(),
    initialMargin: z
      .number()
      .meta({ description: 'The available initial margin for the account.' })
      .exactOptional(),
    maintenanceMargin: z
      .number()
      .meta({ description: 'The available maintenance margin for the account.' })
      .exactOptional(),
    cashBalances: z
      .array(
        z.object({
          currency: z
            .string()
            .meta({
              description:
                'The currency the values represent. Base currency represented as "Total (in {BaseCurrency})"\n',
            })
            .exactOptional(),
          balance: z
            .number()
            .meta({ description: 'The total available currency held in the account.' })
            .exactOptional(),
          settledCash: z
            .number()
            .meta({
              description: 'The available settled cash that can be withdrawn from the account.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'An array containing balance information for all currencies held by the account.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Successful return contianing an array of at-a-glance account details.' })

export type AccountSummaryResponse = z.infer<typeof AccountSummaryResponseSchema>

export const AdvancedOrderRejectSchema = z
  .object({
    orderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The order ID assigned by IB to the rejected order ticket.' })
      .exactOptional(),
    reqId: z
      .string()
      .meta({ description: "IB's internal identifier assigned to the returned message." })
      .exactOptional(),
    dismissable: z
      .array(z.any())
      .meta({ description: 'Indicates whether this prompt is dismissable.' })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Human-readable text of the messages emitted by IB in response to order submission.',
      })
      .exactOptional(),
    options: z
      .array(z.string())
      .meta({
        description: 'Choices available to the client in response to the rejection message.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The specific type of message returned.' })
      .exactOptional(),
    messageId: z
      .string()
      .meta({
        description: 'IB internal identifier for the nature or category of the returned message.',
      })
      .exactOptional(),
    prompt: z
      .boolean()
      .meta({
        description:
          'Indicates that the message is a prompt offering a set of decisions, one or more of which may permit the rejected order to be resubmitted.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Relates a message generated in response to the rejection of the submitted order ticket. In some cases, it may also present a mechanism to resubmit the same order following a prompted decision.',
  })

export type AdvancedOrderReject = z.infer<typeof AdvancedOrderRejectSchema>

export const AlertSchema = z
  .object({
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The order id (alert id)' })
      .exactOptional(),
    account: z
      .string()
      .meta({ description: 'The account the alert was attributed to.' })
      .exactOptional(),
    alert_name: z
      .string()
      .meta({ description: 'The requested name for the alert.' })
      .exactOptional(),
    alert_active: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(1n), z.literal(0n)]))
      .meta({ description: 'Determines if the alert is active [1] or not [0]' })
      .exactOptional(),
    order_time: z
      .string()
      .meta({ description: "UTC-formatted time of the alert's creation." })
      .exactOptional(),
    alert_triggered: z
      .boolean()
      .meta({ description: 'Confirms if the order is triggered or not.' })
      .exactOptional(),
    alert_repeatable: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(1n), z.literal(0n)]))
      .meta({ description: 'Confirms if the alert is enabled to occur more than once.' })
      .exactOptional(),
  })
  .meta({ description: 'An array containing all alerts as separate objects.' })

export type Alert = z.infer<typeof AlertSchema>

export const AlertActivationRequestSchema = z.object({
  alertId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The alert Identifier' }),
  alertActive: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.union([z.literal(1n), z.literal(0n)]))
    .meta({ description: 'Set whether or not the alert should be active (1) or inactive (0).' }),
})

export type AlertActivationRequest = z.infer<typeof AlertActivationRequestSchema>

export const AlertActivationResponseSchema = z.object({
  request_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  order_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
    })
    .exactOptional(),
  success: z
    .boolean()
    .meta({ description: 'Displays result status of alert request' })
    .exactOptional(),
  text: z
    .string()
    .meta({ description: 'Response message to clarify success status reason.' })
    .exactOptional(),
  failure_list: z
    .string()
    .meta({ description: 'If "success" returns false, will list failed order Ids' })
    .exactOptional(),
})

export type AlertActivationResponse = z.infer<typeof AlertActivationResponseSchema>

export const AlertConditionSchema = z.object({
  condition_type: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The type of condition set.' })
    .exactOptional(),
  conidex: z
    .string()
    .meta({ description: 'Returns conid and exchange in the format "conid@exchange"' })
    .exactOptional(),
  contract_description_1: z
    .string()
    .meta({ description: 'Includes relevant descriptions (if applicable).' })
    .exactOptional(),
  condition_operator: z
    .string()
    .meta({ description: 'Condition operator set for alert.' })
    .exactOptional(),
  condition_trigger_method: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'TriggerMethod value set.' })
    .exactOptional(),
  condition_value: z.string().meta({ description: 'Condition value set.' }).exactOptional(),
  condition_logic_bind: z
    .boolean()
    .meta({ description: 'Condition logic_bind value set.' })
    .exactOptional(),
  condition_time_zone: z
    .string()
    .meta({ description: 'Condition timeZone value set.' })
    .exactOptional(),
})

export type AlertCondition = z.infer<typeof AlertConditionSchema>

export const AlertCreationRequestSchema = z.object({
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'optional; used in case of modification and represent Alert Id' })
    .exactOptional(),
  alertName: z.string().meta({ description: 'Alert name.' }),
  alertMessage: z.string().meta({ description: 'Alert message which will be sent' }),
  alertRepeatable: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.union([z.literal(0n), z.literal(1n)]))
    .meta({
      description:
        "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
    }),
  email: z
    .string()
    .meta({ description: 'Email address you want to send email alerts to' })
    .exactOptional(),
  expireTime: z
    .string()
    .meta({
      description:
        'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
    })
    .exactOptional(),
  iTWSOrdersOnly: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'allow (0) or disallow (1) alerts to trigger alerts through the mobile app',
    })
    .exactOptional(),
  outsideRth: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.union([z.literal(0n), z.literal(1n)]))
    .meta({
      description:
        'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
    }),
  sendMessage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.union([z.literal(0n), z.literal(1n)]))
    .meta({ description: 'allow (1) or disallow (0) alerts to trigger email messages' })
    .exactOptional(),
  showPopup: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'allow (1) or disallow (0) alerts to trigger TWS Pop-up messages' })
    .exactOptional(),
  tif: z.enum(['GTC', 'GTD']).meta({ description: 'Time in Force duration of alert.' }),
  conditions: z
    .array(
      z.object({
        conidex: z
          .string()
          .meta({
            description: 'Concatenation of conid and exchange. Formatted as "conid@exchange"',
            examples: ['265598@SMART'],
          }),
        logicBind: z
          .enum(['a', 'o', 'n'])
          .default('a')
          .meta({
            description:
              'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
          }),
        operator: z
          .enum(['>=', '<=', '>', '<', '=='])
          .meta({
            description: 'Indicates whether the trigger should be above or below the given value.',
          }),
        timeZone: z
          .string()
          .meta({ description: 'Only needed for some MTA alert condition.' })
          .exactOptional(),
        triggerMethod: z
          .string()
          .meta({ description: 'Pass the string representation of zero, "0"' }),
        type: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(
            z.union([
              z.literal(1n),
              z.literal(3n),
              z.literal(4n),
              z.literal(5n),
              z.literal(6n),
              z.literal(7n),
              z.literal(8n),
              z.literal(9n),
            ]),
          )
          .meta({
            description:
              'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
          }),
        value: z.string().default('*').meta({ description: 'Trigger value based on Type.' }),
      }),
    )
    .meta({ description: 'Container for all conditions applied for an alert to trigger.' }),
})

export type AlertCreationRequest = z.infer<typeof AlertCreationRequestSchema>

export const AlertCreationResponseSchema = z.object({
  request_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Not applicable' })
    .exactOptional(),
  order_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The tracking number of the alert. Alert identifier internally referenced as order id.',
    })
    .exactOptional(),
  success: z
    .boolean()
    .meta({ description: 'Displays result status of alert request' })
    .exactOptional(),
  text: z
    .string()
    .meta({ description: 'Response message to clarify submission status.' })
    .exactOptional(),
  order_status: z.string().meta({ description: 'Not applicable' }).exactOptional(),
  warning_message: z.string().meta({ description: "Returns 'null'" }).exactOptional(),
})

export type AlertCreationResponse = z.infer<typeof AlertCreationResponseSchema>

export const AlertDeletionResponseSchema = z.object({
  request_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Not applicable' })
    .exactOptional(),
  order_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
    })
    .exactOptional(),
  success: z
    .boolean()
    .meta({ description: 'Displays result status of alert request' })
    .exactOptional(),
  text: z
    .string()
    .meta({ description: 'Response message to clarify success status reason.' })
    .exactOptional(),
  failure_list: z
    .string()
    .meta({ description: 'If "success" returns false, will list failed order Ids' })
    .exactOptional(),
})

export type AlertDeletionResponse = z.infer<typeof AlertDeletionResponseSchema>

export const AlertDetailsSchema = z
  .object({
    account: z.string().meta({ description: "Requestor's account ID" }).exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Alert's tracking ID. Can be used for modifying or deleting alerts." })
      .exactOptional(),
    alertName: z
      .string()
      .meta({ description: 'Human readable name of the alert.' })
      .exactOptional(),
    tif: z.string().meta({ description: 'Time in Force effective for the Alert' }).exactOptional(),
    expire_time: z
      .string()
      .meta({ description: 'Returns the UTC formatted date used in GTD orders.' })
      .exactOptional(),
    alert_active: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(1n), z.literal(0n)]))
      .meta({ description: 'Returns if the alert is active [1] or disabled [0].' })
      .exactOptional(),
    alert_repeatable: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns if the alert can be sent more than once.' })
      .exactOptional(),
    alert_email: z
      .string()
      .meta({ description: 'Returns the designated email address for sendMessage functionality.' })
      .exactOptional(),
    alert_send_message: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns whether or not the alert will send an email.' })
      .exactOptional(),
    alert_message: z
      .string()
      .meta({
        description: 'Returns the body content of what your alert will report once triggered',
      })
      .exactOptional(),
    alert_show_popup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns whether or not the alert will trigger TWS Pop-up messages' })
      .exactOptional(),
    alert_play_audio: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns whether or not the alert will play audio' })
      .exactOptional(),
    order_status: z
      .enum(['Presubmitted', 'Submitted'])
      .meta({ description: 'represent order statusAlways returns "Presubmitted".' })
      .exactOptional(),
    alert_triggered: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns whether or not the alert was triggered yet.' })
      .exactOptional(),
    fg_color: z
      .string()
      .meta({ description: 'Foreground color. Not applicable to API.' })
      .exactOptional(),
    bg_color: z
      .string()
      .meta({ description: 'Background color. Not applicable to API.' })
      .exactOptional(),
    order_not_editable: z
      .boolean()
      .meta({ description: 'Returns if the order can be edited.' })
      .exactOptional(),
    itws_orders_only: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns whether or not the alert will trigger mobile notifications.' })
      .exactOptional(),
    alert_mta_currency: z
      .string()
      .meta({
        description: 'Returns currency set for MTA alerts. Only valid for alert type 8 & 9.',
      })
      .exactOptional(),
    alert_mta_defaults: z
      .string()
      .meta({ description: 'Returns current MTA default values.' })
      .exactOptional(),
    tool_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Tracking ID for MTA alerts only. Returns 'null' for standard alerts." })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({ description: 'Returned for time-specific conditions.' })
      .exactOptional(),
    alert_default_type: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns default type set for alerts. Configured in Client Portal.' })
      .exactOptional(),
    condition_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns the total number of conditions in the alert.' })
      .exactOptional(),
    condition_outside_rth: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Returns whether or not the alert will trigger outside of regular trading hours.',
      })
      .exactOptional(),
    conditions: z
      .array(AlertConditionSchema)
      .meta({ description: 'Returns all conditions' })
      .exactOptional(),
  })
  .meta({ description: 'details of the specified alert' })

export type AlertDetails = z.infer<typeof AlertDetailsSchema>

export const AlertsSchema = z.array(AlertSchema).refine((val) => new Set(val).size === val.length)

export type Alerts = z.infer<typeof AlertsSchema>

export const AlgoParamSchema = z.object({
  guiRank: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Positional ranking for the algo. Used for Client Portal.' })
    .exactOptional(),
  defaultValue: z
    .xor([
      z.string(),
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.boolean(),
      z.number(),
    ])
    .meta({ description: 'Default parameter value. Type defined in valueClassName field' })
    .exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().meta({ description: 'Parameter name.' }).exactOptional(),
  id: z.string().meta({ description: 'Parameter identifier for the algo.' }).exactOptional(),
  description: z.string().exactOptional(),
  legalStrings: z
    .array(z.string())
    .meta({ description: 'Allowed values for the parameter.' })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description: 'States whether the parameter is required for the given algo order to place.',
    })
    .exactOptional(),
  valueClassName: z
    .enum(['String', 'Boolean', 'Time', 'Double', 'Integer'])
    .meta({ description: 'Returns the variable type of the parameter.' })
    .exactOptional(),
})

export type AlgoParam = z.infer<typeof AlgoParamSchema>

export const AlgosResponseSchema = z
  .object({
    algos: z
      .array(
        z.object({
          name: z.string().meta({ description: 'Common name of the algo' }),
          id: z.string().meta({ description: 'Algo identifier used for requests.' }),
          parameters: z.array(AlgoParamSchema).exactOptional(),
        }),
      )
      .meta({ description: 'Contains all relevant algos for the contract.' })
      .exactOptional(),
  })
  .meta({ description: 'available algos' })

export type AlgosResponse = z.infer<typeof AlgosResponseSchema>

export const AllocationMethodSchema = z
  .enum(['A', 'E', 'N', 'C', 'P', 'R', 'S'])
  .default('N')
  .meta({
    description:
      'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
  })

export type AllocationMethod = z.infer<typeof AllocationMethodSchema>

export const AllocationGroupSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name used to refer to your allocation group. This will be used while placing orders.',
    })
    .exactOptional(),
  accounts: z
    .array(
      z.object({
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The total distribution value for each sub-account for user-defined allocation methods.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The accountId of a given sub-account.' })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Contains a series of objects depicting which accounts are involved and, for user-defined allocation methods, the distribution value for each sub-account.',
    })
    .exactOptional(),
  default_method: AllocationMethodSchema.exactOptional(),
})

export type AllocationGroup = z.infer<typeof AllocationGroupSchema>

export const AllocationGroupsSchema = z.object({
  data: z
    .array(
      z.object({
        allocation_method: AllocationMethodSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Represents the total number of sub-accounts within the group.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name set for the given allocation group.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'array, which contains all allocation groups under the advisor account' })
    .exactOptional(),
})

export type AllocationGroups = z.infer<typeof AllocationGroupsSchema>

export const AllocationResponseSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Response identifier.', examples: ['getAllocation'] })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'Three character currency code. Currency of NAV values, as specified in the request.',
      examples: ['USD'],
    })
    .exactOptional(),
  realtime: z
    .boolean()
    .meta({ description: 'true indicates the response is for current day data.' })
    .exactOptional(),
  date: z
    .string()
    .meta({
      description: 'The as-of date for the NAV and allocations. Formatted as yyyymmdd.',
      examples: ['20240611'],
    })
    .exactOptional(),
  allocations: z
    .record(
      z.string(),
      z.object({
        long: z
          .object({
            total: z
              .object({
                nav: z
                  .number()
                  .meta({ description: 'Total NAV for long positions.' })
                  .exactOptional(),
                weight: z
                  .number()
                  .meta({
                    description:
                      'Total weight for long positions. Multiply by 100 to get as percentage.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            items: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Identifier for the category.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'English display name of the category.' })
                    .exactOptional(),
                  nav: z
                    .number()
                    .meta({ description: 'Amount held in this category. Precision 8.' })
                    .exactOptional(),
                  weight: z
                    .number()
                    .meta({
                      description:
                        'Proportion of the long portfolio held in this category. Multiply by 100 to get as percentage.',
                    })
                    .exactOptional(),
                  color: z
                    .string()
                    .meta({ description: 'RGB color code in hex format.', examples: ['#007aa0'] })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Long allocation entries.' })
              .exactOptional(),
          })
          .meta({ description: 'Long positions allocation breakdown.' })
          .exactOptional(),
        short: z
          .object({
            total: z
              .object({
                nav: z
                  .number()
                  .meta({ description: 'Total NAV for short positions.' })
                  .exactOptional(),
                weight: z
                  .number()
                  .meta({
                    description:
                      'Total weight for short positions. Multiply by 100 to get as percentage.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            items: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Identifier for the category.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'English display name of the category.' })
                    .exactOptional(),
                  nav: z
                    .number()
                    .meta({ description: 'Amount held in this category. Precision 8.' })
                    .exactOptional(),
                  weight: z
                    .number()
                    .meta({
                      description:
                        'Proportion of the short portfolio held in this category. Multiply by 100 to get as percentage.',
                    })
                    .exactOptional(),
                  color: z
                    .string()
                    .meta({ description: 'RGB color code in hex format.', examples: ['#007aa0'] })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Short allocation entries.' })
              .exactOptional(),
          })
          .meta({ description: 'Short positions allocation breakdown.' })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Object keyed by allocation type (FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, or COUNTRY). When type=ALL is requested, multiple keys may be present.\n',
    })
    .exactOptional(),
  excluded: z
    .array(z.string())
    .meta({
      description: 'Requested accounts that were not included in the result due to an error.',
    })
    .exactOptional(),
  warning: z.string().meta({ description: 'Warning message, if any.' }).exactOptional(),
})

export type AllocationResponse = z.infer<typeof AllocationResponseSchema>

export const FundsSchema = z
  .object({
    current_available: z
      .string()
      .meta({ description: 'Describes currently avialable funds in your account for trading.' })
      .exactOptional(),
    current_excess: z
      .string()
      .meta({ description: 'Describes total value of the account.' })
      .exactOptional(),
    'Prdctd Pst-xpry Excss': z
      .string()
      .meta({ description: 'Displays predicted post-expiration account value.' })
      .exactOptional(),
    'Lk Ahd Avlbl Fnds': z
      .string()
      .meta({ description: 'This value reflects your available funds at the next margin change.' })
      .exactOptional(),
    overnight_available: z
      .string()
      .meta({ description: 'Describes available funds for overnight trading.' })
      .exactOptional(),
    overnight_excess: z
      .string()
      .meta({
        description:
          'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains commodities specific fund values.' })

export type Funds = z.infer<typeof FundsSchema>

export const AvailableFundsResponseSchema = z
  .object({
    total: z
      .object({
        current_available: z
          .string()
          .meta({ description: 'Describes currently avialable funds in your account for trading.' })
          .exactOptional(),
        current_excess: z
          .string()
          .meta({ description: 'Describes total value of the account.' })
          .exactOptional(),
        'Prdctd Pst-xpry Excss': z
          .string()
          .meta({ description: 'Displays predicted post-expiration account value.' })
          .exactOptional(),
        'Lk Ahd Avlbl Fnds': z
          .string()
          .meta({
            description: 'This value reflects your available funds at the next margin change.',
          })
          .exactOptional(),
        'Lk Ahd Excss Lqdty': z
          .string()
          .meta({
            description:
              '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
          })
          .exactOptional(),
        overnight_available: z
          .string()
          .meta({ description: 'Describes available funds for overnight trading.' })
          .exactOptional(),
        overnight_excess: z
          .string()
          .meta({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
          })
          .exactOptional(),
        buying_power: z
          .string()
          .meta({
            description:
              'Describes the total buying power of the account including existing balance with margin.',
          })
          .exactOptional(),
        leverage: z
          .string()
          .meta({ description: 'Describes the total combined leverage.' })
          .exactOptional(),
        'Lk Ahd Nxt Chng': z
          .string()
          .meta({
            description: "Describes when the next 'Look Ahead' calculation will take place.",
          })
          .exactOptional(),
        day_trades_left: z
          .string()
          .meta({
            description:
              'Describes the number of trades remaining before flagging the Pattern Day Trader status. "Unlimited" is used for existing Pattern Day Traders.',
          })
          .exactOptional(),
      })
      .meta({ description: 'total values' })
      .exactOptional(),
    'Crypto at Paxos': FundsSchema.exactOptional(),
    commodities: FundsSchema.exactOptional(),
    securities: z
      .object({
        current_available: z
          .string()
          .meta({ description: 'Describes currently avialable funds in your account for trading.' })
          .exactOptional(),
        current_excess: z
          .string()
          .meta({ description: 'Describes total value of the account.' })
          .exactOptional(),
        'Prdctd Pst-xpry Excss': z
          .string()
          .meta({ description: 'Displays predicted post-expiration account value.' })
          .exactOptional(),
        SMA: z.string().exactOptional(),
        'Lk Ahd Avlbl Fnds': z
          .string()
          .meta({
            description: 'This value reflects your available funds at the next margin change.',
          })
          .exactOptional(),
        'Lk Ahd Excss Lqdty': z
          .string()
          .meta({
            description:
              '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
          })
          .exactOptional(),
        overnight_available: z
          .string()
          .meta({ description: 'Describes available funds for overnight trading.' })
          .exactOptional(),
        overnight_excess: z
          .string()
          .meta({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
          })
          .exactOptional(),
        leverage: z
          .string()
          .meta({ description: 'Describes the total combined leverage.' })
          .exactOptional(),
      })
      .meta({ description: 'Contains an overview of Security specific fund values.' })
      .exactOptional(),
  })
  .meta({
    description: 'Contains a combined overview of Commidity, Security and Crypto fund values.',
  })

export type AvailableFundsResponse = z.infer<typeof AvailableFundsResponseSchema>

export const BondFiltersResponseSchema = z.object({
  bondFilters: z
    .array(
      z.object({
        displayText: z
          .enum(['Maturity Date', 'Issue Date', 'Coupon', 'Currency'])
          .meta({
            description:
              'An identifier used to document returned options/values. This can be thought of as a key value.',
          })
          .exactOptional(),
        columnId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Used for user interfaces. Internal use only.' })
          .exactOptional(),
        options: z
          .array(
            z.object({
              text: z
                .string()
                .meta({
                  description:
                    'In some instances, a text value will be returned, which indicates the standardized value format such as plaintext dates, rather than solely numerical values.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'Returns value directly correlating to the displayText key. This may include exchange, maturity date, issue date, coupon, or currency.',
                }),
            }),
          )
          .meta({
            description:
              'Contains all objects with values corresponding to the parent displayText key.',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Contains all filters pertaining to the given issuerId' })
    .exactOptional(),
})

export type BondFiltersResponse = z.infer<typeof BondFiltersResponseSchema>

export const BrokerageSessionInitRequestSchema = z.object({
  publish: z
    .boolean()
    .meta({
      description:
        'publish brokerage session token at the same time when brokerage session initialized. If set false, then session token should be published before calling init. Setting true is preferred way.',
    })
    .exactOptional(),
  compete: z
    .boolean()
    .meta({
      description:
        'Determines if other brokerage sessions should be disconnected to prioritize this connection.',
    })
    .exactOptional(),
})

export type BrokerageSessionInitRequest = z.infer<typeof BrokerageSessionInitRequestSchema>

export const BrokerageSessionStatusSchema = z.object({
  authenticated: z
    .boolean()
    .meta({ description: 'Returns whether your brokerage session is authenticated or not.' })
    .exactOptional(),
  established: z
    .boolean()
    .meta({
      description:
        'Returns whether your brokerage session is fully established and ready to handle requests. Set to true when the login message is received from underlying brokerage infrastructure, indicating authentication is complete and account information is loaded.',
    })
    .exactOptional(),
  competing: z
    .boolean()
    .meta({
      description: 'Returns whether you have a competing brokerage session in another connection.',
    })
    .exactOptional(),
  connected: z
    .boolean()
    .meta({ description: 'Returns whether you are connected to the gateway or not.' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'A message about your authenticate status if any.' })
    .exactOptional(),
  MAC: z.string().meta({ description: 'Device MAC information.' }).exactOptional(),
  serverInfo: z
    .object({
      serverName: z
        .string()
        .meta({ description: 'IBKR server information. Internal use only.' })
        .exactOptional(),
      serverVersion: z
        .string()
        .meta({ description: 'IBKR version information. Internal use only.' })
        .exactOptional(),
    })
    .exactOptional(),
  hardware_info: z.string().meta({ description: 'Client Portal use only.' }).exactOptional(),
  fail: z
    .string()
    .meta({ description: 'Returns the reason for failing to retrieve authentication status.' })
    .exactOptional(),
})

export type BrokerageSessionStatus = z.infer<typeof BrokerageSessionStatusSchema>

export const TwsInvestDivestCashTransferSchema = z
  .object({
    account: z
      .string()
      .meta({ description: 'Account the cash transfer applies to.' })
      .exactOptional(),
    amt: z
      .string()
      .meta({ description: 'Amount of cash to transfer, expressed in `ccy`.' })
      .exactOptional(),
    batchNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Batch grouping used to order the submitted transfers.' })
      .exactOptional(),
    ccy: z
      .string()
      .meta({ description: 'Currency of the cash transfer (ISO 4217).' })
      .exactOptional(),
    destinationModel: z.string().meta({ description: 'Model receiving the cash.' }).exactOptional(),
    sourceModel: z
      .string()
      .meta({
        description: 'Model supplying the cash (e.g. `Core` for the independent cash pool).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Cash transfer between a source and destination model produced by the TWS invest/divest planner.',
  })

export type TwsInvestDivestCashTransfer = z.infer<typeof TwsInvestDivestCashTransferSchema>

export const CashAnalyzerResponseSchema = z
  .object({
    cashTransfers: z
      .array(TwsInvestDivestCashTransferSchema)
      .meta({ description: 'Cash transfers required by the current allocation plan.' })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({ description: 'Error message produced by the analyzer, or `null` if none.' })
      .exactOptional(),
    fxconvorders: z
      .array(z.object({}))
      .meta({ description: 'FX conversion orders required to fund the plan.' })
      .exactOptional(),
    marginWarning: z
      .boolean()
      .meta({ description: 'True if the plan would trigger a margin warning.' })
      .exactOptional(),
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier echoed from the originating request.' })
      .exactOptional(),
    subscriptionStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Describes if the model is in polling mode.' })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Signifies that the analyzer completed successfully.' })
      .exactOptional(),
    transfersInstructionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response envelope returned by `/fa/model/cash-analyzer`, summarizing the cash transfers, FX conversion orders, and margin warnings for the currently pending model allocation plan.\n',
  })

export type CashAnalyzerResponse = z.infer<typeof CashAnalyzerResponseSchema>

export const CategoryTreeResponseSchema = z.object({
  categories: z
    .object({
      categoryId: z
        .object({
          name: z.string().meta({ description: 'Category name.' }).exactOptional(),
          parent_id: z
            .string()
            .meta({ description: 'Identifier of parent category (if applicable).' })
            .exactOptional(),
          markets: z
            .object({
              name: z
                .string()
                .meta({ description: "Market contract's full name." })
                .exactOptional(),
              symbol: z
                .string()
                .meta({ description: "Market contract's trading symbol." })
                .exactOptional(),
              exchange: z
                .string()
                .meta({ description: "Market contract's listing exchange." })
                .exactOptional(),
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Market contract identifier.' })
                .exactOptional(),
            })
            .meta({ description: 'List of affiliated markets (if applicable).' })
            .exactOptional(),
        })
        .meta({ description: 'Category identifier.' })
        .exactOptional(),
    })
    .meta({
      description: 'A JSON object containing all category IDs and their relevant information.',
    })
    .exactOptional(),
})

export type CategoryTreeResponse = z.infer<typeof CategoryTreeResponseSchema>

export const IndividualComboPositionSchema = z.object({
  acctId: z
    .string()
    .meta({ description: 'IB accountId of an account with a position in the requested conid.' })
    .exactOptional(),
  assetClass: z
    .string()
    .meta({ description: 'Asset class of the requested instrument.' })
    .exactOptional(),
  avgCost: z
    .number()
    .meta({ description: "The account's average cost for its position." })
    .exactOptional(),
  avgPrice: z
    .number()
    .meta({ description: "The account's average price for its position." })
    .exactOptional(),
  conExchMap: z.array(z.any()).exactOptional(),
  conid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'IB contract ID for the instrument.' })
    .exactOptional(),
  contractDesc: z
    .string()
    .meta({ description: 'Human-readable description of the instrument.' })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'Currency in which the instrument trades.' })
    .exactOptional(),
  exchs: z.object({}).nullable().exactOptional(),
  exerciseStyle: z
    .string()
    .nullable()
    .meta({ description: 'Style of exercise for options.' })
    .exactOptional(),
  expiry: z
    .string()
    .meta({ description: 'Expiration of instrument, if applicable.' })
    .exactOptional(),
  mktPrice: z
    .number()
    .meta({ description: "Current market price of the instrument, in the instrument's currency." })
    .exactOptional(),
  mktValue: z
    .number()
    .meta({
      description:
        "Current market value of the account's position in the instrument, in the instrument's currency.",
    })
    .exactOptional(),
  multiplier: z
    .number()
    .meta({ description: "Instrument's multiplier, if applicable." })
    .exactOptional(),
  position: z
    .number()
    .meta({ description: 'Size of position in units of instrument.' })
    .exactOptional(),
  putOrCall: z
    .enum(['P', 'C', 'None'])
    .meta({ description: 'The right of an options contract, if applicable.' })
    .exactOptional(),
  realizedPnl: z
    .number()
    .meta({ description: "Realized PnL for the instrument in the instrument's currency." })
    .exactOptional(),
  strike: z
    .string()
    .meta({ description: 'Strike price, if applicable. Returned as string.' })
    .exactOptional(),
  undConid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Contract ID of underlying instrument, if applicable.' })
    .exactOptional(),
  unrealizedPnl: z
    .number()
    .meta({ description: 'Unrealized PnL for the instrument in the account.' })
    .exactOptional(),
})

export type IndividualComboPosition = z.infer<typeof IndividualComboPositionSchema>

export const ComboPositionResponseSchema = z
  .array(
    z.object({
      description: z
        .string()
        .meta({ description: 'The ratio and conids included in the position.' })
        .exactOptional(),
      legs: z
        .array(
          z.object({
            conid: z
              .string()
              .meta({ description: 'Contract identifier of the given leg.' })
              .exactOptional(),
            ratio: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Ratio of the leg compared to the quantity.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of the legs that make up a position.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Internal identifier of a combination position.' })
        .exactOptional(),
      positions: z
        .array(IndividualComboPositionSchema)
        .meta({ description: 'List of the positions that make up a combination.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Array of objects each containing a single combo position.' })

export type ComboPositionResponse = z.infer<typeof ComboPositionResponseSchema>

export const ContractInfoSchema = z.object({
  cfi_code: z
    .string()
    .meta({ description: 'Classification of Financial Instrument codes' })
    .exactOptional(),
  symbol: z.string().meta({ description: 'Underlying symbol' }).exactOptional(),
  cusip: z
    .string()
    .nullable()
    .meta({ description: 'Returns the CUSIP for the given instrument. Only used in BOND trading.' })
    .exactOptional(),
  expiry_full: z
    .string()
    .meta({ description: 'Returns the expiration month of the contract.' })
    .exactOptional(),
  con_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Indicates the contract identifier of the given contract.' })
    .exactOptional(),
  maturity_date: z
    .string()
    .meta({ description: 'Indicates the final maturity date of the given contract.' })
    .exactOptional(),
  industry: z
    .string()
    .meta({ description: 'Specific group of companies or businesses.' })
    .exactOptional(),
  instrument_type: z
    .string()
    .meta({ description: 'Asset class of the instrument.' })
    .exactOptional(),
  trading_class: z
    .string()
    .meta({ description: 'Designated trading class of the contract.' })
    .exactOptional(),
  valid_exchanges: z
    .string()
    .meta({ description: 'Comma separated list of support exchanges or trading venues.' })
    .exactOptional(),
  allow_sell_long: z
    .boolean()
    .meta({ description: 'Allowed to sell shares you own.' })
    .exactOptional(),
  is_zero_commission_security: z
    .boolean()
    .meta({ description: 'Indicates if the contract supports zero commission trading.' })
    .exactOptional(),
  local_symbol: z
    .string()
    .meta({
      description: "Contract's symbol from primary exchange. For options it is the OCC symbol.",
    })
    .exactOptional(),
  contract_clarification_type: z.string().exactOptional(),
  classifier: z.string().exactOptional(),
  currency: z
    .string()
    .meta({ description: 'Base currency contract is traded in.' })
    .exactOptional(),
  text: z
    .string()
    .meta({
      description: 'Indicates the display name of the contract, as shown with Client Portal.',
    })
    .exactOptional(),
  underlying_con_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Underlying contract identifier for the requested contract.' })
    .exactOptional(),
  r_t_h: z
    .boolean()
    .meta({
      description: 'Indicates if the contract can be traded outside regular trading hours or not.',
    })
    .exactOptional(),
  multiplier: z
    .string()
    .meta({ description: 'Indicates the multiplier of the contract.' })
    .exactOptional(),
  underlying_issuer: z
    .string()
    .meta({ description: 'Indicates the issuer of the underlying.' })
    .exactOptional(),
  contract_month: z
    .string()
    .meta({ description: 'Indicates the year and month the contract expires.' })
    .exactOptional(),
  company_name: z
    .string()
    .meta({ description: 'Indicates the name of the company or index.' })
    .exactOptional(),
  smart_available: z
    .boolean()
    .meta({ description: 'Indicates if the contract can be smart routed or not.' })
    .exactOptional(),
  exchange: z
    .string()
    .meta({ description: 'Indicates the primary exchange for which the contract can be traded.' })
    .exactOptional(),
  category: z
    .string()
    .meta({ description: 'Indicates the industry category of the instrument.' })
    .exactOptional(),
})

export type ContractInfo = z.infer<typeof ContractInfoSchema>

export const ContractRulesSchema = z
  .object({
    algoEligible: z
      .boolean()
      .meta({ description: 'Indicates if the contract can trade algos or not.' })
      .exactOptional(),
    allOrNoneEligible: z
      .boolean()
      .meta({ description: 'indicates all or non option is eligible for given contract.' })
      .exactOptional(),
    costReport: z
      .boolean()
      .meta({
        description:
          'Indicates whether or not a cost report has been requested (Client Portal only).',
      })
      .exactOptional(),
    canTradeAcctIds: z
      .array(z.string())
      .meta({ description: 'Indicates permitted accountIDs that may trade the contract.' })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({
        description:
          'If rules information can not be received for any reason, it will be expressed here.',
      })
      .exactOptional(),
    orderTypes: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description: 'Indicates permitted order types for use with standard quantity trading.',
      })
      .exactOptional(),
    ibAlgoTypes: z
      .array(
        z.enum([
          'limit',
          'stop_limit',
          'lit',
          'trailing_stop_limit',
          'relative',
          'marketonclose',
          'limitonclose',
        ]),
      )
      .meta({ description: 'Indicates permitted algo types for use with the given contract.' })
      .exactOptional(),
    fraqTypes: z
      .array(
        z.enum([
          'limit',
          'market',
          'stop',
          'stop_limit',
          'mit',
          'lit',
          'trailing_stop',
          'trailing_stop_limit',
        ]),
      )
      .meta({ description: 'Indicates permitted order types for use with fractional trading.' })
      .exactOptional(),
    forceOrderPreview: z
      .boolean()
      .meta({
        description: 'Indicates if the order preview is forced upon the user before submission.',
      })
      .exactOptional(),
    cqtTypes: z
      .array(
        z.enum([
          'limit',
          'market',
          'stop',
          'stop_limit',
          'mit',
          'lit',
          'trailing_stop',
          'trailing_stop_limit',
        ]),
      )
      .meta({ description: 'Indicates accepted order types for use with cash quantity.' })
      .exactOptional(),
    orderDefaults: z
      .object({
        LMT: z
          .object({
            LP: z
              .string()
              .meta({ description: 'Indicates a Limit Price default value.' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({ description: 'Indicates default order type for the given security type.' })
      .exactOptional(),
    orderTypesOutside: z
      .array(z.enum(['limit', 'stop_limit', 'lit', 'trailing_stop_limit', 'relative']))
      .meta({
        description: 'Indicates permitted order types for use outside of regular trading hours.',
      })
      .exactOptional(),
    defaultSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Default total quantity value for orders.' })
      .exactOptional(),
    cashSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Default cash value quantity.' })
      .exactOptional(),
    sizeIncrement: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Indicates quantity increase for the contract.' })
      .exactOptional(),
    tifTypes: z
      .array(
        z
          .string()
          .meta({
            description:
              'Defines supported time in force values by order types.  Returned in the format of `{TIF}/{OrderType},{OrderType}`. If an `a` is displayed, the tif is supported with algos. If an `o` is displayed, the tif is supported outside of regular trading hours.\n',
          }),
      )
      .meta({ description: 'Indicates allowed tif types supported for the contract.' })
      .exactOptional(),
    fractionsInTif: z
      .boolean()
      .meta({
        description:
          'When true, fractional and cash-quantity support depends on the TIF.  Fractional size is allowed only if the selected tifTypes entry has fqt and the order type is in fraqTypes.  Cash quantity is allowed only if the entry has cqt and the order type is cqtTypes. When the field is absent, the existing behavior applies.\n',
      })
      .exactOptional(),
    tifDefaults: z
      .object({
        TIF: z
          .enum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'])
          .meta({ description: 'The default TIF type for orders.' })
          .exactOptional(),
        SIZE: z
          .string()
          .meta({ description: 'The default size value for orders.' })
          .exactOptional(),
        DEFAULT_ACCT: z
          .string()
          .meta({ description: 'default account (multi account only)' })
          .exactOptional(),
        PMALGO: z.boolean().exactOptional(),
      })
      .meta({
        description:
          "Object containing details about your TIF value defaults. These defaults can be viewed and modified in TWS's within the Global Configuration.\n",
      })
      .exactOptional(),
    limitPrice: z
      .number()
      .meta({ description: 'Default limit price for the given contract.' })
      .exactOptional(),
    stopPrice: z
      .number()
      .meta({ description: 'Default stop price for the given contract.' })
      .exactOptional(),
    orderOrigination: z
      .string()
      .nullable()
      .meta({
        description:
          'Order origin designation for US securities options and Options Clearing Corporation',
      })
      .exactOptional(),
    preview: z
      .boolean()
      .meta({ description: 'Indicates if the order preview is required (for client portal only)' })
      .exactOptional(),
    displaySize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Standard display increment rule for the instrument.' })
      .exactOptional(),
    fraqInt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Indicates decimal places for fractional order size.' })
      .exactOptional(),
    cashCcy: z
      .string()
      .meta({ description: 'Indicates base currency for the instrument.' })
      .exactOptional(),
    cashQtyIncr: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Indicates cash quantity increment rules.' })
      .exactOptional(),
    priceMagnifier: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          "Signifies the magnifier of a given contract. This is separate from the price multiplier, and will typically return 'null'\n",
      })
      .exactOptional(),
    negativeCapable: z
      .boolean()
      .meta({
        description:
          'Indicates if the value of the contract can be negative (true) or if it is always positive (false).',
      })
      .exactOptional(),
    incrementType: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Indicates the type of increment style.' })
      .exactOptional(),
    incrementRules: z
      .array(
        z.object({
          lowerEdge: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
            })
            .exactOptional(),
          increment: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The price of the instrument must be submitted as a mulitple of the increment value.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Indicates increment rule values including lowerEdge and increment value.',
      })
      .exactOptional(),
    hasSecondary: z.boolean().exactOptional(),
    modTypes: z
      .array(z.any())
      .meta({ description: 'Lists the available order types supported when modifying the order.' })
      .exactOptional(),
    increment: z
      .number()
      .meta({ description: 'Minimum increment values for prices' })
      .exactOptional(),
    incrementDigits: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of decimal places to indicate the increment value.' })
      .exactOptional(),
  })
  .meta({ description: 'detailed contract information' })

export type ContractRules = z.infer<typeof ContractRulesSchema>

export const CurrencyPairsSchema = z.record(
  z.string(),
  z.array(
    z.object({
      symbol: z
        .string()
        .meta({ description: 'The official symbol of the given currency pair.' })
        .exactOptional(),
      conid: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The official contract identifier of the given currency pair.' })
        .exactOptional(),
      ccyPair: z.string().meta({ description: 'Returns the symbol counterpart.' }).exactOptional(),
    }),
  ),
)

export type CurrencyPairs = z.infer<typeof CurrencyPairsSchema>

export const DeliveryOptionsSchema = z.object({
  E: z
    .array(
      z.object({
        NM: z
          .string()
          .meta({ description: 'Returns the human readable device name.' })
          .exactOptional(),
        I: z.string().meta({ description: 'Returns the deice identifier.' }).exactOptional(),
        UI: z.string().meta({ description: 'Returns the unique device ID.' }).exactOptional(),
        A: z.string().meta({ description: 'Device is enabled or not.' }).exactOptional(),
      }),
    )
    .meta({ description: 'Returns an array of device information.' })
    .exactOptional(),
  M: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Email option is enabled or not.' })
    .exactOptional(),
})

export type DeliveryOptions = z.infer<typeof DeliveryOptionsSchema>

export const DetailedContractInformationSchema = z
  .looseObject({
    currencyType: z
      .string()
      .meta({
        description:
          'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
      })
      .exactOptional(),
    rc: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns the data identifier (Internal Use Only).' })
      .exactOptional(),
    view: z
      .array(z.string())
      .meta({ description: 'Returns the accountIds being viewed and returned.' })
      .exactOptional(),
    nd: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns the total data points.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Returns the request identifier, getPerformanceAllPeriods.' })
      .exactOptional(),
    included: z
      .array(z.string())
      .meta({ description: 'Returns an array containing accounts reviewed.' })
      .exactOptional(),
    pm: z
      .string()
      .meta({ description: 'Portfolio Measure. Used to indicate TWR or MWR values returned.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['currencyType', 'rc', 'view', 'nd', 'id', 'included', 'pm'].includes(key) ||
        z
          .looseObject({
            lastSuccessfulUpdate: z
              .string()
              .meta({
                description:
                  'Returns the datetime in EST of the last successful call to the /pa endpoint.',
              })
              .exactOptional(),
            start: z
              .string()
              .meta({ description: 'Returns the start date of the request range.' })
              .exactOptional(),
            periods: z
              .array(z.string())
              .meta({
                description:
                  'Returns the valid period values returned by the /pa/allperiods endpoint.',
              })
              .exactOptional(),
            end: z
              .string()
              .meta({ description: 'Returns the end date of the request range.' })
              .exactOptional(),
            baseCurrency: z
              .string()
              .meta({ description: 'Clarifies the base currency of the primary accountId.' })
              .exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['lastSuccessfulUpdate', 'start', 'periods', 'end', 'baseCurrency'].includes(key) ||
                z
                  .object({
                    cps: z
                      .array(z.number())
                      .meta({
                        description:
                          'Returns the object containing the Cumulative performance data. Correlates to the same index position of data reutnred by the "nav" field.',
                      })
                      .exactOptional(),
                    dates: z
                      .array(z.string())
                      .meta({
                        description: 'Returns the dates corresponding to the frequency of data.',
                      })
                      .exactOptional(),
                    freq: z
                      .string()
                      .meta({ description: 'Returns the determining frequency of the data range.' })
                      .exactOptional(),
                    nav: z
                      .array(z.number())
                      .meta({
                        description:
                          'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
                      })
                      .exactOptional(),
                    startNav: z
                      .object({
                        date: z
                          .string()
                          .meta({
                            description:
                              "Returns the starting date for the current period's NAV range.",
                          })
                          .exactOptional(),
                        val: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'Returns the inital NAV value of {Period Range} from the current date.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Returns the starting data for the current NAV details.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Returns the performance data for the given period value.' })
                  .safeParse(value).success,
            ),
          )
          .meta({
            description: 'Contains the relevant performance data for the specified accountId.',
          })
          .safeParse(value).success,
    ),
  )

export type DetailedContractInformation = z.infer<typeof DetailedContractInformationSchema>

export const DisclaimerInfoSchema = z.object({
  FC: z
    .string()
    .meta({ description: 'Returns the Typecode for the given disclaimer.' })
    .exactOptional(),
  DT: z.string().meta({ description: 'Returns the Disclaimer message.' }).exactOptional(),
})

export type DisclaimerInfo = z.infer<typeof DisclaimerInfoSchema>

export const DynAccountSearchResponseSchema = z.object({
  matchedAccounts: z
    .array(
      z.object({
        accountId: z
          .string()
          .meta({
            description: 'Returns a matching account ID that corresponds to the matching value.',
          })
          .exactOptional(),
        alias: z
          .string()
          .meta({
            description:
              'Returns the corresponding alias or alternative name for the specific account ID. May be a duplicate of the accountId value in most cases.',
          })
          .exactOptional(),
        allocationId: z
          .string()
          .meta({
            description: 'Returns the allocation identifier used internally for the account.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Contains a series of objects that pertain to the account information requested.',
    })
    .exactOptional(),
  pattern: z
    .string()
    .meta({ description: 'Displays the searchPattern used for the request.' })
    .exactOptional(),
})

export type DynAccountSearchResponse = z.infer<typeof DynAccountSearchResponseSchema>

export const ErrorOnlyResponseSchema = z.object({
  error: z.string().meta({ description: 'error reason' }).exactOptional(),
})

export type ErrorOnlyResponse = z.infer<typeof ErrorOnlyResponseSchema>

export const ErrorResponse2Schema = z.object({
  error: z.string().meta({ description: 'error reason' }).exactOptional(),
  statusCode: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'mimic response status code' })
    .exactOptional(),
})

export type ErrorResponse2 = z.infer<typeof ErrorResponse2Schema>

export const FailedTickleResponseSchema = z.object({
  error: z
    .string()
    .meta({ description: 'reason why tickle was accepted by not processed' })
    .exactOptional(),
})

export type FailedTickleResponse = z.infer<typeof FailedTickleResponseSchema>

export const FeaturesSchema = z.object({
  symbol: z
    .array(
      z.object({
        symbol: z.string().meta({ description: 'The requested symbol value.' }).exactOptional(),
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Contract identifier for the specific symbol' })
          .exactOptional(),
        underlyingConid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: "Contract identifier for the future's underlying contract." })
          .exactOptional(),
        expirationDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Expiration date of the specific future contract.' })
          .exactOptional(),
        ltd: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Last trade date of the future contract.' })
          .exactOptional(),
        shortFuturesCutOff: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Represents the final day for contract rollover for shorted futures.',
          })
          .exactOptional(),
        longFuturesCutOff: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Represents the final day for contract rollover for long futures.' })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Displayed as the string of your symbol Contains a series of objects for each symbol that matches the requested.\n',
    })
    .exactOptional(),
})

export type Features = z.infer<typeof FeaturesSchema>

export const ForecastDetailsResponseSchema = z.object({
  conid_yes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Contract identifier of "yes" contract' })
    .exactOptional(),
  conid_no: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Contract identifier of "no" contract' })
    .exactOptional(),
  question: z
    .string()
    .meta({ description: 'Contract question (i.e. "Will this happen on this date?")' })
    .exactOptional(),
  side: z.string().meta({ description: '"Y" or "N", yes or no contract.' }).exactOptional(),
  strike_label: z.string().meta({ description: 'Strike label to display.' }).exactOptional(),
  strike: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Contract strike.' })
    .exactOptional(),
  exchange: z.string().meta({ description: 'Contract exchange.' }).exactOptional(),
  expiration: z
    .string()
    .meta({ description: 'Contract expiration date in YYYYMMDD format.' })
    .exactOptional(),
  symbol: z.string().meta({ description: 'Contract symbol.' }).exactOptional(),
  category: z
    .string()
    .meta({ description: 'The affiliated market category declared in /forecast/category/tree.' })
    .exactOptional(),
  logo_category: z
    .string()
    .meta({ description: 'Logo category to use in logo service to get image.' })
    .exactOptional(),
  measured_period: z.string().meta({ description: 'measured period' }).exactOptional(),
  market_name: z.string().meta({ description: "name of contract's market." }).exactOptional(),
  underlying_conid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Immediate underlier to contract (i.e. future conid for FOPs)' })
    .exactOptional(),
  payout: z.number().meta({ description: 'Ratio of payout scaling.' }).exactOptional(),
})

export type ForecastDetailsResponse = z.infer<typeof ForecastDetailsResponseSchema>

export const ForecastMarketResponseSchema = z.object({
  market_name: z.string().meta({ description: 'Market contract identifier.' }).exactOptional(),
  exchange: z
    .string()
    .meta({ description: 'Exchange that was passed in request or determined internally.' })
    .exactOptional(),
  symbol: z.string().meta({ description: 'Market symbol.' }).exactOptional(),
  logo_category: z
    .string()
    .meta({ description: 'Logo category to use in logo service to retrieve image.' })
    .exactOptional(),
  exclude_historical_data: z
    .boolean()
    .meta({ description: 'Indicates whether UI should or should not display underlying chart.' })
    .exactOptional(),
  payout: z.number().meta({ description: 'Ratio of payout scaling.' }).exactOptional(),
  contracts: z
    .array(
      z.object({
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Market contract identifier.' })
          .exactOptional(),
        side: z
          .string()
          .meta({ description: '"Y" or "N" denoting a Yes or No contract.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({ description: 'Contract expiration date in YYYYMMDD format.' })
          .exactOptional(),
        strike: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Contract strike price.' })
          .exactOptional(),
        strike_label: z.string().meta({ description: 'Strike label to display.' }).exactOptional(),
        expiry_label: z
          .string()
          .meta({ description: 'Label UI to show for the expiration tabs.' })
          .exactOptional(),
        underlying_conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Immediate underlier to contract (i.e. future conid for FOPs).' })
          .exactOptional(),
        time_specifier: z
          .string()
          .meta({ description: 'Specified date of expiration.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List of contracts matching the requested market.' })
    .exactOptional(),
})

export type ForecastMarketResponse = z.infer<typeof ForecastMarketResponseSchema>

export const ForecastRulesResponseSchema = z.object({
  asset_class: z.string().meta({ description: 'Product asset class.' }).exactOptional(),
  description: z.string().meta({ description: 'Long product description.' }).exactOptional(),
  market_name: z.string().meta({ description: "Name of the contract's market." }).exactOptional(),
  measured_period: z
    .string()
    .meta({ description: 'Measured period of the contract.' })
    .exactOptional(),
  threshold: z
    .string()
    .meta({ description: 'Either strike or strike label depending on contract type.' })
    .exactOptional(),
  source_agency: z
    .string()
    .meta({ description: "Name of the contract's source agency." })
    .exactOptional(),
  data_and_resolution_link: z
    .string()
    .meta({ description: 'Link to data from source agency.' })
    .exactOptional(),
  last_trade_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last trade time in epoch seconds.' })
    .exactOptional(),
  product_code: z.string().meta({ description: 'Product code (symbol).' }).exactOptional(),
  market_rules_link: z
    .string()
    .meta({ description: 'Link to market rules document.' })
    .exactOptional(),
  release_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Release time in epoch seconds.' })
    .exactOptional(),
  payout_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Payout time in epoch seconds.' })
    .exactOptional(),
  payout: z.string().meta({ description: 'Formatted payout amount.' }).exactOptional(),
  price_increment: z
    .string()
    .meta({ description: 'Formatted price increment amount.' })
    .exactOptional(),
  exchange_timezone: z.string().meta({ description: 'Exchange timezone.' }).exactOptional(),
})

export type ForecastRulesResponse = z.infer<typeof ForecastRulesResponseSchema>

export const ForecastSchedulesResponseSchema = z.object({
  timezone: z
    .string()
    .meta({ description: 'Exchange timezone of event contract.' })
    .exactOptional(),
  trading_schedules: z
    .array(
      z.object({
        day_of_week: z
          .string()
          .meta({
            description: 'Provides the day of the week corresponding to the trading schedule.',
          })
          .exactOptional(),
        trading_times: z
          .array(
            z.object({
              open: z
                .string()
                .meta({ description: 'The opening time for the given trading session.' })
                .exactOptional(),
              close: z
                .string()
                .meta({ description: 'The closing time for the given trading session.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'List containing the opening times for the event contract. Multiple trading blocks may be returned if the contract has an intraday trading closure.',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List containing trading objects for each date.' })
    .exactOptional(),
})

export type ForecastSchedulesResponse = z.infer<typeof ForecastSchedulesResponseSchema>

export const FyiEnableDeviceOptionSchema = z.object({
  deviceName: z.string().exactOptional(),
  deviceId: z.string().exactOptional(),
  uiName: z.string().exactOptional(),
  enabled: z.boolean().meta({ description: 'enable or disable device' }).exactOptional(),
})

export type FyiEnableDeviceOption = z.infer<typeof FyiEnableDeviceOptionSchema>

export const FyiSettingsSchema = z.array(
  z.object({
    A: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Returns ony if the subscription can be disabled/enabled manually. See /fyi/settings/{typecode} for how to enable/disable.\n',
      })
      .exactOptional(),
    FC: z
      .string()
      .meta({ description: 'Fyi code for enabling or disabling the notification.' })
      .exactOptional(),
    H: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Disclaimer if the notification was read.' })
      .exactOptional(),
    FD: z
      .string()
      .meta({ description: 'Returns a detailed description of the topic.' })
      .exactOptional(),
    FN: z
      .string()
      .meta({ description: 'Returns a human readable title for the notification.' })
      .exactOptional(),
  }),
)

export type FyiSettings = z.infer<typeof FyiSettingsSchema>

export const FyiVTSchema = z.object({
  V: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns 1 to state message was acknowledged.' })
    .exactOptional(),
  T: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the time in ms to complete the edit.' })
    .exactOptional(),
})

export type FyiVT = z.infer<typeof FyiVTSchema>

export const GetInvestedAccountsSummarySchema = z.object({
  accountList: z
    .array(
      z.object({
        account: z
          .string()
          .meta({ description: 'Account identifier (account number)' })
          .exactOptional(),
        accountModelNlv: z
          .string()
          .meta({
            description: 'Net liquidation value for positions in the current model portfolio',
          })
          .exactOptional(),
        accountOtherModelsNlv: z
          .string()
          .meta({ description: 'Net liquidation value for positions in other model portfolios' })
          .exactOptional(),
        alias: z
          .string()
          .meta({ description: 'User-defined alias for the account (empty string if not set)' })
          .exactOptional(),
        baseCcyAccount: z
          .string()
          .meta({ description: 'Base currency for this account (ISO 4217 currency code)' })
          .exactOptional(),
        baseCcyAccountPrecision: z
          .string()
          .meta({ description: 'Precision for the account base currency (decimal places)' })
          .exactOptional(),
        exchangeRate: z
          .number()
          .meta({ description: 'Exchange rate from account base currency to master base currency' })
          .exactOptional(),
        cashInIndependentNlv: z
          .string()
          .meta({ description: 'Individual cash net liquidation value in base currency' })
          .exactOptional(),
        positionsInIndependentNlv: z
          .string()
          .meta({ description: 'Individual position net liquidation value in base currency' })
          .exactOptional(),
        nlv: z
          .string()
          .meta({ description: 'Total net liquidation value (cash + positions) in base currency' })
          .exactOptional(),
      }),
    )
    .meta({
      description: 'Array of account details with net liquidation values and currency information',
    })
    .exactOptional(),
  baseCcyMaster: z
    .string()
    .meta({ description: 'Base currency for the master account (ISO 4217 currency code)' })
    .exactOptional(),
  baseCcyMasterPrecision: z
    .string()
    .meta({ description: 'Precision for the master account base currency (decimal places)' })
    .exactOptional(),
  model: z
    .string()
    .meta({ description: 'Model portfolio identifier associated with this account list' })
    .exactOptional(),
  reqID: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unique request identifier for tracking API calls' })
    .exactOptional(),
  subscriptionStatus: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.union([z.literal(0n), z.literal(1n)]))
    .meta({ description: 'Market data subscription status (1 = active, 0 = inactive)' })
    .exactOptional(),
})

export type GetInvestedAccountsSummary = z.infer<typeof GetInvestedAccountsSummarySchema>

export const IndividualPositionSchema = z
  .object({
    acctId: z
      .string()
      .meta({ description: 'IB accountId of an account with a position in the requested conid.' })
      .exactOptional(),
    allExchanges: z
      .string()
      .meta({ description: 'Comma separated all exchanges on which the instrument trades.' })
      .exactOptional(),
    assetClass: z
      .string()
      .meta({ description: 'Asset class of the requested instrument.' })
      .exactOptional(),
    avgCost: z
      .number()
      .meta({ description: "The account's average cost for its position." })
      .exactOptional(),
    avgPrice: z
      .number()
      .meta({ description: "The account's average price for its position." })
      .exactOptional(),
    baseAvgCost: z
      .number()
      .meta({ description: "Average cost in the account's base currency." })
      .exactOptional(),
    baseAvgPrice: z
      .number()
      .meta({ description: "Average price in the account's base currency." })
      .exactOptional(),
    baseMktPrice: z
      .number()
      .meta({ description: "Market price of instrument in the account's base currency." })
      .exactOptional(),
    baseMktValue: z
      .number()
      .meta({ description: "Market value of the position in the account's base currency." })
      .exactOptional(),
    baseRealizedPnl: z
      .number()
      .meta({ description: "Realized PnL for the instrument in the account's base currency." })
      .exactOptional(),
    baseUnrealizedPnl: z
      .number()
      .meta({ description: "Unrealized PnL for the instrument in the account's base currency." })
      .exactOptional(),
    chineseName: z
      .string()
      .meta({ description: 'Chinese name of the instrument.' })
      .exactOptional(),
    conExchMap: z.array(z.any()).exactOptional(),
    conid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'IB contract ID for the instrument.' })
      .exactOptional(),
    contractDesc: z
      .string()
      .meta({ description: 'Human-readable description of the instrument.' })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({ description: 'Country in which the instrument is issued.' })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Currency in which the instrument trades.' })
      .exactOptional(),
    displayRule: z
      .object({
        displayRuleStep: z
          .array(
            z
              .object({
                decimalDigits: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Number of decimal digits to display.' })
                  .exactOptional(),
                lowerEdge: z
                  .number()
                  .meta({ description: 'Lower edge from which the display rule is effective.' })
                  .exactOptional(),
                wholeDigits: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Number of integer digits to display.' })
                  .exactOptional(),
              })
              .meta({ description: 'A single display rule increment.' }),
          )
          .meta({
            description: 'Array containing objects corresponding to display rule increments.',
          })
          .exactOptional(),
        magnification: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Magnifier applied to pricing, if applicable.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Object defining minimum increments used in displaying market data for the instrument.',
      })
      .exactOptional(),
    exchs: z.object({}).nullable().exactOptional(),
    exerciseStyle: z
      .string()
      .nullable()
      .meta({ description: 'Style of exercise for options.' })
      .exactOptional(),
    expiry: z
      .string()
      .nullable()
      .meta({ description: 'Expiration of instrument, if applicable.' })
      .exactOptional(),
    fullName: z
      .string()
      .meta({ description: 'Full display name of the instrument.' })
      .exactOptional(),
    group: z
      .string()
      .meta({ description: 'Industry sub-categorization of the instrument.' })
      .exactOptional(),
    hasOptions: z
      .boolean()
      .meta({
        description:
          'Indicates whether instrument has options contracts available for trading at IB.',
      })
      .exactOptional(),
    incrementRules: z
      .array(
        z
          .object({
            increment: z.number().meta({ description: 'The pricing increment.' }).exactOptional(),
            lowerEdge: z
              .number()
              .meta({ description: 'Lower edge from which the price increment rule is effective.' })
              .exactOptional(),
          })
          .meta({ description: 'Objects describing a single increment rule.' }),
      )
      .meta({
        description:
          'Array containing increment rules used when pricing orders for the instrument.',
      })
      .exactOptional(),
    isEventContract: z
      .boolean()
      .meta({ description: 'Indicates whether the instrument is an Event Contract.' })
      .exactOptional(),
    isUS: z
      .boolean()
      .meta({ description: 'Indicates whether the instrument is issued in the US.' })
      .exactOptional(),
    lastTradingDay: z
      .string()
      .meta({
        description: 'Last day of trading in the instrument, if applicable. Formatted `YYYYMMDD`.',
      })
      .exactOptional(),
    listingExchange: z
      .string()
      .meta({
        description:
          'The exchange on which the instrument is listed, or the primary exchange recognized by IB for the instrument.',
      })
      .exactOptional(),
    mktPrice: z
      .number()
      .meta({
        description: "Current market price of the instrument, in the instrument's currency.",
      })
      .exactOptional(),
    mktValue: z
      .number()
      .meta({
        description:
          "Current market value of the account's position in the instrument, in the instrument's currency.",
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Name of the model portfolio in which the account is invested that contributes this position.',
      })
      .exactOptional(),
    multiplier: z
      .number()
      .meta({ description: "Instrument's multiplier, if applicable." })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Formal name of the entity or asset to which the instrument relates.' })
      .exactOptional(),
    pageSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of accounts that can be returned in a single request.' })
      .exactOptional(),
    position: z
      .number()
      .meta({ description: 'Size of position in units of instrument.' })
      .exactOptional(),
    putOrCall: z
      .enum(['P', 'C'])
      .meta({ description: 'The right of an options contract, if applicable.' })
      .exactOptional(),
    realizedPnl: z
      .number()
      .meta({ description: "Realized PnL for the instrument in the instrument's currency." })
      .exactOptional(),
    sector: z
      .string()
      .meta({ description: 'Industry sector categorization of the instrument.' })
      .exactOptional(),
    sectorGroup: z
      .string()
      .meta({ description: 'Industry sub-categorization of the instrument.' })
      .exactOptional(),
    strike: z
      .string()
      .meta({ description: 'Strike price, if applicable. Returned as string.' })
      .exactOptional(),
    ticker: z
      .string()
      .meta({ description: 'Symbol associated with the instrument.' })
      .exactOptional(),
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Time taken to retrieve position data in milliseconds.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'Description of instrument, used to differentiate classes, if applicable.',
      })
      .exactOptional(),
    undConid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Contract ID of underlying instrument, if applicable.' })
      .exactOptional(),
    unrealizedPnl: z
      .number()
      .meta({ description: 'Unrealized PnL for the instrument in the account.' })
      .exactOptional(),
  })
  .meta({ description: "A specific account's position in the requested conid." })

export type IndividualPosition = z.infer<typeof IndividualPositionSchema>

export const IndividualPositionArraySchema = z.array(IndividualPositionSchema)

export type IndividualPositionArray = z.infer<typeof IndividualPositionArraySchema>

export const SingleHistoricalBarBidAskSchema = z
  .object({
    o: z
      .number()
      .meta({
        description: 'Opening value of the bar. Indicates the time average bid during the bar.',
      })
      .exactOptional(),
    c: z
      .number()
      .meta({
        description: 'Closing value of the bar. Indicates the time average ask during the bar.',
      })
      .exactOptional(),
    h: z
      .number()
      .meta({
        description: 'High value of the bar. Indicates the highest ask price during the bar.',
      })
      .exactOptional(),
    l: z
      .number()
      .meta({ description: 'Low value of the bar. Indicates the lowest bid price during the bar.' })
      .exactOptional(),
    v: z
      .number()
      .meta({ description: 'Volume value of the bar. Always returns 0.' })
      .exactOptional(),
    t: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of the start (chronologically earlier) of the bar.' })
      .exactOptional(),
  })
  .meta({ description: 'Object containing Bid and Ask data for a single OHLC bar.' })

export type SingleHistoricalBarBidAsk = z.infer<typeof SingleHistoricalBarBidAskSchema>

export const IserverHistoryBidAskResponseSchema = z
  .object({
    serverId: z
      .string()
      .meta({ description: 'Internal use. Identifier of the request.' })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Symbol of the request instrument.' }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'Description or company name of the instrument.' })
      .exactOptional(),
    priceFactor: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Used to scale Client Portal chart Y-axis.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
      })
      .exactOptional(),
    high: z
      .string()
      .meta({
        description:
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      })
      .exactOptional(),
    low: z
      .string()
      .meta({
        description:
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      })
      .exactOptional(),
    timePeriod: z
      .string()
      .meta({ description: 'The client-specified period value.' })
      .exactOptional(),
    barLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The client-specified bar width, represented in seconds.' })
      .exactOptional(),
    mdAvailability: z
      .string()
      .meta({
        description:
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
      })
      .exactOptional(),
    outsideRth: z
      .boolean()
      .meta({
        description:
          'Indicates whether data from outside regular trading hours is included in the response.',
      })
      .exactOptional(),
    tradingDayDuration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Length of instrument's trading day in seconds." })
      .exactOptional(),
    volumeFactor: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Used to scale volume histograms.' })
      .exactOptional(),
    priceDisplayRule: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Governs application of pricing display rule.' })
      .exactOptional(),
    priceDisplayValue: z
      .string()
      .meta({ description: 'Internal use. Governs rendering of displayed pricing.' })
      .exactOptional(),
    chartPanStartTime: z
      .string()
      .meta({
        description:
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
      })
      .exactOptional(),
    direction: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.literal(-1n))
      .meta({
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      })
      .exactOptional(),
    negativeCapable: z
      .boolean()
      .meta({ description: 'Indicates whether instrument is capable of negative pricing.' })
      .exactOptional(),
    messageVersion: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Reflects the version of the response schema used.' })
      .exactOptional(),
    travelTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal time in flight to serve the request.' })
      .exactOptional(),
    data: z
      .array(SingleHistoricalBarBidAskSchema)
      .meta({ description: 'Array containing OHLC bars for the requested period.' })
      .exactOptional(),
    points: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of the number of bars returned in the data array.' })
      .exactOptional(),
    mktDataDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Object containing the requested historical data and related metadata.' })

export type IserverHistoryBidAskResponse = z.infer<typeof IserverHistoryBidAskResponseSchema>

export const SingleHistoricalBarLastSchema = z
  .object({
    o: z
      .number()
      .meta({ description: 'Opening value of the bar. Indicates first traded price of the bar.' })
      .exactOptional(),
    c: z
      .number()
      .meta({
        description: 'Closing value of the bar. Indicates the final traded price of the bar.',
      })
      .exactOptional(),
    h: z
      .number()
      .meta({
        description: 'High value of the bar. Indicates the highest traded price of the bar.',
      })
      .exactOptional(),
    l: z
      .number()
      .meta({ description: 'Low value of the bar. Indicates the lowest traded price of the bar.' })
      .exactOptional(),
    v: z
      .number()
      .meta({ description: 'Volume value of the bar, returned only for "Last" barType.' })
      .exactOptional(),
    t: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of the start (chronologically earlier) of the bar.' })
      .exactOptional(),
  })
  .meta({ description: 'Object containing Last or Trades data for a single OHLC bar.' })

export type SingleHistoricalBarLast = z.infer<typeof SingleHistoricalBarLastSchema>

export const IserverHistoryLastResponseSchema = z
  .object({
    serverId: z
      .string()
      .meta({ description: 'Internal use. Identifier of the request.' })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Symbol of the request instrument.' }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'Description or company name of the instrument.' })
      .exactOptional(),
    priceFactor: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Used to scale Client Portal chart Y-axis.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
      })
      .exactOptional(),
    high: z
      .string()
      .meta({
        description:
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      })
      .exactOptional(),
    low: z
      .string()
      .meta({
        description:
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      })
      .exactOptional(),
    timePeriod: z
      .string()
      .meta({ description: 'The client-specified period value.' })
      .exactOptional(),
    barLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The client-specified bar width, represented in seconds.' })
      .exactOptional(),
    mdAvailability: z
      .string()
      .meta({
        description:
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
      })
      .exactOptional(),
    outsideRth: z
      .boolean()
      .meta({
        description:
          'Indicates whether data from outside regular trading hours is included in the response.',
      })
      .exactOptional(),
    tradingDayDuration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Length of instrument's trading day in seconds." })
      .exactOptional(),
    volumeFactor: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Used to scale volume histograms.' })
      .exactOptional(),
    priceDisplayRule: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Governs application of pricing display rule.' })
      .exactOptional(),
    priceDisplayValue: z
      .string()
      .meta({ description: 'Internal use. Governs rendering of displayed pricing.' })
      .exactOptional(),
    chartPanStartTime: z
      .string()
      .meta({
        description:
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
      })
      .exactOptional(),
    direction: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.literal(-1n))
      .meta({
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      })
      .exactOptional(),
    negativeCapable: z
      .boolean()
      .meta({ description: 'Indicates whether instrument is capable of negative pricing.' })
      .exactOptional(),
    messageVersion: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Reflects the version of the response schema used.' })
      .exactOptional(),
    travelTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal time in flight to serve the request.' })
      .exactOptional(),
    data: z
      .array(SingleHistoricalBarLastSchema)
      .meta({ description: 'Array containing OHLC bars for the requested period.' })
      .exactOptional(),
    points: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of the number of bars returned in the data array.' })
      .exactOptional(),
    mktDataDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Object containing the requested historical data and related metadata.' })

export type IserverHistoryLastResponse = z.infer<typeof IserverHistoryLastResponseSchema>

export const SingleHistoricalBarMidpointSchema = z
  .object({
    o: z
      .number()
      .meta({
        description:
          'Opening value of the bar. Indicates the starting midpoint price traded price during the bar.',
      })
      .exactOptional(),
    c: z
      .number()
      .meta({
        description:
          'Closing value of the bar. Indicates the last midpoint price traded price during the bar.',
      })
      .exactOptional(),
    h: z
      .number()
      .meta({
        description:
          'High value of the bar. Indicates the highest midpoint price traded price during the bar.',
      })
      .exactOptional(),
    l: z
      .number()
      .meta({
        description:
          'Low value of the bar. Indicates the lowest midpoint price traded price during the bar.',
      })
      .exactOptional(),
    v: z
      .number()
      .meta({ description: 'Volume value of the bar. Always returns 0.' })
      .exactOptional(),
    t: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp of the start (chronologically earlier) of the bar.' })
      .exactOptional(),
  })
  .meta({ description: 'Object containing Midpoint data for a single OHLC bar.' })

export type SingleHistoricalBarMidpoint = z.infer<typeof SingleHistoricalBarMidpointSchema>

export const IserverHistoryMidpointResponseSchema = z
  .object({
    serverId: z
      .string()
      .meta({ description: 'Internal use. Identifier of the request.' })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Symbol of the request instrument.' }).exactOptional(),
    text: z
      .string()
      .meta({ description: 'Description or company name of the instrument.' })
      .exactOptional(),
    priceFactor: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Used to scale Client Portal chart Y-axis.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
      })
      .exactOptional(),
    high: z
      .string()
      .meta({
        description:
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      })
      .exactOptional(),
    low: z
      .string()
      .meta({
        description:
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      })
      .exactOptional(),
    timePeriod: z
      .string()
      .meta({ description: 'The client-specified period value.' })
      .exactOptional(),
    barLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The client-specified bar width, represented in seconds.' })
      .exactOptional(),
    mdAvailability: z
      .string()
      .meta({
        description:
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
      })
      .exactOptional(),
    outsideRth: z
      .boolean()
      .meta({
        description:
          'Indicates whether data from outside regular trading hours is included in the response.',
      })
      .exactOptional(),
    tradingDayDuration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Length of instrument's trading day in seconds." })
      .exactOptional(),
    volumeFactor: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Used to scale volume histograms.' })
      .exactOptional(),
    priceDisplayRule: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Governs application of pricing display rule.' })
      .exactOptional(),
    priceDisplayValue: z
      .string()
      .meta({ description: 'Internal use. Governs rendering of displayed pricing.' })
      .exactOptional(),
    chartPanStartTime: z
      .string()
      .meta({
        description:
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
      })
      .exactOptional(),
    direction: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.literal(-1n))
      .meta({
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      })
      .exactOptional(),
    negativeCapable: z
      .boolean()
      .meta({ description: 'Indicates whether instrument is capable of negative pricing.' })
      .exactOptional(),
    messageVersion: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal use. Reflects the version of the response schema used.' })
      .exactOptional(),
    travelTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Internal time in flight to serve the request.' })
      .exactOptional(),
    data: z
      .array(SingleHistoricalBarMidpointSchema)
      .meta({ description: 'Array containing OHLC bars for the requested period.' })
      .exactOptional(),
    points: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Count of the number of bars returned in the data array.' })
      .exactOptional(),
    mktDataDelay: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Object containing the requested historical data and related metadata.' })

export type IserverHistoryMidpointResponse = z.infer<typeof IserverHistoryMidpointResponseSchema>

export const IserverScannerParamsSchema = z.object({
  scan_type_list: z
    .array(
      z.object({
        display_name: z
          .string()
          .meta({ description: 'Human readable name for the scanner "type"' })
          .exactOptional(),
        code: z
          .string()
          .meta({ description: 'Value used for the market scanner request.' })
          .exactOptional(),
        instruments: z
          .array(z.any())
          .meta({ description: 'Returns all instruments the scanner type can be used with.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Contains all values used as the scanner "type" in the request.' })
    .exactOptional(),
  instrument_list: z
    .array(
      z.object({
        display_name: z
          .string()
          .meta({ description: 'Human readable representation of the instrument type.' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Value used for the market scanner request.' })
          .exactOptional(),
        filters: z
          .array(z.any())
          .meta({
            description:
              'Returns an array of all filters uniquely avaliable to that instrument type.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description: 'Contains all values relevant to the scanner "instrument" request field.',
    })
    .exactOptional(),
  filter_list: z
    .array(
      z.object({
        group: z
          .string()
          .meta({ description: 'Returns the group of filters the request is affiliated with.' })
          .exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'Returns the human-readable identifier for the filter.' })
          .exactOptional(),
        code: z
          .string()
          .meta({ description: 'Value used for the market scanner request.' })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Returns the type of value to be used in the request. This can indicate a range based value, or if it should be a single value.',
          })
          .exactOptional(),
        combo_values: z
          .array(
            z.object({
              default: z.boolean().exactOptional(),
              vendor: z.object({}).exactOptional(),
            }),
          )
          .meta({ description: 'combo values when type equals to combo' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  location_tree: z
    .array(
      z.object({
        display_name: z
          .string()
          .meta({
            description: 'Returns the overarching instrument type to designate the location.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'Returns the code value of the market scanner instrument type value.',
          })
          .exactOptional(),
        locations: z
          .array(
            z.object({
              display_name: z
                .string()
                .meta({
                  description:
                    "Returns the human-readable value of the market scanner's location value.",
                })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description: 'Returns the code value of the market scanner location value.',
                })
                .exactOptional(),
              locations: z
                .array(
                  z.object({
                    display_name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Contains all values relevant to the location field of the market scanner request.',
    })
    .exactOptional(),
})

export type IserverScannerParams = z.infer<typeof IserverScannerParamsSchema>

export const IserverScannerRunRequestSchema = z.object({
  instrument: z
    .string()
    .meta({
      description:
        'Instrument type as the target of the market scanner request. Found in the "instrument_list" section of the /iserver/scanner/params response.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Scanner value the market scanner is sorted by. Based on the "scan_type_list" section of the /iserver/scanner/params response.',
    })
    .exactOptional(),
  location: z
    .string()
    .meta({
      description:
        'Location value the market scanner is searching through. Based on the "location_tree" section of the /iserver/scanner/params response.',
    })
    .exactOptional(),
  filter: z
    .array(
      z.object({
        code: z
          .string()
          .meta({
            description:
              'Code value of the filter. Based on the "code" value within the "filter_list" section of the /iserver/scanner/params response.',
          })
          .exactOptional(),
        value: z
          .xor([
            z.string(),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            z.boolean(),
            z.number(),
          ])
          .meta({ description: 'Value corresponding to the input for "code".' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Contains any additional filters that should apply to response.' })
    .exactOptional(),
})

export type IserverScannerRunRequest = z.infer<typeof IserverScannerRunRequestSchema>

export const IserverScannerRunResponseSchema = z.object({
  contracts: z
    .array(
      z.object({
        server_id: z
          .string()
          .meta({
            description:
              "Contract's index in relation to the market scanner type's sorting priority.",
          })
          .exactOptional(),
        column_name: z
          .string()
          .meta({ description: 'Always returned for the first contract.' })
          .exactOptional(),
        symbol: z
          .string()
          .meta({ description: "Returns the contract's ticker symbol." })
          .exactOptional(),
        conidex: z
          .string()
          .meta({ description: 'Returns the contract ID of the contract.' })
          .exactOptional(),
        con_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Returns the contract ID of the contract.' })
          .exactOptional(),
        available_chart_periods: z
          .string()
          .meta({ description: 'Internal Use Only' })
          .exactOptional(),
        company_name: z
          .string()
          .meta({ description: 'Returns the company long name.' })
          .exactOptional(),
        contract_description_1: z
          .string()
          .meta({
            description:
              'For derivatives like Futures, the local symbol of the contract will be returned.',
          })
          .exactOptional(),
        listing_exchange: z
          .string()
          .meta({ description: 'Returns the primary listing exchange of the contract.' })
          .exactOptional(),
        sec_type: z
          .string()
          .meta({ description: 'Returns the security type of the contract.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Contains contracts related to the market scanner request.' })
    .exactOptional(),
  scan_data_column_name: z.string().meta({ description: 'Internal Use Only' }).exactOptional(),
})

export type IserverScannerRunResponse = z.infer<typeof IserverScannerRunResponseSchema>

export const IserverSnapshotSchema = z
  .array(z.union([z.any()]))
  .meta({ description: 'Returns an object for each conId requested.' })

export type IserverSnapshot = z.infer<typeof IserverSnapshotSchema>

export const LedgerSchema = z
  .record(
    z.string(),
    z
      .object({
        acctcode: z
          .string()
          .meta({ description: 'The Account ID of the requested account.' })
          .exactOptional(),
        cashbalance: z
          .number()
          .meta({ description: "The given account's cash balance in this currency." })
          .exactOptional(),
        cashbalancefxsegment: z
          .number()
          .meta({
            description:
              "The given account's cash balance in its dedicated forex segment in this currency, if applicable.",
          })
          .exactOptional(),
        commoditymarketvalue: z
          .number()
          .meta({
            description:
              "Market value of the given account's commodity positions in this currency.",
          })
          .exactOptional(),
        corporatebondsmarketvalue: z
          .number()
          .meta({
            description:
              "Market value of the given account's corporate bond positions in this currency.",
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              "Three-letter name of the currency reflected by this object, or 'BASE' for the account's base currency.",
          })
          .exactOptional(),
        dividends: z
          .number()
          .meta({
            description:
              "The given account's receivable (not yet disbursed) dividend balance in this currency.",
          })
          .exactOptional(),
        exchangerate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: "Exchange rate of this currency relative to the account's base currency.",
          })
          .exactOptional(),
        funds: z
          .number()
          .meta({
            description: "The value of the given account's mutual fund holdings in this currency.",
          })
          .exactOptional(),
        futuremarketvalue: z
          .number()
          .meta({
            description: "Market value of the given account's futures positions in this currency.",
          })
          .exactOptional(),
        futureoptionmarketvalue: z
          .number()
          .meta({
            description:
              "Market value of the given account's futures options positions in this currency.",
          })
          .exactOptional(),
        futuresonlypnl: z
          .number()
          .meta({ description: "PnL of the given account's futures positions in this currency." })
          .exactOptional(),
        interest: z
          .number()
          .meta({
            description: "The given account's receivable interest balance in this currency.",
          })
          .exactOptional(),
        issueroptionsmarketvalue: z
          .number()
          .meta({
            description:
              "Market value of the given account's issuer options positions in this currency.",
          })
          .exactOptional(),
        key: z
          .literal('LedgerList')
          .meta({ description: "Identifies the nature of data. Always takes values 'LedgerList'." })
          .exactOptional(),
        moneyfunds: z
          .number()
          .meta({
            description:
              "The value of the given account's money market fund holdings in this currency.",
          })
          .exactOptional(),
        netliquidationvalue: z
          .number()
          .meta({
            description: "The given account's net liquidation value of positions in this currency.",
          })
          .exactOptional(),
        realizedpnl: z
          .number()
          .meta({ description: "The given account's realized PnL for positions in this currency." })
          .exactOptional(),
        secondkey: z
          .string()
          .meta({
            description:
              "Additional identifier of the currency reflected in this object. Always matches 'currency' field.",
          })
          .exactOptional(),
        sessionid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        settledcash: z
          .number()
          .meta({ description: "The given account's settled cash balance in this currency." })
          .exactOptional(),
        severity: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        stockmarketvalue: z
          .number()
          .meta({
            description: "Market value of the given account's stock positions in this currency.",
          })
          .exactOptional(),
        stockoptionmarketvalue: z
          .number()
          .meta({
            description:
              "Market value of the given account's stock options positions in this currency.",
          })
          .exactOptional(),
        tbillsmarketvalue: z
          .number()
          .meta({
            description:
              "Market value of the given account's treasury bill positions in this currency.",
          })
          .exactOptional(),
        tbondsmarketvalue: z
          .number()
          .meta({
            description:
              "Market value of the given account's treasury bond positions in this currency.",
          })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Timestamp of retrievable of this account ledger data.' })
          .exactOptional(),
        unrealizedpnl: z
          .number()
          .meta({
            description: "The given account's unrealied PnL for positions in this currency.",
          })
          .exactOptional(),
        warrantsmarketvalue: z
          .number()
          .meta({
            description: "Market value of the given account's warrant positions in this currency.",
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Object describing the account's balances in its base currency, by asset class and account segments. Will be duplicated by another object in response bearing the currency's name.",
      }),
  )
  .meta({
    description:
      "Contains objects reflecting all currencies in which the account's positions trade.",
  })

export type Ledger = z.infer<typeof LedgerSchema>

export const LiveOrdersResponseSchema = z.object({
  orders: z
    .array(
      z
        .object({
          account: z
            .string()
            .meta({ description: 'IB account ID to which the order was placed.' })
            .exactOptional(),
          acct: z
            .string()
            .meta({ description: 'IB account ID to which the order was placed.' })
            .exactOptional(),
          avgPrice: z
            .string()
            .meta({ description: 'Average price of fills against the order, if any.' })
            .exactOptional(),
          bgColor: z
            .string()
            .meta({ description: "Internal use. IB's UI background color in hex." })
            .exactOptional(),
          cashCcy: z
            .string()
            .meta({ description: "Currency of the order ticket's Cash Quantity, if applicable." })
            .exactOptional(),
          companyName: z
            .string()
            .meta({
              description:
                'Name of business associated with instrument, or otherwise description of instrument.',
            })
            .exactOptional(),
          conid: z
            .string()
            .meta({ description: "Contract ID of the order's instrument." })
            .exactOptional(),
          conidex: z
            .string()
            .meta({ description: 'Contract ID and routing destination in format 123456@EXCHANGE.' })
            .exactOptional(),
          description1: z
            .string()
            .meta({
              description: 'Descriptive text, or additional details that specific the instrument.',
            })
            .exactOptional(),
          description2: z
            .string()
            .meta({
              description:
                'Only present for derivatives. Shows Expiry, Strike, Right, And Exchange information.',
            })
            .exactOptional(),
          exchange: z
            .string()
            .meta({ description: 'Routing destination of the order ticket.' })
            .exactOptional(),
          fgColor: z
            .string()
            .meta({ description: "Internal use. IB's UI foreground color in hex." })
            .exactOptional(),
          filledQuantity: z
            .string()
            .meta({ description: 'Quantity filled in units of the instrument.' })
            .exactOptional(),
          isEventTrading: z
            .enum(['0', '1'])
            .meta({ description: 'Indicates whether the order ticket is an Event Trading order.' })
            .exactOptional(),
          lastExecutionTime: z
            .string()
            .meta({
              description: 'Time of last execution against the order in format YYMMDDhhmmss.',
            })
            .exactOptional(),
          lastExecutionTime_r: z
            .string()
            .meta({ description: 'Unix timestamp of the last execution against the order.' })
            .exactOptional(),
          listingExchange: z
            .string()
            .meta({ description: 'Exchange on which the instrument is listed.' })
            .exactOptional(),
          orderDesc: z
            .string()
            .meta({ description: 'Human-readable shorthand rendering of the order ticket.' })
            .exactOptional(),
          orderId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'IB-assigned order identifier.' })
            .exactOptional(),
          orderType: z
            .string()
            .meta({ description: 'Order type of a working order ticket.' })
            .exactOptional(),
          order_cancellation_by_system_reason: z
            .string()
            .meta({
              description:
                'Only present for Cancelled orders. Provides the reason for order to have been cancelled or rejected by the system.\n',
            })
            .exactOptional(),
          order_ccp_status: z
            .string()
            .meta({ description: 'IB internal order status.' })
            .exactOptional(),
          origOrderType: z
            .string()
            .meta({ description: 'Order type of a filled order.' })
            .exactOptional(),
          price: z
            .string()
            .meta({ description: 'Price of the order, if applicable to the order type.' })
            .exactOptional(),
          remainingQuantity: z
            .string()
            .meta({ description: 'Quantity remaining to be filled in units of the instrument.' })
            .exactOptional(),
          secType: z
            .string()
            .meta({ description: 'Asset class of the instrument.' })
            .exactOptional(),
          side: z.string().meta({ description: 'Side of the order.' }).exactOptional(),
          sizeAndFills: z
            .string()
            .meta({
              description:
                'Human-readable shorthand rendering of the filled and total quantities of the order.',
            })
            .exactOptional(),
          status: z
            .enum([
              'Inactive',
              'PendingSubmit',
              'PreSubmitted',
              'Submitted',
              'Filled',
              'PendingCancel',
              'Cancelled',
              'WarnState',
            ])
            .meta({ description: 'Status of the order ticket.' })
            .exactOptional(),
          supportsTaxOpt: z
            .enum(['0', '1'])
            .meta({
              description:
                "Indicates whether the order is supported by IB's Tax Optimization tool.",
            })
            .exactOptional(),
          taxOptimizerId: z
            .string()
            .meta({
              description:
                'Tax Optimizer id, identifies set of tax lots selected, for gains and losses management.',
            })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'Symbol or base product code of the instrument.' })
            .exactOptional(),
          timeInForce: z
            .string()
            .meta({ description: 'Time of force of the order.' })
            .exactOptional(),
          totalCashSize: z
            .string()
            .meta({ description: 'Total size of a cash quantity order.' })
            .exactOptional(),
          totalSize: z
            .string()
            .meta({ description: "Total size of an order in the instrument's units." })
            .exactOptional(),
        })
        .meta({ description: 'Object representing one order.' }),
    )
    .meta({
      description:
        'Array of orders that are currently working, or were filled/cancelled in the current brokerage session.',
    })
    .exactOptional(),
  snapshot: z
    .boolean()
    .meta({ description: 'Whether the response is a snapshot.' })
    .exactOptional(),
})

export type LiveOrdersResponse = z.infer<typeof LiveOrdersResponseSchema>

export const MdFieldsSchema = z
  .string()
  .meta({
    description:
      "Market Data fields enumerating tick ids to their respective value. May provide a comma-separated series of fields. A maximum of 50 fields may be specified at one time.\n  * `31` - Last Price. The last price at which the contract traded. May contain one of the following prefixes: C - Previous day's closing price. H - Trading has halted.\n  * `55` - Symbol. \n  * `58` - Text. \n  * `70` - High. Current day high price\n  * `71` - Low. Current day low price\n  * `73` - Market Value. The current market value of your position in the security. Market Value is calculated with real time market data (even when not subscribed to market data).\n  * `74` - Avg Price. The average price of the position.\n  * `75` - Unrealized PnL. Unrealized profit or loss. Unrealized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `76` - Formatted position. \n  * `77` - Formatted Unrealized PnL. \n  * `78` - Daily PnL. Your profit or loss of the day since prior close. Daily PnL is calculated with real time market data (even when not subscribed to market data).\n  * `79` - Realized PnL. Realized profit or loss. Realized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `80` - Unrealized PnL %. Unrealized profit or loss expressed in percentage.\n  * `82` - Change. The difference between the last price and the close on the previous trading day\n  * `83` - Change %. The difference between the last price and the close on the previous trading day in percentage.\n  * `84` - Bid Price. The highest-priced bid on the contract.\n  * `85` - Ask Size. The number of contracts or shares offered at the ask price. For US stocks\n  * `86` - Ask Price. The lowest-priced offer on the contract.\n  * `87` - Volume. Volume for the day\n  * `88` - Bid Size. The number of contracts or shares bid for at the bid price. For US stocks\n  * `201` - Right. Declares the Right of the Option, Call or Put.\n  * `6004` - Exchange. \n  * `6008` - Conid. Contract identifier from IBKR's database.\n  * `6070` - SecType. The asset class of the instrument.\n  * `6072` - Months. \n  * `6073` - Regular Expiry. \n  * `6119` - Marker for market data delivery method (similar to request id). \n  * `6457` - Underlying Conid. Use /trsrv/secdef to get more information about the security. \n  * `6508` - Service Params.. \n  * `6509` - Market Data Availability. The field may contain three chars. First char defines: R = RealTime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed, i - incomplete, v - VDR Exempt (Vendor Display Rule 603c). Second char defines: P = Snapshot, p = Consolidated. Third char defines: B = Book. RealTime Data is relayed back in real time without delay, market data subscription(s) are required. Delayed - Data is relayed back 15-20 min delayed. Frozen - Last recorded data at market close.  relayed back in real time. Frozen Delayed - Last recorded data at market close, relayed back delayed. Not Subscribed - User does not have the required market data subscription(s) to relay back either real time or delayed data. Snapshot - Snapshot request is available for contract. Consolidated - Market data is aggregated across multiple exchanges or venues. Book - Top of the book data is available for contract.\n  * `7051` - Company name. \n  * `7057` - Ask Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7058` - Last Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7059` - Last Size. The number of unites traded at the last price\n  * `7068` - Bid Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7084` - Implied Vol./Hist. Vol %. The ratio of the implied volatility over the historical volatility, expressed as a percentage.\n  * `7085` - Total Put option open interest divided by the Call option open interest for the trading day. May only be used on underlyings.\n  * `7086` - Put/Call Volume. Put option volume/call option volume for the trading day.\n  * `7087` - Hist. Vol. %. 30-day real-time historical volatility.\n  * `7088` - Hist. Vol. Close %. Shows the historical volatility based on previous close price.\n  * `7089` - Opt. Volume. Option Volume\n  * `7094` - Conid + Exchange.\n  * `7184` - canBeTraded. If contract is a trade-able instrument. Returns 1(true) or 0(false).\n  * `7219` - Contract Description.\n  * `7220` - Contract Description.\n  * `7221` - Listing Exchange.\n  * `7280` - Industry. Displays the type of industry under which the underlying company can be categorized.\n  * `7281` - Category. Displays a more detailed level of description within the industry under which the underlying company can be categorized.\n  * `7282` - Average Volume. The average daily trading volume over 90 days.\n  * `7283` - Option Implied Vol. %. A prediction of how volatile an underlying will be in the future.At the market volatility estimated for a maturity thirty calendar days forward of the current trading day, and based on option prices from two consecutive expiration months. To query the Implied Vol. % of a specific strike refer to field 7633.\n  * `7284` - Historical volatility %. Deprecated\n  * `7285` - Put/Call Ratio.\n  * `7292` - Cost Basis. Your current position in this security multiplied by the average price and multiplier.        \n  * `7293` - 52 Week High. The highest price for the past 52 weeks.\n  * `7294` - 52 Week Low. The lowest price for the past 52 weeks.\n  * `7295` - Open. Today's opening price.\n  * `7296` - Close. Today's closing price.\n  * `7308` - Delta. The ratio of the change in the price of the option to the corresponding change in the price of the underlying.\n  * `7309` - Gamma. The rate of change for the delta with respect to the underlying asset's price.\n  * `7310` - Theta. A measure of the rate of decline the value of an option due to the passage of time.\n  * `7311` - Vega. The amount that the price of an option changes compared to a 1% change in the volatility.\n  * `7607` - Opt. Volume Change %. Today's option volume as a percentage of the average option volume.\n  * `7633` - Implied Vol. %. The implied volatility for the specific strike of the option in percentage. To query the Option Implied Vol. % from the underlying refer to field 7283.\n  * `7635` - Mark. The mark price is\n  * `7636` - Shortable Shares. Number of shares available for shorting.\n  * `7637` - Fee Rate. Interest rate charged on borrowed shares.\n  * `7638` - Option Open Interest. Available for Underlyings and Derivatives.\n  * `7639` - % of Mark Value. Displays the market value of the contract as a percentage of the total market value of the account. Mark Value is calculated with real time market data (even when not subscribed to market data).\n  * `7644` - Shortable. Describes the level of difficulty with which the security can be sold short.       \n  * `7671` - Dividends. This value is the total of the expected dividend payments over the next twelve months per share.\n  * `7672` - Dividends TTM. This value is the total of the expected dividend payments over the last twelve months per share.\n  * `7674` - EMA(200). Exponential moving average (N=200).\n  * `7675` - EMA(100). Exponential moving average (N=100).\n  * `7676` - EMA(50). Exponential moving average (N=50).\n  * `7677` - EMA(20). Exponential moving average (N=20).\n  * `7678` - Price/EMA(200). Price to Exponential moving average (N=200) ratio -1\n  * `7679` - Price/EMA(100). Price to Exponential moving average (N=100) ratio -1\n  * `7724` - Price/EMA(50). Price to Exponential moving average (N=50) ratio -1\n  * `7681` - Price/EMA(20). Price to Exponential moving average (N=20) ratio -1\n  * `7682` - Change Since Open. The difference between the last price and the open price.\n  * `7683` - Upcoming Event. Shows the next major company event. Requires Wall Street Horizon subscription.\n  * `7684` - Upcoming Event Date. The date of the next major company event. Requires Wall Street Horizon subscription. \n  * `7685` - Upcoming Analyst Meeting. The date and time of the next scheduled analyst meeting. Requires Wall Street Horizon subscription.\n  * `7686` - Upcoming Earnings. The date and time of the next scheduled earnings/earnings call event. Requires Wall Street Horizon subscription.\n  * `7687` - Upcoming Misc Event. The date and time of the next shareholder meeting\n  * `7688` - Recent Analyst Meeting. The date and time of the most recent analyst meeting. Requires Wall Street Horizon subscription.\n  * `7689` - Recent Earnings. The date and time of the most recent earnings/earning call event. Requires Wall Street Horizon subscription.\n  * `7690` - Recent Misc Event. The date and time of the most recent shareholder meeting\n  * `7694` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7695` - Break Even. Break even points\n  * `7696` - SPX Delta. Beta Weighted Delta is calculated using the formula; Delta x dollar adjusted beta\n  * `7697` - Futures Open Interest. Total number of outstanding futures contracts\n  * `7698` - Last Yield. Implied yield of the bond if it is purchased at the current last price. Last yield is calculated using the Last price on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7699` - Bid Yield. Implied yield of the bond if it is purchased at the current bid price. Bid yield is calculated using the Ask on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7700` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7702` - Probability of Max Loss. Customer implied probability of maximum potential loss.\n  * `7703` - Profit Probability. Customer implied probability of any gain.\n  * `7704` - Organization Type.\n  * `7705` - Debt Class.\n  * `7706` - Ratings. Ratings issued for bond contract.\n  * `7707` - Bond State Code.\n  * `7708` - Bond Type.\n  * `7714` - Last Trading Date.\n  * `7715` - Issue Date.\n  * `7720` - Ask Yield. Implied yield of the bond if it is purchased at the current offer. Ask yield is calculated using the Bid on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7741` - Prior Close. Yesterday's closing price\n  * `7762` - Volume Long. High precision volume for the day. For formatted volume refer to field 87.\n  * `7768` - hasTradingPermissions. if user has trading permissions for specified contract. Returns 1(true) or 0(false).\n  * `7899` - Stock Type. Determines the stock type. Includes: Common, CORP, ADR, ETF, ETN, EFN, REIT, CEF, ETMF.\n  * `7920` - Daily PnL Raw. Your profit or loss of the day since prior close. Daily PnL is calculated with real-time market data (even when not subscribed to market data).\n  * `7921` - Cost Basis Raw. Your current position in this security multiplied by the average price and and multiplier.\n  * `7943` - Rebate Rate. Fed funds or other currency-relevant Benchmark rate minus the interest rate charged on borrowed shares.\n",
    examples: ['55,31,84,86'],
  })

export type MdFields = z.infer<typeof MdFieldsSchema>

export const ModelListResponseSchema = z.object({
  baseCcy: z
    .string()
    .meta({ description: 'Base currency of the established model.' })
    .exactOptional(),
  masterAccount: z
    .string()
    .meta({ description: 'Advisor account responsible for the model.' })
    .exactOptional(),
  models: z
    .array(
      z.object({
        bootstrapped: z
          .boolean()
          .meta({
            description: 'Used internally for client portal designation. Should be ignored.',
          })
          .exactOptional(),
        customIndex: z
          .boolean()
          .meta({ description: 'Used internally for client portal. Should be ignored.' })
          .exactOptional(),
        desc: z
          .string()
          .meta({ description: 'Personal description of model to read in IBKR GUI elements.' })
          .exactOptional(),
        isStatic: z
          .boolean()
          .meta({
            description:
              'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          })
          .exactOptional(),
        mismatch: z
          .boolean()
          .meta({
            description: 'Notes if the Actual allocation has become misalligned with the Target.',
          })
          .exactOptional(),
        model: z.string().meta({ description: 'Name of the model.' }).exactOptional(),
        nlv: z.number().meta({ description: 'Market value of the model.' }).exactOptional(),
        numAccounts: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Lists the number of accounts held within the model.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List of all models held under the masterAccount.' })
    .exactOptional(),
  reqID: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Request identifier to uniquely track a request.', examples: [540607] })
    .exactOptional(),
  subscriptionStatus: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Describes if the model is in polling mode.' })
    .exactOptional(),
})

export type ModelListResponse = z.infer<typeof ModelListResponseSchema>

export const ModelPositionResponseSchema = z.object({
  cash: z
    .array(
      z.object({
        actual: z
          .number()
          .meta({ description: 'Actual percent of the model held in the postion.' })
          .exactOptional(),
        ccy: z.string().meta({ description: 'Currency symbol.' }).exactOptional(),
        exchangeRate: z
          .number()
          .meta({
            description: 'Exchange rate of the account base currency to the model base currency.',
          })
          .exactOptional(),
        instrumentImbalance: z
          .number()
          .meta({
            description:
              'Describes the percentage of imbalance of the actual allocation from the model.',
          })
          .exactOptional(),
        mv: z.number().meta({ description: 'Market value of the position.' }).exactOptional(),
        target: z
          .number()
          .meta({ description: 'Target percentage of the model to hold in the position.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'An object representing each currency held in the model.' })
    .exactOptional(),
  mismatched: z
    .boolean()
    .meta({ description: 'Notes if the Actual allocation has become misalligned with the Target.' })
    .exactOptional(),
  model: z.string().meta({ description: 'Name of the model.' }).exactOptional(),
  nlv: z.number().meta({ description: 'Market value of the model.' }).exactOptional(),
  positionList: z
    .array(
      z.object({
        actual: z
          .number()
          .meta({ description: 'Actual percent of the model held in the postion.' })
          .exactOptional(),
        actualRangeMax: z
          .number()
          .meta({ description: 'Maximum accepted tolerance above the target.' })
          .exactOptional(),
        actualRangeMin: z
          .number()
          .meta({ description: 'Minimum accepted tolerance below the target.' })
          .exactOptional(),
        ccy: z.string().meta({ description: 'Currency symbol.' }).exactOptional(),
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Contract identifier for the instrument.' })
          .exactOptional(),
        dlv: z.number().meta({ description: 'Displayed liquidation value.' }).exactOptional(),
        exchangeRate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Used internally for client portal. Should be ignored.' })
          .exactOptional(),
        flags: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Used internally for client portal. Should be ignored.' })
          .exactOptional(),
        instrumentImbalance: z
          .number()
          .meta({
            description:
              'Describes the percentage of imbalance of the actual allocation from the model.',
          })
          .exactOptional(),
        instrument: z.string().meta({ description: 'Symbol of the position.' }).exactOptional(),
        mismatchType: z
          .number()
          .meta({ description: 'Used internally for client portal. Should be ignored.' })
          .exactOptional(),
        mv: z.number().meta({ description: 'Market Value.' }).exactOptional(),
        position: z
          .number()
          .meta({ description: 'The total size of the position held in the model.' })
          .exactOptional(),
        target: z
          .number()
          .meta({ description: 'The desired allocation percentage of the position in the model.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List of object containing each equity in the model.' })
    .exactOptional(),
  positionTs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Epoch timestamp when the position was retrieved.' })
    .exactOptional(),
  reqID: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Request identifier to uniquely track a request.' })
    .exactOptional(),
  stkOnly: z
    .boolean()
    .meta({ description: 'Describes if the model contains only stocks.' })
    .exactOptional(),
  subscriptionStatus: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Describes if the model is in polling mode.' })
    .exactOptional(),
  totalDlv: z
    .number()
    .meta({ description: 'Diplayed total liquidation value of the model.' })
    .exactOptional(),
  totalMv: z.number().meta({ description: 'Market value of the entire position.' }).exactOptional(),
})

export type ModelPositionResponse = z.infer<typeof ModelPositionResponseSchema>

export const ModelPresetsResponseSchema = z.object({
  avoidNegativeCashInIndependent: z
    .boolean()
    .meta({ description: 'Avoid negative offsetting cash in Independent' })
    .exactOptional(),
  closeDivestIndependentPosition: z
    .boolean()
    .meta({ description: 'Close out the full position while divesting.' })
    .exactOptional(),
  fullyInvestExistingLongPositions: z
    .boolean()
    .meta({ description: 'Use the maximum avialble funds to increase long positions.' })
    .exactOptional(),
  keepModelOpen: z
    .boolean()
    .meta({ description: 'Keep model open for fully divested accounts.' })
    .exactOptional(),
  preferCrossWithIndependent: z
    .boolean()
    .meta({ description: 'Transfer positions to Independent instead of liquidating.' })
    .exactOptional(),
  preferTransferFromIndependent: z
    .boolean()
    .meta({ description: 'Transfer positions from Independent structure when possible.' })
    .exactOptional(),
  reqID: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Request identifier to uniquely track a request.' })
    .exactOptional(),
  roundAllocationQuantityToExchangeBoardLot: z
    .boolean()
    .meta({ description: 'Determine if allocation quantities should be handled by lot size.' })
    .exactOptional(),
  subscriptionStatus: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Describes if the model is in polling mode.' })
    .exactOptional(),
  useNonBaseCcy: z
    .boolean()
    .meta({ description: 'Use non-base balances when available.' })
    .exactOptional(),
  useToleranceRange: z
    .boolean()
    .meta({ description: 'Designate of tolerance ranges should be used for rebalancing.' })
    .exactOptional(),
})

export type ModelPresetsResponse = z.infer<typeof ModelPresetsResponseSchema>

export const ModelSummaryResponseSchema = z.object({
  bootstrapped: z
    .boolean()
    .meta({ description: 'Used internally for client portal designation. Should be ignored.' })
    .exactOptional(),
  customIndex: z
    .boolean()
    .meta({ description: 'Used internally for client portal. Should be ignored.' })
    .exactOptional(),
  desc: z
    .string()
    .meta({ description: 'Personal description of model to read in IBKR GUI elements.' })
    .exactOptional(),
  isStatic: z
    .boolean()
    .meta({
      description:
        'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
    })
    .exactOptional(),
  mismatch: z
    .boolean()
    .meta({ description: 'Notes if the Actual allocation has become misalligned with the Target.' })
    .exactOptional(),
  model: z.string().meta({ description: 'Name of the model.' }).exactOptional(),
  nlv: z.number().meta({ description: 'Net Liquidation of the model.' }).exactOptional(),
  numAccounts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Lists the number of accounts held within the model.' })
    .exactOptional(),
  reqID: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Request identifier to uniquely track a request.', examples: [540609] })
    .exactOptional(),
  subscriptionStatus: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Describes if the model is in polling mode.' })
    .exactOptional(),
})

export type ModelSummaryResponse = z.infer<typeof ModelSummaryResponseSchema>

export const NotificationReadAcknowledgeSchema = z.object({
  V: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns 1 to state message was acknowledged.' })
    .exactOptional(),
  T: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the time in ms to complete the edit.' })
    .exactOptional(),
  P: z
    .object({
      R: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Returns if the message was read (1) or unread (0).' })
        .exactOptional(),
      ID: z.string().meta({ description: 'Returns the ID for the notification.' }).exactOptional(),
    })
    .meta({ description: 'Returns details about the notification read status.' })
    .exactOptional(),
})

export type NotificationReadAcknowledge = z.infer<typeof NotificationReadAcknowledgeSchema>

export const NotificationsSchema = z.array(
  z.object({
    R: z
      .string()
      .meta({
        description:
          'Return if the notification was read or not. Value Format: 0: Disabled; 1: Enabled.\n',
      })
      .exactOptional(),
    D: z.string().meta({ description: 'Notification date as an epoch string.' }).exactOptional(),
    MS: z.string().meta({ description: 'Title of notification.' }).exactOptional(),
    MD: z.string().meta({ description: 'Content of notification.' }).exactOptional(),
    ID: z
      .string()
      .meta({ description: 'Unique way to reference the notification.' })
      .exactOptional(),
    HT: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'HT', examples: [0] })
      .exactOptional(),
    FC: z
      .string()
      .meta({
        description:
          'FYI code, we can use it to find whether the disclaimer is accepted or not in settings',
      })
      .exactOptional(),
  }),
)

export type Notifications = z.infer<typeof NotificationsSchema>

export const OrderCancelSuccessSchema = z
  .object({
    msg: z
      .literal('Request was submitted')
      .meta({ description: "Indicates success with value 'Request was submitted'" })
      .exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'IB order ID of the order ticket requested for cancellation.' })
      .exactOptional(),
    conid: z
      .string()
      .meta({ description: "IB contract ID of the order ticket's instrument." })
      .exactOptional(),
    account: z
      .string()
      .nullable()
      .meta({ description: 'IB account to which the order was originally set to clear.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Acknowledges IB's acceptance of the request to cancel the order. Does not report whether the cancellation can or will ultimately be enacted.",
  })

export type OrderCancelSuccess = z.infer<typeof OrderCancelSuccessSchema>

export const OrderPreviewSchema = z
  .object({
    amount: z
      .object({
        amount: z
          .string()
          .meta({
            description:
              'Projected cost of the order, current reference price times total quantity.',
          })
          .exactOptional(),
        commission: z
          .string()
          .meta({ description: 'Projected commissions and fees associated with the order.' })
          .exactOptional(),
        total: z
          .string()
          .meta({ description: 'Sum of projected cost and commission values for the order.' })
          .exactOptional(),
      })
      .meta({ description: 'Describes the projected costs associated with the order ticket.' })
      .exactOptional(),
    equity: z
      .object({
        current: z.string().meta({ description: 'Current equity.' }).exactOptional(),
        change: z
          .string()
          .meta({ description: 'Difference between current and projected equity values.' })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Projected equity after execution of the order.' })
          .exactOptional(),
      })
      .meta({ description: "Describes the projected change to the account's equity." })
      .exactOptional(),
    initial: z
      .object({
        current: z.string().meta({ description: 'Current initial margin.' }).exactOptional(),
        change: z
          .string()
          .meta({ description: 'Difference between current and projected initial margin values.' })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Projected initial margin after execution of the order.' })
          .exactOptional(),
      })
      .meta({ description: 'Describes the projected change to initial margin.' })
      .exactOptional(),
    maintenance: z
      .object({
        current: z.string().meta({ description: 'Current maintenance margin.' }).exactOptional(),
        change: z
          .string()
          .meta({
            description: 'Difference between current and projected maintenance margin values.',
          })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Projected maintenance margin after execution of the order.' })
          .exactOptional(),
      })
      .meta({ description: 'Describes the projected change to maintenance margin.' })
      .exactOptional(),
    position: z
      .object({
        current: z
          .string()
          .meta({ description: 'Current position in the instrument.' })
          .exactOptional(),
        change: z
          .string()
          .meta({ description: 'Difference between current and projected position sizes.' })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Projected position size after execution of the order.' })
          .exactOptional(),
      })
      .meta({
        description: "Describes the projected change to the account's position in the instrument.",
      })
      .exactOptional(),
    warn: z
      .string()
      .meta({
        description: 'Human-readable text of warning message, if applicable. Otherwise null.',
      })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({
        description: 'Human-readable text of an error message, if applicable. Otherwise null.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Projected costs and changes to margin and equity values in the account, if the order ticket were executed in full.',
  })

export type OrderPreview = z.infer<typeof OrderPreviewSchema>

export const OrderReplyMessageSchema = z
  .array(
    z
      .object({
        id: z
          .string()
          .meta({
            description:
              "The replyId UUID of the order ticket's emitted order reply messages, used to confirm them and proceed. Use the POST /iserver/reply/{replyId} endpoint to confirm an order reply message.\n",
          })
          .exactOptional(),
        isSuppressed: z
          .boolean()
          .meta({ description: "Internal use. Always delivers value 'false'." })
          .exactOptional(),
        message: z
          .array(z.string().meta({ description: 'A single human-readable order reply message.' }))
          .meta({
            description:
              'An array containing the human-readable text of all order reply messages emitted for the order ticket.',
          })
          .exactOptional(),
        messageIds: z
          .array(z.string().meta({ description: 'A single messageId identifier.' }))
          .meta({
            description:
              "An array containing identifiers that categorize the types of order reply messages that have been emitted.  Elements of this array are ordered so that indicies match the corresponding human-readable text strings in the 'message' array. A messageId can typically be passed in the POST /iserver/questions/suppress endpoint to auto-accept a given warning message.\n",
          })
          .exactOptional(),
      })
      .meta({
        description:
          'An object containing order reply messages emitted against a single order ticket.',
      }),
  )
  .meta({
    description:
      "An array containing objects that each deliver the order reply messages emitted against one order ticket in the submission request's array.  Indicies of the order reply message objects in this array correspond to the indicies of the order tickets in the submission request's array.\n",
  })

export type OrderReplyMessage = z.infer<typeof OrderReplyMessageSchema>

export const OrderReplyNotFoundSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Message indicating that order reply id was not found.' })
      .exactOptional(),
  })
  .meta({ description: 'Indicates that the order reply ID does not exist.' })

export type OrderReplyNotFound = z.infer<typeof OrderReplyNotFoundSchema>

export const OrderStatusSchema = z
  .object({
    sub_type: z.string().nullable().meta({ description: 'Internal use only.' }).exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'Internal use only. IB-assigned identifier for the status request.' })
      .exactOptional(),
    server_id: z
      .string()
      .meta({
        description:
          'IB-assigned meta-identifier used to associate rejected and resubmitted orders following Server Prompts.',
      })
      .exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The IB-assigned order identifier of the order, as provided in the request path.',
      })
      .exactOptional(),
    conidex: z
      .string()
      .meta({ description: 'Contract ID and routing destination in format 123456@EXCHANGE.' })
      .exactOptional(),
    conid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "Contract ID of the order's instrument." })
      .exactOptional(),
    symbol: z
      .string()
      .meta({ description: "Symbol of the order ticket's instrument." })
      .exactOptional(),
    side: z
      .enum(['BUY', 'SELL'])
      .meta({ description: 'Side of the order ticket.' })
      .exactOptional(),
    contract_description_1: z
      .string()
      .meta({ description: "Human-readable description of the order's instrument." })
      .exactOptional(),
    listing_exchange: z
      .string()
      .meta({ description: "Primary listing exchange of the order ticket's instrument." })
      .exactOptional(),
    option_acct: z.string().meta({ description: 'Internal use only.' }).exactOptional(),
    company_name: z
      .string()
      .meta({ description: 'Name of the company or asset associated with the instrument.' })
      .exactOptional(),
    size: z
      .string()
      .meta({
        description:
          'Remaining unfilled size of the order ticket. Will reflect 0.0 if order is filled in full, cancelled, or otherwise resolved and no longer working.',
      })
      .exactOptional(),
    total_size: z
      .string()
      .meta({ description: 'The total size of the order ticket.' })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description: 'The currency in which the instrument trades and executions are conducted.',
      })
      .exactOptional(),
    account: z
      .string()
      .meta({ description: 'The account receiving executions against this order ticket.' })
      .exactOptional(),
    order_type: z.string().meta({ description: "The order's  IB order type." }).exactOptional(),
    cum_fill: z
      .string()
      .meta({
        description: 'Cumulative filled quantity of the instrument against the order ticket.',
      })
      .exactOptional(),
    order_status: z
      .enum([
        'Inactive',
        'PendingSubmit',
        'PreSubmitted',
        'Submitted',
        'Filled',
        'PendingCancel',
        'Cancelled',
        'WarnState',
      ])
      .meta({ description: 'Status of the order ticket.' })
      .exactOptional(),
    order_ccp_status: z.string().meta({ description: 'IB internal order status.' }).exactOptional(),
    order_status_description: z
      .string()
      .meta({
        description: "Human-readable rendering of the order's status meant for presentation in UI.",
      })
      .exactOptional(),
    tif: z
      .enum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'])
      .meta({ description: 'Time in force of the order ticket.' })
      .exactOptional(),
    fgColor: z
      .string()
      .meta({ description: "Internal use. IB's UI foreground color in hex." })
      .exactOptional(),
    bgColor: z
      .string()
      .meta({ description: "Internal use. IB's UI background color in hex." })
      .exactOptional(),
    order_not_editable: z
      .boolean()
      .meta({ description: 'Indicates whether the order ticket can be modified.' })
      .exactOptional(),
    editable_fields: z
      .string()
      .meta({
        description: 'Indicates which fields of the order ticket can be modified currently.',
      })
      .exactOptional(),
    cannot_cancel_order: z
      .boolean()
      .meta({ description: 'Indicates whether the order ticket can be cancelled.' })
      .exactOptional(),
    deactivate_order: z
      .boolean()
      .meta({ description: 'Indicates whether the order ticket can be deactivated.' })
      .exactOptional(),
    sec_type: z
      .enum(['STK', 'OPT', 'FUT', 'FOP', 'CASH', 'CRYPTO', 'BOND', 'WAR', 'FUND'])
      .meta({ description: 'IB asset class identifier.' })
      .exactOptional(),
    available_chart_periods: z
      .string()
      .meta({ description: 'Internal use. Indicates chart periods available for the instrument.' })
      .exactOptional(),
    order_description: z
      .string()
      .meta({
        description:
          'Human-readable description of the status or current result of the order ticket, meant for UI presentation.',
      })
      .exactOptional(),
    order_description_with_contract: z
      .string()
      .meta({
        description:
          'Human-readable description of the status or current result of the order ticket, meant for UI presentation. Includes instrument name.',
      })
      .exactOptional(),
    alert_active: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .meta({ description: 'Indicates that an alert is active for the order ticket.' })
      .exactOptional(),
    child_order_type: z
      .enum(['0', 'A', 'B'])
      .meta({
        description:
          'Indicates if the order ticket is hedged, and if so, in what way. 0 = No hedge, A = Attached child hedge order, B = Beta/portfolio hedge',
      })
      .exactOptional(),
    order_clearing_account: z
      .string()
      .meta({ description: 'The IB account to which the order ticket clears.' })
      .exactOptional(),
    size_and_fills: z
      .string()
      .meta({
        description: 'A string reflecting the cumulative fills and total size of the order.',
      })
      .exactOptional(),
    exit_strategy_display_price: z
      .string()
      .meta({
        description:
          'Internal use. The UI-displayed price associated with a Client Portal exist strategy.',
      })
      .exactOptional(),
    exit_strategy_chart_description: z
      .string()
      .meta({
        description:
          'Internal use. A string describing an active Client Portal exit strategy, or the result of its execution.',
      })
      .exactOptional(),
    average_price: z
      .string()
      .meta({ description: 'Average price of fills against the order, if any.' })
      .exactOptional(),
    exit_strategy_tool_availability: z
      .string()
      .meta({
        description:
          'Internal use. Indicates the availability of Client Portal exit strategy tool for the order.',
      })
      .exactOptional(),
    allowed_duplicate_opposite: z
      .boolean()
      .meta({
        description: 'Indicates whether an identical order on the opposite side can be placed.',
      })
      .exactOptional(),
    order_time: z
      .string()
      .meta({ description: "Time of the order's submission in format YYMMDDhhmmss." })
      .exactOptional(),
  })
  .meta({ description: 'Object containing information about the status of an order ticket.' })

export type OrderStatus = z.infer<typeof OrderStatusSchema>

export const OrderSubmitErrorSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Message indicating that order submission was not successful.' })
      .exactOptional(),
  })
  .meta({ description: 'Indicates that the order reply message or submission was not accepted.' })

export type OrderSubmitError = z.infer<typeof OrderSubmitErrorSchema>

export const OrderSubmitSuccessSchema = z
  .array(
    z
      .object({
        order_id: z
          .string()
          .meta({
            description:
              'The order ID assigned to your order ticket by IB. Contains only numerals.',
          })
          .exactOptional(),
        order_status: z
          .string()
          .meta({ description: 'Status describing where the order stands in its lifecycle.' })
          .exactOptional(),
        encrypt_message: z.string().meta({ description: 'Internal use only.' }).exactOptional(),
      })
      .meta({ description: 'Result of successful submission of one order ticket.' }),
  )
  .meta({ description: 'A successful submission of one or more order tickets.' })

export type OrderSubmitSuccess = z.infer<typeof OrderSubmitSuccessSchema>

export const SingleOrderSubmissionRequestSchema = z
  .object({
    acctId: z
      .string()
      .meta({ description: 'Receiving account of the order ticket.' })
      .exactOptional(),
    conid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'IB contract ID of the instrument.' }),
    conidex: z
      .string()
      .meta({
        description: 'Contract ID and routing destination together in format 123456@EXCHANGE.',
      })
      .exactOptional(),
    secType: z.string().meta({ description: 'IB asset class identifier.' }).exactOptional(),
    cOID: z
      .string()
      .meta({
        description:
          'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
      })
      .exactOptional(),
    parentId: z
      .string()
      .meta({
        description:
          'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
      })
      .exactOptional(),
    listingExchange: z
      .string()
      .meta({ description: 'The listing exchange of the instrument.' })
      .exactOptional(),
    isSingleGroup: z
      .boolean()
      .meta({
        description:
          'Indicates that all orders in the containing array are to be treated as an OCA group.',
      })
      .exactOptional(),
    outsideRTH: z
      .boolean()
      .meta({
        description:
          'Instructs IB to permit the order to execute outside of regular trading hours.',
      })
      .exactOptional(),
    allOrNone: z
      .boolean()
      .meta({ description: 'Instructs IB to execute the order  entirely or not execute at all.' })
      .exactOptional(),
    auxPrice: z
      .number()
      .meta({
        description: 'Additional price value used in certain order types, such as stop orders.',
      })
      .exactOptional(),
    ticker: z.string().meta({ description: 'Ticker symbol of the instrument.' }).exactOptional(),
    trailingAmt: z
      .number()
      .meta({ description: 'Offset used with Trailing orders.' })
      .exactOptional(),
    trailingType: z
      .enum(['amt', '%'])
      .meta({ description: 'Specifies the type of trailing used with a Trailing order.' })
      .exactOptional(),
    referrer: z
      .string()
      .meta({ description: 'IB internal identifier for order entry UI element.' })
      .exactOptional(),
    cashQty: z
      .number()
      .meta({ description: 'Quantity of currency used with cash quantity orders.' })
      .exactOptional(),
    useAdaptive: z
      .boolean()
      .meta({ description: 'Instructs IB to apply the Price Management Algo.' })
      .exactOptional(),
    isCcyConv: z
      .boolean()
      .meta({
        description:
          'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
      })
      .exactOptional(),
    orderType: z.string().meta({ description: 'IB order type identifier.' }),
    price: z
      .number()
      .meta({ description: 'Price of the order ticket, where applicable.' })
      .exactOptional(),
    side: z.enum(['BUY', 'SELL']).meta({ description: 'Side of the order ticket.' }),
    tif: z
      .enum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'])
      .meta({ description: 'Time in force of the order ticket.' }),
    quantity: z
      .number()
      .meta({ description: 'Quantity of the order ticket in units of the instrument.' }),
    strategy: z
      .string()
      .meta({ description: 'The name of an execution algorithm.' })
      .exactOptional(),
    strategyParameters: z
      .object({
        PLACEHOLDER: z
          .string()
          .meta({
            description:
              'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
          })
          .exactOptional(),
      })
      .meta({ description: 'Parameters governing the selected algorithm, if applicable.' })
      .exactOptional(),
    extOperator: z
      .string()
      .meta({ description: 'ExtOperator is used to identify external operator' })
      .exactOptional(),
    manualIndicator: z
      .boolean()
      .meta({
        description:
          'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
      })
      .exactOptional(),
    taxOptimizerId: z
      .string()
      .meta({
        description: 'Identifies set of tax lots selected, for gains and losses management.',
      })
      .exactOptional(),
    jsonPayload: z
      .object({
        allocation_profile: z
          .object({
            alloc_type: z
              .enum(['SHARE', 'CASH'])
              .meta({
                description:
                  'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
              })
              .exactOptional(),
            allocations: z
              .array(
                z.object({
                  account: z
                    .string()
                    .meta({ description: 'Account to allocate trades to.' })
                    .exactOptional(),
                  amount: z
                    .number()
                    .meta({
                      description: 'Allocation to the given account based on the alloc_type.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'List of accounts to allocate a trade and the affiliated quantity.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The assigned contents for how the order should be allocated amongst subaccount(s).',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'A single order ticket.' })

export type SingleOrderSubmissionRequest = z.infer<typeof SingleOrderSubmissionRequestSchema>

export const OrdersSubmissionRequestSchema = z.object({
  orders: z
    .array(SingleOrderSubmissionRequestSchema)
    .meta({
      description:
        'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
    })
    .exactOptional(),
})

export type OrdersSubmissionRequest = z.infer<typeof OrdersSubmissionRequestSchema>

export const PerformanceResponseSchema = z.object({
  currencyType: z
    .string()
    .meta({
      description:
        'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
    })
    .exactOptional(),
  rc: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the data identifier (Internal Use Only).' })
    .exactOptional(),
  nav: z
    .object({
      data: z
        .array(
          z.object({
            idType: z
              .string()
              .meta({ description: 'Returns how identifiers are determined.' })
              .exactOptional(),
            navs: z
              .array(z.any())
              .meta({
                description:
                  'Returns sequential data points corresponding to the net asset value between the "start" and "end" days.',
              })
              .exactOptional(),
            start: z
              .string()
              .meta({ description: 'Returns the first available date for data.' })
              .exactOptional(),
            end: z
              .string()
              .meta({ description: 'Returns the end of the available frequency.' })
              .exactOptional(),
            id: z.string().meta({ description: 'Returns the account identifier.' }).exactOptional(),
            startNAV: z
              .object({
                date: z
                  .string()
                  .meta({ description: 'Returns the starting date for the request.' })
                  .exactOptional(),
                val: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Returns the Net Asset Value of the account.' })
                  .exactOptional(),
              })
              .meta({ description: 'Returns the intiial NAV available.' })
              .exactOptional(),
            baseCurrency: z
              .string()
              .meta({ description: 'Returns the base currency used in the account.' })
              .exactOptional(),
          }),
        )
        .meta({ description: "Contains the affiliated 'nav' data." })
        .exactOptional(),
      freq: z
        .string()
        .meta({ description: 'Displays the values corresponding to a given frequency.' })
        .exactOptional(),
      dates: z
        .array(z.any())
        .meta({
          description:
            'Returns the array of dates formatted as strings corresponding to your frequency, the length should be same as the length of returns inside data.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
    })
    .exactOptional(),
  nd: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the total data points.' })
    .exactOptional(),
  cps: z
    .object({
      data: z
        .array(
          z.object({
            idType: z
              .string()
              .meta({ description: 'Returns the key value of the request.' })
              .exactOptional(),
            start: z
              .string()
              .meta({ description: 'Returns the starting value of the value range.' })
              .exactOptional(),
            end: z
              .string()
              .meta({ description: 'Returns the ending value of the value range.' })
              .exactOptional(),
            returns: z
              .array(z.any())
              .meta({
                description: 'Returns all cps values in order between the start and end times.',
              })
              .exactOptional(),
            id: z.string().meta({ description: 'Returns the account identifier.' }).exactOptional(),
            baseCurrency: z
              .string()
              .meta({ description: 'Returns the base curency for the account.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Returns the array of cps data available.' })
        .exactOptional(),
      freq: z
        .string()
        .meta({ description: 'Returns the determining frequency of the data range.' })
        .exactOptional(),
      dates: z
        .array(z.any())
        .meta({ description: 'Returns the dates corresponding to the frequency of data.' })
        .exactOptional(),
    })
    .meta({ description: 'Returns the object containing the Cumulative performance data.' })
    .exactOptional(),
  tpps: z
    .object({
      data: z
        .array(
          z.object({
            idType: z
              .string()
              .meta({ description: 'Returns the key value of the request.' })
              .exactOptional(),
            start: z
              .string()
              .meta({ description: 'Returns the starting value of the value range.' })
              .exactOptional(),
            end: z
              .string()
              .meta({ description: 'Returns the ending value of the value range.' })
              .exactOptional(),
            returns: z
              .array(z.any())
              .meta({
                description: 'Returns all cps values in order between the start and end times.',
              })
              .exactOptional(),
            id: z.string().meta({ description: 'Returns the account identifier.' }).exactOptional(),
            baseCurrency: z
              .string()
              .meta({ description: 'Returns the base curency for the account.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Object containing all data about tpps.' })
        .exactOptional(),
      freq: z
        .string()
        .meta({ description: 'Returns the determining frequency of the data range.' })
        .exactOptional(),
      dates: z
        .array(z.any())
        .meta({ description: 'Returns the dates corresponding to the frequency of data.' })
        .exactOptional(),
    })
    .meta({ description: 'Returns the time period performance data.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Returns the request identifier, getPerformanceData.' })
    .exactOptional(),
  included: z
    .array(z.any())
    .meta({ description: 'Returns an array containing accounts reviewed.' })
    .exactOptional(),
  pm: z
    .string()
    .meta({ description: 'Portfolio Measure. Used to indicate TWR or MWR values returned.' })
    .exactOptional(),
})

export type PerformanceResponse = z.infer<typeof PerformanceResponseSchema>

export const PnlPartitionedResponseSchema = z.object({
  upnl: z
    .object({
      'U1234567.Core': z
        .object({
          rowType: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Returns the positional value of the returned account. Always returns 1 for individual accounts.',
            })
            .exactOptional(),
          dpl: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Daily PnL for the specified account profile.' })
            .exactOptional(),
          nl: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Net Liquidity for the specified account profile.' })
            .exactOptional(),
          upl: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Unrealized PnL for the specified account profile.' })
            .exactOptional(),
          el: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Excess Liquidity for the specified account profile.' })
            .exactOptional(),
          mv: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Margin value for the specified account profile.' })
            .exactOptional(),
        })
        .meta({ description: "The account or model's Profit and Loss." })
        .exactOptional(),
    })
    .meta({
      description: 'Refers to the U accounts PnL. This does reference Realized Profit and Loss.',
    })
    .exactOptional(),
})

export type PnlPartitionedResponse = z.infer<typeof PnlPartitionedResponseSchema>

export const Portfolio2PositionsSchema = z
  .array(
    z.object({
      assetClass: z
        .string()
        .meta({ description: 'Asset class of the requested instrument.' })
        .exactOptional(),
      avgCost: z
        .any()
        .meta({ description: "The account's average cost for its position." })
        .exactOptional(),
      avgPrice: z
        .number()
        .meta({ description: "The account's average price for its position." })
        .exactOptional(),
      conid: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'IB contract ID for the instrument.' })
        .exactOptional(),
      currency: z
        .string()
        .meta({ description: 'Currency in which the instrument trades.' })
        .exactOptional(),
      description: z.string().meta({ description: "Contract's local symbol" }).exactOptional(),
      group: z
        .string()
        .meta({ description: 'Industry sub-categorization of the instrument.' })
        .exactOptional(),
      isLastToLoq: z.boolean().exactOptional(),
      marketPrice: z
        .number()
        .meta({
          description: "Current market price of the instrument, in the instrument's currency.",
        })
        .exactOptional(),
      marketValue: z
        .number()
        .meta({
          description:
            "Current market value of the account's position in the instrument, in the instrument's currency.",
        })
        .exactOptional(),
      model: z
        .string()
        .meta({
          description:
            'Name of the model portfolio in which the account is invested that contributes this position.',
        })
        .exactOptional(),
      position: z
        .number()
        .meta({ description: 'Size of position in units of instrument.' })
        .exactOptional(),
      realizedPnl: z
        .number()
        .meta({ description: "Realized PnL for the instrument in the instrument's currency." })
        .exactOptional(),
      secType: z
        .string()
        .meta({ description: 'The security type of the instrument.' })
        .exactOptional(),
      sector: z
        .string()
        .meta({ description: 'Industry sector categorization of the instrument.' })
        .exactOptional(),
      timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Time taken to retrieve position data in milliseconds.' })
        .exactOptional(),
      unrealizedPnl: z
        .number()
        .meta({ description: 'Unrealized PnL for the instrument in the account.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Array of position objects, each defining a position held in the account.' })

export type Portfolio2Positions = z.infer<typeof Portfolio2PositionsSchema>

export const PortfolioAllocationsSchema = z.object({
  assetClass: z
    .object({
      long: z
        .record(
          z.string(),
          z
            .number()
            .meta({ description: 'Value of long position in account for specific asset class.' }),
        )
        .meta({
          description:
            'Object containing value of long positions in the account aggregated by asset class.',
        })
        .exactOptional(),
      short: z
        .record(
          z.string(),
          z
            .number()
            .meta({ description: 'Value of short positions in account for specfic asset class.' }),
        )
        .meta({
          description:
            'Object containing value of short positions in the account aggregated by asset class.',
        })
        .exactOptional(),
    })
    .meta({
      description: 'Object containing values of positions sorted by long/short and asset class.',
    })
    .exactOptional(),
  group: z
    .object({
      long: z
        .record(
          z.string(),
          z
            .number()
            .meta({ description: 'Value of long positions in account for specfic Sector Group.' }),
        )
        .meta({
          description:
            'Object containing value of long positions in the account aggregated by Sector Group.',
        })
        .exactOptional(),
      short: z
        .record(
          z.string(),
          z
            .number()
            .meta({ description: 'Value of short positions in account for specfic Sector Group.' }),
        )
        .meta({
          description:
            'Object containing value of short positions in the account aggregated by Sector Group.',
        })
        .exactOptional(),
    })
    .meta({
      description: 'Object containing values of positions sorted by long/short and Sector Group.',
    })
    .exactOptional(),
  sector: z
    .object({
      long: z
        .record(
          z.string(),
          z
            .number()
            .meta({ description: 'Value of long positions in account for specfic Sector.' }),
        )
        .meta({
          description:
            'Object containing value of long positions in the account aggregated by Sector.',
        })
        .exactOptional(),
      short: z
        .record(
          z.string(),
          z
            .number()
            .meta({ description: 'Value of short positions in account for specfic Sector.' }),
        )
        .meta({
          description:
            'Object containing value of short positions in the account aggregated by Sector.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Object containing values of positions sorted by long/short and Sector.' })
    .exactOptional(),
})

export type PortfolioAllocations = z.infer<typeof PortfolioAllocationsSchema>

export const PortfolioSummaryValueSchema = z.object({
  amount: z
    .number()
    .meta({ description: 'Numerical data for the associated key.' })
    .exactOptional(),
  currency: z
    .number()
    .meta({ description: "The currency in which the value of the 'amount' field is denominated." })
    .exactOptional(),
  isNull: z
    .boolean()
    .meta({
      description:
        "Indicates whether the associated key's value does not exist, as opposed to a value of zero.",
    })
    .exactOptional(),
  severity: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'severity' })
    .exactOptional(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch timestamp of returned data in milliseconds.' })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'String and boolean (non-numerical) data for the associated key.' })
    .exactOptional(),
})

export type PortfolioSummaryValue = z.infer<typeof PortfolioSummaryValueSchema>

export const PortfolioSummarySchema = z.object({
  accountcode: z
    .intersection(
      z.object({}).meta({ description: 'The Account ID of the requested account. (value)' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  accountready: z
    .intersection(
      z
        .object({})
        .meta({ description: 'Indicates whether the account is fully open and tradable. (value)' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  accounttype: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Identifies the type of client with which the account is associated, such as an individual or LLC. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  accruedcash: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Amount of cash accrued (not yet disbursed) for all segments in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'accruedcash-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Amount of cash accrued (not yet disbursed) for the commodities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'accruedcash-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Amount of cash accrued (not yet disbursed) for the securities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  accrueddividend: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Amount of dividends accrued (not yet disbursed) for all segments in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'accrueddividend-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Amount of dividends accrued (not yet disbursed) for the commodities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'accrueddividend-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Amount of dividends accrued (not yet disbursed) for the securities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  availablefunds: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Available funds (ELV minus Initial Margin) for all segments in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'availablefunds-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Available funds (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'availablefunds-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Available funds (ELV minus Initial Margin) for the securities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  availabletotrade: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Funds available for trading (ELV minus Initial Margin) for all segments in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'availabletotrade-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Funds available for trading (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'availabletotrade-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Funds available for trading (ELV minus Initial Margin) for the securities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  availabletowithdraw: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Funds available for withdrawal for all segments in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'availabletowithdraw-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Funds available for withdrawal for the commodities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'availabletowithdraw-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Funds available for withdrawal for the securities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  billable: z
    .intersection(
      z
        .object({})
        .meta({ description: 'Billable commissions for all segments in the account. (amount)' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'billable-c': z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Billable commissions for the commodities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'billable-s': z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Billable commissions for the securities segment in the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  buyingpower: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Buying power (maximum value of securities that can be bought without adding funds) for the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'columnprio-c': z
    .intersection(z.object({}).meta({ description: 'columnprio-c' }), PortfolioSummaryValueSchema)
    .exactOptional(),
  'columnprio-s': z
    .intersection(z.object({}).meta({ description: 'columnprio-s' }), PortfolioSummaryValueSchema)
    .exactOptional(),
  cushion: z
    .intersection(
      z
        .object({})
        .meta({ description: 'Margin cushion as a decimal ratio, (ELV-Maintenance)/ELV. (value)' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  daytradesremaining: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Number of day trades currently still available for 4-day pattern day trader period. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'daytradesremainingt+1': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Number of day trades available tomorrow for 4-day pattern day trader period. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'daytradesremainingt+2': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Number of day trades available in two days for 4-day pattern day trader period. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'daytradesremainingt+3': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Number of day trades available in three days for 4-day pattern day trader period. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'daytradesremainingt+4': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Number of day trades available in four days for 4-day pattern day trader period. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'daytradingstatus-s': z
    .intersection(
      z.object({}).meta({ description: 'daytradingstatus-s' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  depositoncredithold: z
    .intersection(
      z.object({}).meta({ description: 'Indicates whether a deposit is on credit hold. (value)' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  equitywithloanvalue: z
    .intersection(
      z
        .object({})
        .meta({ description: 'Equity with Loan Value for all segments of the account. (amount)' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'equitywithloanvalue-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Equity with Loan Value for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'equitywithloanvalue-s': z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Equity with Loan Value for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  excessliquidity: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'excessliquidity-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'excessliquidity-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  fullavailablefunds: z
    .intersection(
      z
        .object({})
        .meta({ description: 'Full available funds for all segments of the account. (amount)' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'fullavailablefunds-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full available funds (NLV minus Initial Margin) for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'fullavailablefunds-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full available funds (ELV minus Initial Margin) for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  fullexcessliquidity: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'fullexcessliquidity-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'fullexcessliquidity-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  fullinitmarginreq: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Full Initial Margin requirement for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'fullinitmarginreq-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full Initial Margin requirement for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'fullinitmarginreq-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full Initial Margin requirement for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  fullmaintmarginreq: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full Maintenance Margin requirement for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'fullmaintmarginreq-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full Maintenance Margin requirement for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'fullmaintmarginreq-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Full Maintenance Margin requirement for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  grosspositionvalue: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Gross Position Value (sum of Long and Short position values for stocks and options) for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'grosspositionvalue-s': z
    .intersection(
      z.object({}).meta({ description: 'grosspositionvalue-s' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  guarantee: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'For accounts that clear away, value of Guarantee for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'guarantee-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'For accounts that clear away, value of Guarantee for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'guarantee-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'For accounts that clear away, value of Guarantee for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  highestseverity: z
    .intersection(
      z.object({}).meta({ description: 'highestseverity' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  indianstockhaircut: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Indian Stock Haircut value for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'indianstockhaircut-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Indian Stock Haircut value for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'indianstockhaircut-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Indian Stock Haircut value for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  initmarginreq: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Initial Margin requirement for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'initmarginreq-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Initial Margin requirement for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'initmarginreq-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Initial Margin requirement for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'leverage-s': z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Leverage ratio (GPV/NLV) of the securities segment of the account. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  lookaheadavailablefunds: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Look-ahead Available Funds for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'lookaheadavailablefunds-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Available Funds for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'lookaheadavailablefunds-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Available Funds for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  lookaheadexcessliquidity: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Look-ahead Excess Liquidity for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'lookaheadexcessliquidity-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Excess Liquidity for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'lookaheadexcessliquidity-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Excess Liquidity for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  lookaheadinitmarginreq: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Intial Margin requirement (as of next margin period) for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'lookaheadinitmarginreq-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Intial Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'lookaheadinitmarginreq-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Intial Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  lookaheadmaintmarginreq: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Maintenance Margin requirement (as of next margin period) for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'lookaheadmaintmarginreq-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Maintenance Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'lookaheadmaintmarginreq-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Look-ahead Maintenance Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  lookaheadnextchange: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Unix epoch timestamp in seconds of start of next margin period. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  maintmarginreq: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Maintenance Margin requirement for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'maintmarginreq-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Maintenance Margin requirement for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'maintmarginreq-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Maintenance Margin requirement for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  netliquidation: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Net Liquidation Value (NLV) for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'netliquidation-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Net Liquidation Value (sum of values of cash and commodities options) for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'netliquidation-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Net Liquidation Value (sum of values of cash, stocks, securities options, bonds) for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  netliquidationuncertainty: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Uncertainty of Net Liquidation Value associated with after-hours price changes. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  nlvandmargininreview: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Indicates whether the NLV and/or margin values for the account are in review. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  pasharesvalue: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Personal Account shares value for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'pasharesvalue-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Personal Account shares value for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'pasharesvalue-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Personal Account shares value for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  physicalcertificatevalue: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Physical Certificate value for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'physicalcertificatevalue-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Physical Certificate value for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'physicalcertificatevalue-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Physical Certificate value for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  postexpirationexcess: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Projected at-expiration Excess Liquidity for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'postexpirationexcess-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Projected at-expiration Excess Liquidity for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'postexpirationexcess-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Projected at-expiration Excess Liquidity for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  postexpirationmargin: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Projected at-expiration margin requirement for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'postexpirationmargin-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Projected at-expiration margin requirement for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'postexpirationmargin-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Projected at-expiration margin requirement for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  previousdayequitywithloanvalue: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for all segments of the account. (amount)",
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'previousdayequitywithloanvalue-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for the securities segment of the account. (amount)",
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  regtequity: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Value of equity computed under Reg-T rules for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'regtequity-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Value of equity computed under Reg-T rules for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  regtmargin: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Margin computed under Reg-T rules for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'regtmargin-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Margin computed under Reg-T rules for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'segmenttitle-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            "Human-readable title of the commodities account segment to which the '-c' postfix character refers. (value)",
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'segmenttitle-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            "Human-readable title of the securities account segment to which the '-s' postfix character refers. (value)",
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  sma: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            "Value of the Reg-T Special Memoradum Account for all account segments, reflecting credit extended when the market value of the account's positions increases. (amount)",
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'sma-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            "Value of the Reg-T Special Memoradum Account for the securities account segment, reflecting credit extended when the market value of the account's positions increases. (amount)",
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  totalcashvalue: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Total cash value for all segments of the account (cash balance plus Futures PnL). (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'totalcashvalue-c': z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Cash value of Futures PnL for the commodities account segment. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'totalcashvalue-s': z
    .intersection(
      z
        .object({})
        .meta({ description: 'Cash balance in the securities account segment. (amount)' }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  totaldebitcardpendingcharges: z
    .intersection(
      z
        .object({})
        .meta({
          description: 'Total pending debit card charges for all segments of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'totaldebitcardpendingcharges-c': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Total pending debit card charges for the commodities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'totaldebitcardpendingcharges-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Total pending debit card charges for the securities segment of the account. (amount)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  'tradingtype-s': z
    .intersection(
      z
        .object({})
        .meta({
          description:
            'Identifier used internally to reflect the trading capabilities of the account, with respect to asset classes. (value)',
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
  whatifpmenabled: z
    .intersection(
      z
        .object({})
        .meta({
          description:
            "Indicates whether 'whatif' order preview functionality is enabled for a Portfolio-Margined account. (value)",
        }),
      PortfolioSummaryValueSchema,
    )
    .exactOptional(),
})

export type PortfolioSummary = z.infer<typeof PortfolioSummarySchema>

export const PresetsSchema = z.object({
  group_auto_close_positions: z
    .boolean()
    .meta({
      description:
        'Determines if allocation groups should prioritize closing positions over equal distribution.',
    })
    .exactOptional(),
  default_method_for_all: z
    .enum(['AvailableEquity', 'E', 'N', 'C', 'P', 'R', 'S'])
    .meta({
      description:
        'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
    })
    .exactOptional(),
  profiles_auto_close_positions: z
    .boolean()
    .meta({
      description:
        'Determines if allocation profiles should prioritize closing positions over equal distribution.',
    })
    .exactOptional(),
  strict_credit_check: z
    .boolean()
    .meta({
      description:
        'Determines if the system should always check user credit before beginning the order process every time, or only at the time of order placement and execution.',
    })
    .exactOptional(),
  group_proportional_allocation: z
    .boolean()
    .meta({
      description:
        'Determines if the system should keep allocation groups proportional for scaling.',
    })
    .exactOptional(),
})

export type Presets = z.infer<typeof PresetsSchema>

export const RebalanceAllocationSchema = z
  .object({
    account: z
      .string()
      .meta({
        description:
          'Account identifier the allocation applies to (may be qualified with the model name).',
      })
      .exactOptional(),
    batchNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Batch grouping used to order the submitted transfers.' })
      .exactOptional(),
    cashQty: z
      .string()
      .meta({ description: 'Cash-denominated quantity for the allocation.' })
      .exactOptional(),
    closePosition: z
      .boolean()
      .meta({ description: 'True if this allocation fully closes the position.' })
      .exactOptional(),
    conid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Contract identifier for the instrument being allocated.' })
      .exactOptional(),
    fxHedgeConid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Contract identifier for the FX hedge, when applicable.' })
      .exactOptional(),
    fxHedgeQuantity: z
      .string()
      .nullable()
      .meta({ description: 'Quantity of the FX hedge, when applicable.' })
      .exactOptional(),
    isCashQty: z
      .boolean()
      .meta({
        description:
          'True if the allocation is expressed as a cash amount rather than a share quantity.',
      })
      .exactOptional(),
    quantity: z
      .string()
      .meta({ description: 'Share quantity for the allocation.' })
      .exactOptional(),
    secType: z.string().meta({ description: 'Security type (e.g. `STK`).' }).exactOptional(),
  })
  .meta({ description: 'Individual allocation instruction produced by the rebalancer.' })

export type RebalanceAllocation = z.infer<typeof RebalanceAllocationSchema>

export const RebalanceAllocationTotalSchema = z
  .object({
    conid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Contract identifier for the instrument.' })
      .exactOptional(),
    secType: z.string().meta({ description: 'Security type (e.g. `STK`).' }).exactOptional(),
    totalBuy: z
      .string()
      .nullable()
      .meta({ description: 'Total shares to buy across all accounts.' })
      .exactOptional(),
    totalCashQtyBuy: z
      .string()
      .nullable()
      .meta({ description: 'Total cash-denominated buy quantity across all accounts.' })
      .exactOptional(),
    totalCashQtySell: z
      .string()
      .nullable()
      .meta({ description: 'Total cash-denominated sell quantity across all accounts.' })
      .exactOptional(),
    totalSell: z
      .string()
      .nullable()
      .meta({ description: 'Total shares to sell across all accounts.' })
      .exactOptional(),
  })
  .meta({
    description: 'Aggregate buy/sell totals for a single instrument in the rebalance preview.',
  })

export type RebalanceAllocationTotal = z.infer<typeof RebalanceAllocationTotalSchema>

export const RebalanceAllocationPreviewSchema = z
  .object({
    accountsCanTradeFractions: z
      .array(z.string())
      .meta({ description: 'Accounts eligible to trade fractional shares.' })
      .exactOptional(),
    allocationTotals: z
      .array(RebalanceAllocationTotalSchema)
      .meta({ description: 'Aggregate buy/sell totals per instrument.' })
      .exactOptional(),
    allocations: z
      .array(RebalanceAllocationSchema)
      .meta({ description: 'Individual allocation instructions produced by the rebalancer.' })
      .exactOptional(),
    baseCcy: z.string().meta({ description: 'Base currency of the model.' }).exactOptional(),
    contractsAllocEnabled: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'Contract identifiers for which allocation is enabled.' })
      .exactOptional(),
    contractsCashQtyEnabled: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'Contract identifiers for which cash-quantity allocation is enabled.' })
      .exactOptional(),
    contractsFracEligible: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'Contract identifiers eligible for fractional-share allocation.' })
      .exactOptional(),
    errors: z
      .array(z.string())
      .meta({
        description:
          'List of errors produced by the rebalancer. Empty when the preview is successful.',
      })
      .exactOptional(),
    miPositionTransfers: z
      .array(z.object({}))
      .meta({ description: 'Position transfers scheduled between managed-independent accounts.' })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Name of the model that was rebalanced.' })
      .exactOptional(),
    positionTransfers: z
      .array(z.object({}))
      .meta({ description: 'Position transfers scheduled between the model and its accounts.' })
      .exactOptional(),
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier echoed from the originating request.' })
      .exactOptional(),
    subscriptionStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Describes if the model is in polling mode.' })
      .exactOptional(),
    transfersInstructionId: z
      .string()
      .meta({
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      })
      .exactOptional(),
    warnings: z
      .array(z.string())
      .meta({ description: 'Non-fatal warnings produced by the rebalancer.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Fully computed rebalance allocation preview returned by `/fa/model/rebalance/to-specific-targets`. Includes per-account allocations, per-instrument totals, transfer plans, and any warnings/errors produced by the rebalancer.\n',
  })

export type RebalanceAllocationPreview = z.infer<typeof RebalanceAllocationPreviewSchema>

export const RebalanceSubscriptionResponseSchema = z
  .object({
    reqID: z
      .string()
      .meta({
        description: 'Request identifier echoed from the originating request.',
        examples: ['398899'],
      })
      .exactOptional(),
    subscriptionKey: z
      .string()
      .meta({
        description: 'Subscription key to include on follow-up poll requests.',
        examples: ['1'],
      })
      .exactOptional(),
    subscriptionStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Polling state indicator.\n * `0` - Result is still being computed; continue polling.\n * `1` - Result is ready.\n',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Envelope returned by the polling-style rebalance endpoints (`/fa/model/rebalance/to-existing-targets` and `/fa/model/rebalance/to-new-targets`). Callers should re-issue the request supplying the returned `subscriptionKey` until `subscriptionStatus` transitions out of the pending state.\n',
  })

export type RebalanceSubscriptionResponse = z.infer<typeof RebalanceSubscriptionResponseSchema>

export const ScheduleResponseSchema = z.object({
  exchange_time_zone: z
    .string()
    .meta({ description: 'Returns the time zone the exchange trades in.' })
    .exactOptional(),
  schedules: z
    .object({
      date: z
        .object({
          extended_hours: z
            .array(
              z.object({
                cancel_daily_orders: z
                  .boolean()
                  .meta({
                    description: "Determines if DAY orders are canceled after 'closing' time.",
                  })
                  .exactOptional(),
                closing: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: "Epoch timestamp of the exchange's close." })
                  .exactOptional(),
                opening: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: "Epoch timestamp of the exchange's open." })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          liquid_hours: z
            .array(
              z.object({
                closing: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: "Epoch timestamp of the exchange's close." })
                  .exactOptional(),
                opening: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: "Epoch timestamp of the exchange's open." })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'object containing the  of hours objects detailing extended and liquid trading.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Returns a series of date objects of the given contract.' })
    .exactOptional(),
})

export type ScheduleResponse = z.infer<typeof ScheduleResponseSchema>

export const SecDefInfoResponseSchema = z.object({
  conid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Contract Identifier of the given contract.' })
    .exactOptional(),
  ticker: z.string().meta({ description: 'Ticker symbol for the given contract' }).exactOptional(),
  secType: z
    .string()
    .meta({ description: 'Security type for the given contract.' })
    .exactOptional(),
  listingExchange: z
    .string()
    .meta({ description: 'Primary listing exchange for the given contract.' })
    .exactOptional(),
  exchange: z.string().meta({ description: 'Exchange requesting data for.' }).exactOptional(),
  companyName: z
    .string()
    .meta({ description: 'Name of the company for the given contract.' })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'Traded currency allowed for the given contract.' })
    .exactOptional(),
  validExchanges: z
    .string()
    .meta({
      description:
        'Series of all valid exchanges the contract can be traded on in a single comma-separated string.',
    })
    .exactOptional(),
  priceRendering: z.string().nullable().exactOptional(),
  maturityDate: z
    .string()
    .nullable()
    .meta({ description: 'Date of expiration for the given contract.' })
    .exactOptional(),
  right: z
    .enum(['P', 'C'])
    .meta({
      description:
        'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
    })
    .exactOptional(),
  strike: z
    .number()
    .meta({ description: 'Returns the given strike value for the given contract.' })
    .exactOptional(),
})

export type SecDefInfoResponse = z.infer<typeof SecDefInfoResponseSchema>

export const SecdefSearchResponseSchema = z.array(
  z.object({
    bondid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'applicable for bonds' })
      .exactOptional(),
    conid: z
      .string()
      .meta({ description: 'Contract identifier for the unique contract.' })
      .exactOptional(),
    companyHeader: z.string().meta({ description: 'Company Name - Exchange' }).exactOptional(),
    companyName: z
      .string()
      .nullable()
      .meta({ description: 'Formal name of the company.' })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Underlying ticker symbol.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Primary exchange of the contract' })
      .exactOptional(),
    restricted: z
      .boolean()
      .nullable()
      .meta({ description: 'Returns if the contract is available for trading.' })
      .exactOptional(),
    fop: z
      .string()
      .nullable()
      .meta({ description: 'Returns a string of dates, separated by semicolons.' })
      .exactOptional(),
    opt: z
      .string()
      .nullable()
      .meta({ description: 'Returns a string of dates, separated by semicolons.' })
      .exactOptional(),
    war: z
      .string()
      .nullable()
      .meta({ description: 'Returns a string of dates, separated by semicolons.' })
      .exactOptional(),
    sections: z
      .array(
        z.object({
          secType: z.string().exactOptional(),
          months: z
            .string()
            .meta({ description: 'semicolon separated list of months' })
            .exactOptional(),
          exchange: z
            .string()
            .meta({ description: 'semicolon separated list of exchanges' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    issuers: z
      .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
      .exactOptional(),
  }),
)

export type SecdefSearchResponse = z.infer<typeof SecdefSearchResponseSchema>

export const SetAccountResponseSchema = z.object({
  set: z
    .boolean()
    .meta({ description: 'Confirms that the account change was set' })
    .exactOptional(),
  acctId: z.string().meta({ description: 'Confirms the account switched to.' }).exactOptional(),
})

export type SetAccountResponse = z.infer<typeof SetAccountResponseSchema>

export const User2Schema = z.object({
  roleId: z
    .string()
    .meta({ description: 'The role of the username as it relates to the account' })
    .exactOptional(),
  hasRightCodeInd: z.boolean().meta({ description: 'Internally used' }).exactOptional(),
  userName: z
    .string()
    .meta({ description: 'Identifies the username for the designated entity.' })
    .exactOptional(),
  entity: z
    .object({
      entityName: z
        .string()
        .meta({
          description: "The full entity's name, concatenating the first and last name fields",
        })
        .exactOptional(),
      entityType: z
        .enum(['INDIVIDUAL', 'Joint', 'ORG'])
        .meta({ description: 'The type of entity assigned to the user' })
        .exactOptional(),
      firstName: z.string().meta({ description: 'The first name of the user' }).exactOptional(),
      lastName: z.string().meta({ description: 'The last name of the user' }).exactOptional(),
    })
    .meta({ description: 'Provide information about the particular entity' })
    .exactOptional(),
})

export type User2 = z.infer<typeof User2Schema>

export const SignatureAndOwnersSchema = z.object({
  accountId: z.string().meta({ description: 'Account identifier' }).exactOptional(),
  users: z.array(User2Schema).exactOptional(),
  applicant: z
    .object({
      signatures: z
        .array(z.string())
        .meta({ description: 'All names attached to the account' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SignatureAndOwners = z.infer<typeof SignatureAndOwnersSchema>

export const SingleWatchlistEntrySchema = z
  .object({
    ST: z
      .enum(['STK', 'OPT', 'FUT', 'BOND', 'FUND', 'WAR', 'CASH', 'CRYPTO'])
      .meta({ description: 'All-capital, shorthand security type identifier of the instrument.' })
      .exactOptional(),
    C: z.string().meta({ description: 'Instrument conid as a string.' }).exactOptional(),
    conid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'IB contract ID of the instrument.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Complete display name of the instrument.' })
      .exactOptional(),
    fullName: z
      .string()
      .meta({ description: 'Full display presentation of the instrument symbol.' })
      .exactOptional(),
    assetClass: z
      .enum(['STK', 'OPT', 'FUT', 'BOND', 'FUND', 'WAR', 'CASH', 'CRYPTO'])
      .meta({ description: 'All-capital, shorthand security type identifier of the instrument.' })
      .exactOptional(),
    ticker: z.string().meta({ description: 'Symbol of the instrument.' }).exactOptional(),
    chineseName: z
      .string()
      .meta({ description: 'Rendering of the instrument name in Chinese.' })
      .exactOptional(),
  })
  .meta({ description: 'Object containing watchlist entry for a single instrument.' })

export type SingleWatchlistEntry = z.infer<typeof SingleWatchlistEntrySchema>

export const SingleWatchlistSchema = z
  .object({
    id: z.string().meta({ description: 'Identifier of the watchlist.' }).exactOptional(),
    hash: z
      .string()
      .meta({ description: 'Internal use. Unique hash of the watchlist.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Human-readable display name of the watchlist.' })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({ description: 'Indicates whether the watchlist can be edited.' })
      .exactOptional(),
    instruments: z
      .array(SingleWatchlistEntrySchema)
      .meta({ description: 'Array of instruments contained in the watchlist.' })
      .exactOptional(),
  })
  .meta({ description: 'Object detailing a single watchlist.' })

export type SingleWatchlist = z.infer<typeof SingleWatchlistSchema>

export const SsoValidateResponseSchema = z.object({
  USER_ID: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Internal user identifier.' })
    .exactOptional(),
  USER_NAME: z
    .string()
    .meta({ description: 'current username logged in for the session.' })
    .exactOptional(),
  RESULT: z
    .boolean()
    .meta({
      description:
        'Confirms if validation was successful. True if session was validated; false if not.',
    })
    .exactOptional(),
  AUTH_TIME: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the time of authentication in epoch time.' })
    .exactOptional(),
  SF_ENABLED: z.boolean().meta({ description: '(Internal use only)' }).exactOptional(),
  IS_FREE_TRIAL: z
    .boolean()
    .meta({ description: 'Returns if the account is a trial account or a funded account.' })
    .exactOptional(),
  CREDENTIAL: z
    .string()
    .meta({ description: 'Returns the underlying username of the account.' })
    .exactOptional(),
  IP: z
    .string()
    .meta({ description: 'Internal use only. Does not reflect the IP address of the user.' })
    .exactOptional(),
  EXPIRES: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the time until SSO session expiration in milliseconds.' })
    .exactOptional(),
  QUALIFIED_FOR_MOBILE_AUTH: z
    .boolean()
    .meta({ description: 'Returns if the customer requires two factor authentication.' })
    .exactOptional(),
  LANDING_APP: z
    .string()
    .meta({ description: 'Used for Client Portal (Internal use only)' })
    .exactOptional(),
  IS_MASTER: z
    .boolean()
    .meta({
      description: 'Returns whether the account is a master account (true) or subaccount (false).',
    })
    .exactOptional(),
  lastAccessed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the last time the user was accessed in epoch time.' })
    .exactOptional(),
  loginType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the login type. 1 for Live, 2 for Paper' })
    .exactOptional(),
  PAPER_USER_NAME: z
    .string()
    .meta({ description: 'Returns the paper username for the account.' })
    .exactOptional(),
  features: z
    .object({
      envs: z
        .string()
        .meta({
          description: 'Returns the connecting environment to distinguish production or paper.',
        })
        .exactOptional(),
      wlms: z.boolean().meta({ description: 'Internal Use Only' }).exactOptional(),
      realtime: z
        .boolean()
        .meta({ description: 'Returns if realtime market data is available' })
        .exactOptional(),
      bond: z.boolean().meta({ description: 'Returns if bonds can be traded.' }).exactOptional(),
      optionChains: z
        .boolean()
        .meta({ description: 'Returns if option chains can be retrieved in the account.' })
        .exactOptional(),
      calendar: z
        .boolean()
        .meta({ description: 'Returns if trading calendars are enabled' })
        .exactOptional(),
      newMf: z.boolean().meta({ description: 'Internal Use Only' }).exactOptional(),
    })
    .meta({ description: 'Returns supported features such as bonds and option trading.' })
    .exactOptional(),
  region: z
    .string()
    .meta({ description: 'Returns the region connected to internally.' })
    .exactOptional(),
})

export type SsoValidateResponse = z.infer<typeof SsoValidateResponseSchema>

export const StocksSchema = z.record(
  z.string(),
  z.array(
    z
      .object({
        name: z
          .string()
          .meta({ description: 'Full company name for the given contract.' })
          .exactOptional(),
        chineseName: z
          .string()
          .meta({ description: 'Chinese name for the given company as unicode.' })
          .exactOptional(),
        assetClass: z
          .string()
          .meta({ description: 'Asset class for the given company.' })
          .exactOptional(),
        contracts: z
          .array(
            z.object({
              conid: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Contract ID for the specific contract.' })
                .exactOptional(),
              exchange: z
                .string()
                .meta({ description: 'Primary exchange for the given contract.' })
                .exactOptional(),
              isUS: z
                .boolean()
                .meta({
                  description: 'States whether the contract is hosted in the United States or not.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'A series of arrays pertaining to the same company listed by "name". Typically differentiated based on currency of the primary exchange.\n',
          })
          .exactOptional(),
      })
      .meta({
        description: 'Contains a series of objects for each symbol that matches the requested',
      }),
  ),
)

export type Stocks = z.infer<typeof StocksSchema>

export const SubAccountsSchema = z.object({
  accounts: z
    .array(
      z.object({
        data: z
          .array(
            z.object({
              value: z
                .string()
                .meta({ description: 'Contains the price value affiliated with the key.' })
                .exactOptional(),
              key: z
                .enum(['AvailableEquity', 'NetLiquidation'])
                .meta({
                  description:
                    'Defines the value of the object\n * `AvailableEquity` - Indicates the value relates to the Available Equity held within the account\n * `NetLiquidation` - Indicates the value relates to the Net Liquidation held within the account\n',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Contains Net liquidation and available equity of the given account Id.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Returns the account ID affiliated with the balance data.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'An array containing all sub-accounts held by the advisor.' })
    .exactOptional(),
})

export type SubAccounts = z.infer<typeof SubAccountsSchema>

export const Subaccounts2ResponseSchema = z.object({
  metadata: z
    .object({
      pageNum: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The active page number.' })
        .exactOptional(),
      pageSize: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Items contained in the returning page.' })
        .exactOptional(),
      total: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The total number of accounts returned for the page.' })
        .exactOptional(),
    })
    .meta({ description: 'Metadata container describing the subaccounts.' })
    .exactOptional(),
  subaccounts: z
    .array(AccountAttributesSchema)
    .meta({ description: 'List containing all subaccounts of the account structure.' })
    .exactOptional(),
})

export type Subaccounts2Response = z.infer<typeof Subaccounts2ResponseSchema>

export const SuccessfulTickleResponseSchema = z.object({
  session: z
    .string()
    .meta({ description: 'Returns the session token of the contract.' })
    .exactOptional(),
  ssoExpires: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Returns the number of milliseconds until the current sso session expires.',
    })
    .exactOptional(),
  collission: z.boolean().meta({ description: '(Internal Use Only)' }).exactOptional(),
  userId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '(Internal Use Only)' })
    .exactOptional(),
  hmds: z
    .object({
      error: z
        .string()
        .meta({ description: 'Relays any internal connection errors.' })
        .exactOptional(),
      authStatus: z
        .object({
          authenticated: z
            .boolean()
            .meta({ description: 'Returns if the brokerage session is authenticated.' })
            .exactOptional(),
          connected: z
            .boolean()
            .meta({ description: 'Returns if the system is connected with HMDS' })
            .exactOptional(),
        })
        .meta({ description: 'Returns authentication details.' })
        .exactOptional(),
    })
    .meta({ description: 'Returns connection details for the historical market data server.' })
    .exactOptional(),
  iserver: z.object({ authStatus: BrokerageSessionStatusSchema.exactOptional() }).exactOptional(),
})

export type SuccessfulTickleResponse = z.infer<typeof SuccessfulTickleResponseSchema>

export const SummaryMarketValueResponseSchema = z.object({
  currency: z
    .object({
      total_cash: z
        .string()
        .meta({ description: 'Lists the total cash held for the given currency.' })
        .exactOptional(),
      settled_cash: z
        .string()
        .meta({
          description:
            'Cash recognized at the time of settlement minus the purchases at time of trade, commissions, taxes, and fees.',
        })
        .exactOptional(),
      'MTD Interest': z
        .string()
        .meta({ description: 'Total Month-to-date interest.' })
        .exactOptional(),
      stock: z.string().meta({ description: 'Total cash value of stocks held.' }).exactOptional(),
      options: z
        .string()
        .meta({ description: 'Total cash value of options held.' })
        .exactOptional(),
      futures: z
        .string()
        .meta({ description: 'Total cash value of futures held.' })
        .exactOptional(),
      future_options: z
        .string()
        .meta({ description: 'Total cash value of future options held.' })
        .exactOptional(),
      funds: z.string().meta({ description: 'Total cash value of funds held.' }).exactOptional(),
      dividends_receivable: z
        .string()
        .meta({ description: 'Total cash value of receivable dividends.' })
        .exactOptional(),
      mutual_funds: z
        .string()
        .meta({ description: 'Total cash value of mutual funds held.' })
        .exactOptional(),
      money_market: z
        .string()
        .meta({ description: 'Total cash value of money market securities held.' })
        .exactOptional(),
      bonds: z.string().meta({ description: 'Total cash value of bonds held.' }).exactOptional(),
      'Govt Bonds': z
        .string()
        .meta({ description: 'Total cash value of goverment bonds held.' })
        .exactOptional(),
      t_bills: z
        .string()
        .meta({ description: 'Total cash value of t-bill bonds held.' })
        .exactOptional(),
      warrants: z
        .string()
        .meta({ description: 'Total cash value of warrants held.' })
        .exactOptional(),
      issuer_option: z
        .string()
        .meta({ description: 'Total cash value of issuer options held.' })
        .exactOptional(),
      commodity: z
        .string()
        .meta({ description: 'Total cash value of commodities held.' })
        .exactOptional(),
      'Notional CFD': z
        .string()
        .meta({ description: 'Total cash value of notional CFDs held.' })
        .exactOptional(),
      cfd: z.string().meta({ description: 'Total cash value of CFDs held.' }).exactOptional(),
      Cryptocurrency: z
        .string()
        .meta({ description: 'Total cash value of Cryptocurrencies held.' })
        .exactOptional(),
      net_liquidation: z
        .string()
        .meta({ description: 'Total cash value of your net liquidty.' })
        .exactOptional(),
      unrealized_pnl: z
        .string()
        .meta({ description: 'Total daily unrealized profit and loss.' })
        .exactOptional(),
      realized_pnl: z
        .string()
        .meta({ description: 'Total daily realized profit and loss.' })
        .exactOptional(),
      'Exchange Rate': z
        .string()
        .meta({ description: 'Exchange rate of the labeled currency to the base currency.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Returns an object containing market value details of the currency and positions held using that currency.',
    })
    .exactOptional(),
})

export type SummaryMarketValueResponse = z.infer<typeof SummaryMarketValueResponseSchema>

export const SummaryOfAccountBalancesResponseSchema = z.object({
  total: z
    .object({
      net_liquidation: z
        .string()
        .meta({ description: 'The basis for determining the price of the assets in your account.' })
        .exactOptional(),
      'Nt Lqdtn Uncrtnty': z
        .string()
        .meta({
          description:
            'Displays the uncertainty of the Net Liquidating Value associated with after-hours price changes.',
        })
        .exactOptional(),
      equity_with_loan: z
        .string()
        .meta({
          description:
            '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
        })
        .exactOptional(),
      'Prvs Dy Eqty Wth Ln Vl': z
        .string()
        .meta({ description: 'The accounts equity balance including loan value.' })
        .exactOptional(),
      sec_gross_pos_val: z
        .string()
        .meta({
          description:
            'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
        })
        .exactOptional(),
      cash: z.string().meta({ description: 'Total cash balance in the account' }).exactOptional(),
      'MTD Interest': z
        .string()
        .meta({ description: 'Total Month-to-date interest.' })
        .exactOptional(),
      'Pndng Dbt Crd Chrgs': z
        .string()
        .meta({ description: 'Any pending charges for the IBKR debit account.' })
        .exactOptional(),
    })
    .meta({ description: 'Contains total balance details for the account.' })
    .exactOptional(),
  commodities: z
    .object({
      net_liquidation: z
        .string()
        .meta({ description: 'The basis for determining the price of the assets in your account.' })
        .exactOptional(),
      equity_with_loan: z
        .string()
        .meta({
          description:
            '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
        })
        .exactOptional(),
      cash: z.string().meta({ description: 'Total cash balance in the account' }).exactOptional(),
      'MTD Interest': z
        .string()
        .meta({ description: 'Total Month-to-date interest.' })
        .exactOptional(),
      'Pndng Dbt Crd Chrgs': z
        .string()
        .meta({ description: 'Any pending charges for the IBKR debit account.' })
        .exactOptional(),
    })
    .meta({ description: 'Contains Commodity-specific balance details.' })
    .exactOptional(),
  securities: z
    .object({
      net_liquidation: z
        .string()
        .meta({ description: 'The basis for determining the price of the assets in your account.' })
        .exactOptional(),
      equity_with_loan: z
        .string()
        .meta({
          description:
            '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
        })
        .exactOptional(),
      'Prvs Dy Eqty Wth Ln Vl': z
        .string()
        .meta({ description: 'The accounts equity balance including loan value.' })
        .exactOptional(),
      sec_gross_pos_val: z
        .string()
        .meta({
          description:
            'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
        })
        .exactOptional(),
      cash: z.string().meta({ description: 'Total cash balance in the account' }).exactOptional(),
      'MTD Interest': z
        .string()
        .meta({ description: 'Total Month-to-date interest.' })
        .exactOptional(),
      'Pndng Dbt Crd Chrgs': z
        .string()
        .meta({ description: 'Any pending charges for the IBKR debit account.' })
        .exactOptional(),
    })
    .meta({ description: 'Contains Security-specific balance details.' })
    .exactOptional(),
})

export type SummaryOfAccountBalancesResponse = z.infer<
  typeof SummaryOfAccountBalancesResponseSchema
>

export const SummaryOfAccountMarginResponseSchema = z.object({
  total: z
    .object({
      current_initial: z
        .string()
        .meta({ description: 'The minimum amount required to open a new position.' })
        .exactOptional(),
      'Prdctd Pst-xpry Mrgn @ Opn': z
        .string()
        .meta({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        })
        .exactOptional(),
      current_maint: z
        .string()
        .meta({ description: 'The amount of equity required to maintain your positions.' })
        .exactOptional(),
      projected_liquidity_inital_margin: z
        .string()
        .meta({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        })
        .exactOptional(),
      'Prjctd Lk Ahd Mntnnc Mrgn': z
        .string()
        .meta({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        })
        .exactOptional(),
      projected_overnight_initial_margin: z
        .string()
        .meta({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        })
        .exactOptional(),
      'Prjctd Ovrnght Mntnnc Mrgn': z
        .string()
        .meta({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        })
        .exactOptional(),
    })
    .exactOptional(),
  'Crypto at Paxos': z
    .object({
      current_initial: z
        .string()
        .meta({ description: 'The minimum amount required to open a new position.' })
        .exactOptional(),
      'Prdctd Pst-xpry Mrgn @ Opn': z
        .string()
        .meta({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        })
        .exactOptional(),
      current_maint: z
        .string()
        .meta({ description: 'The amount of equity required to maintain your positions.' })
        .exactOptional(),
      projected_liquidity_inital_margin: z
        .string()
        .meta({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        })
        .exactOptional(),
      'Prjctd Lk Ahd Mntnnc Mrgn': z
        .string()
        .meta({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        })
        .exactOptional(),
      projected_overnight_initial_margin: z
        .string()
        .meta({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        })
        .exactOptional(),
      'Prjctd Ovrnght Mntnnc Mrgn': z
        .string()
        .meta({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        })
        .exactOptional(),
    })
    .exactOptional(),
  commodities: z
    .object({
      'RegT Margin': z
        .string()
        .meta({ description: 'The current RegT margin in use.' })
        .exactOptional(),
      current_initial: z
        .string()
        .meta({ description: 'The minimum amount required to open a new position.' })
        .exactOptional(),
      'Prdctd Pst-xpry Mrgn @ Opn': z
        .string()
        .meta({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        })
        .exactOptional(),
      current_maint: z
        .string()
        .meta({ description: 'The amount of equity required to maintain your positions.' })
        .exactOptional(),
      projected_liquidity_inital_margin: z
        .string()
        .meta({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        })
        .exactOptional(),
      'Prjctd Lk Ahd Mntnnc Mrgn': z
        .string()
        .meta({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        })
        .exactOptional(),
      projected_overnight_initial_margin: z
        .string()
        .meta({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        })
        .exactOptional(),
      'Prjctd Ovrnght Mntnnc Mrgn': z
        .string()
        .meta({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        })
        .exactOptional(),
    })
    .exactOptional(),
  securities: z
    .object({
      current_initial: z
        .string()
        .meta({ description: 'The minimum amount required to open a new position.' })
        .exactOptional(),
      'Prdctd Pst-xpry Mrgn @ Opn': z
        .string()
        .meta({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        })
        .exactOptional(),
      current_maint: z
        .string()
        .meta({ description: 'The amount of equity required to maintain your positions.' })
        .exactOptional(),
      projected_liquidity_inital_margin: z
        .string()
        .meta({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        })
        .exactOptional(),
      'Prjctd Lk Ahd Mntnnc Mrgn': z
        .string()
        .meta({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        })
        .exactOptional(),
      projected_overnight_initial_margin: z
        .string()
        .meta({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        })
        .exactOptional(),
      'Prjctd Ovrnght Mntnnc Mrgn': z
        .string()
        .meta({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.  \n',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SummaryOfAccountMarginResponse = z.infer<typeof SummaryOfAccountMarginResponseSchema>

export const TickleResponseSchema = z.xor([
  SuccessfulTickleResponseSchema,
  FailedTickleResponseSchema,
])

export type TickleResponse = z.infer<typeof TickleResponseSchema>

export const TradesResponseSchema = z
  .array(
    z
      .object({
        execution_id: z
          .string()
          .meta({ description: 'IB-assigned execution identifier.' })
          .exactOptional(),
        symbol: z
          .string()
          .meta({ description: 'Symbol of the instrument involved in the execution.' })
          .exactOptional(),
        supports_tax_opt: z
          .enum(['0', '1'])
          .meta({
            description: "Indicates whether the order is supported by IB's Tax Optimization tool.",
          })
          .exactOptional(),
        side: z
          .enum(['B', 'S', 'N', 'X', 'L', 'A', 'F', 'E', 'U'])
          .meta({
            description:
              'Side of the execution. \n * `"B"`: Buy\n * `"S"`: Sell\n * `"N"`: Net - Shares netted from trading Event Contracts.\n * `"X"`: Expiration - Event Contract expired.\n * `"L"` : Lapse\n * `"A"` : Assigned\n * `"F"` : Fund exchange\n * `"E"` : Exercise\n * `"U"` : Automated Exercise\n',
          })
          .exactOptional(),
        order_description: z
          .string()
          .meta({ description: 'Human-readable description of the outcome of the execution.' })
          .exactOptional(),
        trade_time: z
          .string()
          .meta({ description: 'UTC date and time of the execution in format YYYYMMDD-hh:mm:ss.' })
          .exactOptional(),
        trade_time_r: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp of the execution time in milliseconds.' })
          .exactOptional(),
        size: z
          .number()
          .meta({ description: 'The size of the execution in units of the instrument.' })
          .exactOptional(),
        price: z
          .string()
          .meta({ description: 'The price at which the execution occurred.' })
          .exactOptional(),
        order_ref: z
          .string()
          .meta({
            description:
              'The client-provided customer order identifier. Specified via cOID during order submission in the Web API.',
          })
          .exactOptional(),
        submitter: z
          .string()
          .meta({
            description:
              'The IB username that originated the order ticket against which the execution occurred.',
          })
          .exactOptional(),
        exchange: z
          .string()
          .meta({ description: 'The exchange or other venue on which the execution occurred.' })
          .exactOptional(),
        commission: z
          .string()
          .meta({ description: 'Commissions incurred by the execution. May also include' })
          .exactOptional(),
        net_amount: z.number().meta({ description: 'net_amount' }).exactOptional(),
        account: z
          .string()
          .meta({ description: 'The IB account ID of the account that received the execution.' })
          .exactOptional(),
        accountCode: z
          .string()
          .meta({ description: 'The IB account ID of the account that received the execution.' })
          .exactOptional(),
        account_allocation_name: z
          .string()
          .meta({ description: 'The IB account ID of the account that received the execution.' })
          .exactOptional(),
        company_name: z
          .string()
          .meta({
            description:
              'Name of business associated with instrument, or otherwise description of instrument.',
          })
          .exactOptional(),
        contract_description_1: z
          .string()
          .meta({ description: "Human-readable description of the order's instrument." })
          .exactOptional(),
        sec_type: z
          .enum(['STK', 'OPT', 'FUT', 'FOP', 'CASH', 'CRYPTO', 'BOND', 'WAR', 'FUND'])
          .meta({ description: 'IB asset class identifier.' })
          .exactOptional(),
        listing_exchange: z
          .string()
          .meta({ description: 'The primary exchange on which the instrument is listed.' })
          .exactOptional(),
        conid: z
          .string()
          .meta({ description: "Contract ID of the order's instrument." })
          .exactOptional(),
        conidEx: z
          .string()
          .meta({ description: 'Contract ID and routing destination in format 123456@EXCHANGE.' })
          .exactOptional(),
        clearing_id: z
          .string()
          .meta({
            description:
              'Identifier of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
          })
          .exactOptional(),
        clearing_name: z
          .string()
          .meta({
            description:
              'Name of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
          })
          .exactOptional(),
        liquidation_trade: z
          .enum(['0', '1'])
          .meta({
            description: 'Indicates whether the trade is the result of a liquidiation by IB.',
          })
          .exactOptional(),
        is_event_trading: z
          .enum(['0', '1'])
          .meta({ description: 'Indicates whether the order ticket is an Event Trading order.' })
          .exactOptional(),
        order_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Order ID' })
          .exactOptional(),
      })
      .meta({ description: 'Object containing details of a single execution.' }),
  )
  .meta({ description: 'Array of objects representing executions.' })

export type TradesResponse = z.infer<typeof TradesResponseSchema>

export const TradingScheduleSchema = z
  .array(
    z.object({
      id: z.string().meta({ description: 'Exchange parameter id' }).exactOptional(),
      tradeVenueId: z
        .string()
        .meta({ description: 'Reference on a trade venue of given exchange parameter' })
        .exactOptional(),
      exchange: z.string().meta({ description: 'short exchange name' }).exactOptional(),
      description: z.string().meta({ description: 'exchange description' }).exactOptional(),
      timezone: z
        .string()
        .meta({
          description: 'References the time zone corresponding to the listed dates and times.',
        })
        .exactOptional(),
      schedules: z
        .array(
          z.object({
            clearingCycleEndTime: z
              .string()
              .meta({ description: 'End time of clearing cycle.' })
              .exactOptional(),
            tradingScheduleDate: z
              .string()
              .meta({
                description:
                  'Date of the clearing schedule. 20000101 stands for any Sat, 20000102 stands for any Sun, … 20000107 stands for any Fri.  Any other date stands for itself.\n',
              })
              .exactOptional(),
            sessions: z
              .array(
                z.object({
                  openingTime: z
                    .string()
                    .meta({ description: 'Opening date time of the session.' })
                    .exactOptional(),
                  closingTime: z
                    .string()
                    .meta({ description: 'Closing date time of the sesion.' })
                    .exactOptional(),
                  prop: z
                    .string()
                    .meta({
                      description:
                        "If the whole trading day is considered LIQUID then the value 'LIQUID' is returned.",
                      examples: ['LIQUID'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "Lists the avialble trading sessions. This displays the regular trading hours. If the LIQUID hours differs from the total trading day then a separate 'session' tag is returned.",
              })
              .exactOptional(),
            tradingTimes: z
              .array(
                z.object({
                  openingTime: z
                    .string()
                    .meta({ description: 'Opening time of the trading day.' })
                    .exactOptional(),
                  closingTime: z
                    .string()
                    .meta({ description: 'Closing time of the trading day.' })
                    .exactOptional(),
                  prop: z
                    .string()
                    .meta({ examples: ['LIQUID'] })
                    .exactOptional(),
                  cancelDayOrders: z
                    .string()
                    .meta({ description: 'Cancel time for day orders.', examples: ['Y'] })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Object containing trading times.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            "Always contains at least one 'tradingTime' and zero or more 'sessionTime' tags",
        })
        .exactOptional(),
    }),
  )
  .meta({ description: "trading's schedules" })

export type TradingSchedule = z.infer<typeof TradingScheduleSchema>

export const TransactionsResponseSchema = z.object({
  rc: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Client portal use only' })
    .exactOptional(),
  nd: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Client portal use only' })
    .exactOptional(),
  rpnl: z
    .object({
      data: z
        .array(z.any())
        .meta({ description: 'Returns an array of realized pnl objects.' })
        .exactOptional(),
      items: z
        .object({
          date: z
            .string()
            .meta({ description: 'Specifies the date for the transaction.' })
            .exactOptional(),
          cur: z
            .string()
            .meta({ description: 'Specifies the currency of the realized value.' })
            .exactOptional(),
          fxRate: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Returns the foreign exchnage rate.' })
            .exactOptional(),
          side: z
            .enum(['L', 'G'])
            .meta({
              description: 'Determines if the day was a loss or gain * `L` - LOSS * `G` - GAIN\n',
            })
            .exactOptional(),
          acctid: z
            .string()
            .meta({ description: 'Returns the account ID the trade transacted on.' })
            .exactOptional(),
          amt: z
            .string()
            .meta({ description: 'Returns the amount gained or lost on the day.' })
            .exactOptional(),
          conid: z
            .string()
            .meta({ description: 'Returns the contract ID of the transaction.' })
            .exactOptional(),
        })
        .exactOptional(),
      amt: z
        .string()
        .meta({ description: 'Provides the total amount gained or lost from all days returned' })
        .exactOptional(),
    })
    .meta({
      description: 'Returns the object containing the realized pnl for the contract on the date.',
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'Returns the currency the account is traded in.' })
    .exactOptional(),
  from: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the epoch time for the start of requests.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Returns the request identifier, getTransactions.' })
    .exactOptional(),
  to: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Returns the epoch time for the end of requests.' })
    .exactOptional(),
  includesRealTime: z
    .boolean()
    .meta({ description: 'Returns if the trades are up to date or not.' })
    .exactOptional(),
  transactions: z
    .array(
      z.object({
        date: z
          .string()
          .meta({ description: 'Reutrns the human-readable datetime of the transaction.' })
          .exactOptional(),
        cur: z
          .string()
          .meta({ description: 'Returns the currency of the traded insturment.' })
          .exactOptional(),
        fxRate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Returns the forex conversion rate.' })
          .exactOptional(),
        pr: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Returns the price per share of the transaction.' })
          .exactOptional(),
        qty: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Returns the total quantity traded. Will display a negative value for sell orders, and a positive value for buy orders.\n',
          })
          .exactOptional(),
        acctid: z
          .string()
          .meta({ description: 'Returns the account which made the transaction.' })
          .exactOptional(),
        amt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Returns the total value of the trade.' })
          .exactOptional(),
        conid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Returns the contract identifier.' })
          .exactOptional(),
        type: z.string().meta({ description: 'Returns the order side.' }).exactOptional(),
        desc: z
          .string()
          .meta({ description: 'Returns the long name for the company.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Lists all supported transaction values.' })
    .exactOptional(),
})

export type TransactionsResponse = z.infer<typeof TransactionsResponseSchema>

export const TrsrvSecDefResponseSchema = z
  .object({
    secdef: z
      .array(
        z.object({
          conid: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The conID' })
            .exactOptional(),
          currency: z
            .string()
            .meta({ description: 'The traded currency for the contract.' })
            .exactOptional(),
          time: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Amount of time in ms to generate the data.' })
            .exactOptional(),
          chineseName: z
            .string()
            .meta({ description: 'The Chinese characters for the symbol.' })
            .exactOptional(),
          allExchanges: z
            .string()
            .meta({ description: 'A series of exchanges the given symbol can trade on.' })
            .exactOptional(),
          listingExchange: z
            .string()
            .meta({ description: 'The primary or listing exchange the contract is hosted on.' })
            .exactOptional(),
          countryCode: z
            .string()
            .meta({ description: 'The country code the contract is traded on.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The company name.' }).exactOptional(),
          assetClass: z
            .string()
            .meta({ description: 'The asset class or security type of the contract.' })
            .exactOptional(),
          expiry: z
            .string()
            .nullable()
            .meta({
              description: 'The expiry of the contract. Returns null for non-expiry instruments.',
            })
            .exactOptional(),
          lastTradingDay: z
            .string()
            .nullable()
            .meta({ description: 'The last trading day of the contract.' })
            .exactOptional(),
          group: z
            .string()
            .meta({ description: 'The group or industry the contract is affilated with.' })
            .exactOptional(),
          putOrCall: z
            .string()
            .nullable()
            .meta({ description: 'a Put or Call option.' })
            .exactOptional(),
          sector: z.string().meta({ description: "The contract's sector." }).exactOptional(),
          sectorGroup: z.string().meta({ description: "The sector's group." }).exactOptional(),
          strike: z.string().meta({ description: 'The strike of the contract.' }).exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'The ticker symbol of the traded contract.' })
            .exactOptional(),
          undConid: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: "The contract's underlyer." })
            .exactOptional(),
          multiplier: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The contract multiplier.' })
            .exactOptional(),
          type: z.string().meta({ description: 'Stock type.' }).exactOptional(),
          hasOptions: z
            .boolean()
            .meta({ description: 'contract has tradable options contracts.' })
            .exactOptional(),
          fullName: z
            .string()
            .meta({ description: 'Returns symbol name for requested contract.' })
            .exactOptional(),
          isUS: z
            .boolean()
            .meta({ description: 'The contract is US based or not.' })
            .exactOptional(),
          incrementRules: z
            .array(
              z.object({
                lowerEdge: z
                  .number()
                  .meta({
                    description:
                      'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
                    examples: [0],
                  })
                  .exactOptional(),
                increment: z
                  .number()
                  .meta({
                    description:
                      'The price of the instrument must be submitted as a mulitple of the increment value.',
                    examples: [0],
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Indicates increment rule values including lowerEdge and increment value.',
            })
            .exactOptional(),
          displayRule: z
            .array(
              z.object({
                magnification: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'If the displayed contract information is multiplied based on a given magnitude, the value will be reflected here.',
                  })
                  .exactOptional(),
                displayRuleStep: z
                  .array(
                    z.object({
                      decimalDigits: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'Displays the total number of digits used after the decimal value.',
                        })
                        .exactOptional(),
                      lowerEdge: z
                        .number()
                        .meta({
                          description:
                            'The lowerEdge display value to correspond to increment rules.',
                        })
                        .exactOptional(),
                      wholeDigits: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'Displays valid display prices for before and after the decimal value.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Returns rules regarding incrementation for order placement. Not functional for all exchanges. Please see /iserver/contract/rules for more accurate rule details.',
            })
            .exactOptional(),
          isEventContract: z
            .boolean()
            .meta({ description: 'The contract is an event contract or not.' })
            .exactOptional(),
          pageSize: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Returns the content size of the request.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: "a contract's security definition" })

export type TrsrvSecDefResponse = z.infer<typeof TrsrvSecDefResponseSchema>

export const TwsInvestDivestAllocationSchema = z
  .object({
    account: z.string().meta({ description: 'Account the allocation applies to.' }).exactOptional(),
    batchNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Batch grouping used to order the submitted transfers.' })
      .exactOptional(),
    cashQty: z
      .string()
      .meta({ description: 'Cash-denominated quantity for the allocation.' })
      .exactOptional(),
    closePosition: z
      .boolean()
      .meta({ description: 'True if this allocation fully closes the position.' })
      .exactOptional(),
    conid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Contract identifier for the instrument being allocated.' })
      .exactOptional(),
    isCashQty: z
      .boolean()
      .meta({
        description:
          'True if the allocation is expressed as a cash amount rather than a share quantity.',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Destination model for the allocation.' })
      .exactOptional(),
    price: z
      .string()
      .meta({ description: 'Price used to compute the allocation.' })
      .exactOptional(),
    quantity: z
      .string()
      .meta({ description: 'Share quantity for the allocation.' })
      .exactOptional(),
    relatedRequestAccount: z
      .string()
      .meta({ description: 'Account associated with the related upstream request.' })
      .exactOptional(),
    relatedRequestID: z
      .string()
      .meta({
        description: 'Identifier of the related upstream request that produced this allocation.',
      })
      .exactOptional(),
    secType: z.string().meta({ description: 'Security type (e.g. `STK`).' }).exactOptional(),
  })
  .meta({ description: 'Allocation instruction produced by the TWS invest/divest planner.' })

export type TwsInvestDivestAllocation = z.infer<typeof TwsInvestDivestAllocationSchema>

export const TwsInvestDivestResponseSchema = z
  .object({
    allocations: z
      .array(TwsInvestDivestAllocationSchema)
      .meta({
        description:
          'Per-instrument allocation instructions produced by the invest/divest planner.',
      })
      .exactOptional(),
    cashTransfers: z
      .array(TwsInvestDivestCashTransferSchema)
      .meta({
        description:
          'Cash movements between source and destination models required to fund the plan.',
      })
      .exactOptional(),
    errors: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Errors produced by the planner. `null` when the plan is successful.' })
      .exactOptional(),
    positionTransfers: z
      .array(z.object({}))
      .meta({
        description: 'Position transfers scheduled between the source and destination models.',
      })
      .exactOptional(),
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier echoed from the originating request.' })
      .exactOptional(),
    subscriptionStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Describes if the model is in polling mode.' })
      .exactOptional(),
    transfersInstructionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response envelope returned by `/fa/model/tws-invest-divest`, containing the computed allocation plan, cash transfers between models, and any errors or pending position transfers.\n',
  })

export type TwsInvestDivestResponse = z.infer<typeof TwsInvestDivestResponseSchema>

export const TypecodesSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Many FYI endpoints reference a "typecode" value. The table below lists the available codes and what they correspond to.\n  * `BA` - Borrow Availability\n  * `CA` - Comparable Algo\n  * `DA` - Dividends Advisory\n  * `EA` - Upcoming Earnings\n  * `MF` - Mutual Fund Advisory\n  * `OE` - Option Expiration\n  * `PR` - Portfolio Builder Rebalance\n  * `SE` - Suspend Order on Economic Event\n  * `SG` - Short Term Gain turning Long Term\n  * `SM` - System Messages\n  * `T2` - Assignment Realizing Long-Term Gains\n  * `TO` - Takeover\n  * `UA` - User Alert\n  * `M8` - M871 Trades\n  * `PS` - Platform Use Suggestions\n  * `DL` - Unexercised Option Loss Prevention Reminder\n  * `PT` - Position Transfer\n  * `CB` - Missing Cost Basis\n  * `MS` - Milestones\n  * `TD` - MiFID || 10% Deprecation Notice\n  * `ST` - Save Taxes\n  * `TI` - Trade Idea\n  * `CT` - Cash Transfer\n',
  })

export type Typecodes = z.infer<typeof TypecodesSchema>

export const UserAccountsResponseSchema = z.object({
  accounts: z
    .array(z.string().meta({ description: 'An accessible accountId' }))
    .meta({ description: 'Returns an array of all accessible accountIds.' })
    .exactOptional(),
  acctProps: z
    .object({
      U1234567: z
        .object({
          hasChildAccounts: z.boolean().exactOptional(),
          supportsCashQty: z.boolean().exactOptional(),
          liteUnderPro: z.boolean().exactOptional(),
          noFXConv: z.boolean().exactOptional(),
          isProp: z.boolean().exactOptional(),
          supportsFractions: z.boolean().exactOptional(),
          allowCustomerTime: z.boolean().exactOptional(),
          autoFx: z.boolean().exactOptional(),
        })
        .exactOptional(),
    })
    .meta({ description: "Returns an json object for each accessible account's properties." })
    .exactOptional(),
  aliases: z.object({ U1234567: z.string().exactOptional() }).exactOptional(),
  allowFeatures: z
    .object({
      showGFIS: z.boolean().exactOptional(),
      showEUCostReport: z.boolean().exactOptional(),
      allowEventContract: z.boolean().exactOptional(),
      allowFXConv: z.boolean().exactOptional(),
      allowFinancialLens: z.boolean().exactOptional(),
      allowMTA: z.boolean().exactOptional(),
      allowTypeAhead: z.boolean().exactOptional(),
      allowEventTrading: z.boolean().exactOptional(),
      snapshotRefreshTimeout: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [30] })
        .exactOptional(),
      liteUser: z.boolean().exactOptional(),
      showWebNews: z.boolean().exactOptional(),
      research: z.boolean().exactOptional(),
      debugPnl: z.boolean().exactOptional(),
      showTaxOpt: z.boolean().exactOptional(),
      showImpactDashboard: z.boolean().exactOptional(),
      allowDynAccount: z.boolean().exactOptional(),
      allowCrypto: z.boolean().exactOptional(),
      allowedAssetTypes: z.string().exactOptional(),
      restrictTradeSubscription: z.boolean().exactOptional(),
      showUkUserLabels: z.boolean().exactOptional(),
      sideBySide: z.boolean().exactOptional(),
    })
    .exactOptional(),
  chartPeriods: z
    .object({
      STK: z.array(z.string()).exactOptional(),
      CFD: z.array(z.string()).exactOptional(),
      OPT: z.array(z.string()).exactOptional(),
      FOP: z.array(z.string()).exactOptional(),
      WAR: z.array(z.string()).exactOptional(),
      IOPT: z.array(z.string()).exactOptional(),
      FUT: z.array(z.string()).exactOptional(),
      CASH: z.array(z.string()).exactOptional(),
      IND: z.array(z.string()).exactOptional(),
      BOND: z.array(z.string()).exactOptional(),
      FUND: z.array(z.string()).exactOptional(),
      CMDTY: z.array(z.string()).exactOptional(),
      PHYSS: z.array(z.string()).exactOptional(),
      CRYPTO: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  groups: z.array(z.string()).exactOptional(),
  profiles: z.array(z.string()).exactOptional(),
  selectedAccount: z.string().exactOptional(),
  serverInfo: z
    .object({ serverName: z.string().exactOptional(), serverVersion: z.string().exactOptional() })
    .exactOptional(),
  sessionId: z.string().exactOptional(),
  isFt: z.boolean().exactOptional(),
  isPaper: z.boolean().exactOptional(),
})

export type UserAccountsResponse = z.infer<typeof UserAccountsResponseSchema>

export const UtcDateTimeSchema = z
  .string()
  .meta({
    description: 'UTC datetime string in format YYYYMMDD-hh:mm:ss.',
    examples: ['20231018-16:00:00'],
  })

export type UtcDateTime = z.infer<typeof UtcDateTimeSchema>

export const WatchlistDeleteSuccessSchema = z
  .object({
    data: z
      .object({
        deleted: z
          .string()
          .meta({ description: 'Watchlist ID of the deleted watchlist.' })
          .exactOptional(),
      })
      .exactOptional(),
    action: z
      .literal('context')
      .meta({ description: "Internal use. Always has value 'context'." })
      .exactOptional(),
    MID: z
      .string()
      .meta({
        description: 'Internal use. Number of times endpoint has been visited during session.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Object detailing the successful deletion of a watchlist.' })

export type WatchlistDeleteSuccess = z.infer<typeof WatchlistDeleteSuccessSchema>

export const WatchlistsResponseSchema = z
  .object({
    data: z
      .object({
        scanners_only: z
          .boolean()
          .meta({ description: 'Indicates if query results contain only market scanners.' })
          .exactOptional(),
        show_scanners: z
          .boolean()
          .meta({ description: 'Indicates if market scanners are included in query results.' })
          .exactOptional(),
        bulk_delete: z
          .boolean()
          .meta({ description: "Indicates if username's watchlists can be bulk-deleted." })
          .exactOptional(),
        user_lists: z
          .array(
            z
              .object({
                is_open: z
                  .boolean()
                  .meta({
                    description: 'Internal use. Indicates if the watchlist is currently in use.',
                  })
                  .exactOptional(),
                read_only: z
                  .boolean()
                  .meta({ description: 'Indicates if the watchlist can be edited.' })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Display name of the watchlist.' })
                  .exactOptional(),
                modified: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Unix timestamp in milliseconds of the last modification of the watchlist.',
                  })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Watchlist ID of the watchlist.' })
                  .exactOptional(),
                type: z
                  .literal('watchlist')
                  .meta({ description: "Always has value 'watchlist'." })
                  .exactOptional(),
              })
              .meta({ description: 'Details of a single watchlist.' }),
          )
          .meta({
            description:
              'Array of objects detailing the watchlists saved for the username in use in the current Web API session.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Contains the watchlist query results.' })
      .exactOptional(),
    action: z
      .literal('content')
      .meta({ description: "Internal use. Always has value 'content'." })
      .exactOptional(),
    MID: z
      .string()
      .meta({
        description: 'Internal use. Number of times endpoint has been visited during session.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Object containing a successful query for watchlists saved for the username in use in the current Web API session.',
  })

export type WatchlistsResponse = z.infer<typeof WatchlistsResponseSchema>

export const AccountIdRequestParamParamsSchema = z.string().meta({ examples: ['UXXXX'] })
export const AuthorizationHeaderParamParamsSchema = z
  .string()
  .meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })
export const IsEmpTrackParamsSchema = z.string().meta({ examples: ['T'] })
export const MasterUserNameParamsSchema = z
  .string()
  .max(64)
  .meta({ examples: ['user1'] })
export const TaxYearRequestParamParamsSchema = z.string().meta({ examples: ['2024'] })
export const ClientIdPathParamParamsSchema = z.string().meta({ examples: ['abc123'] })
export const ClientInstructionIdPathParamParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64())
  .meta({ examples: [-1988905739] })
export const InstructionIdPathParamParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64())
  .meta({ examples: [-1988905739] })
export const InstructionSetIdPathParamParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64())
  .meta({ examples: [-1988905739] })

export const Oauth2BearerSecurityScheme = {
  type: 'http',
  description: 'RS256-signed JWT access token signed with your registered private key.',
  scheme: 'bearer',
  bearerFormat: 'JWT',
}
export const SsoBearerSecurityScheme = {
  type: 'http',
  description: 'SSO bearer token.',
  scheme: 'bearer',
  bearerFormat: 'JWT',
}

export const CreateBrowserSessionRequestBodyRequestBody = {
  description: 'Create browser session on behalf of end-user.',
  content: { 'application/jwt': { schema: CreateBrowserSessionRequestSchema } },
  required: true,
}
export const CreateSessionRequestBodyRequestBody = {
  description: 'Create session on behalf of end-user.',
  content: { 'application/jwt': { schema: CreateSessionRequestSchema } },
  required: true,
}
export const SignedJwtEchoRequestBodyRequestBody = {
  description: 'Create a Signed JWT echo request.',
  content: { 'application/jwt': { schema: SignedJwtEchoRequestSchema } },
  required: true,
}

export const BadRequestResponse = {
  description:
    'Missing, empty, non-numeric, or out-of-range parameter. The `error` field is always prefixed with `Bad Request:`.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        missingParam: {
          summary: 'Required parameter absent',
          value: { error: 'Bad Request: Missing required param: userName', statusCode: 400 },
        },
        emptyParam: {
          summary: 'String parameter present but empty or whitespace',
          value: { error: 'Bad Request: userName must not be empty', statusCode: 400 },
        },
        tooLong: {
          summary: 'String parameter exceeds maximum length of 64',
          value: {
            error: 'Bad Request: userName exceeds maximum allowed length of 64',
            statusCode: 400,
          },
        },
        notNumeric: {
          summary: 'Non-numeric or decimal value for an integer parameter',
          value: { error: 'Bad Request: restrictionId must be a numeric value', statusCode: 400 },
        },
        restrictionIdOutOfRange: {
          summary: 'restrictionId ≤ 0',
          value: { error: 'Bad Request: restrictionId is out of range', statusCode: 400 },
        },
        listIdOutOfRange: {
          summary: 'listId ≤ 0 or > 2147483647',
          value: { error: 'Bad Request: listId is out of range', statusCode: 400 },
        },
      },
    },
  },
}
export const CSVResultResponse = {
  description:
    'Always HTTP 200. Inspect the `success` field to determine the outcome. All failure conditions — authentication, authorization, validation, and internal errors — return `success: false`.',
  content: {
    'application/json': {
      schema: CSVResponseSchema,
      examples: {
        success: {
          summary: 'Operation succeeded',
          value: { success: true, requestId: 1, message: 'OK' },
        },
        validationError: {
          summary: 'CSV validation failed — plain string message',
          value: { success: false, requestId: 1, message: 'Invalid CSV: Missing RULE_END' },
        },
        bridgeError: {
          summary: 'CSV validation failed — structured bridge message',
          value: {
            success: false,
            requestId: 1,
            message: { errorCode: 'RULE_PARAM_INVALID', detail: 'Unknown parameter for rule type' },
          },
        },
        authFailure: {
          summary: 'Auth or account resolution failure',
          value: {
            success: false,
            requestId: 1,
            message: 'Master account not specified and not emp track',
          },
        },
        earlyFailure: {
          summary: 'Apply only — body token failure before requestId is parsed',
          value: { success: false, message: 'The token is not active' },
        },
      },
    },
  },
}
export const ForbiddenResponse = {
  description:
    'Resource does not belong to the caller, does not exist, or an unsupported HTTP method was used. All cases return an identical body to prevent ID enumeration.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: { forbidden: { value: { error: 'Access denied', statusCode: 403 } } },
    },
  },
}
export const IServerAccountBadRequestResponse = {
  description: 'bad request; passed input cannot pass initial validation and detected right away',
  content: {
    'application/json; charset=utf-8': {
      schema: ErrorResponse2Schema,
      examples: {
        'invalid-account-id': {
          value: { error: 'Bad Request: accountId is not valid: 11110000', statusCode: 400 },
        },
        'account-is-not-set': {
          value: { error: 'Bad Request: Please query /accounts first', statusCode: 400 },
        },
      },
    },
  },
}
export const InternalErrorResponse = {
  description: 'Internal server error.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        internalError: {
          value: {
            error: 'There was an error processing the request. Please try again.',
            statusCode: 500,
          },
        },
      },
    },
  },
}
export const InternalServerErrorResponse = {
  description:
    'internal server error, returned when incoming request cannot be processed. It can sometimes include subset of bad requests.  For example, wrong accountId passed and it can only be detected later in handling request. Error contains reason of the problem.\n',
  content: { 'application/json': { schema: ErrorOnlyResponseSchema } },
}
export const NoContentResponse = { description: 'no content' }
export const ServiceUnavailableResponse = {
  description:
    'service is unavailable. For example if request takes more than 10s due to some internal service unavailability,  request aborted and this status returned\n',
  content: { 'application/json; charset=utf-8': { schema: ErrorResponse2Schema } },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid, or unparseable Authorization token.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: { unauthorized: { value: { error: 'Unauthorized', statusCode: 401 } } },
    },
  },
}

export const AccountExampleExample = {
  value: [
    {
      'PrepaidCrypto-Z': false,
      'PrepaidCrypto-P': false,
      accountAlias: null,
      accountId: 'DU123456',
      accountStatus: 1590724800000,
      accountTitle: 'John Smith, LLC',
      accountVan: 'DU123456',
      acctCustType: 'LLC',
      brokerageAccess: true,
      businessType: 'IB_SALES',
      category: '',
      clearingStatus: 'O',
      covestor: false,
      currency: 'USD',
      desc: 'DU123456',
      displayName: 'John Smith, LLC',
      faclient: false,
      ibEntity: 'IBLLC-US',
      id: 'DU123456',
      noClientTrading: false,
      parent: { mmc: [], accountId: '', isMParent: false, isMChild: false, isMultiplex: false },
      trackVirtualFXPortfolio: true,
      tradingType: 'STKNOPT',
      type: 'DEMO',
    },
  ],
}
export const DailyHTMLExample = {
  value: { accountId: 'UXXXX', startDate: '20230102', endDate: '20230102', mimeType: 'text/html' },
}
export const DailyHTMLGZipExample = {
  value: {
    accountId: 'UXXXX',
    startDate: '20230102',
    endDate: '20230102',
    mimeType: 'text/html',
    gzip: true,
  },
}
export const MonthlyPDFExample = {
  value: {
    accountId: 'UXXXX',
    startDate: '202301',
    endDate: '202301',
    mimeType: 'application/pdf',
  },
}

export const getGwApiV1AccountsHandler = defineHandler({
  query: z.object({
    accountId: z.string().exactOptional(),
    externalId: z.string().exactOptional(),
  }),
  response: z.xor([FileDetailsResponseSchema, ResponseFileResponseSchema]),
})

export const postGwApiV1AccountsHandler = defineHandler({
  response: z.union([StatusResponseSchema, RequestInfoResponseSchema]),
})

export const patchGwApiV1AccountsHandler = defineHandler({
  response: z.union([StatusResponseSchema, RequestInfoResponseSchema]),
})

export const postGwApiV1AccountsDocumentsHandler = defineHandler({ response: StatusResponseSchema })

export const getGwApiV1AccountsAccountIdTasksHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    type: z.enum(['pending', 'registration']).default('registration').exactOptional(),
  }),
  response: z.xor([RegistrationTasksResponseSchema, PendingTasksResponseSchema]),
})

export const postGwApiV1AccountsAccountIdTasksHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  response: z.array(TaskActionResponseSchema),
})

export const patchGwApiV1AccountsAccountIdTasksHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  response: z.array(TaskActionResponseSchema),
})

export const postGwApiV1BalancesQueryHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
    instruction: z.xor([QueryWithdrawableCashEquitySchema]),
  }),
  response: z.union([QueryWithdrawableCashEquityResponseSchema]),
})

export const postGwApiV1BankInstructionsHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum([
      'ACH_INSTRUCTION',
      'OPEN_BANKING_INSTRUCTION',
      'WITHDRAWAL_INSTRUCTION',
      'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
      'DELETE_BANK_INSTRUCTION',
      'PREDEFINED_DESTINATION_INSTRUCTION',
      'EDDA_INSTRUCTION',
    ]),
    instruction: z.xor([
      TraditionalBankInstructionVerificationSchema,
      AchInstructionSchema,
      OpenBankingInstructionSchema,
      WithdrawalBankInstructionSchema,
      DeleteBankInstructionSchema,
      PredefinedDestinationInstructionSchema,
      EddaInstructionSchema,
    ]),
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV1BankInstructionsQueryHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum([
      'QUERY_BANK_INSTRUCTION',
      'QUERY_RECENT_RECURRING_EVENTS',
      'QUERY_RECURRING_INSTRUCTIONS',
    ]),
    instruction: z.xor([
      QueryBankInstructionSchema,
      QueryRecentRecurringEventsSchema,
      QueryRecurringInstructionsSchema,
    ]),
  }),
  response: z.union([
    QueryRecentRecurringEventResponseSchema,
    QueryBankInstructionResponseSchema,
    QueryRecurringInstructionsResponseSchema,
  ]),
})

export const postGwApiV1BankInstructionsBulkHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum([
      'ACH_INSTRUCTION',
      'OPEN_BANKING_INSTRUCTION',
      'WITHDRAWAL_INSTRUCTION',
      'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
      'DELETE_BANK_INSTRUCTION',
      'PREDEFINED_DESTINATION_INSTRUCTION',
      'EDDA_INSTRUCTION',
    ]),
    instructions: z.array(z.any()),
  }),
  response: z.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1EchoSignedJwtHandler = defineHandler({ response: EchoResponseSchema })

export const postGwApiV1ExternalAssetTransfersHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum([
      'DWAC',
      'FOP',
      'COMPLEX_ASSET_TRANSFER',
      'EXTERNAL_POSITION_TRANSFER',
      'ISA_TRANSFER',
    ]),
    instruction: z.xor([
      FopInstructionSchema,
      DwacInstructionSchema,
      ComplexAssetTransferInstructionSchema,
      ExternalPositionTransferSchema,
      IsaTransferInstructionSchema,
    ]),
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV1ExternalAssetTransfersBulkHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum([
      'DWAC',
      'FOP',
      'COMPLEX_ASSET_TRANSFER',
      'EXTERNAL_POSITION_TRANSFER',
    ]),
    instructions: z.array(z.any()),
  }),
  response: z.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1ExternalCashTransfersHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum(['DEPOSIT', 'WITHDRAWAL']),
    instruction: z.union([DepositFundsInstructionSchema, WithdrawFundsInstructionSchema]),
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV1ExternalCashTransfersQueryHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS']),
    instruction: z.xor([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
  }),
  response: z.union([
    z.union([
      QueryWithdrawableAmountsResponseSchema,
      QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
    ]),
    z.xor([AsynchronousInstructionResponseSchema]),
  ]),
})

export const postGwApiV1ExternalCashTransfersBulkHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum(['DEPOSIT', 'WITHDRAWAL']),
    instructions: z.array(z.any()),
  }),
  response: z.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1InstructionsCancelHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.literal('CANCEL_INSTRUCTION'),
    instruction: CancelInstructionSchema,
  }),
  response: SynchronousInstructionResponseSchema,
})

export const postGwApiV1InstructionsCancelBulkHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.literal('CANCEL_INSTRUCTION'),
    instructions: z.array(z.any()),
  }),
  response: z.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1InstructionsQueryHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.literal('QUERY_RECENT_INSTRUCTIONS'),
    instruction: QueryRecentInstructionsSchema,
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV1InternalAssetTransfersHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.literal('INTERNAL_POSITION_TRANSFER'),
    instruction: InternalPositionTransferInstructionSchema,
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV1InternalAssetTransfersBulkHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.literal('INTERNAL_POSITION_TRANSFER'),
    instructions: z.array(z.any()),
  }),
  response: z.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1InternalCashTransfersHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.literal('INTERNAL_CASH_TRANSFER'),
    instruction: InternalCashTransferInstructionSchema,
  }),
  response: z.union([SynchronousInstructionResponseSchema, AsynchronousInstructionResponseSchema]),
})

export const postGwApiV1InternalCashTransfersBulkHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.literal('INTERNAL_CASH_TRANSFER'),
    instructions: z.array(z.any()),
  }),
  response: z.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1RestrictionsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .meta({ examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'] }),
  }),
  response: CSVResponseSchema,
})

export const postGwApiV1RestrictionsVerifyHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .meta({ examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'] }),
  }),
  response: CSVResponseSchema,
})

export const postGwApiV1SsoBrowserSessionsHandler = defineHandler({
  header: z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
  response: CreateBrowserSessionResponseSchema,
})

export const postGwApiV1SsoSessionsHandler = defineHandler({
  header: z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
  response: CreateSessionResponseSchema,
})

export const postGwApiV1StatementsHandler = defineHandler({
  header: z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
  json: StmtRequestSchema,
  response: GetStatementsResponseSchema,
})

export const postGwApiV1TaxDocumentsHandler = defineHandler({
  header: z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
  json: TaxFormRequestSchema,
  response: TaxFormResponseSchema,
})

export const postGwApiV1TaxVouchersHandler = defineHandler({
  header: z.object({
    'x-request-id': z
      .string()
      .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
      .exactOptional(),
  }),
  response: z.array(TaxVoucherDTOSchema),
})

export const postGwApiV1TradeConfirmationsHandler = defineHandler({
  header: z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
  json: TradeConfirmationRequestSchema,
  response: TradeConfirmationResponseSchema,
})

export const postGwApiV2ExternalAssetTransfersHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum([
      'DWAC',
      'FOP',
      'COMPLEX_ASSET_TRANSFER',
      'EXTERNAL_POSITION_TRANSFER',
    ]),
    instruction: z.xor([
      FopInstructionV2Schema,
      DwacInstructionV2Schema,
      ComplexAssetTransferInstructionV2Schema,
      ExternalPositionTransferV2Schema,
    ]),
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV2ExternalAssetTransfersBulkHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  json: z.object({
    instructionType: z.enum([
      'DWAC',
      'FOP',
      'COMPLEX_ASSET_TRANSFER',
      'EXTERNAL_POSITION_TRANSFER',
    ]),
    instructions: z.array(z.any()),
  }),
  response: z.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const getGwApiV1AccountsAccountIdStatusHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  response: AccountStatusResponseSchema,
})

export const patchGwApiV1AccountsAccountIdStatusHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  response: AccountStatusResponseSchema,
})

export const getGwApiV1RequestsRequestIdStatusHandler = defineHandler({
  param: z.object({ requestId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ type: z.enum(['response', 'update']) }),
  response: z.xor([AmRequestStatusResponseSchema, StatusResponseSchema]),
})

export const patchGwApiV1RequestsRequestIdStatusHandler = defineHandler({
  param: z.object({ requestId: z.coerce.bigint().pipe(z.int64()) }),
  response: AmRequestStatusResponseSchema,
})

export const getGwApiV1AccountsLoginMessagesHandler = defineHandler({
  query: z.object({
    loginMessageRequest: z.object({
      startDate: z.iso.date(),
      endDate: z.iso.date(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
      status: z
        .enum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'])
        .exactOptional(),
      type: z.string().exactOptional(),
    }),
  }),
  response: LoginMessageResponseSchema,
})

export const getGwApiV1AccountsStatusHandler = defineHandler({
  query: z.object({
    accountStatusRequest: z.object({
      startDate: z.iso.date(),
      endDate: z.iso.date(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
      status: z
        .enum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'])
        .exactOptional(),
    }),
  }),
  response: AccountStatusBulkResponseSchema,
})

export const getGwApiV1AccountsAccountIdDetailsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  response: AccountDetailsResponseSchema,
})

export const getGwApiV1AccountsAccountIdKycHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  response: Au10TixDetailResponseSchema,
})

export const getGwApiV1AccountsAccountIdLoginMessagesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({ type: z.string().exactOptional() }),
  response: LoginMessageResponseSchema,
})

export const getGwApiV1ClientInstructionsClientInstructionIdHandler = defineHandler({
  param: z.object({
    'client-id': z.string().meta({ examples: ['abc123'] }),
    clientInstructionId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [-1988905739] }),
  }),
  response: z.union([
    z.union([
      InstructionPollingResponseSchema,
      InstructionResponseSchema,
      QueryRecentInstructionResponseSchema,
      DepositFundsPollingResponseSchema,
      QueryIRAContributionsResponseSchema,
    ]),
    InstructionResponseSchema,
  ]),
})

export const getGwApiV1EchoHttpsHandler = defineHandler({ response: EchoResponseSchema })

export const getGwApiV1EnumerationsComplexAssetTransferHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  query: z.object({ instructionType: z.string() }),
  response: GetBrokerListResponseSchema,
})

export const getGwApiV1EnumerationsEnumerationTypeHandler = defineHandler({
  param: z.object({ enumeration: EnumerationTypeSchema }),
  query: z.object({
    currency: z.string().exactOptional(),
    ibEntity: z.string().exactOptional(),
    mdStatusNonPro: z.string().exactOptional(),
    'form-number': z.string().exactOptional(),
    language: z
      .enum([
        'en',
        'ar',
        'de',
        'es',
        'fr',
        'he',
        'hu',
        'it',
        'ja',
        'nl',
        'pt',
        'ru',
        'zh_CN',
        'zh_TW',
      ])
      .exactOptional(),
    accountId: z.string().exactOptional(),
    userName: z.string().exactOptional(),
    type: z.string().exactOptional(),
    citizenship: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: EnumerationResponseSchema,
})

export const getGwApiV1FormsHandler = defineHandler({
  query: z.object({
    formNo: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())),
      )
      .exactOptional(),
    getDocs: z.string().exactOptional(),
    fromDate: z.string().exactOptional(),
    toDate: z.string().exactOptional(),
    language: z.string().exactOptional(),
    projection: z.enum(['PAYLOAD', 'DOCS', 'NONE']).default('NONE').exactOptional(),
  }),
  response: FormFileResponseSchema,
})

export const getGwApiV1FormsRequiredFormsHandler = defineHandler({
  query: z.object({
    requiredFormsRequest: z.object({
      residenceCountry: z.string().exactOptional(),
      accountType: z.string().exactOptional(),
      applicantType: z.string().exactOptional(),
      processType: z.string().exactOptional(),
      ira: z.stringbool().exactOptional(),
      iraType: z.string().exactOptional(),
      requestedSYEP: z.stringbool().exactOptional(),
      requestedFCBP: z.stringbool().exactOptional(),
      additionalAccount: z.stringbool().exactOptional(),
      additionalApplicant: z.stringbool().exactOptional(),
      mifidCategory: z.string().exactOptional(),
      tradingPermissions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      capability: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      faTradingAccount: z.stringbool().exactOptional(),
    }),
  }),
  response: RequiredFormsResponseSchema,
})

export const getGwApiV1InstructionSetsInstructionSetIdHandler = defineHandler({
  param: z.object({
    'client-id': z.string().meta({ examples: ['abc123'] }),
    instructionSetId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [-1988905739] }),
  }),
  response: BulkMultiStatusResponseSchema,
})

export const getGwApiV1InstructionsInstructionIdHandler = defineHandler({
  param: z.object({
    'client-id': z.string().meta({ examples: ['abc123'] }),
    instructionId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [-1988905739] }),
  }),
  response: z.union([
    z.union([
      InstructionPollingResponseSchema,
      InstructionResponseSchema,
      QueryRecentInstructionResponseSchema,
      DepositFundsPollingResponseSchema,
      QueryIRAContributionsResponseSchema,
    ]),
    InstructionResponseSchema,
  ]),
})

export const getGwApiV1ParticipatingBanksHandler = defineHandler({
  param: z.object({ 'client-id': z.string().meta({ examples: ['abc123'] }) }),
  query: z.object({ type: z.string() }),
  response: GetParticipatingListResponseSchema,
})

export const getGwApiV1RequestsHandler = defineHandler({
  query: z.object({
    requestDetails: z.object({
      startDate: z.iso.date(),
      endDate: z.iso.date(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
      status: z
        .enum(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q'])
        .exactOptional(),
    }),
  }),
  response: RequestDetailsResponseSchema,
})

export const getGwApiV1RestrictionsAccountHandler = defineHandler({
  query: z.object({
    masterUserName: z
      .string()
      .max(64)
      .meta({ examples: ['user1'] }),
    accountId: z
      .string()
      .max(64)
      .meta({ examples: ['U1000000'] }),
    isEmpTrack: z
      .string()
      .meta({ examples: ['T'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .meta({ examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'] }),
  }),
  response: AccountRestrictionsResponseSchema,
})

export const getGwApiV1RestrictionsIdsHandler = defineHandler({
  query: z.object({
    masterUserName: z
      .string()
      .max(64)
      .meta({ examples: ['user1'] }),
    isEmpTrack: z
      .string()
      .meta({ examples: ['T'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .meta({ examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'] }),
  }),
  response: MasterRestrictionsResponseSchema,
})

export const getGwApiV1RestrictionsListHandler = defineHandler({
  query: z.object({
    masterUserName: z
      .string()
      .max(64)
      .meta({ examples: ['user1'] }),
    listId: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(2147483647n))
      .meta({ examples: [2001] }),
    isEmpTrack: z
      .string()
      .meta({ examples: ['T'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .meta({ examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'] }),
  }),
  response: ListDetailsResponseSchema,
})

export const getGwApiV1RestrictionsListsIdsHandler = defineHandler({
  query: z.object({
    masterUserName: z
      .string()
      .max(64)
      .meta({ examples: ['user1'] }),
    isEmpTrack: z
      .string()
      .meta({ examples: ['T'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .meta({ examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'] }),
  }),
  response: MasterListIdsResponseSchema,
})

export const getGwApiV1RestrictionsRestrictionHandler = defineHandler({
  query: z.object({
    masterUserName: z
      .string()
      .max(64)
      .meta({ examples: ['user1'] }),
    restrictionId: z.coerce
      .bigint()
      .pipe(z.int64().min(1n))
      .meta({ examples: [1001] }),
    isEmpTrack: z
      .string()
      .meta({ examples: ['T'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .meta({ examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'] }),
  }),
  response: RestrictionDetailsResponseSchema,
})

export const getGwApiV1RestrictionsRestrictionScopeHandler = defineHandler({
  query: z.object({
    masterUserName: z
      .string()
      .max(64)
      .meta({ examples: ['user1'] }),
    restrictionId: z.coerce
      .bigint()
      .pipe(z.int64().min(1n))
      .meta({ examples: [1001] }),
    isEmpTrack: z
      .string()
      .meta({ examples: ['T'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .meta({ examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'] }),
  }),
  response: RestrictionScopeResponseSchema,
})

export const getGwApiV1RestrictionsUserHandler = defineHandler({
  query: z.object({
    masterUserName: z
      .string()
      .max(64)
      .meta({ examples: ['user1'] }),
    userName: z
      .string()
      .max(64)
      .meta({ examples: ['user1'] }),
    isEmpTrack: z
      .string()
      .meta({ examples: ['T'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .meta({ examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'] }),
  }),
  response: UserRestrictionsResponseSchema,
})

export const getGwApiV1StatementsAvailableHandler = defineHandler({
  query: z.object({ accountId: z.string().meta({ examples: ['UXXXX'] }) }),
  header: z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
  response: GetAvailableStmtDatesResponseSchema,
})

export const getGwApiV1TaxDocumentsAvailableHandler = defineHandler({
  query: z.object({
    accountId: z.string().meta({ examples: ['UXXXX'] }),
    year: z.string().meta({ examples: ['2024'] }),
  }),
  header: z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
  response: GetAvailableTaxFormsResponseSchema,
})

export const getGwApiV1TaxVouchersActiveCountriesHandler = defineHandler({
  header: z.object({
    'x-request-id': z
      .string()
      .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
      .exactOptional(),
  }),
  response: z.array(CountrySchema),
})

export const getGwApiV1TaxVouchersDividendsHandler = defineHandler({
  query: z.object({ custAcctId: z.string(), year: z.string(), countryCode: z.string() }),
  header: z.object({
    'x-request-id': z
      .string()
      .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
      .exactOptional(),
  }),
  response: z.array(DividendDTOSchema),
})

export const getGwApiV1TaxVouchersYearsHandler = defineHandler({
  header: z.object({
    'x-request-id': z
      .string()
      .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
      .exactOptional(),
  }),
  response: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [2023] }),
  ),
})

export const getGwApiV1TaxVouchersRequestIdDownloadHandler = defineHandler({
  param: z.object({ requestPublicId: z.string() }),
  header: z.object({
    'x-request-id': z
      .string()
      .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
      .exactOptional(),
  }),
})

export const getGwApiV1TaxVouchersRequestIdStateHandler = defineHandler({
  param: z.object({ requestPublicId: z.string() }),
  header: z.object({
    'x-request-id': z
      .string()
      .meta({ examples: ['550e8400-e29b-41d4-a716-446655440000'] })
      .exactOptional(),
  }),
  response: TaxVoucherDTOSchema,
})

export const getGwApiV1TradeConfirmationsAvailableHandler = defineHandler({
  query: z.object({ accountId: z.string().meta({ examples: ['UXXXX'] }) }),
  header: z.object({ authorization: z.string().meta({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }) }),
  response: GetAvailableTradeConfirmationDatesResponseSchema,
})

export const getGwApiV1ValidationsUsernamesUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: UserNameAvailableResponseSchema,
})

export const postOauth2ApiV1TokenHandler = defineHandler({
  form: TokenRequestSchema,
  response: TokenResponseSchema,
})

export const postV1ApiFaFaPresetGetHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [540608] }),
  }),
  response: ModelPresetsResponseSchema,
})

export const postV1ApiFaFaPresetSaveHandler = defineHandler({
  json: ModelPresetsResponseSchema,
  response: z.object({
    error: z
      .string()
      .meta({ description: 'Report the behavior when attempting to save.' })
      .exactOptional(),
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.' })
      .exactOptional(),
    subscriptionStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Describes if the model is in polling mode.' })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Signifies that the request was successfully submitted.' })
      .exactOptional(),
  }),
})

export const postV1ApiFaIsFullMasterHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [398899] }),
    subscriptionKey: z
      .string()
      .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
      .exactOptional(),
  }),
  response: z.object({
    isFullMaster: z
      .boolean()
      .meta({ description: 'True if the authenticated advisor is a full master account.' })
      .exactOptional(),
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [398899] })
      .exactOptional(),
    subscriptionStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Describes if the model is in polling mode.', examples: [1] })
      .exactOptional(),
  }),
})

export const postV1ApiFaModelAccountsDetailsHandler = defineHandler({
  json: z.object({
    calcPnls: z
      .boolean()
      .meta({ description: 'Determine if Profit and Loss values' })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Request model to pull account details from.' })
      .exactOptional(),
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [540608] })
      .exactOptional(),
  }),
  response: z.object({
    accountInfoList: z
      .array(
        z.object({
          account: z.string().meta({ description: 'Account identifier.' }).exactOptional(),
          accountImbalance: z
            .string()
            .meta({ description: "Account's imbalance from the target allocation." })
            .exactOptional(),
          alias: z.string().meta({ description: 'Account alias.' }).exactOptional(),
          baseCcyAccount: z
            .string()
            .meta({ description: 'Base currency of the account.' })
            .exactOptional(),
          costBasis: z.string().meta({ description: 'Cost basis.' }).exactOptional(),
          exchangeRate: z
            .number()
            .meta({
              description: 'Exchange rate of the account base currency to the model base currency.',
            })
            .exactOptional(),
          nlv: z
            .string()
            .meta({ description: 'The net liquidation value of the instrument.' })
            .exactOptional(),
          numInstrumentsOutsideRange: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The number of instruments held by the account outside of the alloted range from the presets.',
            })
            .exactOptional(),
          unrealizedPnL: z
            .string()
            .meta({
              description: 'The unrealized profit and loss of the model within the account.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Collection of accounts held in the model.' })
      .exactOptional(),
    baseCcyMaster: z.string().meta({ description: 'Base currency of the model.' }).exactOptional(),
    model: z.string().meta({ description: 'Model retrieving accounts from.' }).exactOptional(),
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the request.' })
      .exactOptional(),
  }),
})

export const postV1ApiFaModelCashAnalyzerHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [398899] }),
    subscriptionKey: z
      .string()
      .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
      .exactOptional(),
  }),
  response: CashAnalyzerResponseSchema,
})

export const postV1ApiFaModelInvestDivestHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.' })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Define the model to invest accounts into.' })
      .exactOptional(),
    accountList: z
      .array(
        z.object({
          account: z
            .string()
            .meta({ description: 'Account identifier to invest.' })
            .exactOptional(),
          amtToInvest: z
            .number()
            .meta({ description: 'Amount of cash to invest in the model from the account.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Collection of accounts to invest in a model.' })
      .exactOptional(),
  }),
  response: z.object({
    reqID: z
      .string()
      .meta({
        description: 'Request identifier to uniquely track a request.',
        examples: ['540607'],
      })
      .exactOptional(),
    subscriptionStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Describes if the model is in polling mode.' })
      .exactOptional(),
  }),
})

export const postV1ApiFaModelInvestDivestPositionsHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.' })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Define the model to retrieve accounts from.' })
      .exactOptional(),
    subscriptionStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Describes if the model is in polling mode.' })
      .exactOptional(),
  }),
  response: GetInvestedAccountsSummarySchema,
})

export const postV1ApiFaModelListHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [540608] }),
  }),
  response: ModelListResponseSchema,
})

export const postV1ApiFaModelPositionsHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [540609] })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Name of your model.', examples: ['Sample-Model'] })
      .exactOptional(),
    sortField: z
      .enum([
        'actual',
        'actualRangeMax',
        'actualRangeMin',
        'ccy',
        'conid',
        'dlv',
        'instrumentImbalance',
        'instrument',
        'mismatchType',
        'mv',
        'position',
        'target',
      ])
      .meta({
        description:
          "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
      })
      .exactOptional(),
    sortDirection: z
      .enum(['ASC', 'DESC'])
      .meta({
        description:
          'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
      })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of positions to return.', examples: [10] })
      .exactOptional(),
  }),
  response: ModelPositionResponseSchema,
})

export const postV1ApiFaModelRebalanceToExistingTargetsHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [398899] }),
    model: z
      .string()
      .meta({ description: 'Name of the model to rebalance.', examples: ['Sample-Model'] }),
    subscriptionKey: z
      .string()
      .meta({
        description:
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
      })
      .exactOptional(),
  }),
  response: RebalanceSubscriptionResponseSchema,
})

export const postV1ApiFaModelRebalanceToNewTargetsHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [398896] }),
    model: z
      .string()
      .meta({ description: 'Name of the model to rebalance.', examples: ['Sample-Model'] }),
    positionTargets: z
      .array(
        z.object({
          conid: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'Contract identifier for the instrument to target.',
              examples: [1715006],
            })
            .exactOptional(),
          target: z
            .number()
            .meta({
              description:
                'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
              examples: [0],
            })
            .exactOptional(),
          locked: z
            .boolean()
            .meta({
              description:
                'Whether the target is locked and should not be adjusted by the rebalancer.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Full replacement list of position targets for the model.' }),
    cashTargets: z
      .array(
        z.object({
          ccy: z
            .string()
            .meta({
              description: 'Currency code of the cash target (ISO 4217).',
              examples: ['USD'],
            })
            .exactOptional(),
          target: z
            .number()
            .meta({
              description:
                'Target allocation for the currency, expressed as a fraction of the model.',
              examples: [0],
            })
            .exactOptional(),
          locked: z
            .boolean()
            .meta({
              description:
                'Whether the cash target is locked and should not be adjusted by the rebalancer.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Full replacement list of currency cash targets for the model.' }),
    subscriptionKey: z
      .string()
      .meta({
        description:
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
      })
      .exactOptional(),
  }),
  response: RebalanceSubscriptionResponseSchema,
})

export const postV1ApiFaModelRebalanceToSpecificTargetsHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [398899] }),
    model: z
      .string()
      .meta({ description: 'Name of the model to rebalance.', examples: ['MODEL-API-DEMO'] }),
    positionTargets: z
      .array(
        z.object({
          conid: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'Contract identifier for the instrument to target.',
              examples: [268084],
            })
            .exactOptional(),
          target: z
            .number()
            .meta({
              description:
                'Target allocation for the instrument, expressed as a fraction of the model.',
              examples: [0],
            })
            .exactOptional(),
          locked: z
            .boolean()
            .meta({
              description:
                'Whether the target is locked and should not be adjusted by the rebalancer.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
      }),
    subscriptionKey: z
      .string()
      .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
      .exactOptional(),
  }),
  response: RebalanceAllocationPreviewSchema,
})

export const postV1ApiFaModelSaveHandler = defineHandler({
  json: z.object({
    cashTargets: z
      .array(
        z.object({
          ccy: z
            .string()
            .meta({ description: 'Currency code to hold positions.', examples: ['USD'] })
            .exactOptional(),
          target: z
            .number()
            .meta({
              description: 'Percentage of model to distribute to the given currency.',
              examples: [0],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array target cash objects' }),
    desc: z
      .string()
      .meta({ description: 'Personal description of model to read in IBKR GUI elements.' }),
    isStatic: z
      .boolean()
      .meta({
        description:
          'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
      }),
    model: z.string().meta({ description: 'Name of your model.', examples: ['Sample-Model'] }),
    positionTargets: z
      .array(
        z.object({
          conid: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'Contract identifier, conid, to designate which security to hold.',
              examples: [265598],
            })
            .exactOptional(),
          target: z
            .number()
            .meta({
              description: 'Percentage of model to distribute to the given currency.',
              examples: [0],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List containing all contracts to hold in the model.' }),
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [540607] }),
  }),
  response: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [540607] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Signifies that the request was successfully submitted.' })
      .exactOptional(),
  }),
})

export const postV1ApiFaModelSubmitTransfersHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.' })
      .exactOptional(),
    fpOrderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
      })
      .exactOptional(),
  }),
  response: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [540608] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Signifies that the request was successfully submitted.' })
      .exactOptional(),
  }),
})

export const postV1ApiFaModelSummaryHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [540609] })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Name of your model.', examples: ['Sample-Model'] })
      .exactOptional(),
  }),
  response: ModelSummaryResponseSchema,
})

export const postV1ApiFaModelTwsInvestDivestHandler = defineHandler({
  json: z.object({
    reqID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Request identifier to uniquely track a request.', examples: [398889] }),
    account: z
      .string()
      .meta({
        description:
          'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
        examples: ['DU12349'],
      })
      .exactOptional(),
    accountList: z
      .array(z.string())
      .meta({
        description:
          'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
        examples: [['DU12349', 'DU12350', 'DU12351']],
      })
      .exactOptional(),
    group: z
      .string()
      .meta({
        description:
          'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
        examples: ['Group1'],
      })
      .exactOptional(),
    modelList: z
      .array(
        z.object({
          investCurrency: z
            .string()
            .meta({
              description: 'Currency (ISO 4217) of the invest/divest amount.',
              examples: ['USD'],
            })
            .exactOptional(),
          amtToInvest: z
            .number()
            .meta({
              description:
                'Amount of cash to invest into the model. Use a negative value to divest.',
              examples: [1000],
            })
            .exactOptional(),
          model: z
            .string()
            .meta({
              description: 'Destination model for the invest/divest instruction.',
              examples: ['MODEL-API-DEMO'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of invest/divest instructions, one per model destination.' }),
    subscriptionKey: z
      .string()
      .meta({ description: 'Subscription key. Send an empty string on the initial request.' })
      .exactOptional(),
  }),
  response: TwsInvestDivestResponseSchema,
})

export const postV1ApiFyiDeliveryoptionsDeviceHandler = defineHandler({
  json: FyiEnableDeviceOptionSchema,
  response: FyiVTSchema,
})

export const postV1ApiFyiSettingsTypecodeHandler = defineHandler({
  param: z.object({ typecode: TypecodesSchema }),
  json: z.object({
    enabled: z
      .boolean()
      .meta({ description: 'the notification should be enabled or disabled.' })
      .exactOptional(),
  }),
  response: FyiVTSchema,
})

export const postV1ApiIserverAccountHandler = defineHandler({
  json: z.object({
    acctId: z
      .string()
      .meta({
        description: 'Identifier for the unique account to retrieve information from.',
        examples: ['U1234567'],
      })
      .exactOptional(),
  }),
  response: SetAccountResponseSchema,
})

export const getV1ApiIserverAccountAllocationGroupHandler = defineHandler({
  response: AllocationGroupsSchema,
})

export const putV1ApiIserverAccountAllocationGroupHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
        examples: ['Group_1_NetLiq'],
      }),
    prev_name: z
      .string()
      .meta({
        description:
          'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
        examples: ['Group_0_NetLiq'],
      })
      .exactOptional(),
    accounts: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'The accountId of a given sub-account.', examples: ['U1234567'] }),
          amount: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The total distribution value for each sub-account for user-defined allocation methods.',
              examples: [10],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
      }),
    default_method: AllocationMethodSchema,
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postV1ApiIserverAccountAllocationGroupHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
        examples: ['Group_1_NetLiq'],
      }),
    accounts: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'The accountId of a given sub-account.', examples: ['U1234567'] }),
          amount: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The total distribution value for each sub-account for user-defined allocation methods.',
              examples: [10],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
      }),
    default_method: AllocationMethodSchema,
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postV1ApiIserverAccountAllocationGroupDeleteHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({ description: 'Name of an existing allocation group.', examples: ['Group_1_NetLiq'] }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postV1ApiIserverAccountAllocationGroupSingleHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({ description: 'Name of an existing allocation group.', examples: ['Group_1_NetLiq'] }),
  }),
  response: AllocationGroupSchema,
})

export const getV1ApiIserverAccountAllocationPresetsHandler = defineHandler({
  response: PresetsSchema,
})

export const postV1ApiIserverAccountAllocationPresetsHandler = defineHandler({
  json: PresetsSchema,
  response: z.object({
    success: z
      .boolean()
      .meta({ description: 'Signifies that the request was successfully submitted.' })
      .exactOptional(),
  }),
})

export const postV1ApiIserverAccountAccountIdAlertHandler = defineHandler({
  param: z.object({ accountId: z.string().meta({ examples: ['U1234567'] }) }),
  json: AlertCreationRequestSchema,
  response: AlertCreationResponseSchema,
})

export const postV1ApiIserverAccountAccountIdAlertActivateHandler = defineHandler({
  param: z.object({ accountId: z.string().meta({ examples: ['U1234567'] }) }),
  json: AlertActivationRequestSchema,
  response: AlertActivationResponseSchema,
})

export const postV1ApiIserverAccountAccountIdOrderOrderIdHandler = defineHandler({
  param: z.object({
    accountId: z.string().meta({ examples: ['DU123456'] }),
    orderId: z.string().meta({ examples: ['1799796559'] }),
  }),
  json: SingleOrderSubmissionRequestSchema,
  response: z.xor([
    OrderSubmitSuccessSchema,
    OrderSubmitErrorSchema,
    OrderReplyMessageSchema,
    AdvancedOrderRejectSchema,
  ]),
})

export const deleteV1ApiIserverAccountAccountIdOrderOrderIdHandler = defineHandler({
  param: z.object({
    accountId: z.string().meta({ examples: ['DU123456'] }),
    orderId: z.string().meta({ examples: ['1799796559'] }),
  }),
  query: z.object({
    extOperator: z.string().exactOptional(),
    manualIndicator: z.stringbool().exactOptional(),
    manualCancelTime: z
      .string()
      .meta({ examples: ['1799796559'] })
      .exactOptional(),
  }),
  response: z.xor([OrderCancelSuccessSchema, OrderSubmitErrorSchema]),
})

export const postV1ApiIserverAccountAccountIdOrdersHandler = defineHandler({
  param: z.object({ accountId: z.string().meta({ examples: ['DU123456'] }) }),
  json: OrdersSubmissionRequestSchema,
  response: z.xor([
    OrderSubmitSuccessSchema,
    OrderReplyMessageSchema,
    OrderSubmitErrorSchema,
    AdvancedOrderRejectSchema,
  ]),
})

export const postV1ApiIserverAccountAccountIdOrdersWhatifHandler = defineHandler({
  param: z.object({ accountId: z.string().meta({ examples: ['DU123456'] }) }),
  json: OrdersSubmissionRequestSchema,
  response: OrderPreviewSchema,
})

export const postV1ApiIserverAccountModelCodeOrdersHandler = defineHandler({
  param: z.object({ modelCode: z.string().meta({ examples: ['Sample-Model'] }) }),
  json: z.object({
    orders: z
      .array(
        z.object({
          acctId: z
            .string()
            .meta({
              description: 'Sub-account identifier the order applies to under the model.',
              examples: ['DU12345'],
            })
            .exactOptional(),
          conid: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'Contract identifier for the instrument to trade.',
              examples: [265598],
            })
            .exactOptional(),
          conidex: z
            .string()
            .meta({
              description:
                'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
              examples: ['265598@SMART'],
            })
            .exactOptional(),
          secType: z
            .string()
            .meta({
              description: 'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
              examples: ['STK'],
            })
            .exactOptional(),
          cOID: z
            .string()
            .meta({
              description:
                'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
              examples: ['my-model-order-001'],
            })
            .exactOptional(),
          parentId: z
            .string()
            .meta({
              description:
                '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
            })
            .exactOptional(),
          orderType: z
            .enum(['MKT', 'LMT', 'STP', 'STOP_LIMIT', 'MIDPRICE', 'TRAIL', 'TRAILLMT'])
            .meta({ description: 'Order type.', examples: ['MKT'] })
            .exactOptional(),
          listingExchange: z
            .string()
            .meta({
              description: 'Preferred listing exchange for the instrument.',
              examples: ['SMART'],
            })
            .exactOptional(),
          isSingleGroup: z
            .boolean()
            .meta({ description: 'True to submit the order set as a single OCA group.' })
            .exactOptional(),
          outsideRTH: z
            .boolean()
            .meta({
              description: 'True to allow the order to execute outside regular trading hours.',
            })
            .exactOptional(),
          price: z
            .number()
            .meta({ description: 'Limit price. Required for `LMT` and `STOP_LIMIT` order types.' })
            .exactOptional(),
          auxPrice: z
            .number()
            .meta({
              description:
                'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
            })
            .exactOptional(),
          side: z
            .enum(['BUY', 'SELL'])
            .meta({ description: 'Order side.', examples: ['BUY'] })
            .exactOptional(),
          ticker: z
            .string()
            .meta({ description: 'Instrument ticker symbol.', examples: ['AAPL'] })
            .exactOptional(),
          tif: z
            .enum(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD'])
            .meta({ description: 'Time in force for the order.', examples: ['DAY'] })
            .exactOptional(),
          trailingAmt: z
            .number()
            .meta({ description: 'Trailing amount for `TRAIL` / `TRAILLMT` order types.' })
            .exactOptional(),
          trailingType: z
            .enum(['amt', '%'])
            .meta({ description: 'Trailing amount type.' })
            .exactOptional(),
          referrer: z
            .string()
            .meta({
              description: 'Optional referrer identifier used for internal tracking.',
              examples: ['ModelPortfolio'],
            })
            .exactOptional(),
          quantity: z
            .number()
            .meta({
              description: 'Share quantity to trade. Mutually exclusive with `cashQty`.',
              examples: [100],
            })
            .exactOptional(),
          cashQty: z
            .number()
            .meta({
              description:
                'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
            })
            .exactOptional(),
          fxQty: z
            .number()
            .meta({ description: 'FX quantity for currency conversion orders.' })
            .exactOptional(),
          useAdaptive: z
            .boolean()
            .meta({ description: 'True to route the order using the IB Adaptive algorithm.' })
            .exactOptional(),
          isCcyConv: z
            .boolean()
            .meta({ description: 'True if the order is a currency conversion order.' })
            .exactOptional(),
          allocationMethod: z
            .string()
            .meta({
              description:
                "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
              examples: ['AvailableEquity'],
            })
            .exactOptional(),
          strategy: z
            .string()
            .meta({ description: 'Optional algorithmic execution strategy name.' })
            .exactOptional(),
          strategyParameters: z
            .object({})
            .meta({ description: 'Parameters passed to the selected algorithmic strategy.' })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Collection of order instructions to submit against the model portfolio.',
      }),
  }),
  response: z.array(
    z.object({
      order_id: z
        .string()
        .meta({ description: 'Identifier of the submitted model portfolio order.' })
        .exactOptional(),
      order_status: z
        .string()
        .meta({
          description:
            'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
        })
        .exactOptional(),
      encrypt_message: z
        .string()
        .meta({ description: 'Internal encrypted acknowledgement of the submission.' })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
        })
        .exactOptional(),
      message: z
        .array(z.string())
        .meta({
          description:
            'Confirmation prompts that must be acknowledged before the order is transmitted.',
        })
        .exactOptional(),
      isSuspended: z
        .boolean()
        .meta({ description: 'True if the order is suspended pending reply confirmation.' })
        .exactOptional(),
    }),
  ),
})

export const postV1ApiIserverAuthSsodhInitHandler = defineHandler({
  json: BrokerageSessionInitRequestSchema,
  response: BrokerageSessionStatusSchema,
})

export const postV1ApiIserverAuthStatusHandler = defineHandler({
  response: BrokerageSessionStatusSchema,
})

export const postV1ApiIserverContractRulesHandler = defineHandler({
  json: z.object({
    conid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Contract identifier for the interested contract.' }),
    isBuy: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
      })
      .exactOptional(),
    modifyOrder: z
      .boolean()
      .default(false)
      .meta({ description: 'Used to find trading rules related to an existing order.' })
      .exactOptional(),
    orderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Specify the order identifier used for tracking a given order.' })
      .exactOptional(),
  }),
  response: ContractRulesSchema,
})

export const postV1ApiIserverDynaccountHandler = defineHandler({
  json: z.object({
    acctId: z
      .string()
      .meta({
        description: 'The account ID that should be set for future requests.',
        examples: ['U1234567'],
      }),
  }),
  response: SetAccountResponseSchema,
})

export const postV1ApiIserverMarketdataUnsubscribeHandler = defineHandler({
  json: z.object({
    conid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
        examples: [265598],
      })
      .exactOptional(),
  }),
  response: z
    .object({
      success: z
        .boolean()
        .meta({ description: "The sole key 'success' will have boolean value true." })
        .exactOptional(),
    })
    .meta({ description: 'Acknowledges a successful request.' }),
})

export const postV1ApiIserverNotificationHandler = defineHandler({
  json: z.object({
    orderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
        examples: [987654321],
      })
      .exactOptional(),
    reqId: z
      .string()
      .meta({
        description:
          'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
        examples: ['12345'],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
        examples: ['Yes'],
      })
      .exactOptional(),
  }),
  response: z.string().meta({ description: 'Confirms successful reply to the server prompt.' }),
})

export const postV1ApiIserverQuestionsSuppressHandler = defineHandler({
  json: z.object({
    messageIds: z
      .array(
        z
          .enum([
            'o163',
            'o354',
            'o382',
            'o383',
            'o403',
            'o451',
            'o2136',
            'o2137',
            'o2165',
            'o10082',
            'o10138',
            'o10151',
            'o10152',
            'o10153',
            'o10164',
            'o10223',
            'o10288',
            'o10331',
            'o10332',
            'o10333',
            'o10334',
            'o10335',
            'o10336',
            'p6',
            'p12',
          ])
          .meta({
            description:
              'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
          }),
      )
      .meta({ description: 'Array of order reply messageId identifier strings to be suppressed.' })
      .exactOptional(),
  }),
  response: z
    .object({
      status: z
        .string()
        .meta({
          description:
            'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
        })
        .exactOptional(),
    })
    .meta({ description: 'Confirms successful reply to the server prompt.' }),
})

export const postV1ApiIserverQuestionsSuppressResetHandler = defineHandler({
  response: z
    .object({
      status: z
        .string()
        .meta({
          description:
            'Confirms the successful removal of suppression. Always returns "Submitted".',
        })
        .exactOptional(),
    })
    .meta({ description: 'Confirms successful removal of suppression.' }),
})

export const postV1ApiIserverReplyReplyIdHandler = defineHandler({
  param: z.object({
    replyId: z.string().meta({ examples: ['99097238-9824-4830-84ef-46979aa22593'] }),
  }),
  json: z.object({
    confirmed: z
      .boolean()
      .meta({
        description:
          'Value of true answers the question in the affirmative and proceeds with order submission.',
      })
      .exactOptional(),
  }),
  response: z.xor([
    OrderSubmitSuccessSchema,
    OrderReplyMessageSchema,
    OrderSubmitErrorSchema,
    OrderReplyNotFoundSchema,
    AdvancedOrderRejectSchema,
  ]),
})

export const postV1ApiIserverScannerRunHandler = defineHandler({
  json: IserverScannerRunRequestSchema,
  response: IserverScannerRunResponseSchema,
})

export const getV1ApiIserverSecdefSearchHandler = defineHandler({
  query: z.object({
    symbol: z
      .string()
      .meta({
        description:
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
        examples: ['AAPL'],
      })
      .exactOptional(),
    secType: z.enum(['STK', 'IND', 'BOND']).default('STK').exactOptional(),
    name: z
      .stringbool()
      .meta({
        description:
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
      })
      .exactOptional(),
    more: z.stringbool().exactOptional(),
    fund: z.stringbool().meta({ description: 'fund search' }).exactOptional(),
    fundFamilyConidEx: z.string().exactOptional(),
    pattern: z.stringbool().meta({ description: 'pattern search' }).exactOptional(),
    referrer: z.string().exactOptional(),
  }),
  response: SecdefSearchResponseSchema,
})

export const postV1ApiIserverSecdefSearchHandler = defineHandler({
  json: z.object({
    symbol: z
      .string()
      .meta({
        description:
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
        examples: ['AAPL'],
      }),
    secType: z
      .enum(['STK', 'IND', 'BOND'])
      .default('STK')
      .meta({
        description:
          'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
      })
      .exactOptional(),
    name: z
      .boolean()
      .meta({
        description:
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
      })
      .exactOptional(),
    more: z.boolean().exactOptional(),
    fund: z.boolean().meta({ description: 'fund search' }).exactOptional(),
    fundFamilyConidEx: z.string().exactOptional(),
    pattern: z.boolean().meta({ description: 'pattern search' }).exactOptional(),
    referrer: z.string().exactOptional(),
  }),
  response: SecdefSearchResponseSchema,
})

export const getV1ApiIserverWatchlistHandler = defineHandler({
  query: z.object({ id: z.string().meta({ examples: ['1234'] }) }),
  response: SingleWatchlistSchema,
})

export const postV1ApiIserverWatchlistHandler = defineHandler({
  json: z.object({
    id: z
      .string()
      .meta({
        description:
          'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
      }),
    name: z
      .string()
      .meta({
        description: 'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
      }),
    rows: z
      .array(z.object({ C: z.string().meta({ description: 'Conid as string.' }).exactOptional() }))
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Array of JSON objects corresponding to watchlist rows, one per instruments.',
      }),
  }),
  response: z.object({
    id: z.string().meta({ description: 'The submitted watchlist ID.' }).exactOptional(),
    hash: z
      .string()
      .meta({ description: "IB's internal hash of the submitted watchlist." })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The submitted human-readable watchlist name.' })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
      })
      .exactOptional(),
    instruments: z
      .array(z.any())
      .max(0)
      .meta({
        description:
          'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
      })
      .exactOptional(),
  }),
})

export const deleteV1ApiIserverWatchlistHandler = defineHandler({
  query: z.object({ id: z.string().meta({ examples: ['1234'] }) }),
  response: WatchlistDeleteSuccessSchema,
})

export const postV1ApiLogoutHandler = defineHandler({
  response: z.object({
    status: z
      .boolean()
      .meta({ description: 'Confirms that the logout action was performed successfully.' })
      .exactOptional(),
  }),
})

export const postV1ApiOauthAccessTokenHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .meta({
        examples: [
          'OAuth oauth_verifier="1e1dc5666e87ca5a18e0",oauth_token="e0d75b4c5c1d2c0f2af7",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489450",realm="test_realm"',
        ],
      })
      .exactOptional(),
  }),
  response: z.object({
    is_true: z
      .boolean()
      .meta({ description: 'Indicates whether the authorizing username is paper or not.' })
      .exactOptional(),
    oauth_token: z
      .string()
      .meta({
        description:
          'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
      })
      .exactOptional(),
    oauth_token_secret: z
      .string()
      .meta({ description: 'OAuth token secret value. Base64-encoded string.' })
      .exactOptional(),
  }),
})

export const postV1ApiOauthLiveSessionTokenHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .meta({
        examples: [
          'OAuth diffie_hellman_challenge="b393...g6f3",oauth_token="56786fc07bcbabc4584",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489460",realm="test_realm"',
        ],
      })
      .exactOptional(),
  }),
  response: z.object({
    diffie_hellman_challenge: z
      .string()
      .meta({
        description:
          'Diffie-Hellman challenge value used to compute live session token locally by client.',
      })
      .exactOptional(),
    live_session_token_signature: z
      .string()
      .meta({
        description:
          'Signature value used to validate successful client-side computation of live session token.',
      })
      .exactOptional(),
    live_session_token_expiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
      })
      .exactOptional(),
  }),
})

export const postV1ApiOauthRequestTokenHandler = defineHandler({
  header: z.object({ authorization: z.string().exactOptional() }),
  response: z.object({
    oauth_token: z
      .string()
      .meta({ description: 'Temporary OAuth access token. 20 character hex value.' })
      .exactOptional(),
  }),
})

export const postV1ApiPaAllocationHandler = defineHandler({
  json: z.object({
    acctIds: z.array(
      z
        .string()
        .meta({
          description: 'Include each account ID as a string to receive data for.',
          examples: ['DU123456'],
        }),
    ),
    type: z
      .enum(['FINANCIAL_INSTRUMENT', 'ASSET_CLASS', 'SECTOR', 'REGION', 'COUNTRY', 'ALL'])
      .meta({
        description:
          'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
      }),
    currency: z
      .string()
      .default('USD')
      .meta({
        description:
          'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
      })
      .exactOptional(),
    date: z
      .string()
      .meta({
        description:
          'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description: 'Optional. Model portfolio name to use for the allocation calculation.',
      })
      .exactOptional(),
  }),
  response: AllocationResponseSchema,
})

export const postV1ApiPaAllperiodsHandler = defineHandler({
  query: z.object({
    param: z
      .string()
      .meta({
        description: 'only one account. If defined, accounts passed in request body ignored',
      })
      .exactOptional(),
  }),
  json: z.object({
    acctIds: z
      .array(z.string().meta({ examples: ['["DU123456"]'] }))
      .meta({
        description:
          'An array of strings containing each account identifier to retrieve performance details for.',
      })
      .exactOptional(),
  }),
  response: DetailedContractInformationSchema,
})

export const postV1ApiPaPerformanceHandler = defineHandler({
  json: z.object({
    acctIds: z
      .array(z.any())
      .meta({
        description:
          'An array of strings containing each account identifier to retrieve performance details for.',
      })
      .exactOptional(),
    period: z
      .enum(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD'])
      .default('12M')
      .meta({
        description:
          'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
      })
      .exactOptional(),
  }),
  response: PerformanceResponseSchema,
})

export const postV1ApiPaTransactionsHandler = defineHandler({
  json: z.object({
    acctIds: z
      .array(
        z
          .string()
          .meta({
            description: 'Include each account ID as a string to receive data for.',
            examples: ['DU123456'],
          }),
      )
      .exactOptional(),
    conids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
            examples: [265598],
          }),
      )
      .exactOptional(),
    currency: z
      .string()
      .default('USD')
      .meta({ description: 'Define the currency to display price amounts with.' })
      .exactOptional(),
    days: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(90n)
      .meta({ description: 'Specify the number of days to receive transaction data for.' })
      .exactOptional(),
  }),
  response: TransactionsResponseSchema,
})

export const postV1ApiPortfolioAccountIdPositionsInvalidateHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({
        description: 'Account ID whose cached portfolio positions will be discarded.',
        examples: ['DU123456'],
      }),
  }),
  response: z.object({
    message: z
      .string()
      .meta({ description: 'Indicates success or failure of request to discard cached positions.' })
      .exactOptional(),
  }),
})

export const postV1ApiTickleHandler = defineHandler({ response: TickleResponseSchema })

export const getV1ApiAceswsAccountIdSignaturesAndOwnersHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({ description: 'The account identifier to receive information for' }),
  }),
  response: SignatureAndOwnersSchema,
})

export const getV1ApiContractTradingScheduleHandler = defineHandler({
  query: z.object({
    conid: z
      .string()
      .meta({
        description: 'Provide the contract identifier to retrieve the trading schedule for.',
      }),
    exchange: z
      .string()
      .meta({
        description:
          'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
      })
      .exactOptional(),
  }),
  response: ScheduleResponseSchema,
})

export const getV1ApiForecastCategoryTreeHandler = defineHandler({
  response: CategoryTreeResponseSchema,
})

export const getV1ApiForecastContractDetailsHandler = defineHandler({
  query: z.object({
    conid: z
      .string()
      .meta({ description: 'Provide the contract identifier to retrieve the information for.' }),
  }),
  response: ForecastDetailsResponseSchema,
})

export const getV1ApiForecastContractMarketHandler = defineHandler({
  query: z.object({
    underlyingConid: z
      .string()
      .meta({ description: 'Underlying event index contract identifier.' }),
    exchange: z.string().meta({ description: 'Exchange to filter contract by.' }).exactOptional(),
  }),
  response: ForecastMarketResponseSchema,
})

export const getV1ApiForecastContractRulesHandler = defineHandler({
  query: z.object({
    conid: z
      .string()
      .meta({ description: 'Provide the contract identifier to retrieve rules for.' }),
  }),
  response: ForecastRulesResponseSchema,
})

export const getV1ApiForecastContractSchedulesHandler = defineHandler({
  query: z.object({
    conid: z
      .string()
      .meta({
        description: 'Provide the contract identifier to retrieve the trading schedule for.',
      }),
  }),
  response: ForecastSchedulesResponseSchema,
})

export const getV1ApiFyiDeliveryoptionsHandler = defineHandler({ response: DeliveryOptionsSchema })

export const getV1ApiFyiDisclaimerTypecodeHandler = defineHandler({
  param: z.object({ typecode: TypecodesSchema }),
  response: DisclaimerInfoSchema,
})

export const putV1ApiFyiDisclaimerTypecodeHandler = defineHandler({
  param: z.object({ typecode: TypecodesSchema }),
  response: FyiVTSchema,
})

export const getV1ApiFyiNotificationsHandler = defineHandler({
  query: z.object({
    max: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description:
          'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
        examples: [10],
      }),
    include: z
      .any()
      .meta({ description: 'Include only the specified typecode notifications in the request.' })
      .exactOptional(),
    exclude: z
      .any()
      .meta({
        description: 'Include all subscribed notifications except the typecodes passed here.',
      })
      .exactOptional(),
    id: z
      .any()
      .meta({
        description:
          'if more required, notifcationId of last notification should be used to define next batch border',
      })
      .exactOptional(),
  }),
  response: NotificationsSchema,
})

export const getV1ApiFyiSettingsHandler = defineHandler({ response: FyiSettingsSchema })

export const getV1ApiFyiUnreadnumberHandler = defineHandler({
  response: z.object({
    BN: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Returns the number of unread notifications.' })
      .exactOptional(),
  }),
})

export const getV1ApiIserverAccountAlertAlertIdHandler = defineHandler({
  param: z.object({
    alertId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'alert identifier, internally referenced as order id' }),
  }),
  query: z.object({ type: z.literal('Q').meta({ description: 'queryType' }) }),
  response: AlertDetailsSchema,
})

export const getV1ApiIserverAccountAllocationAccountsHandler = defineHandler({
  response: SubAccountsSchema,
})

export const getV1ApiIserverAccountAllocationModelsHandler = defineHandler({
  response: z
    .record(
      z.string(),
      z
        .string()
        .meta({
          description:
            'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
        }),
    )
    .meta({
      description:
        'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
    }),
})

export const getV1ApiIserverAccountMtaHandler = defineHandler({ response: AlertDetailsSchema })

export const getV1ApiIserverAccountOrderStatusOrderIdHandler = defineHandler({
  param: z.object({
    orderId: z
      .string()
      .meta({
        description: 'The IB-assigned order ID of the desired order ticket.',
        examples: ['1799796559'],
      }),
  }),
  response: z.xor([OrderStatusSchema]),
})

export const getV1ApiIserverAccountOrdersHandler = defineHandler({
  query: z.object({
    filters: z
      .enum([
        'inactive',
        'pending_submit',
        'pre_submitted',
        'submitted',
        'filled',
        'pending_cancel',
        'cancelled',
        'warn_state',
        'sort_by_time',
      ])
      .meta({ examples: ['filled'] })
      .exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  response: LiveOrdersResponseSchema,
})

export const getV1ApiIserverAccountPnlPartitionedHandler = defineHandler({
  response: PnlPartitionedResponseSchema,
})

export const getV1ApiIserverAccountSearchSearchPatternHandler = defineHandler({
  param: z.object({
    searchPattern: z
      .string()
      .meta({
        description:
          'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
        examples: ['U123'],
      }),
  }),
  response: DynAccountSearchResponseSchema,
})

export const getV1ApiIserverAccountTradesHandler = defineHandler({
  query: z.object({
    days: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [3] })
      .exactOptional(),
  }),
  response: TradesResponseSchema,
})

export const getV1ApiIserverAccountAccountIdAlertsHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({
        description: 'Identifier for the unique account to retrieve information from.',
        examples: ['U1234567'],
      }),
  }),
  response: AlertsSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({
        description: 'Pass the account identifier to receive information for.',
        examples: ['U1234567'],
      }),
  }),
  response: AccountSummaryResponseSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryAvailableFundsHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({
        description: 'Pass the account identifier to receive information for.',
        examples: ['U1234567'],
      }),
  }),
  response: AvailableFundsResponseSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryBalancesHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({
        description: 'Pass the account identifier to receive information for.',
        examples: ['U1234567'],
      }),
  }),
  response: SummaryOfAccountBalancesResponseSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryMarginsHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({
        description: 'Pass the account identifier to receive information for.',
        examples: ['U1234567'],
      }),
  }),
  response: SummaryOfAccountMarginResponseSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryMarketValueHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({
        description: 'Pass the account identifier to receive information for.',
        examples: ['U1234567'],
      }),
  }),
  response: SummaryMarketValueResponseSchema,
})

export const getV1ApiIserverAccountsHandler = defineHandler({
  response: UserAccountsResponseSchema,
})

export const getV1ApiIserverContractConidAlgosHandler = defineHandler({
  param: z.object({
    conid: z
      .string()
      .meta({ description: 'Contract identifier for the requested contract of interest.' }),
  }),
  query: z.object({
    algos: z
      .enum(['Adaptive', 'Vwap'])
      .meta({
        description:
          'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
      })
      .exactOptional(),
    addDescription: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .default(0n)
      .meta({
        description:
          'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
      })
      .exactOptional(),
    addParams: z.coerce
      .bigint()
      .pipe(z.union([z.literal(0n), z.literal(1n)]))
      .default(0n)
      .meta({ description: 'Whether or not to show algo parameters. Set to 1 for yes, 0 for no.' })
      .exactOptional(),
  }),
  response: AlgosResponseSchema,
})

export const getV1ApiIserverContractConidInfoHandler = defineHandler({
  param: z.object({
    conid: z
      .string()
      .meta({
        description: 'Contract identifier for the requested contract of interest.',
        examples: ['265598'],
      }),
  }),
  response: ContractInfoSchema,
})

export const getV1ApiIserverContractConidInfoAndRulesHandler = defineHandler({
  param: z.object({
    conid: z
      .string()
      .meta({
        description: 'Contract identifier for the requested contract of interest.',
        examples: ['265598'],
      }),
  }),
  response: z.intersection(
    ContractInfoSchema,
    z.object({ rules: ContractRulesSchema.exactOptional() }),
  ),
})

export const getV1ApiIserverCurrencyPairsHandler = defineHandler({
  query: z.object({
    currency: z
      .string()
      .meta({
        description: 'Specify the target currency you would like to receive official pairs of.',
        examples: ['USD'],
      }),
  }),
  response: CurrencyPairsSchema,
})

export const getV1ApiIserverExchangerateHandler = defineHandler({
  query: z.object({
    target: z
      .string()
      .meta({ description: 'Specify the quote currency to request data for.', examples: ['EUR'] }),
    source: z
      .string()
      .meta({ description: 'Specify the base currency to request data for.', examples: ['USD'] }),
  }),
  response: z.object({
    rate: z
      .number()
      .meta({ description: 'Returns the exchange rate for the currency pair.' })
      .exactOptional(),
  }),
})

export const getV1ApiIserverMarketdataHistoryHandler = defineHandler({
  query: z.object({
    conid: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [265598] }),
    period: z
      .string()
      .default('1d')
      .meta({ examples: ['6d'] }),
    bar: z
      .string()
      .default('1min')
      .meta({ examples: ['5min'] }),
    exchange: z
      .string()
      .meta({ examples: ['NASDAQ'] })
      .exactOptional(),
    outsideRth: z.stringbool().default(false).exactOptional(),
    startTime: UtcDateTimeSchema.exactOptional(),
    direction: z.coerce
      .bigint()
      .pipe(z.union([z.literal(-1n), z.literal(1n)]))
      .default(-1n)
      .exactOptional(),
    source: z
      .string()
      .default('Last')
      .meta({ examples: ['Midpoint'] })
      .exactOptional(),
  }),
  response: z.xor([
    IserverHistoryBidAskResponseSchema,
    IserverHistoryLastResponseSchema,
    IserverHistoryMidpointResponseSchema,
  ]),
})

export const getV1ApiIserverMarketdataSnapshotHandler = defineHandler({
  query: z.object({
    conids: z
      .string()
      .meta({
        description:
          'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
        examples: ['265598,8314'],
      }),
    fields: MdFieldsSchema.exactOptional(),
  }),
  response: IserverSnapshotSchema,
})

export const getV1ApiIserverMarketdataUnsubscribeallHandler = defineHandler({
  response: z
    .object({
      unsubscribed: z
        .boolean()
        .meta({ description: "The sole key 'unsubscribed' will have boolean value true." })
        .exactOptional(),
    })
    .meta({ description: 'Indicates a successful request to unsubscribe all streams.' }),
})

export const getV1ApiIserverScannerParamsHandler = defineHandler({
  response: IserverScannerParamsSchema,
})

export const getV1ApiIserverSecdefBondFiltersHandler = defineHandler({
  query: z.object({
    symbol: z
      .string()
      .meta({ description: 'This should always be set to "BOND"', examples: ['BOND'] }),
    issuerId: z
      .string()
      .meta({
        description:
          'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
        examples: ['e1400715'],
      }),
  }),
  response: BondFiltersResponseSchema,
})

export const getV1ApiIserverSecdefInfoHandler = defineHandler({
  query: z.object({
    conid: z
      .string()
      .meta({
        description:
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
        examples: ['265598'],
      })
      .exactOptional(),
    sectype: z
      .any()
      .meta({ description: 'Security type of the requested contract of interest.' })
      .exactOptional(),
    month: z
      .any()
      .meta({ description: 'Expiration month for the given derivative.' })
      .exactOptional(),
    exchange: z
      .any()
      .meta({
        description:
          'Designate the exchange you wish to receive information for in relation to the contract.',
      })
      .exactOptional(),
    strike: z
      .any()
      .meta({ description: 'Set the strike price for the requested contract details' })
      .exactOptional(),
    right: z
      .enum(['C', 'P'])
      .meta({
        description:
          'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
      })
      .exactOptional(),
    issuerId: z
      .string()
      .meta({
        description: 'Set the issuerId for the given bond issuer type.',
        examples: ['e1234567'],
      })
      .exactOptional(),
    filters: z
      .any()
      .meta({
        description: 'comma separted list of additional filters. Applicable when SecTyp is BOND',
      })
      .exactOptional(),
  }),
  response: SecDefInfoResponseSchema,
})

export const getV1ApiIserverSecdefStrikesHandler = defineHandler({
  query: z.object({
    conid: z
      .string()
      .meta({
        description:
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
        examples: ['265598'],
      }),
    sectype: z
      .enum(['OPT', 'FOP', 'WAR'])
      .meta({
        description:
          'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
      }),
    month: z
      .string()
      .meta({
        description:
          'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
        examples: ['JAN24'],
      }),
    exchange: z
      .string()
      .default('SMART')
      .meta({
        description:
          'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
        examples: ['CME'],
      })
      .exactOptional(),
  }),
  response: z.object({
    call: z
      .array(z.number().meta({ description: 'strike price' }))
      .meta({
        description:
          'Array containing a series of comma separated values representing potential call strikes for the instrument.',
      })
      .exactOptional(),
    put: z
      .array(z.number().meta({ description: 'strike price' }))
      .meta({
        description:
          'Array containing a series of comma separated values representing potential put strikes for the instrument.',
      })
      .exactOptional(),
  }),
})

export const getV1ApiIserverWatchlistsHandler = defineHandler({
  query: z.object({
    SC: z
      .literal('USER_WATCHLIST')
      .meta({ examples: ['USER_WATCHLIST'] })
      .exactOptional(),
  }),
  response: WatchlistsResponseSchema,
})

export const getV1ApiPortfolioAccountsHandler = defineHandler({
  response: z
    .array(AccountAttributesSchema)
    .meta({ description: 'Array of objects representing accounts in the structure.' }),
})

export const getV1ApiPortfolioPositionsConidHandler = defineHandler({
  param: z.object({
    conid: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description: 'Conid of the instrument for which positions are requested.',
        examples: [8314],
      }),
  }),
  response: z.record(z.string(), IndividualPositionSchema),
})

export const getV1ApiPortfolioSubaccountsHandler = defineHandler({
  response: z.array(AccountAttributesSchema),
})

export const getV1ApiPortfolioSubaccounts2Handler = defineHandler({
  param: z.object({
    accountId: z.string().meta({ description: 'accountId', examples: ['DU123456'] }),
  }),
  query: z.object({
    nocache: z
      .stringbool()
      .default(false)
      .meta({ description: 'Set if request should be made without caching.' })
      .exactOptional(),
    page: z.coerce
      .bigint()
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
        examples: [2],
      })
      .exactOptional(),
    pageSize: z.coerce
      .bigint()
      .pipe(z.int64().min(1n).max(1000n))
      .default(20n)
      .meta({ description: 'Number of accounts to return per page.', examples: [2] })
      .exactOptional(),
  }),
  response: Subaccounts2ResponseSchema,
})

export const getV1ApiPortfolioAccountIdAllocationHandler = defineHandler({
  param: z.object({
    accountId: z.string().meta({ description: 'Account ID whose allocations are requested.' }),
  }),
  query: z.object({
    model: z
      .string()
      .meta({
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
        examples: ['MP.Sample-Model'],
      })
      .exactOptional(),
  }),
  response: PortfolioAllocationsSchema,
})

export const getV1ApiPortfolioAccountIdComboPositionsHandler = defineHandler({
  query: z.object({
    nocache: z
      .stringbool()
      .default(false)
      .meta({ description: 'Set if request should be made without caching.' })
      .exactOptional(),
  }),
  response: ComboPositionResponseSchema,
})

export const getV1ApiPortfolioAccountIdLedgerHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({ description: 'Account ID whose ledger data is requested.', examples: ['DU123456'] }),
  }),
  query: z.object({
    model: z
      .string()
      .meta({
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
        examples: ['MP.Sample-Model'],
      })
      .exactOptional(),
  }),
  response: LedgerSchema,
})

export const getV1ApiPortfolioAccountIdMetaHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({ description: 'Account ID whose attributes are requested.', examples: ['DU123456'] }),
  }),
  response: AccountAttributesSchema,
})

export const getV1ApiPortfolioAccountIdPositionConidHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({
        description: 'Account ID whose position in the given instrument is requested.',
        examples: ['DU123456'],
      }),
    conid: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description: 'Conid of the instrument whose position in the account is requested.',
        examples: [265598],
      }),
  }),
  query: z.object({
    model: z
      .string()
      .meta({
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        examples: ['MP.Sample-Model'],
      })
      .exactOptional(),
  }),
  response: IndividualPositionArraySchema,
})

export const getV1ApiPortfolioAccountIdPositionsPageIdHandler = defineHandler({
  param: z.object({
    accountId: z
      .string()
      .meta({ description: 'Account ID whose positions are requested.', examples: ['DU123456'] }),
    pageId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description:
          'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
        examples: [1],
      }),
  }),
  query: z.object({
    model: z
      .string()
      .meta({
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        examples: ['MP.Sample-Model'],
      })
      .exactOptional(),
    sort: z
      .any()
      .meta({
        description: 'sorting of result positions by specified field. Defaulted to "name" field.',
        examples: ['name'],
      })
      .exactOptional(),
    direction: z
      .any()
      .meta({
        description:
          'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
        examples: ['a'],
      })
      .exactOptional(),
    waitForSecDef: z
      .stringbool()
      .meta({
        description:
          'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
      })
      .exactOptional(),
  }),
  response: z
    .array(IndividualPositionSchema)
    .meta({ description: 'Array of objects reflecting all positions in the given account.' }),
})

export const getV1ApiPortfolioAccountIdSummaryHandler = defineHandler({
  param: z.object({
    accountId: z.string().meta({ description: 'accountId', examples: ['DU123456'] }),
  }),
  query: z.object({
    model: z
      .string()
      .meta({
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
        examples: ['MP.Sample-Model'],
      })
      .exactOptional(),
  }),
  response: PortfolioSummarySchema,
})

export const getV1ApiPortfolio2AccountIdPositionsHandler = defineHandler({
  param: z.object({
    accountId: z.string().meta({ description: 'accountId', examples: ['DU123456'] }),
  }),
  query: z.object({
    model: z
      .string()
      .meta({
        description:
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        examples: ['MP.Sample-Model'],
      })
      .exactOptional(),
    direction: z
      .enum(['a', 'd'])
      .default('a')
      .meta({
        description:
          'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
      })
      .exactOptional(),
  }),
  response: Portfolio2PositionsSchema,
})

export const getV1ApiSsoValidateHandler = defineHandler({ response: SsoValidateResponseSchema })

export const getV1ApiTrsrvAllConidsHandler = defineHandler({
  query: z.object({
    exchange: z
      .string()
      .meta({
        description: 'Exchange from which derivatives should be retrieved from.',
        examples: ['AMEX'],
      }),
    assetClass: z.any().default('STK').meta({ description: 'asset class' }).exactOptional(),
  }),
  response: z.array(
    z.object({
      ticker: z
        .string()
        .meta({ description: 'The ticker symbol of the contract.' })
        .exactOptional(),
      conid: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The contract identifier of the returned contract.' })
        .exactOptional(),
      exchange: z
        .string()
        .meta({ description: 'The primary exchange of the returned contract.' })
        .exactOptional(),
    }),
  ),
})

export const getV1ApiTrsrvFuturesHandler = defineHandler({
  query: z.object({
    symbols: z
      .string()
      .meta({
        description:
          'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
        examples: ['ES,MES'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Primary listing exchange for the Future.', examples: ['CME'] })
      .exactOptional(),
  }),
  response: FeaturesSchema,
})

export const getV1ApiTrsrvSecdefHandler = defineHandler({
  query: z.object({
    conids: z
      .string()
      .meta({
        description: 'A comma separated series of contract IDs.',
        examples: ['265598,8314'],
      }),
  }),
  response: TrsrvSecDefResponseSchema,
})

export const getV1ApiTrsrvSecdefScheduleHandler = defineHandler({
  query: z.object({
    assetClass: z
      .enum(['STK', 'OPT', 'FUT', 'CFD', 'WAR', 'SWP', 'FND', 'BND', 'ICS'])
      .meta({
        description:
          'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
      }),
    symbol: z
      .string()
      .meta({ description: 'Specify the symbol for your contract.', examples: ['AAPL'] }),
    exchange: z
      .string()
      .meta({ description: 'Specify the primary exchange of your contract.', examples: ['NASDAQ'] })
      .exactOptional(),
    exchangeFilter: z
      .string()
      .meta({
        description: 'Specify all exchanges you want to retrieve data from.',
        examples: ['AMEX,NASDAQ,NYSE'],
      })
      .exactOptional(),
  }),
  response: TradingScheduleSchema,
})

export const getV1ApiTrsrvStocksHandler = defineHandler({
  query: z.object({
    symbols: z
      .string()
      .meta({
        description:
          'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
        examples: ['AAPL,IBKR'],
      }),
  }),
  response: StocksSchema,
})

export const getV1ApiWsHandler = defineHandler({
  query: z.object({
    bearer_token: z
      .string()
      .meta({
        examples: [
          'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
        ],
      })
      .exactOptional(),
    oauth_token: z
      .string()
      .meta({ examples: ['a1b2c3d4'] })
      .exactOptional(),
  }),
  header: z.object({ connection: z.literal('Upgrade'), upgrade: z.literal('websocket') }),
  cookie: z.object({ api: z.string().meta({ examples: ['c8fh17fnjr01hfnrh39rhfh8shd1hd93'] }) }),
})

export const putV1ApiFyiDeliveryoptionsEmailHandler = defineHandler({
  query: z.object({
    enabled: z
      .any()
      .meta({
        description: 'Enable or disable your email. Value format: true: Enable; false: Disable\n',
      }),
  }),
  response: FyiVTSchema,
})

export const putV1ApiFyiNotificationsNotificationIdHandler = defineHandler({
  param: z.object({
    notificationId: z
      .any()
      .meta({
        description:
          'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
      }),
  }),
  response: NotificationReadAcknowledgeSchema,
})

export const deleteV1ApiFyiDeliveryoptionsDeviceIdHandler = defineHandler({
  param: z.object({
    deviceId: z
      .any()
      .meta({
        description:
          "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
      }),
  }),
})

export const deleteV1ApiIserverAccountAccountIdAlertAlertIdHandler = defineHandler({
  param: z.object({
    accountId: z.string().meta({ examples: ['U1234567'] }),
    alertId: z
      .string()
      .meta({
        description:
          'order_id returned from the original alert creation, or from the list of available alerts.',
        examples: ['9876543210'],
      }),
  }),
  json: z.object({}),
  response: AlertDeletionResponseSchema,
})
