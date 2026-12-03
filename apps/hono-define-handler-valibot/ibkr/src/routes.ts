import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ACHDetailsSchema = v.partial(
  v.object({ custInitAch: v.boolean(), bankName: v.string() }),
)

export type ACHDetails = v.InferOutput<typeof ACHDetailsSchema>

export const AUSExposureDetailsTypeSchema = v.partial(
  v.object({
    ausExposureRelationship: v.string(),
    personName: v.string(),
    licenseNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AUSExposureDetailsType = v.InferOutput<typeof AUSExposureDetailsTypeSchema>

export const AbandonAccountSchema = v.partial(v.object({ accountId: v.string() }))

export type AbandonAccount = v.InferOutput<typeof AbandonAccountSchema>

export const AcatsPositionV2Schema = v.union([
  v.object({ conid: v.pipe(v.number(), v.metadata({ examples: [459200101] })) }),
  v.object({
    tradingInstrumentDescription: v.pipe(
      v.looseObject({
        securityIdType: v.pipe(
          v.picklist(['CUSIP', 'ISIN', 'CASH']),
          v.metadata({ examples: ['ISIN'] }),
        ),
        securityId: v.pipe(v.string(), v.metadata({ examples: ['459200101'] })),
        assetType: v.pipe(
          v.picklist(['STK', 'CASH', 'UNKNOWN', 'BILL', 'BOND', 'FUND', 'OPT', 'WAR']),
          v.metadata({ examples: ['STK'] }),
        ),
      }),
      v.check((input) => Object.keys(input).length <= 3),
    ),
  }),
])

export type AcatsPositionV2 = v.InferOutput<typeof AcatsPositionV2Schema>

export const AccountConfigurationTypeSchema = v.partial(
  v.object({ type: v.string(), value: v.boolean() }),
)

export type AccountConfigurationType = v.InferOutput<typeof AccountConfigurationTypeSchema>

export const TradingPermissionSchema = v.partial(
  v.object({
    assetClass: v.picklist([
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
    ]),
    exchangeGroup: v.string(),
    country: v.picklist([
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
    ]),
    product: v.picklist([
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
    ]),
  }),
)

export type TradingPermission = v.InferOutput<typeof TradingPermissionSchema>

export const CommissionConfigSchema = v.partial(
  v.object({
    style: v.picklist(['Bundled', 'Unbundled']),
    type: v.picklist(['Commodities', 'Securities']),
  }),
)

export type CommissionConfig = v.InferOutput<typeof CommissionConfigSchema>

export const ExchangeAccessSchema = v.partial(
  v.object({
    assetClass: v.picklist([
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
    ]),
    exchange: v.picklist(['NYSE', 'AMEX', 'NASDAQ', 'CBOE', 'ISE', 'BOX', 'PHLX', 'PSE']),
  }),
)

export type ExchangeAccess = v.InferOutput<typeof ExchangeAccessSchema>

export const DVPInstructionSchema = v.partial(
  v.object({
    id: v.string(),
    externalId: v.string(),
    externalAccountID: v.string(),
    accountID: v.string(),
    name: v.string(),
    type: v.picklist(['DTCID', 'NSCC', 'CMTA', 'GUS', 'OCCSSF']),
    role: v.picklist(['E', 'C', 'B']),
    agentID: v.string(),
    firmID: v.string(),
    agentName: v.string(),
    accountName: v.string(),
    dayDoID: v.string(),
    txGroupCode: v.picklist(['G', 'Z', 'R', 'N']),
    brokerCode: v.string(),
    assetClass: v.picklist([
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
    ]),
    exchange: v.picklist(['NYSE', 'AMEX', 'NASDAQ', 'CBOE', 'ISE', 'BOX', 'PHLX', 'PSE']),
    prepayTax: v.boolean(),
    prepayCommission: v.boolean(),
    expiry: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    default: v.boolean(),
  }),
)

export type DVPInstruction = v.InferOutput<typeof DVPInstructionSchema>

export const OrderValueLimitsSchema = v.partial(
  v.object({
    maxOrderValue: v.number(),
    maxGrossValue: v.number(),
    maxNetValue: v.number(),
    netContractLimit: v.number(),
  }),
)

export type OrderValueLimits = v.InferOutput<typeof OrderValueLimitsSchema>

export const EFPQuantityLimitsSchema = v.partial(
  v.object({
    maxNominalEfpPerOrder: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    maxNetEfpTrades: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    maxGrossEfpTrades: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type EFPQuantityLimits = v.InferOutput<typeof EFPQuantityLimitsSchema>

export const OrderQuantityLimitSchema = v.partial(
  v.object({
    asset: v.picklist([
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
    ]),
    quantity: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OrderQuantityLimit = v.InferOutput<typeof OrderQuantityLimitSchema>

export const DayQuantityLimitSchema = v.partial(
  v.object({
    asset: v.picklist([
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
    ]),
    quantity: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DayQuantityLimit = v.InferOutput<typeof DayQuantityLimitSchema>

export const TradingLimitsSchema = v.partial(
  v.object({
    orderValueLimits: OrderValueLimitsSchema,
    efpQuantityLimits: EFPQuantityLimitsSchema,
    orderQuantityLimits: v.array(OrderQuantityLimitSchema),
    dayQuantityLimits: v.array(DayQuantityLimitSchema),
  }),
)

export type TradingLimits = v.InferOutput<typeof TradingLimitsSchema>

export const MarkupStaircaseTypeSchema = v.partial(
  v.object({ amount: v.number(), break: v.number() }),
)

export type MarkupStaircaseType = v.InferOutput<typeof MarkupStaircaseTypeSchema>

export const CommissionMarkupTypeSchema = v.partial(
  v.object({
    stairs: v.array(MarkupStaircaseTypeSchema),
    code: v.string(),
    minimum: v.number(),
    maximum: v.number(),
    type: v.picklist(['FA', 'FM', 'PM']),
    amount: v.number(),
    plusCost: v.boolean(),
    ticketCharge: v.number(),
  }),
)

export type CommissionMarkupType = v.InferOutput<typeof CommissionMarkupTypeSchema>

export const CommissionScheduleTypeSchema = v.partial(
  v.object({
    markups: v.array(CommissionMarkupTypeSchema),
    pricingStructure: v.picklist(['FIXED', 'TIERED']),
  }),
)

export type CommissionScheduleType = v.InferOutput<typeof CommissionScheduleTypeSchema>

export const AnnualBlendedPercentageSchema = v.partial(
  v.object({ blendedFrom: v.string(), blendedTo: v.string(), percentage: v.string() }),
)

export type AnnualBlendedPercentage = v.InferOutput<typeof AnnualBlendedPercentageSchema>

export const NAVRangeTypeSchema = v.partial(
  v.object({ min: v.number(), max: v.number(), maxFee: v.number() }),
)

export type NAVRangeType = v.InferOutput<typeof NAVRangeTypeSchema>

export const AutomatedWrapFeeDetailsTypeSchema = v.partial(
  v.object({
    perTradeMarkups: CommissionScheduleTypeSchema,
    annualBlendedPercentages: v.array(AnnualBlendedPercentageSchema),
    navRanges: v.array(NAVRangeTypeSchema),
    type: v.picklist([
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
    ]),
    maxFee: v.number(),
    numContracts: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    postFrequency: v.string(),
    percentOfNLVCap: v.string(),
    percentOfNLVCapQ: v.string(),
  }),
)

export type AutomatedWrapFeeDetailsType = v.InferOutput<typeof AutomatedWrapFeeDetailsTypeSchema>

export const HighWaterMarkConfigurationTypeSchema = v.partial(
  v.object({
    numberOfPeriods: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    prorateForWithdrawals: v.boolean(),
  }),
)

export type HighWaterMarkConfigurationType = v.InferOutput<
  typeof HighWaterMarkConfigurationTypeSchema
>

export const PreviousLossesTypeSchema = v.partial(
  v.object({
    loss: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    quarter: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    year: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    currency: v.string(),
  }),
)

export type PreviousLossesType = v.InferOutput<typeof PreviousLossesTypeSchema>

export const HighWaterMarkTypeSchema = v.partial(
  v.object({
    hwm: HighWaterMarkConfigurationTypeSchema,
    previousLosses: v.array(PreviousLossesTypeSchema),
  }),
)

export type HighWaterMarkType = v.InferOutput<typeof HighWaterMarkTypeSchema>

export const AdvisorWrapFeesTypeSchema = v.partial(
  v.object({
    automatedFeesDetails: v.array(AutomatedWrapFeeDetailsTypeSchema),
    highWaterMarkConfigHwma: HighWaterMarkTypeSchema,
    highWaterMarkConfigHwmq: HighWaterMarkTypeSchema,
    strategy: v.picklist(['AUTOMATED', 'DIRECTBILLING', 'NO_FEE']),
    chargeAdvisor: v.boolean(),
    chargeOtherFeesToAdvisor: v.boolean(),
  }),
)

export type AdvisorWrapFeesType = v.InferOutput<typeof AdvisorWrapFeesTypeSchema>

export const InterestMarkupTypeSchema = v.partial(
  v.object({
    currency: v.picklist([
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
    ]),
    debitMarkup: v.number(),
    ibDebitMarkup: v.number(),
    creditMarkdown: v.number(),
    shortCreditMarkdown: v.number(),
    shortCfdCreditMarkdown: v.number(),
    longCfdDebitMarkdown: v.number(),
    shortIndexCfdCreditMarkdown: v.number(),
    longIndexCfdDebitMarkdown: v.number(),
    shortFxCfdMarkup: v.number(),
    longFxCfdMarkdown: v.number(),
  }),
)

export type InterestMarkupType = v.InferOutput<typeof InterestMarkupTypeSchema>

export const IndividualNameSchema = v.partial(
  v.object({
    salutation: v.picklist(['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Mx.', 'Ind.']),
    first: v.string(),
    last: v.string(),
    middle: v.string(),
    suffix: v.picklist(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V']),
    title: v.string(),
  }),
)

export type IndividualName = v.InferOutput<typeof IndividualNameSchema>

export const ResidenceAddressSchema = v.pipe(
  v.partial(
    v.object({
      street1: v.pipe(
        v.string(),
        v.description('Street which applicant resides'),
        v.metadata({ examples: ['1 Tester Street'] }),
      ),
      street2: v.pipe(v.string(), v.description('Street which applicant resides')),
      city: v.pipe(
        v.string(),
        v.description('City which the applicant resides.'),
        v.metadata({ examples: ['London'] }),
      ),
      state: v.pipe(
        v.string(),
        v.description('State/Province which the applicant resides.'),
        v.metadata({ examples: ['GB-ENG'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Country which the applicant resides.'),
        v.metadata({ examples: ['GBR'] }),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description(
          'Postal / Zip code.For countries that do not provide postal code, please enter 00000',
        ),
        v.metadata({ examples: ['SW10 9QL'] }),
      ),
    }),
  ),
  v.description(
    'Provide the residential address where the applicant physically resides. <br><ul><li>If the mailing address is different from the address provided in Residence element, THEN you will also include MailingAddress element.</li><li>Post Office Box is not accepted for Residential Address.</li><li>Our system validates street_1 and street_2 included within Residence attribute to ensure Post Office Box address is not provided.</li><li>An error will be thrown if the below combinations are included within street_1 OR street_2:</li><ul><li>PB</li><li>PO Box</li><li>Post Office Box</li><li>P.O. Box</li><li>In care of</li><li>General Delivery</li><li>Regular Expression to validate street_1 and street_2:</li></ul></ul>English: (?:P(?:ost(?:al)?)?[\\.\\-\\s]*(?:(?:O(?:ffice)?[\\.\\s]*)?B(?:ox|in|\\b|\\d)|o(?:ffice|\\b)(?:[-\\s]*\\d)|code)|box[-\\s]*\\d)<br>Chinese Simplified: PO Box    (?i)\\b((邮政信箱) [0-9]*)\\bChinese Traditional: PO Box   (?i)\\b((郵政信箱) [0-9]*)\\b',
  ),
)

export type ResidenceAddress = v.InferOutput<typeof ResidenceAddressSchema>

export const AddressSchema = v.partial(
  v.object({
    street1: v.string(),
    street2: v.string(),
    city: v.string(),
    state: v.string(),
    country: v.string(),
    postalCode: v.string(),
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const PhoneInfoSchema = v.partial(
  v.object({
    type: v.picklist([
      'Work',
      'Home',
      'Fax',
      'Mobile',
      'Mobile (work)',
      'Mobile (other)',
      'Business',
      'Other (voice)',
    ]),
    number: v.string(),
    country: v.string(),
    verified: v.boolean(),
  }),
)

export type PhoneInfo = v.InferOutput<typeof PhoneInfoSchema>

export const IdentityDocumentSchema = v.pipe(
  v.object({
    issuingCountry: v.pipe(
      v.string(),
      v.description('ISO alpha-3 country code of the issuing country.'),
      v.metadata({ examples: ['AUS'] }),
    ),
    docType: v.pipe(
      v.picklist([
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
      ]),
      v.description('Type of identity document.'),
    ),
    docId: v.pipe(v.string(), v.description('Primary document number.')),
    docId2: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Secondary document number, required when the document type mandates a secondary number.',
        ),
      ),
    ),
    issuingState: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'State or province code of issuance (ISO 3166-2). Required for DRIVERS_LICENSE issued by AUS.',
        ),
      ),
    ),
    cardColor: v.optional(
      v.pipe(
        v.picklist(['BLUE', 'GREEN', 'YELLOW']),
        v.description(
          'Colour of the MEDICARE_CARD. Required for MEDICARE_CARD, ignored for other document types.',
        ),
      ),
    ),
    expirationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Expiration date of the identity document.'),
      ),
    ),
  }),
  v.description('List of identity documents for MiFIR compliance.'),
)

export type IdentityDocument = v.InferOutput<typeof IdentityDocumentSchema>

export const IdentificationSchema = v.pipe(
  v.partial(
    v.object({
      citizenship: v.pipe(
        v.string(),
        v.description(
          "Citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
        ),
        v.metadata({ examples: ['AUS'] }),
      ),
      citizenship2: v.pipe(
        v.string(),
        v.description(
          "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
        ),
      ),
      citizenship3: v.pipe(
        v.string(),
        v.description(
          "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
        ),
      ),
      ssn: v.pipe(
        v.string(),
        v.description('Social security number, required for US Residents and citizens.'),
      ),
      sin: v.pipe(
        v.string(),
        v.description('Social insurance number, required for Canada Residents and citizens.'),
      ),
      driversLicense: v.pipe(
        v.string(),
        v.description(
          'Drivers License<br>Pattern for AUS: ^.{0,64}$<br>Pattern for NZL: ^[A-Z]{2}\\d{6}$',
        ),
        v.metadata({ examples: ['989444798'] }),
      ),
      passport: v.pipe(v.string(), v.description('Passport')),
      alienCard: v.pipe(v.string(), v.description('Alien Card')),
      hkTravelPermit: v.pipe(v.string(), v.description('HK and Macao Travel Permit')),
      medicareCard: v.pipe(v.string(), v.description('Only applicable for Australia residents.')),
      cardColor: v.pipe(
        v.picklist(['BLUE', 'GREEN', 'YELLOW']),
        v.description('Required if MedicareCard is provided.'),
      ),
      medicareReference: v.pipe(v.string(), v.description('Required if MedicareCard is provided.')),
      nationalCard: v.pipe(
        v.string(),
        v.description(
          'National Identification Card<br>Pattern by Country-<br> ARG: ^\\d{8}$<br>AUS: ^(\\d{8}|\\d{9})$<br>BRA: ^\\d{11}$<br>CHN: ^\\d{17}(\\d|X)$<br>DNK: ^\\d{10}$<br>ESP: ^\\d{8}[A-Z]$<br>FRA: ^\\d{15}$<br>FRA: ^\\d{4}([A-Z]|\\d){3}\\d{5}$<br>ITA: ^([A-Z]{2}\\d{7}|\\d{7}[A-Z]{2}|[A-Z]{2}\\d{5}[A-Z]{2})$<br>ITA: ^[A-Z]{6}\\d{2}[A-Z]\\d{2}[A-Z]\\d{3}[A-Z]$<br>MEX: ^[A-Z]{4}\\d{6}[A-Z]{6}\\d{2}$<br>MYZ: ^\\d{12}$<br>RUS: ^\\d{10}$<br>RUS: ^\\d{9}$<br>SGP: ^[A-Z]\\d{7}[A-Z]$<br>SWE: ^(\\d{10}|\\d{12})$<br>TUR: ^\\d{11}$<br>ZAF: ^\\d{13}$',
        ),
      ),
      issuingCountry: v.pipe(
        v.string(),
        v.description('Issuing country of the ID document.'),
        v.metadata({ examples: ['AUS'] }),
      ),
      issuingState: v.pipe(v.string(), v.description('Issuing state of the ID document.')),
      rta: v.pipe(
        v.string(),
        v.description('Only applicable IF ID_Type=DriversLicense AND IssuingCountry=AUS'),
      ),
      legalResidenceCountry: v.string(),
      legalResidenceState: v.string(),
      educationalQualification: v.string(),
      fathersName: v.string(),
      greenCard: v.boolean(),
      panNumber: v.pipe(
        v.string(),
        v.description('India PanCard, required for India Residents and citizens.'),
      ),
      taxId: v.pipe(
        v.string(),
        v.description('Tax ID TIN within <TaxResidencies>foreign_tax_id within <W8Ben>'),
      ),
      proofOfAgeCard: v.string(),
      expire: v.pipe(v.boolean(), v.description('Indicate IF ID document has an ExpirationDate.')),
      expirationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Provide expiration date of the ID document. Cannot be past date.'),
      ),
      identityDocuments: v.pipe(
        v.array(IdentityDocumentSchema),
        v.description('List of identity documents for MiFIR compliance.'),
      ),
    }),
  ),
  v.description('Identification information of the associated person.'),
)

export type Identification = v.InferOutput<typeof IdentificationSchema>

export const EmploymentDetailsSchema = v.partial(
  v.object({
    employer: v.string(),
    occupation: v.string(),
    description: v.string(),
    employerBusiness: v.string(),
    employerAddress: AddressSchema,
    employerPhone: v.string(),
    emplCountryResCountryDetails: v.string(),
    businessDescription: v.string(),
  }),
)

export type EmploymentDetails = v.InferOutput<typeof EmploymentDetailsSchema>

export const TaxResidencySchema = v.partial(
  v.object({
    country: v.string(),
    tin: v.string(),
    tinType: v.picklist(['SSN', 'EIN', 'NonUS_NationalId']),
  }),
)

export type TaxResidency = v.InferOutput<typeof TaxResidencySchema>

export const LocalTaxFormSchema = v.partial(
  v.object({
    taxAuthority: v.picklist(['ISRAEL_TA', 'CANADA_TA', 'RUSSIA_TA', 'SWEDEN_TA', 'AUSTRALIA_TA']),
    qualified: v.boolean(),
    treatyCountry: v.string(),
  }),
)

export type LocalTaxForm = v.InferOutput<typeof LocalTaxFormSchema>

export const FormW9Schema = v.partial(
  v.object({
    localTaxForms: v.array(LocalTaxFormSchema),
    name: v.string(),
    businessName: v.string(),
    customerType: v.picklist(['Individual', 'Corporation', 'Partnership', 'LLC', 'Other']),
    taxClassification: v.string(),
    otherCustomerType: v.string(),
    tin: v.string(),
    tinType: v.picklist(['SSN', 'EIN', 'NonUS_NationalId']),
    cert1: v.boolean(),
    cert2: v.boolean(),
    cert3: v.boolean(),
    cert4: v.boolean(),
    signatureType: v.picklist(['Electronic', 'Physical']),
    blankForm: v.boolean(),
    taxFormFile: v.string(),
    proprietaryFormNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type FormW9 = v.InferOutput<typeof FormW9Schema>

export const FormW8BENSchema = v.partial(
  v.object({
    localTaxForms: v.array(LocalTaxFormSchema),
    name: v.string(),
    tin: v.string(),
    foreignTaxId: v.string(),
    tinOrExplanationRequired: v.boolean(),
    explanation: v.picklist(['US_TIN', 'TIN_NOT_DISCLOSED', 'TIN_NOT_REQUIRED', 'TIN_NOT_ISSUED']),
    referenceNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    part29ACountry: v.string(),
    cert: v.boolean(),
    signatureType: v.picklist(['Electronic', 'Physical']),
    blankForm: v.boolean(),
    taxFormFile: v.string(),
    proprietaryFormNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    electronicFormat: v.boolean(),
    submitDate: v.string(),
  }),
)

export type FormW8BEN = v.InferOutput<typeof FormW8BENSchema>

export const FormCRSSchema = v.partial(
  v.object({
    controllingPersonDesignation: v.picklist([
      'SENIOR_MGMT_OFFICER',
      'BY_OWNERSHIP',
      'BY_OTHER_MEANS',
    ]),
    oecdStatus: v.picklist([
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
    ]),
  }),
)

export type FormCRS = v.InferOutput<typeof FormCRSSchema>

export const ProhibitedQuestionnaireDetailSchema = v.partial(
  v.object({
    code: v.picklist([
      'PASSPORT',
      'CITIZENSHIP',
      'BUSINESSDEALINGS',
      'FINANCIALACCOUNTS',
      'RESIDENT',
      'MULTI',
      'BIRTH',
    ]),
    status: v.boolean(),
    details: v.string(),
  }),
)

export type ProhibitedQuestionnaireDetail = v.InferOutput<
  typeof ProhibitedQuestionnaireDetailSchema
>

export const ProhibitedCountryQuestionnaireListSchema = v.partial(
  v.object({
    prohibitedQuestionnaireDetail: v.array(ProhibitedQuestionnaireDetailSchema),
    accountId: v.string(),
    externalId: v.string(),
    entityId: v.string(),
  }),
)

export type ProhibitedCountryQuestionnaireList = v.InferOutput<
  typeof ProhibitedCountryQuestionnaireListSchema
>

export const TitleSchema = v.partial(
  v.object({
    value: v.string(),
    code: v.picklist([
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
    ]),
  }),
)

export type Title = v.InferOutput<typeof TitleSchema>

export const IRADecedentSchema = v.partial(
  v.object({
    name: IndividualNameSchema,
    nativeName: IndividualNameSchema,
    birthName: IndividualNameSchema,
    motherMaidenName: IndividualNameSchema,
    dateOfBirth: v.pipe(
      v.string(),
      v.description(
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      ),
      v.metadata({ examples: ['1990-08-14'] }),
    ),
    countryOfBirth: v.string(),
    cityOfBirth: v.string(),
    gender: v.picklist(['M', 'F', 'Male', 'Female']),
    maritalStatus: v.picklist(['S', 'M', 'W', 'D', 'C']),
    numDependents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    residenceAddress: ResidenceAddressSchema,
    mailingAddress: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    email: v.string(),
    identification: IdentificationSchema,
    employmentType: v.string(),
    employmentDetails: EmploymentDetailsSchema,
    employeeTitle: v.string(),
    taxResidencies: v.array(TaxResidencySchema),
    w9: FormW9Schema,
    w8Ben: FormW8BENSchema,
    crs: FormCRSSchema,
    prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema,
    id: v.string(),
    externalId: v.string(),
    userId: v.string(),
    sameMailAddress: v.boolean(),
    authorizedToSignOnBehalfOfOwner: v.boolean(),
    authorizedTrader: v.boolean(),
    usTaxResident: v.boolean(),
    translated: v.boolean(),
    primaryTrustee: v.boolean(),
    dateOfDeath: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    title: TitleSchema,
    inheritorType: v.picklist(['S', 'I', 'T', 'O']),
    relationship: v.picklist(['Other', 'Trust', 'Spouse', 'Individual']),
  }),
)

export type IRADecedent = v.InferOutput<typeof IRADecedentSchema>

export const IRAPrimaryBeneficiarySchema = v.partial(
  v.object({
    name: IndividualNameSchema,
    nativeName: IndividualNameSchema,
    birthName: IndividualNameSchema,
    motherMaidenName: IndividualNameSchema,
    dateOfBirth: v.pipe(
      v.string(),
      v.description(
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      ),
      v.metadata({ examples: ['1990-08-14'] }),
    ),
    countryOfBirth: v.string(),
    cityOfBirth: v.string(),
    gender: v.picklist(['M', 'F', 'Male', 'Female']),
    maritalStatus: v.picklist(['S', 'M', 'W', 'D', 'C']),
    numDependents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    residenceAddress: ResidenceAddressSchema,
    mailingAddress: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    email: v.string(),
    identification: IdentificationSchema,
    employmentType: v.string(),
    employmentDetails: EmploymentDetailsSchema,
    employeeTitle: v.string(),
    taxResidencies: v.array(TaxResidencySchema),
    w9: FormW9Schema,
    w8Ben: FormW8BENSchema,
    crs: FormCRSSchema,
    prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema,
    id: v.string(),
    externalId: v.string(),
    userId: v.string(),
    sameMailAddress: v.boolean(),
    authorizedToSignOnBehalfOfOwner: v.boolean(),
    authorizedTrader: v.boolean(),
    usTaxResident: v.boolean(),
    translated: v.boolean(),
    primaryTrustee: v.boolean(),
    ownershipPercentage: v.number(),
    title: TitleSchema,
    relationship: v.picklist([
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
    ]),
  }),
)

export type IRAPrimaryBeneficiary = v.InferOutput<typeof IRAPrimaryBeneficiarySchema>

export const IndividualSchema = v.partial(
  v.object({
    name: IndividualNameSchema,
    nativeName: IndividualNameSchema,
    birthName: IndividualNameSchema,
    motherMaidenName: IndividualNameSchema,
    dateOfBirth: v.pipe(
      v.string(),
      v.description(
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      ),
      v.metadata({ examples: ['1990-08-14'] }),
    ),
    countryOfBirth: v.string(),
    cityOfBirth: v.string(),
    gender: v.picklist(['M', 'F', 'Male', 'Female']),
    maritalStatus: v.picklist(['S', 'M', 'W', 'D', 'C']),
    numDependents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    residenceAddress: ResidenceAddressSchema,
    mailingAddress: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    email: v.string(),
    identification: IdentificationSchema,
    employmentType: v.string(),
    employmentDetails: EmploymentDetailsSchema,
    employeeTitle: v.string(),
    taxResidencies: v.array(TaxResidencySchema),
    w9: FormW9Schema,
    w8Ben: FormW8BENSchema,
    crs: FormCRSSchema,
    prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema,
    id: v.string(),
    externalId: v.string(),
    userId: v.string(),
    sameMailAddress: v.boolean(),
    authorizedToSignOnBehalfOfOwner: v.boolean(),
    authorizedTrader: v.boolean(),
    usTaxResident: v.boolean(),
    translated: v.boolean(),
    primaryTrustee: v.boolean(),
  }),
)

export type Individual = v.InferOutput<typeof IndividualSchema>

export const IRAPrimaryBeneficiaryEntitySchema = v.partial(
  v.object({
    name: v.string(),
    address: AddressSchema,
    id: v.string(),
    externalId: v.string(),
    ownershipPercentage: v.number(),
    title: TitleSchema,
    relationship: v.picklist([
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
    ]),
    executor: IndividualSchema,
    executionDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    articleOfWill: v.string(),
    entityType: v.picklist(['Trust', 'Estate', 'Charity']),
    charityNumber: v.string(),
  }),
)

export type IRAPrimaryBeneficiaryEntity = v.InferOutput<typeof IRAPrimaryBeneficiaryEntitySchema>

export const IRAContingentBeneficiarySchema = v.partial(
  v.object({
    name: IndividualNameSchema,
    nativeName: IndividualNameSchema,
    birthName: IndividualNameSchema,
    motherMaidenName: IndividualNameSchema,
    dateOfBirth: v.pipe(
      v.string(),
      v.description(
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      ),
      v.metadata({ examples: ['1990-08-14'] }),
    ),
    countryOfBirth: v.string(),
    cityOfBirth: v.string(),
    gender: v.picklist(['M', 'F', 'Male', 'Female']),
    maritalStatus: v.picklist(['S', 'M', 'W', 'D', 'C']),
    numDependents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    residenceAddress: ResidenceAddressSchema,
    mailingAddress: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    email: v.string(),
    identification: IdentificationSchema,
    employmentType: v.string(),
    employmentDetails: EmploymentDetailsSchema,
    employeeTitle: v.string(),
    taxResidencies: v.array(TaxResidencySchema),
    w9: FormW9Schema,
    w8Ben: FormW8BENSchema,
    crs: FormCRSSchema,
    prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema,
    id: v.string(),
    externalId: v.string(),
    userId: v.string(),
    sameMailAddress: v.boolean(),
    authorizedToSignOnBehalfOfOwner: v.boolean(),
    authorizedTrader: v.boolean(),
    usTaxResident: v.boolean(),
    translated: v.boolean(),
    primaryTrustee: v.boolean(),
    ownershipPercentage: v.number(),
    title: TitleSchema,
    relationship: v.picklist([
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
    ]),
  }),
)

export type IRAContingentBeneficiary = v.InferOutput<typeof IRAContingentBeneficiarySchema>

export const IRAContingentBeneficiaryEntitySchema = v.partial(
  v.object({
    name: v.string(),
    address: AddressSchema,
    id: v.string(),
    externalId: v.string(),
    ownershipPercentage: v.number(),
    title: TitleSchema,
    relationship: v.picklist([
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
    ]),
    executor: IndividualSchema,
    executionDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    articleOfWill: v.string(),
    entityType: v.picklist(['Trust', 'Estate', 'Charity']),
  }),
)

export type IRAContingentBeneficiaryEntity = v.InferOutput<
  typeof IRAContingentBeneficiaryEntitySchema
>

export const IRABeneficiariesTypeSchema = v.partial(
  v.object({
    primaryBeneficiaries: v.array(IRAPrimaryBeneficiarySchema),
    primaryBeneficiaryEntities: v.array(IRAPrimaryBeneficiaryEntitySchema),
    contingentBeneficiaries: v.array(IRAContingentBeneficiarySchema),
    contingentBeneficiaryEntities: v.array(IRAContingentBeneficiaryEntitySchema),
    spousePrimaryBeneficary: v.boolean(),
    successor: v.boolean(),
  }),
)

export type IRABeneficiariesType = v.InferOutput<typeof IRABeneficiariesTypeSchema>

export const PartialStockPositionSchema = v.partial(
  v.object({
    symbol: v.string(),
    numberOfShares: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    all: v.boolean(),
    position: v.picklist(['LONG', 'SHORT']),
    exchange: v.string(),
  }),
)

export type PartialStockPosition = v.InferOutput<typeof PartialStockPositionSchema>

export const PartialBondPositionSchema = v.partial(
  v.object({
    cusipNumber: v.string(),
    numberOfBonds: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    all: v.boolean(),
  }),
)

export type PartialBondPosition = v.InferOutput<typeof PartialBondPositionSchema>

export const PartialOptionPositionSchema = v.partial(
  v.object({
    symbol: v.string(),
    numberOfContracts: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    all: v.boolean(),
    position: v.picklist(['LONG', 'SHORT']),
    optionType: v.picklist(['CALL', 'PUT']),
    strikePrice: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    expirationDate: v.string(),
  }),
)

export type PartialOptionPosition = v.InferOutput<typeof PartialOptionPositionSchema>

export const PartialWarrantPositionSchema = v.partial(
  v.object({
    symbol: v.string(),
    numberOfShares: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    all: v.boolean(),
    position: v.picklist(['LONG', 'SHORT']),
    optionType: v.picklist(['CALL', 'PUT']),
    strikePrice: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    expirationDate: v.string(),
  }),
)

export type PartialWarrantPosition = v.InferOutput<typeof PartialWarrantPositionSchema>

export const PartialFundPositionSchema = v.partial(
  v.object({
    symbol: v.string(),
    numberOfShares: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    all: v.boolean(),
  }),
)

export type PartialFundPosition = v.InferOutput<typeof PartialFundPositionSchema>

export const PartialCashPositionSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    marginLoan: v.boolean(),
    fullCash: v.boolean(),
  }),
)

export type PartialCashPosition = v.InferOutput<typeof PartialCashPositionSchema>

export const ExtPositionsTransferTypeSchema = v.partial(
  v.object({
    partialStockPositions: v.array(PartialStockPositionSchema),
    partialBondPositions: v.array(PartialBondPositionSchema),
    partialOptionPositions: v.array(PartialOptionPositionSchema),
    partialWarrantPositions: v.array(PartialWarrantPositionSchema),
    partialFundPositions: v.array(PartialFundPositionSchema),
    partialCashPositions: v.array(PartialCashPositionSchema),
    type: v.picklist(['FULL', 'PARTIAL']),
    subType: v.picklist(['ACATS', 'ATON']),
    brokerId: v.string(),
    brokerName: v.string(),
    accountAtBroker: v.string(),
    srcIRAType: v.picklist([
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
    ]),
    marginLoan: v.boolean(),
    shortPos: v.boolean(),
    optionPos: v.boolean(),
    ibAccount: v.string(),
    thirdPartyType: v.string(),
    approximateAccountValue: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ssn: v.string(),
    ein: v.string(),
    signature: v.string(),
    authorizeToRemoveFund: v.boolean(),
  }),
)

export type ExtPositionsTransferType = v.InferOutput<typeof ExtPositionsTransferTypeSchema>

export const CheckDetailsSchema = v.partial(
  v.object({ checkNumber: v.string(), routingNumber: v.string(), accountNumber: v.string() }),
)

export type CheckDetails = v.InferOutput<typeof CheckDetailsSchema>

export const WireDetailsSchema = v.partial(
  v.object({
    bankName: v.string(),
    bankAccountNumber: v.string(),
    bankCode: v.string(),
    routingNumber: v.string(),
    instruction: v.string(),
    countryCode: v.string(),
    referenceNumber: v.string(),
  }),
)

export type WireDetails = v.InferOutput<typeof WireDetailsSchema>

export const IRADepositDetailsSchema = v.partial(
  v.object({
    depositType: v.picklist(['contribution', 'rollover']),
    taxYear: v.picklist(['current', 'prior']),
    fromIraType: v.picklist([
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
    ]),
  }),
)

export type IRADepositDetails = v.InferOutput<typeof IRADepositDetailsSchema>

export const DepositNotificationSchema = v.partial(
  v.object({
    checkDetails: CheckDetailsSchema,
    wireDetails: WireDetailsSchema,
    achDetails: ACHDetailsSchema,
    iraDepositDetails: IRADepositDetailsSchema,
    type: v.picklist(['CHECK', 'WIRE', 'ACH', 'SKIP_DEPOSIT']),
    amount: v.number(),
    currency: v.picklist([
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
    ]),
    ibAccount: v.string(),
  }),
)

export type DepositNotification = v.InferOutput<typeof DepositNotificationSchema>

export const LegalEntityIdentificationSchema = v.partial(
  v.object({
    placeOfBusinessAddress: AddressSchema,
    mailingAddress: AddressSchema,
    identification: v.string(),
    identificationCountry: v.string(),
    formationCountry: v.string(),
    formationType: v.picklist(['PUBLIC', 'PRIVATE', 'OTHER']),
    exchangeCode: v.string(),
    exchangeSymbol: v.string(),
    sameMailAddress: v.boolean(),
  }),
)

export type LegalEntityIdentification = v.InferOutput<typeof LegalEntityIdentificationSchema>

export const LegalEntitySchema = v.partial(
  v.object({
    name: v.string(),
    address: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    email: v.string(),
    legalEntityIdentification: LegalEntityIdentificationSchema,
    taxResidencies: v.array(TaxResidencySchema),
    id: v.string(),
    externalId: v.string(),
    usTaxResident: v.boolean(),
    translated: v.boolean(),
  }),
)

export type LegalEntity = v.InferOutput<typeof LegalEntitySchema>

export const CustodianTypeSchema = v.partial(
  v.object({
    individual: IndividualSchema,
    legalEntity: LegalEntitySchema,
    employee: IndividualSchema,
  }),
)

export type CustodianType = v.InferOutput<typeof CustodianTypeSchema>

export const RepDetailSchema = v.partial(
  v.object({
    repId: v.string(),
    percentage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type RepDetail = v.InferOutput<typeof RepDetailSchema>

export const AccountRepSchema = v.partial(
  v.object({ repDetails: v.array(RepDetailSchema), included: v.boolean() }),
)

export type AccountRep = v.InferOutput<typeof AccountRepSchema>

export const AccountSchema = v.partial(
  v.object({
    accountConfiguration: AccountConfigurationTypeSchema,
    investmentObjectives: v.array(
      v.picklist(['Trading', 'Growth', 'Speculation', 'Hedging', 'Preservation', 'Income']),
    ),
    brokerageServiceCodes: v.array(v.picklist(['IBClearing', 'IBExecution', 'IBPrime'])),
    capabilities: v.array(
      v.picklist([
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
    ),
    optionLevel: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tradingPermissions: v.array(TradingPermissionSchema),
    commissionConfigs: v.array(CommissionConfigSchema),
    allExchangeAccess: v.array(ExchangeAccessSchema),
    dvpInstructions: v.array(DVPInstructionSchema),
    tradingLimits: TradingLimitsSchema,
    advisorWrapFees: AdvisorWrapFeesTypeSchema,
    feesTemplateName: v.string(),
    clientCommissionSchedule: CommissionScheduleTypeSchema,
    clientInterestMarkupSchedules: v.array(InterestMarkupTypeSchema),
    decendent: IRADecedentSchema,
    iraBeneficiaries: IRABeneficiariesTypeSchema,
    extPositionsTransfers: v.array(ExtPositionsTransferTypeSchema),
    depositNotification: DepositNotificationSchema,
    custodian: CustodianTypeSchema,
    successorCustodian: CustodianTypeSchema,
    accountRep: AccountRepSchema,
    id: v.string(),
    externalId: v.string(),
    propertyProfile: v.string(),
    baseCurrency: v.picklist([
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
    ]),
    employeePlan: v.string(),
    multiCurrency: v.boolean(),
    migration: v.boolean(),
    sourceAccountId: v.string(),
    margin: v.string(),
    ira: v.boolean(),
    iraType: v.picklist([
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
    ]),
    iraOfficialTitle: v.string(),
    clientActiveTrading: v.boolean(),
    duplicate: v.boolean(),
    numberOfDuplicates: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stockYieldProgram: v.boolean(),
    alias: v.string(),
    accountType: v.picklist(['Investment', 'Trading', 'SMSF']),
    drip: v.boolean(),
    qiSubType: v.picklist(['ISA', 'JISA', 'SIPP']),
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountCloseSchema = v.partial(
  v.object({ accountId: v.string(), closeReason: v.string() }),
)

export type AccountClose = v.InferOutput<typeof AccountCloseSchema>

export const AccountConfigurationSchema = v.partial(
  v.object({ accountId: v.string(), type: v.string(), value: v.boolean() }),
)

export type AccountConfiguration = v.InferOutput<typeof AccountConfigurationSchema>

export const AccountDataSchema = v.partial(
  v.object({
    accountId: v.string(),
    masterAccountId: v.string(),
    mainAccount: v.string(),
    sourceAccountId: v.string(),
    primaryUser: v.string(),
    clearingStatus: v.string(),
    clearingStatusDescription: v.string(),
    stateCode: v.string(),
    optionLevel: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    baseCurrency: v.string(),
    dateBegun: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateApproved: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateOpened: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateFunded: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateClosed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateLinked: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateDelinked: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    accountTitle: v.string(),
    officialTitle: v.string(),
    accountAlias: v.string(),
    emailAddress: v.string(),
    margin: v.string(),
    applicantType: v.string(),
    subType: v.string(),
    stockYieldProgram: v.record(v.string(), v.string()),
    feeTemplate: v.record(v.string(), v.string()),
    capabilities: v.record(
      v.string(),
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    limitedOptionTrading: v.string(),
    investmentObjectives: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    dividendReinvestment: v.record(v.string(), v.boolean()),
    externalId: v.string(),
    mifidCategory: v.string(),
    mifirStatus: v.string(),
    equity: v.number(),
    household: v.string(),
    propertyProfile: v.string(),
    processType: v.string(),
    riskScore: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    class_action_program: v.string(),
    trustType: v.string(),
    orgType: v.string(),
    businessDescription: v.string(),
    usTaxPurposeType: v.string(),
    tradeIntentionType: v.string(),
    registeredAddress: v.record(v.string(), v.string()),
    mailing: v.record(v.string(), v.string()),
    countryOfCorporation: v.string(),
    lei: v.string(),
    taxIds: v.array(v.record(v.string(), v.string())),
    taxTreatyDetails: v.array(v.record(v.string(), v.string())),
    signatures: v.array(v.string()),
  }),
)

export type AccountData = v.InferOutput<typeof AccountDataSchema>

export const ErrorResponseSchema = v.partial(
  v.object({
    status: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    error: v.string(),
    message: v.string(),
  }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const AssociatedPersonSchema = v.partial(
  v.object({
    entityId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    externalCode: v.string(),
    firstName: v.string(),
    middleName: v.string(),
    middleInitial: v.string(),
    lastName: v.string(),
    suffix: v.string(),
    username: v.string(),
    passwordDate: v.string(),
    userStatus: v.string(),
    userStatusTrading: v.string(),
    lastLogin: v.string(),
    gender: v.string(),
    maritalStatus: v.string(),
    salutation: v.string(),
    ownershipPercentage: v.number(),
    email: v.string(),
    countryOfCitizenship: v.string(),
    countryOfBirth: v.string(),
    dateOfBirth: v.string(),
    motersMaidenName: v.string(),
    numberOfDependents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    securityDevice: v.string(),
    commercial: v.string(),
    countryOfLegalResidence: v.string(),
    stateOfLegalResidence: v.string(),
    mdSubscriberStatus: v.string(),
    phones: v.record(v.string(), v.string()),
    residence: v.record(v.string(), v.string()),
    mailing: v.record(v.string(), v.string()),
    associations: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    identityDocuments: v.array(v.record(v.string(), v.string())),
    employmentType: v.string(),
    employmentDetails: v.record(v.string(), v.object({})),
    subscribedServices: v.array(v.record(v.string(), v.object({}))),
    taxTreatyDetails: v.array(v.record(v.string(), v.string())),
  }),
)

export type AssociatedPerson = v.InferOutput<typeof AssociatedPersonSchema>

export const AssociatedEntitySchema = v.partial(
  v.object({
    entityId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    externalCode: v.string(),
    name: v.string(),
    email: v.string(),
    organizationCountry: v.string(),
    phones: v.record(v.string(), v.string()),
    residence: v.record(v.string(), v.string()),
    mailing: v.record(v.string(), v.string()),
    associations: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    identityDocuments: v.array(v.record(v.string(), v.string())),
    taxTreatyDetails: v.array(v.record(v.string(), v.string())),
    AssociatedPersons: v.array(AssociatedPersonSchema),
  }),
)

export type AssociatedEntity = v.InferOutput<typeof AssociatedEntitySchema>

export const IndividualIRABeneSchema = v.partial(
  v.object({
    firstName: v.string(),
    lastName: v.string(),
    dateOfBirth: v.string(),
    type: v.string(),
    identification: v.record(v.string(), v.string()),
    location: v.record(v.string(), v.string()),
    relationship: v.string(),
    ownership: v.number(),
    perStripes: v.string(),
  }),
)

export type IndividualIRABene = v.InferOutput<typeof IndividualIRABeneSchema>

export const EntityIRABeneSchema = v.partial(
  v.object({
    name: v.string(),
    entityType: v.string(),
    type: v.string(),
    location: v.record(v.string(), v.string()),
    articleOfWill: v.string(),
  }),
)

export type EntityIRABene = v.InferOutput<typeof EntityIRABeneSchema>

export const RestrictionInfoSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    byIB: v.boolean(),
    name: v.string(),
  }),
)

export type RestrictionInfo = v.InferOutput<typeof RestrictionInfoSchema>

export const AccountDetailsResponseSchema = v.partial(
  v.object({
    error: ErrorResponseSchema,
    hasError: v.boolean(),
    errorDescription: v.string(),
    account: AccountDataSchema,
    associatedPersons: v.array(AssociatedPersonSchema),
    associatedEntities: v.array(AssociatedEntitySchema),
    withHoldingStatement: v.record(v.string(), v.string()),
    marketData: v.array(v.record(v.string(), v.string())),
    financialInformation: v.record(v.string(), v.object({})),
    sourcesOfWealth: v.array(v.record(v.string(), v.object({}))),
    tradeBundles: v.array(v.string()),
    individualIRABeneficiaries: v.array(IndividualIRABeneSchema),
    entityIRABeneficiaries: v.array(EntityIRABeneSchema),
    decedents: v.array(v.record(v.string(), v.string())),
    restrictions: v.pipe(
      v.array(RestrictionInfoSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type AccountDetailsResponse = v.InferOutput<typeof AccountDetailsResponseSchema>

export const UpdateExternalIdSchema = v.partial(
  v.object({ accountId: v.string(), newExternalId: v.string() }),
)

export type UpdateExternalId = v.InferOutput<typeof UpdateExternalIdSchema>

export const UpdatePropertyProfileSchema = v.partial(
  v.object({ accountId: v.string(), propertyProfile: v.string() }),
)

export type UpdatePropertyProfile = v.InferOutput<typeof UpdatePropertyProfileSchema>

export const UpdateAccountAliasSchema = v.partial(
  v.object({ accountId: v.string(), accountAlias: v.string() }),
)

export type UpdateAccountAlias = v.InferOutput<typeof UpdateAccountAliasSchema>

export const ChangeBaseCurrencySchema = v.partial(
  v.object({ accountId: v.string(), newBaseCurrency: v.string() }),
)

export type ChangeBaseCurrency = v.InferOutput<typeof ChangeBaseCurrencySchema>

export const UserDetailsSchema = v.partial(
  v.object({
    name: IndividualNameSchema,
    nativeName: IndividualNameSchema,
    birthName: IndividualNameSchema,
    motherMaidenName: IndividualNameSchema,
    dateOfBirth: v.pipe(
      v.string(),
      v.description(
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      ),
      v.metadata({ examples: ['1990-08-14'] }),
    ),
    countryOfBirth: v.string(),
    cityOfBirth: v.string(),
    gender: v.picklist(['M', 'F', 'Male', 'Female']),
    maritalStatus: v.picklist(['S', 'M', 'W', 'D', 'C']),
    numDependents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    residenceAddress: ResidenceAddressSchema,
    mailingAddress: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    email: v.string(),
    identification: IdentificationSchema,
    employmentType: v.string(),
    employmentDetails: EmploymentDetailsSchema,
    employeeTitle: v.string(),
    taxResidencies: v.array(TaxResidencySchema),
    w9: FormW9Schema,
    w8Ben: FormW8BENSchema,
    crs: FormCRSSchema,
    prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema,
    id: v.string(),
    externalId: v.string(),
    userId: v.string(),
    sameMailAddress: v.boolean(),
    authorizedToSignOnBehalfOfOwner: v.boolean(),
    authorizedTrader: v.boolean(),
    usTaxResident: v.boolean(),
    translated: v.boolean(),
    primaryTrustee: v.boolean(),
    ownershipPercentage: v.number(),
    title: v.array(TitleSchema),
    authorizedPerson: v.boolean(),
    referenceUsername: v.string(),
  }),
)

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const AddNewUserSchema = v.partial(
  v.object({
    accountId: v.string(),
    prefix: v.string(),
    userDetails: UserDetailsSchema,
    userName: v.string(),
    inputLanguage: v.picklist([
      'en',
      'zh-Hans',
      'ja',
      'ru',
      'fr',
      'pt',
      'es',
      'it',
      'ar-AE',
      'de',
      'he-IL',
      'hu',
    ]),
    translation: v.boolean(),
  }),
)

export type AddNewUser = v.InferOutput<typeof AddNewUserSchema>

export const AddLEVFXCapabilitySchema = v.partial(v.object({ accountId: v.string() }))

export type AddLEVFXCapability = v.InferOutput<typeof AddLEVFXCapabilitySchema>

export const AddMiFIRDataSchema = v.partial(
  v.object({
    accountId: v.string(),
    title: v.string(),
    identifications: v.array(IdentificationSchema),
  }),
)

export type AddMiFIRData = v.InferOutput<typeof AddMiFIRDataSchema>

export const AttachedFileTypeSchema = v.pipe(
  v.object({
    fileName: v.pipe(
      v.string(),
      v.description(
        'File name of the PDF document submitted to IBKR. fileName included within the documents request must match the fileName of the PDF file that is included within the signed request. <br> &bull;    Acceptable Formats: .jpeg, .jpg, .pdf, .png <br> &bull;    Max size: 10 MB',
      ),
      v.metadata({ examples: ['Form5001.pdf'] }),
    ),
    fileLength: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Length of the PDF form'),
      v.metadata({ examples: [432177] }),
    ),
    sha1Checksum: v.pipe(
      v.string(),
      v.description(
        "SHA-1 is crypto algorithm that is used to verify that a file has been unaltered. This is done by producing a checksum before the file has been transmitted, and then once it reaches it's destination. ",
      ),
      v.metadata({ examples: ['03D899BA757F617C907A1F021D7046AC1DAC8707'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        fileName: 'Form5001.pdf',
        fileLength: 432177,
        sha1Checksum: '03D899BA757F617C907A1F021D7046AC1DAC8707',
      },
    ],
  }),
)

export type AttachedFileType = v.InferOutput<typeof AttachedFileTypeSchema>

export const FilePayloadSchema = v.object({
  mimeType: v.pipe(
    v.string(),
    v.description('Format of the file.'),
    v.metadata({ examples: ['application/pdf'] }),
  ),
  data: v.pipe(
    v.string(),
    v.description('Includes document encoded in base64.'),
    v.metadata({ examples: ["pm.collectionVariables.get('form5001')"] }),
  ),
})

export type FilePayload = v.InferOutput<typeof FilePayloadSchema>

export const DocumentSchema = v.object({
  signedBy: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description(
            'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
          ),
          v.metadata({ examples: ['Jane L Doe'] }),
        ),
      ),
      v.description(
        'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
      ),
      v.metadata({ examples: ['Jane L Doe'] }),
    ),
  ),
  attachedFile: AttachedFileTypeSchema,
  formNumber: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Form number of the pendingTask OR Document submitted.'),
  ),
  validAddress: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If Driver License is provided as proofOfIdentityType AND validAddress=true, single document can be used to satisfy Proof of Identity and Proof of Address.',
      ),
    ),
  ),
  execLoginTimestamp: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Login timestamp for the session (when the client logged in and acknowledged the agreement).',
    ),
    v.metadata({ examples: [-1186971863] }),
  ),
  execTimestamp: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Timestamp of the execution of the agreement by the customer (i.e. the time that the client signed the agreement).',
    ),
    v.metadata({ examples: [-1186971863] }),
  ),
  documentType: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Acceptable documents will vary based on the formNumber.'),
      v.metadata({ examples: ['Brokerage Statement'] }),
    ),
  ),
  signature: v.optional(v.string()),
  externalAccountId: v.optional(v.string()),
  externalIndividualId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Identifier at the external entity for the individual executing the agreement. Must be an individual listed on the application. Ignored for INDIVIDUAL applications as the agreements must be executed by the Account Holder. Required for JOINT accounts created via ECA for POI and POA submission. For the JOINT holder created via ECA, external id of the account holder needs to be provided for which POI/POA is being submitted.',
      ),
      v.metadata({ examples: ['Test_22'] }),
    ),
  ),
  proofOfIdentityType: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Description of document submitted to satisfy Proof of Identity.'),
      v.metadata({ examples: ['Driver License'] }),
    ),
  ),
  expirationDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Expiration date of the ID Document.'),
    ),
  ),
  proofOfAddressType: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Description of document submitted to satisfy Proof of Address.'),
      v.metadata({ examples: ['Bank Statement'] }),
    ),
  ),
  payload: v.optional(FilePayloadSchema),
})

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentSubmissionSchema = v.partial(
  v.object({
    documents: v.array(DocumentSchema),
    accountId: v.string(),
    inputLanguage: v.picklist([
      'en',
      'zh-Hans',
      'ja',
      'ru',
      'fr',
      'pt',
      'es',
      'it',
      'ar-AE',
      'de',
      'he-IL',
      'hu',
    ]),
    translation: v.boolean(),
  }),
)

export type DocumentSubmission = v.InferOutput<typeof DocumentSubmissionSchema>

export const AddTradingPermissionsSchema = v.partial(
  v.object({
    tradingPermissions: v.array(TradingPermissionSchema),
    documentSubmission: DocumentSubmissionSchema,
    accountId: v.string(),
    optionLevel: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AddTradingPermissions = v.InferOutput<typeof AddTradingPermissionsSchema>

export const RemoveTradingPermissionsSchema = v.partial(
  v.object({ tradingPermissions: v.array(TradingPermissionSchema), accountId: v.string() }),
)

export type RemoveTradingPermissions = v.InferOutput<typeof RemoveTradingPermissionsSchema>

export const ChangeMarginTypeSchema = v.partial(
  v.object({
    documentSubmission: DocumentSubmissionSchema,
    accountId: v.string(),
    operation: v.string(),
    newMargin: v.string(),
  }),
)

export type ChangeMarginType = v.InferOutput<typeof ChangeMarginTypeSchema>

export const AddCLPCapabilitySchema = v.partial(
  v.object({ accountId: v.string(), documents: v.array(DocumentSchema) }),
)

export type AddCLPCapability = v.InferOutput<typeof AddCLPCapabilitySchema>

export const AssetExperienceSchema = v.partial(
  v.object({
    assetClass: v.picklist([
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
    ]),
    yearsTrading: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tradesPerYear: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    knowledgeLevel: v.picklist(['Extensive', 'Good', 'Limited', 'None']),
  }),
)

export type AssetExperience = v.InferOutput<typeof AssetExperienceSchema>

export const SourceOfIncomeTypeSchema = v.partial(
  v.object({
    sourceType: v.picklist([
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
    ]),
    percentage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    description: v.string(),
  }),
)

export type SourceOfIncomeType = v.InferOutput<typeof SourceOfIncomeTypeSchema>

export const SourceOfWealthTypeSchema = v.partial(
  v.object({
    sourceType: v.picklist([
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
    ]),
    percentage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    usedForFunds: v.boolean(),
    description: v.string(),
  }),
)

export type SourceOfWealthType = v.InferOutput<typeof SourceOfWealthTypeSchema>

export const SOIQuestionnaireSchema = v.partial(v.object({ details: v.string() }))

export type SOIQuestionnaire = v.InferOutput<typeof SOIQuestionnaireSchema>

export const QuestionnaireTypeSchema = v.partial(
  v.object({
    formNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    detail: v.string(),
  }),
)

export type QuestionnaireType = v.InferOutput<typeof QuestionnaireTypeSchema>

export const FinancialInformationSchema = v.partial(
  v.object({
    investmentExperience: v.array(AssetExperienceSchema),
    investmentObjectives: v.array(
      v.picklist(['Trading', 'Growth', 'Speculation', 'Hedging', 'Preservation', 'Income']),
    ),
    additionalSourcesOfIncome: v.array(SourceOfIncomeTypeSchema),
    sourcesOfWealth: v.array(SourceOfWealthTypeSchema),
    soiQuestionnaire: SOIQuestionnaireSchema,
    questionnaires: v.array(QuestionnaireTypeSchema),
    netWorth: v.number(),
    liquidNetWorth: v.number(),
    annualNetIncome: v.number(),
    totalAssets: v.number(),
    sourceOfFunds: v.string(),
    translated: v.boolean(),
  }),
)

export type FinancialInformation = v.InferOutput<typeof FinancialInformationSchema>

export const ChangeFinancialInformationSchema = v.partial(
  v.object({
    accountId: v.string(),
    referenceUserName: v.string(),
    newFinancialInformation: FinancialInformationSchema,
  }),
)

export type ChangeFinancialInformation = v.InferOutput<typeof ChangeFinancialInformationSchema>

export const ResetAbandonedAccountSchema = v.partial(v.object({ accountId: v.string() }))

export type ResetAbandonedAccount = v.InferOutput<typeof ResetAbandonedAccountSchema>

export const UpdateEmailSchema = v.partial(
  v.object({
    email: v.string(),
    token: v.string(),
    access: v.boolean(),
    externalId: v.string(),
    entityId: v.string(),
  }),
)

export type UpdateEmail = v.InferOutput<typeof UpdateEmailSchema>

export const UpdatePasswordSchema = v.partial(
  v.object({ encryptedPassword: v.string(), encryptedKeyName: v.string(), token: v.string() }),
)

export type UpdatePassword = v.InferOutput<typeof UpdatePasswordSchema>

export const UpdateCredentialsSchema = v.partial(
  v.object({
    updateEmail: UpdateEmailSchema,
    updatePassword: UpdatePasswordSchema,
    accountId: v.string(),
    referenceUserName: v.string(),
  }),
)

export type UpdateCredentials = v.InferOutput<typeof UpdateCredentialsSchema>

export const RepresentativeDetailSchema = v.partial(
  v.object({
    representativeId: v.string(),
    percentage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type RepresentativeDetail = v.InferOutput<typeof RepresentativeDetailSchema>

export const UpdateAccountRepresentativesSchema = v.partial(
  v.object({ representativeDetails: v.array(RepresentativeDetailSchema), accountId: v.string() }),
)

export type UpdateAccountRepresentatives = v.InferOutput<typeof UpdateAccountRepresentativesSchema>

export const CompleteLoginMessageSchema = v.partial(
  v.object({
    loginMessageIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    accountId: v.string(),
  }),
)

export type CompleteLoginMessage = v.InferOutput<typeof CompleteLoginMessageSchema>

export const ReopenAccountSchema = v.partial(v.object({ accountId: v.string() }))

export type ReopenAccount = v.InferOutput<typeof ReopenAccountSchema>

export const EnrollInSYEPSchema = v.partial(
  v.object({ accountId: v.string(), documents: v.array(DocumentSchema) }),
)

export type EnrollInSYEP = v.InferOutput<typeof EnrollInSYEPSchema>

export const LeaveSYEPSchema = v.partial(v.object({ accountId: v.string() }))

export type LeaveSYEP = v.InferOutput<typeof LeaveSYEPSchema>

export const EnrollInDRIPSchema = v.partial(v.object({ accountId: v.string() }))

export type EnrollInDRIP = v.InferOutput<typeof EnrollInDRIPSchema>

export const LeaveDRIPSchema = v.partial(v.object({ accountId: v.string() }))

export type LeaveDRIP = v.InferOutput<typeof LeaveDRIPSchema>

export const TaxPayerDetailsSchema = v.partial(
  v.object({ w8Ben: FormW8BENSchema, userName: v.string() }),
)

export type TaxPayerDetails = v.InferOutput<typeof TaxPayerDetailsSchema>

export const UpdateW8BENSchema = v.pipe(
  v.partial(
    v.object({
      taxPayerDetails: TaxPayerDetailsSchema,
      documents: v.array(DocumentSchema),
      inputLanguage: v.picklist([
        'en',
        'zh-Hans',
        'ja',
        'ru',
        'fr',
        'pt',
        'es',
        'it',
        'ar-AE',
        'de',
        'he-IL',
        'hu',
      ]),
      translation: v.boolean(),
      accountId: v.string(),
    }),
  ),
  v.description('Use UpdateTaxForm instead.'),
  v.metadata({ deprecated: true }),
)

export type UpdateW8BEN = v.InferOutput<typeof UpdateW8BENSchema>

export const EnableAccountInBrokerageSchema = v.pipe(
  v.partial(v.object({ accountId: v.string() })),
  v.metadata({ deprecated: true }),
)

export type EnableAccountInBrokerage = v.InferOutput<typeof EnableAccountInBrokerageSchema>

export const DisableAccountInBrokerageSchema = v.pipe(
  v.partial(v.object({ accountId: v.string() })),
  v.metadata({ deprecated: true }),
)

export type DisableAccountInBrokerage = v.InferOutput<typeof DisableAccountInBrokerageSchema>

export const LinkDuplicateAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.string(),
      externalAccountId: v.string(),
      clientActiveTrading: v.boolean(),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type LinkDuplicateAccount = v.InferOutput<typeof LinkDuplicateAccountSchema>

export const DuplicateAccountSchema = v.partial(
  v.object({
    accountId: v.string(),
    numberOfDuplicates: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DuplicateAccount = v.InferOutput<typeof DuplicateAccountSchema>

export const ProcessDocumentsSchema = v.partial(
  v.object({
    documents: v.array(DocumentSchema),
    inputLanguage: v.picklist([
      'en',
      'zh-Hans',
      'ja',
      'ru',
      'fr',
      'pt',
      'es',
      'it',
      'ar-AE',
      'de',
      'he-IL',
      'hu',
    ]),
    translation: v.boolean(),
  }),
)

export type ProcessDocuments = v.InferOutput<typeof ProcessDocumentsSchema>

export const UpdateBCANSchema = v.partial(
  v.object({ accountId: v.string(), bcan: v.string(), ceNumber: v.string() }),
)

export type UpdateBCAN = v.InferOutput<typeof UpdateBCANSchema>

export const ProhibitedCountryQuestionnaireSchema = v.partial(
  v.object({
    prohibitedQuestionnaireDetails: v.array(ProhibitedQuestionnaireDetailSchema),
    accountId: v.string(),
    externalId: v.string(),
    entityId: v.string(),
  }),
)

export type ProhibitedCountryQuestionnaire = v.InferOutput<
  typeof ProhibitedCountryQuestionnaireSchema
>

export const UpdateWithholdingStatementSchema = v.partial(
  v.object({
    accountId: v.string(),
    fatcaCompliantType: v.picklist([
      'FATCA_COMPLIANT',
      'NON_CONSENTING_US_ACCOUNT',
      'NON_COOPERATIVE_ACCOUNT',
    ]),
    usIncomeTax: v.boolean(),
    treatyCountry: v.string(),
    certW8Imy: v.boolean(),
    effectiveDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
)

export type UpdateWithholdingStatement = v.InferOutput<typeof UpdateWithholdingStatementSchema>

export const QualifiedPurchaserDetailsSchema = v.partial(
  v.object({
    code: v.picklist(['InvestmentCompanyAct', 'DiscretionaryBasis']),
    status: v.boolean(),
  }),
)

export type QualifiedPurchaserDetails = v.InferOutput<typeof QualifiedPurchaserDetailsSchema>

export const QualifiedPurchaserSchema = v.partial(
  v.object({
    qualifiedPurchaserDetails: v.array(QualifiedPurchaserDetailsSchema),
    status: v.boolean(),
  }),
)

export type QualifiedPurchaser = v.InferOutput<typeof QualifiedPurchaserSchema>

export const EligibleContractParticipantDetailsSchema = v.partial(
  v.object({ code: v.picklist(['DiscretionaryBasis', 'HighRisk']), status: v.boolean() }),
)

export type EligibleContractParticipantDetails = v.InferOutput<
  typeof EligibleContractParticipantDetailsSchema
>

export const EligibleContractParticipantSchema = v.partial(
  v.object({
    eligibleContractParticipantDetails: v.array(EligibleContractParticipantDetailsSchema),
    status: v.boolean(),
  }),
)

export type EligibleContractParticipant = v.InferOutput<typeof EligibleContractParticipantSchema>

export const AccreditedInvestorSchema = v.partial(
  v.object({
    qualifiedPurchaser: QualifiedPurchaserSchema,
    eligibleContractParticipant: EligibleContractParticipantSchema,
    signedBy: v.array(v.string()),
    accountId: v.string(),
    status: v.boolean(),
    signature: v.string(),
  }),
)

export type AccreditedInvestor = v.InferOutput<typeof AccreditedInvestorSchema>

export const AssociatedIndividualSchema = v.partial(
  v.object({
    name: IndividualNameSchema,
    nativeName: IndividualNameSchema,
    birthName: IndividualNameSchema,
    motherMaidenName: IndividualNameSchema,
    dateOfBirth: v.pipe(
      v.string(),
      v.description(
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      ),
      v.metadata({ examples: ['1990-08-14'] }),
    ),
    countryOfBirth: v.string(),
    cityOfBirth: v.string(),
    gender: v.picklist(['M', 'F', 'Male', 'Female']),
    maritalStatus: v.picklist(['S', 'M', 'W', 'D', 'C']),
    numDependents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    residenceAddress: ResidenceAddressSchema,
    mailingAddress: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    email: v.string(),
    identification: IdentificationSchema,
    employmentType: v.string(),
    employmentDetails: EmploymentDetailsSchema,
    employeeTitle: v.string(),
    taxResidencies: v.array(TaxResidencySchema),
    w9: FormW9Schema,
    w8Ben: FormW8BENSchema,
    crs: FormCRSSchema,
    prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema,
    id: v.string(),
    externalId: v.string(),
    userId: v.string(),
    sameMailAddress: v.boolean(),
    authorizedToSignOnBehalfOfOwner: v.boolean(),
    authorizedTrader: v.boolean(),
    usTaxResident: v.boolean(),
    translated: v.boolean(),
    primaryTrustee: v.boolean(),
    ownerType: v.picklist(['INDIVIDUAL', 'LEGAL_ENTITY', 'TRUST']),
    ownershipPercentage: v.number(),
    titles: v.array(TitleSchema),
    authorizedPerson: v.boolean(),
    referenceUsername: v.string(),
  }),
)

export type AssociatedIndividual = v.InferOutput<typeof AssociatedIndividualSchema>

export const ChangeAccountHolderDetailSchema = v.partial(
  v.object({
    newAccountHolderDetails: v.array(AssociatedIndividualSchema),
    documents: DocumentSubmissionSchema,
    accountId: v.string(),
    referenceUserName: v.string(),
    inputLanguage: v.picklist([
      'en',
      'zh-Hans',
      'ja',
      'ru',
      'fr',
      'pt',
      'es',
      'it',
      'ar-AE',
      'de',
      'he-IL',
      'hu',
    ]),
    translation: v.boolean(),
  }),
)

export type ChangeAccountHolderDetail = v.InferOutput<typeof ChangeAccountHolderDetailSchema>

export const UpdateUserAccessRightsSchema = v.partial(
  v.object({ subAccounts: v.array(v.string()), repId: v.string(), action: v.string() }),
)

export type UpdateUserAccessRights = v.InferOutput<typeof UpdateUserAccessRightsSchema>

export const AddRelationshipSchema = v.partial(
  v.object({
    name: v.picklist([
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
    ]),
    ownershipPercentage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AddRelationship = v.InferOutput<typeof AddRelationshipSchema>

export const OrganizationIdentificationSchema = v.partial(
  v.object({
    placeOfBusinessAddress: AddressSchema,
    mailingAddress: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    name: v.string(),
    businessDescription: v.string(),
    websiteAddress: v.string(),
    identification: v.string(),
    identificationCountry: v.string(),
    formationCountry: v.string(),
    formationState: v.string(),
    sameMailAddress: v.boolean(),
    translated: v.boolean(),
  }),
)

export type OrganizationIdentification = v.InferOutput<typeof OrganizationIdentificationSchema>

export const RegulatoryDetailSchema = v.partial(
  v.object({
    code: v.picklist([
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
    ]),
    status: v.boolean(),
    details: v.string(),
    detail: v.string(),
    externalIndividualId: v.string(),
  }),
)

export type RegulatoryDetail = v.InferOutput<typeof RegulatoryDetailSchema>

export const SelfRegulatedMembershipTypeSchema = v.partial(
  v.object({ exchanges: v.string(), organizations: v.string() }),
)

export type SelfRegulatedMembershipType = v.InferOutput<typeof SelfRegulatedMembershipTypeSchema>

export const AffiliationDetailsTypeSchema = v.partial(
  v.object({
    affiliationRelationship: v.picklist(['Self', 'Spouse', 'Parent', 'Child', 'Other']),
    personName: v.string(),
    companyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    company: v.string(),
    companyMailingAddress: AddressSchema,
    companyPhone: v.string(),
    companyEmailAddress: v.string(),
    duplicateStmtRequired: v.boolean(),
  }),
)

export type AffiliationDetailsType = v.InferOutput<typeof AffiliationDetailsTypeSchema>

export const PublicCompanyInfoTypeSchema = v.partial(
  v.object({ exchangeTradedOn: v.string(), quotedSymbol: v.string() }),
)

export type PublicCompanyInfoType = v.InferOutput<typeof PublicCompanyInfoTypeSchema>

export const ORGRegulatorTypeSchema = v.partial(
  v.object({
    regulatorName: v.string(),
    regulatorCountry: v.string(),
    regulatedInCapacity: v.string(),
    regulatorId: v.string(),
  }),
)

export type ORGRegulatorType = v.InferOutput<typeof ORGRegulatorTypeSchema>

export const ORGRegulatoryInfoTypeSchema = v.partial(
  v.object({
    publicCompanyInfo: PublicCompanyInfoTypeSchema,
    orgRegulators: v.array(ORGRegulatorTypeSchema),
    regulated: v.boolean(),
    public: v.boolean(),
  }),
)

export type ORGRegulatoryInfoType = v.InferOutput<typeof ORGRegulatoryInfoTypeSchema>

export const PoliticalMilitaryDiplomaticDetailsTypeSchema = v.partial(
  v.object({
    personName: v.string(),
    title: v.string(),
    organization: v.string(),
    country: v.string(),
  }),
)

export type PoliticalMilitaryDiplomaticDetailsType = v.InferOutput<
  typeof PoliticalMilitaryDiplomaticDetailsTypeSchema
>

export const RegulatoryInformationSchema = v.partial(
  v.object({
    regulatoryDetails: v.array(RegulatoryDetailSchema),
    regulatoryDetail: v.array(RegulatoryDetailSchema),
    selfRegulatedMembership: SelfRegulatedMembershipTypeSchema,
    affiliationDetails: AffiliationDetailsTypeSchema,
    financialOrgTypes: v.array(v.string()),
    orgRegulatoryInfo: ORGRegulatoryInfoTypeSchema,
    ausExposureDetails: AUSExposureDetailsTypeSchema,
    controllerExchangeCode: v.string(),
    politicalMilitaryDiplomaticDetails: PoliticalMilitaryDiplomaticDetailsTypeSchema,
    translated: v.boolean(),
  }),
)

export type RegulatoryInformation = v.InferOutput<typeof RegulatoryInformationSchema>

export const AssociatedEntitiesSchema = v.partial(
  v.object({
    associatedIndividuals: v.array(AssociatedIndividualSchema),
    associatedEntities: v.array(AssociatedEntitySchema),
  }),
)

export type AssociatedEntities = v.InferOutput<typeof AssociatedEntitiesSchema>

export const OrganizationSchema = v.partial(
  v.object({
    identification: OrganizationIdentificationSchema,
    regulatoryInformation: RegulatoryInformationSchema,
    associatedEntities: AssociatedEntitiesSchema,
  }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const AddEntitySchema = v.partial(
  v.object({
    addRelationships: v.array(AddRelationshipSchema),
    individual: IndividualSchema,
    legalEntity: LegalEntitySchema,
    organization: OrganizationSchema,
    documents: v.array(DocumentSchema),
  }),
)

export type AddEntity = v.InferOutput<typeof AddEntitySchema>

export const DeleteRelationshipSchema = v.partial(
  v.object({
    name: v.picklist([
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
    ]),
  }),
)

export type DeleteRelationship = v.InferOutput<typeof DeleteRelationshipSchema>

export const TrustIdentificationSchema = v.partial(
  v.object({
    address: AddressSchema,
    mailingAddress: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    name: v.string(),
    description: v.string(),
    typeOfTrust: v.picklist([
      'IRREVOC',
      'SMSF',
      'REVOCABLE',
      'TESTAMENTARY',
      'RETIREMENT',
      'ERISA',
      'OTHER',
    ]),
    purposeOfTrust: v.string(),
    dateFormed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    formationCountry: v.string(),
    formationState: v.string(),
    registrationNumber: v.string(),
    registrationType: v.picklist(['SSN', 'EIN', 'NonUS_NationalId']),
    registrationCountry: v.string(),
    sameMailAddress: v.boolean(),
    translated: v.boolean(),
  }),
)

export type TrustIdentification = v.InferOutput<typeof TrustIdentificationSchema>

export const TrustSchema = v.partial(
  v.object({
    identification: TrustIdentificationSchema,
    regulatoryInformation: RegulatoryInformationSchema,
  }),
)

export type Trust = v.InferOutput<typeof TrustSchema>

export const UpdateEntitySchema = v.partial(
  v.object({
    addRelationships: v.array(AddRelationshipSchema),
    deleteRelationships: v.array(DeleteRelationshipSchema),
    individual: IndividualSchema,
    legalEntity: LegalEntitySchema,
    trust: TrustSchema,
    organization: OrganizationSchema,
    documents: v.array(DocumentSchema),
    ibEntityId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    externalId: v.string(),
  }),
)

export type UpdateEntity = v.InferOutput<typeof UpdateEntitySchema>

export const DeleteEntitySchema = v.partial(
  v.object({
    ibEntityId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    externalId: v.string(),
  }),
)

export type DeleteEntity = v.InferOutput<typeof DeleteEntitySchema>

export const InformationChangeSchema = v.partial(
  v.object({
    addEntities: v.array(AddEntitySchema),
    updateEntities: v.array(UpdateEntitySchema),
    deleteEntities: v.array(DeleteEntitySchema),
    ibAccountId: v.string(),
  }),
)

export type InformationChange = v.InferOutput<typeof InformationChangeSchema>

export const PrimaryContributorTypeSchema = v.partial(
  v.object({
    firstName: v.string(),
    middleInitial: v.string(),
    lastName: v.string(),
    suffix: v.picklist(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V']),
    employer: v.string(),
    occupation: v.string(),
    address: AddressSchema,
    sourceOfFunds: v.string(),
  }),
)

export type PrimaryContributorType = v.InferOutput<typeof PrimaryContributorTypeSchema>

export const AdministratorTypeSchema = v.partial(
  v.object({
    firstName: v.string(),
    middleInitial: v.string(),
    lastName: v.string(),
    suffix: v.picklist(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V']),
    address: AddressSchema,
  }),
)

export type AdministratorType = v.InferOutput<typeof AdministratorTypeSchema>

export const AdministratorContactPersonTypeSchema = v.partial(
  v.object({
    firstName: v.string(),
    middleInitial: v.string(),
    lastName: v.string(),
    suffix: v.picklist(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V']),
    phoneNumber: v.string(),
  }),
)

export type AdministratorContactPersonType = v.InferOutput<
  typeof AdministratorContactPersonTypeSchema
>

export const AccountSupportTypeSchema = v.partial(
  v.object({
    businessDescription: v.string(),
    primaryContributor: PrimaryContributorTypeSchema,
    administrator: AdministratorTypeSchema,
    administratorContactPerson: AdministratorContactPersonTypeSchema,
    ownersResideUS: v.boolean(),
    solicitOwnersResideUS: v.boolean(),
    acceptOwnersResideUS: v.boolean(),
    type: v.picklist([
      'FINANCIALINSTITUTION',
      'PROPRIETARYTRADING',
      'FAMILYINVVEHICLE',
      'OPERATINGBUSINESS',
      'BROKERDEALER',
      'LICENSEDADVISOR',
    ]),
  }),
)

export type AccountSupportType = v.InferOutput<typeof AccountSupportTypeSchema>

export const AccreditedInvestorInformationSchema = v.partial(
  v.object({ q1: v.boolean(), q2: v.boolean(), q3: v.boolean(), q4: v.boolean(), q5: v.boolean() }),
)

export type AccreditedInvestorInformation = v.InferOutput<
  typeof AccreditedInvestorInformationSchema
>

export const ManagingOwnerSchema = v.partial(
  v.object({ externalId: v.string(), is25PercentOwner: v.boolean() }),
)

export type ManagingOwner = v.InferOutput<typeof ManagingOwnerSchema>

export const RegulatedMembershipSchema = v.partial(
  v.object({ organizationCode: v.string(), membershipId: v.string() }),
)

export type RegulatedMembership = v.InferOutput<typeof RegulatedMembershipSchema>

export const FormW8BENESchema = v.partial(
  v.object({
    substantialUsOwnerExternalIds: v.array(v.string()),
    name: v.string(),
    countryOfOrganization: v.string(),
    disregardedEntityName: v.string(),
    entityType: v.picklist([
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
    ]),
    fatcaStatus: v.picklist([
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
    ]),
    usTin: v.string(),
    giin: v.string(),
    foreignTin: v.string(),
    tinOrExplanationRequired: v.boolean(),
    explanation: v.picklist(['US_TIN', 'TIN_NOT_DISCLOSED', 'TIN_NOT_REQUIRED', 'TIN_NOT_ISSUED']),
    referenceNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    submitDate: v.string(),
    box11Status: v.picklist([
      'LIMITED_BRANCH',
      'US_BRANCH',
      'PARTICIPATING_FFI',
      'REPORTING_MODEL_1_FFI',
      'REPORTING_MODEL_2_FFI',
    ]),
    part314A: v.boolean(),
    part314ACountry: v.string(),
    part314B: v.picklist([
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
    ]),
    part314C: v.boolean(),
    part416: v.string(),
    part417I: v.boolean(),
    part417Ii: v.boolean(),
    part518: v.boolean(),
    part619: v.boolean(),
    part720: v.string(),
    part721: v.boolean(),
    part822: v.boolean(),
    part923: v.boolean(),
    part1024A: v.boolean(),
    part1024B: v.boolean(),
    part1024C: v.boolean(),
    part1024D: v.boolean(),
    part1125A: v.boolean(),
    part1125B: v.boolean(),
    part1125C: v.boolean(),
    part1226: v.boolean(),
    part1226Desc1: v.string(),
    part1226Desc2: v.string(),
    part1226Desc3: v.picklist([
      'CollectiveInvestmentVehicle',
      'ExemptBeneficialOwner-RetirementPlan',
      'FinancialInstitutionwithlocalClientBase',
      'InvestmentAdvisorsandManagers',
      'LocalBank',
      'SponsoredCloselyHeldInvestmentVehicle',
      'SponsoredInvestmentEntity',
      'TrusteeDocumentedTrust',
    ]),
    part1226Desc4: v.string(),
    part1327: v.boolean(),
    part1428A: v.boolean(),
    part1428B: v.boolean(),
    part1529A: v.boolean(),
    part1529B: v.boolean(),
    part1529C: v.boolean(),
    part1529D: v.boolean(),
    part1529E: v.boolean(),
    part1529F: v.boolean(),
    part1630: v.boolean(),
    part1731: v.boolean(),
    part1832: v.boolean(),
    part1933: v.boolean(),
    part2034: v.boolean(),
    part2135: v.boolean(),
    part2135Date: v.string(),
    part2236: v.boolean(),
    part2337A: v.boolean(),
    part2337ADesc: v.string(),
    part2337B: v.boolean(),
    part2337BDesc1: v.string(),
    part2337BDesc2: v.string(),
    part2438: v.boolean(),
    part2539: v.boolean(),
    part2640A: v.boolean(),
    part2640B: v.boolean(),
    part2640C: v.boolean(),
    part2741: v.boolean(),
    part2842: v.string(),
    part2843: v.boolean(),
    cert: v.boolean(),
    signatureType: v.picklist(['Electronic', 'Physical']),
    blankForm: v.boolean(),
    taxFormFile: v.string(),
    proprietaryFormNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    electronicFormat: v.boolean(),
  }),
)

export type FormW8BENE = v.InferOutput<typeof FormW8BENESchema>

export const FormW8IMYSchema = v.partial(
  v.object({
    name: v.string(),
    countryOfIncorporation: v.string(),
    disregardedEntityName: v.string(),
    entityType: v.picklist([
      'QUALIFIED_INTERMEDIARY',
      'NONQUALIFIED_INTERMEDIARY',
      'TERRITORY_FINANCIAL',
      'US_BRANCH',
      'WITHHOLDING_FOREIGN_PARTNERSHIP',
      'WITHHOLDING_FOREIGN_TRUST',
      'NONWITHHOLDING_FOREIGN_PARTNERSHIP',
      'NONWITHHOLDING_FOREIGN_SIMPLE_TRUST',
      'NONWITHHOLDING_FOREIGN_GRANTOR_TRUST',
    ]),
    fatcaStatus: v.picklist([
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
    ]),
    usTin: v.string(),
    usTinType: v.picklist(['QI-EIN', 'WP-EIN', 'WT-EIN', 'EIN', 'SSN', 'ITIN']),
    giin: v.string(),
    referenceNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    box11Status: v.picklist([
      'LIMITED_BRANCH',
      'US_BRANCH',
      'PARTICIPATING_FFI',
      'REPORTING_MODEL_1_FFI',
      'REPORTING_MODEL_2_FFI',
    ]),
    part314A: v.boolean(),
    part314B: v.boolean(),
    part314C: v.boolean(),
    part314CDesc: v.string(),
    part314D: v.boolean(),
    part314DDesc: v.string(),
    part314E: v.boolean(),
    part314EDesc: v.string(),
    part314EI: v.boolean(),
    part314EIi: v.boolean(),
    part415A: v.boolean(),
    part415B: v.boolean(),
    part415C: v.boolean(),
    part415D: v.boolean(),
    part516A: v.boolean(),
    part516B: v.boolean(),
    part516C: v.boolean(),
    part617A: v.boolean(),
    part617B: v.boolean(),
    part617C: v.boolean(),
    part718: v.boolean(),
    part819: v.boolean(),
    part920: v.boolean(),
    part1021: v.string(),
    part1021A: v.string(),
    part1021B: v.boolean(),
    part1021C: v.boolean(),
    part1122A: v.boolean(),
    part1122B: v.boolean(),
    part1122C: v.boolean(),
    part1223: v.boolean(),
    part1324: v.boolean(),
    part1425A: v.string(),
    part1425B: v.boolean(),
    part1526: v.boolean(),
    part1627A: v.boolean(),
    part1627B: v.boolean(),
    part1627C: v.boolean(),
    part1728: v.boolean(),
    part1829: v.boolean(),
    part1829Desc1: v.string(),
    part1829Desc2: v.string(),
    part1829Desc3: v.string(),
    part1930A: v.boolean(),
    part1930B: v.boolean(),
    part1930C: v.boolean(),
    part1930D: v.boolean(),
    part1930E: v.boolean(),
    part1930F: v.boolean(),
    part2031: v.boolean(),
    part2132: v.boolean(),
    part2132Desc: v.string(),
    part2233: v.boolean(),
    part2233Desc: v.string(),
    part2334A: v.boolean(),
    part2334ADesc: v.string(),
    part2334B: v.boolean(),
    part2334BDesc: v.string(),
    part2435: v.boolean(),
    part2536: v.boolean(),
    part2637: v.boolean(),
    part2738: v.string(),
    part2739: v.boolean(),
    cert: v.boolean(),
  }),
)

export type FormW8IMY = v.InferOutput<typeof FormW8IMYSchema>

export const WithholdingStatementTypeSchema = v.partial(
  v.object({
    accountId: v.string(),
    fatcaCompliantType: v.picklist([
      'FATCA_COMPLIANT',
      'NON_CONSENTING_US_ACCOUNT',
      'NON_COOPERATIVE_ACCOUNT',
    ]),
    usBackupWithholding: v.boolean(),
    treatyCountry: v.string(),
    corporation: v.boolean(),
    flowThrough: v.boolean(),
    effectiveDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    dividendRate: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    interestRate: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    usOtherRate: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    eciRate: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type WithholdingStatementType = v.InferOutput<typeof WithholdingStatementTypeSchema>

export const OrganizationApplicantSchema = v.partial(
  v.object({
    identifications: v.array(OrganizationIdentificationSchema),
    accountSupport: AccountSupportTypeSchema,
    financialInformation: v.array(FinancialInformationSchema),
    accreditedInvestorInformation: AccreditedInvestorInformationSchema,
    regulatoryInformation: v.array(RegulatoryInformationSchema),
    managingOwner: ManagingOwnerSchema,
    associatedEntities: AssociatedEntitiesSchema,
    regulatedMemberships: v.array(RegulatedMembershipSchema),
    taxResidencies: v.array(TaxResidencySchema),
    w8BenE: FormW8BENESchema,
    w8IMY: FormW8IMYSchema,
    withholdingStatement: WithholdingStatementTypeSchema,
    typeOfTrading: v.picklist(['FIRM', 'CUSTOMER']),
    type: v.picklist(['LLC', 'CORPORATION', 'PARTNERSHIP', 'UNINCORPORATED BUSINESS']),
    orgUsSubsidiary: v.boolean(),
    qualifiedIntermediary: v.boolean(),
    assumedPrimaryReporting: v.boolean(),
    acceptedPrimaryWithholding: v.boolean(),
    usTaxPurposeType: v.picklist(['C', 'P', 'E']),
    propAccount: v.pipe(
      v.boolean(),
      v.description('Indicates if an org is a PAB (Prop Account) account or not.'),
    ),
    lei: v.string(),
    noLeiConfirmation: v.boolean(),
  }),
)

export type OrganizationApplicant = v.InferOutput<typeof OrganizationApplicantSchema>

export const IndividualTaxInformationSchema = v.partial(
  v.object({
    w9: FormW9Schema,
    w8Ben: FormW8BENSchema,
    crs: FormCRSSchema,
    w8BenE: FormW8BENESchema,
  }),
)

export type IndividualTaxInformation = v.InferOutput<typeof IndividualTaxInformationSchema>

export const IndividualApplicantSchema = v.partial(
  v.object({
    accountHolderDetails: v.array(AssociatedIndividualSchema),
    associatedIndividual: AssociatedIndividualSchema,
    financialInformation: v.array(FinancialInformationSchema),
    regulatoryInformation: v.array(RegulatoryInformationSchema),
    regulatedMemberships: v.array(RegulatedMembershipSchema),
    accreditedInvestorInformation: AccreditedInvestorInformationSchema,
    taxInformation: IndividualTaxInformationSchema,
    withholdingStatement: WithholdingStatementTypeSchema,
  }),
)

export type IndividualApplicant = v.InferOutput<typeof IndividualApplicantSchema>

export const JointApplicantSchema = v.partial(
  v.object({
    firstHolderDetails: v.array(AssociatedIndividualSchema),
    secondHolderDetails: v.array(AssociatedIndividualSchema),
    financialInformation: v.array(FinancialInformationSchema),
    regulatoryInformation: v.array(RegulatoryInformationSchema),
    regulatedMemberships: v.array(RegulatedMembershipSchema),
    accreditedInvestorInformation: AccreditedInvestorInformationSchema,
    taxInformation: IndividualTaxInformationSchema,
    withholdingStatement: WithholdingStatementTypeSchema,
    type: v.picklist(['community', 'joint_tenants', 'tenants_common', 'tbe', 'au_joint_account']),
  }),
)

export type JointApplicant = v.InferOutput<typeof JointApplicantSchema>

export const TrusteeIndividualSchema = v.partial(
  v.object({
    name: IndividualNameSchema,
    nativeName: IndividualNameSchema,
    birthName: IndividualNameSchema,
    motherMaidenName: IndividualNameSchema,
    dateOfBirth: v.pipe(
      v.string(),
      v.description(
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      ),
      v.metadata({ examples: ['1990-08-14'] }),
    ),
    countryOfBirth: v.string(),
    cityOfBirth: v.string(),
    gender: v.picklist(['M', 'F', 'Male', 'Female']),
    maritalStatus: v.picklist(['S', 'M', 'W', 'D', 'C']),
    numDependents: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    residenceAddress: ResidenceAddressSchema,
    mailingAddress: AddressSchema,
    phones: v.array(PhoneInfoSchema),
    email: v.string(),
    identification: IdentificationSchema,
    employmentType: v.string(),
    employmentDetails: EmploymentDetailsSchema,
    employeeTitle: v.string(),
    taxResidencies: v.array(TaxResidencySchema),
    w9: FormW9Schema,
    w8Ben: FormW8BENSchema,
    crs: FormCRSSchema,
    prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireListSchema,
    id: v.string(),
    externalId: v.string(),
    userId: v.string(),
    sameMailAddress: v.boolean(),
    authorizedToSignOnBehalfOfOwner: v.boolean(),
    authorizedTrader: v.boolean(),
    usTaxResident: v.boolean(),
    translated: v.boolean(),
    primaryTrustee: v.boolean(),
    nfaRegistered: v.boolean(),
    nfaRegistrationNumber: v.string(),
  }),
)

export type TrusteeIndividual = v.InferOutput<typeof TrusteeIndividualSchema>

export const TrusteeEntityTypeSchema = v.partial(
  v.object({ legalEntity: LegalEntitySchema, employees: v.array(IndividualSchema) }),
)

export type TrusteeEntityType = v.InferOutput<typeof TrusteeEntityTypeSchema>

export const TrusteesTypeSchema = v.partial(
  v.object({
    individuals: v.array(TrusteeIndividualSchema),
    entities: v.array(TrusteeEntityTypeSchema),
  }),
)

export type TrusteesType = v.InferOutput<typeof TrusteesTypeSchema>

export const AssociationTypeEntitiesSchema = v.partial(
  v.object({
    individual: v.array(AssociatedIndividualSchema),
    legalEntity: v.array(LegalEntitySchema),
  }),
)

export type AssociationTypeEntities = v.InferOutput<typeof AssociationTypeEntitiesSchema>

export const TrustApplicantSchema = v.partial(
  v.object({
    identification: v.array(TrustIdentificationSchema),
    financialInformation: v.array(FinancialInformationSchema),
    regulatoryInformation: v.array(RegulatoryInformationSchema),
    regulatedMemberships: v.array(RegulatedMembershipSchema),
    accreditedInvestorInformation: AccreditedInvestorInformationSchema,
    trustees: TrusteesTypeSchema,
    beneficiaries: AssociationTypeEntitiesSchema,
    grantors: AssociationTypeEntitiesSchema,
    taxResidencies: v.array(TaxResidencySchema),
    w8BenE: FormW8BENESchema,
    w8IMY: FormW8IMYSchema,
    withholdingStatement: WithholdingStatementTypeSchema,
    thirdPartyManagement: v.boolean(),
    trustType: v.picklist(['COMPLEX_TRUST', 'SINGLE_TRUST', 'GRANTOR_TRUST', 'US_TAXABLE_TRUST']),
  }),
)

export type TrustApplicant = v.InferOutput<typeof TrustApplicantSchema>

export const CustomerSchema = v.partial(
  v.object({
    organization: OrganizationApplicantSchema,
    accountHolder: IndividualApplicantSchema,
    jointHolders: JointApplicantSchema,
    trust: TrustApplicantSchema,
    id: v.string(),
    externalId: v.string(),
    transferUsMicroCapStock: v.boolean(),
    type: v.picklist(['INDIVIDUAL', 'JOINT', 'TRUST', 'UGMA', 'UTMA', 'ORG', 'IRA']),
    prefix: v.string(),
    userName: v.string(),
    userNameAlias: v.string(),
    userNameSource: v.string(),
    email: v.string(),
    mdStatusNonPro: v.boolean(),
    preferredPrimaryLanguage: v.string(),
    preferredSecondaryLanguage: v.string(),
    legalResidenceCountry: v.string(),
    taxTreatyCountry: v.string(),
    meetAmlStandard: v.string(),
    meetsAmlStandard: v.string(),
    directTradingAccess: v.boolean(),
    originCountry: v.string(),
    terminationAge: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    governingState: v.string(),
    optForDebitCard: v.boolean(),
    roboFaClient: v.boolean(),
    independentAccount: v.boolean(),
    paperAccount: v.boolean(),
  }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const UserPrivilegeSchema = v.partial(
  v.object({
    externalAccountId: v.string(),
    privilege: v.picklist(['OWNER', 'TRADER', 'CUSTOM', 'NONE']),
  }),
)

export type UserPrivilege = v.InferOutput<typeof UserPrivilegeSchema>

export const UserSchema = v.partial(
  v.object({
    userPrivileges: v.array(UserPrivilegeSchema),
    mdServices: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    id: v.string(),
    externalUserId: v.string(),
    externalIndividualId: v.string(),
    encryptedPassword: v.string(),
    encryptedKeyName: v.string(),
    prefix: v.string(),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AddAdditionalAccountSchema = v.partial(
  v.object({
    customer: CustomerSchema,
    account: AccountSchema,
    documents: v.array(DocumentSchema),
    users: v.array(UserSchema),
    accountId: v.string(),
  }),
)

export type AddAdditionalAccount = v.InferOutput<typeof AddAdditionalAccountSchema>

export const AllocateVANSchema = v.partial(
  v.object({
    accountId: v.string(),
    currency: v.picklist([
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
    ]),
    countryCode: v.string(),
  }),
)

export type AllocateVAN = v.InferOutput<typeof AllocateVANSchema>

export const CreateUserSchema = v.partial(
  v.object({
    accountId: v.string(),
    prefix: v.string(),
    userName: v.string(),
    id: v.string(),
    externalId: v.string(),
    authorizedTrader: v.boolean(),
  }),
)

export type CreateUser = v.InferOutput<typeof CreateUserSchema>

export const UpdateTaxFormSchema = v.partial(
  v.object({
    localTaxForms: v.array(LocalTaxFormSchema),
    w8Ben: FormW8BENSchema,
    w8BenE: FormW8BENESchema,
    w9: FormW9Schema,
    translation: v.boolean(),
    inputLanguage: v.picklist([
      'en',
      'zh-Hans',
      'ja',
      'ru',
      'fr',
      'pt',
      'es',
      'it',
      'ar-AE',
      'de',
      'he-IL',
      'hu',
    ]),
    accountId: v.string(),
    documents: v.array(DocumentSchema),
    entityId: v.string(),
    externalId: v.string(),
  }),
)

export type UpdateTaxForm = v.InferOutput<typeof UpdateTaxFormSchema>

export const AnswerDetailSchema = v.partial(v.object({ name: v.string(), detail: v.string() }))

export type AnswerDetail = v.InferOutput<typeof AnswerDetailSchema>

export const AnswerSchema = v.partial(
  v.object({
    answerDetail: v.array(AnswerDetailSchema),
    detail: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    questionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type Answer = v.InferOutput<typeof AnswerSchema>

export const QuestionnaireSchema = v.partial(
  v.object({
    answers: v.array(AnswerSchema),
    formNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type Questionnaire = v.InferOutput<typeof QuestionnaireSchema>

export const QuestionnairesWithAccountSchema = v.partial(
  v.object({ questionnaire: v.array(QuestionnaireSchema), accountId: v.string() }),
)

export type QuestionnairesWithAccount = v.InferOutput<typeof QuestionnairesWithAccountSchema>

export const DetailsSchema = v.partial(v.object({ question: v.string(), answer: v.string() }))

export type Details = v.InferOutput<typeof DetailsSchema>

export const SecurityQuestionsSchema = v.partial(
  v.object({
    details: v.array(DetailsSchema),
    referenceUserName: v.string(),
    inputLanguage: v.picklist([
      'en',
      'zh-Hans',
      'ja',
      'ru',
      'fr',
      'pt',
      'es',
      'it',
      'ar-AE',
      'de',
      'he-IL',
      'hu',
    ]),
  }),
)

export type SecurityQuestions = v.InferOutput<typeof SecurityQuestionsSchema>

export const ApplyFeeTemplateSchema = v.partial(
  v.object({ accountId: v.string(), templateName: v.string() }),
)

export type ApplyFeeTemplate = v.InferOutput<typeof ApplyFeeTemplateSchema>

export const ServiceSchema = v.partial(
  v.object({
    value: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    action: v.picklist(['ADD', 'REMOVE']),
  }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ManageMarketDataSubscriptionsSchema = v.partial(
  v.object({ service: v.array(ServiceSchema), referenceUserName: v.string() }),
)

export type ManageMarketDataSubscriptions = v.InferOutput<
  typeof ManageMarketDataSubscriptionsSchema
>

export const TaskSchema = v.partial(
  v.object({
    formNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.boolean(),
  }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const QuizQuestionnairesSchema = v.partial(
  v.object({
    questionnaire: v.array(QuestionnaireSchema),
    accountId: v.string(),
    task: v.array(TaskSchema),
  }),
)

export type QuizQuestionnaires = v.InferOutput<typeof QuizQuestionnairesSchema>

export const AccountManagementRequestsSchema = v.partial(
  v.object({
    updateExternalId: UpdateExternalIdSchema,
    updatePropertyProfile: UpdatePropertyProfileSchema,
    updateAccountAlias: UpdateAccountAliasSchema,
    changeBaseCurrency: ChangeBaseCurrencySchema,
    abandonAccount: AbandonAccountSchema,
    addNewUser: AddNewUserSchema,
    addLevFxCapability: AddLEVFXCapabilitySchema,
    addMiFirData: AddMiFIRDataSchema,
    addTradingPermissions: AddTradingPermissionsSchema,
    removeTradingPermissions: RemoveTradingPermissionsSchema,
    changeMarginType: ChangeMarginTypeSchema,
    addCLPCapability: AddCLPCapabilitySchema,
    changeFinancialInformation: ChangeFinancialInformationSchema,
    resetAbandonedAccount: ResetAbandonedAccountSchema,
    updateCredentials: v.array(UpdateCredentialsSchema),
    updateAccountRepresentatives: UpdateAccountRepresentativesSchema,
    completeLoginMessage: CompleteLoginMessageSchema,
    reopenAccount: ReopenAccountSchema,
    enrollInSyep: EnrollInSYEPSchema,
    leaveSyep: LeaveSYEPSchema,
    enrollInDrip: EnrollInDRIPSchema,
    leaveDrip: LeaveDRIPSchema,
    updateW8Ben: UpdateW8BENSchema,
    enableAccountInBrokerage: EnableAccountInBrokerageSchema,
    disableAccountInBrokerage: DisableAccountInBrokerageSchema,
    linkDuplicateAccount: LinkDuplicateAccountSchema,
    duplicateAccount: DuplicateAccountSchema,
    documentSubmission: DocumentSubmissionSchema,
    processDocuments: ProcessDocumentsSchema,
    updateBcan: UpdateBCANSchema,
    prohibitedCountryQuestionnaire: ProhibitedCountryQuestionnaireSchema,
    updateWithholdingStatement: UpdateWithholdingStatementSchema,
    accreditedInvestor: AccreditedInvestorSchema,
    changeAccountHolderDetail: ChangeAccountHolderDetailSchema,
    updateUserAccessRights: UpdateUserAccessRightsSchema,
    informationChange: InformationChangeSchema,
    addAdditionalAccount: AddAdditionalAccountSchema,
    accountConfiguration: AccountConfigurationSchema,
    allocateVan: AllocateVANSchema,
    createUser: CreateUserSchema,
    updateTaxForm: UpdateTaxFormSchema,
    questionnaires: QuestionnairesWithAccountSchema,
    securityQuestions: SecurityQuestionsSchema,
    applyFeeTemplate: ApplyFeeTemplateSchema,
    accountClose: AccountCloseSchema,
    manageMarketDataSubscriptions: v.array(ManageMarketDataSubscriptionsSchema),
    quizQuestionnaires: QuizQuestionnairesSchema,
  }),
)

export type AccountManagementRequests = v.InferOutput<typeof AccountManagementRequestsSchema>

export const AccountManagementRequestsPayloadSchema = v.partial(
  v.object({ accountManagementRequests: AccountManagementRequestsSchema }),
)

export type AccountManagementRequestsPayload = v.InferOutput<
  typeof AccountManagementRequestsPayloadSchema
>

export const AccountRestrictionsResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('Always `ok` on success.'),
      v.metadata({ examples: ['ok'] }),
    ),
    accountId: v.pipe(
      v.string(),
      v.description('Echoed from the request.'),
      v.metadata({ examples: ['U1000000'] }),
    ),
    restrictionIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Restriction IDs for the account. Empty array when none.'),
        ),
      ),
      v.description('Restriction IDs for the account. Empty array when none.'),
    ),
  }),
  v.description('Response body for GET /external/restridsforacct'),
)

export type AccountRestrictionsResponse = v.InferOutput<typeof AccountRestrictionsResponseSchema>

export const AccountStatusResponseSchema = v.partial(
  v.object({
    dateOpened: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateStarted: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateClosed: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    accountId: v.string(),
    status: v.string(),
    description: v.string(),
    masterAccountId: v.string(),
    adminAccountId: v.string(),
    state: v.string(),
    message: v.string(),
  }),
)

export type AccountStatusResponse = v.InferOutput<typeof AccountStatusResponseSchema>

export const AccountStatusBulkResponseSchema = v.partial(
  v.object({
    accounts: v.array(AccountStatusResponseSchema),
    offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    limit: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AccountStatusBulkResponse = v.InferOutput<typeof AccountStatusBulkResponseSchema>

export const AccountStatusRequestSchema = v.object({
  startDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  offset: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(1000n),
    ),
  ),
  status: v.optional(
    v.picklist(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
  ),
})

export type AccountStatusRequest = v.InferOutput<typeof AccountStatusRequestSchema>

export const AchInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      bankInstructionCode: v.pipe(
        v.picklist(['CAACH', 'USACH']),
        v.description('Code identifying the type of bank instruction.'),
        v.metadata({ examples: ['USACH'] }),
      ),
      achType: v.pipe(
        v.picklist(['DEBIT', 'CREDIT', 'DEBIT_CREDIT']),
        v.description('ACH authorization type (DEBIT, CREDIT, or DEBIT_CREDIT).'),
        v.metadata({ examples: ['DEBIT_CREDIT'] }),
      ),
      bankInstructionName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Name identifying the saved bank instruction / destination.'),
        v.metadata({ examples: ['TestInstr'] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U223454'] }),
      ),
      clientAccountInfo: v.pipe(
        v.pipe(
          v.looseObject({
            bankRoutingNumber: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)),
              v.description('Bank routing number.'),
              v.metadata({ examples: ['202012983'] }),
            ),
            bankAccountNumber: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
              v.description('Bank account number.'),
              v.metadata({ examples: ['101267576983'] }),
            ),
            bankName: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
              v.description('Name of the bank.'),
              v.metadata({ examples: ['JPM Chase'] }),
            ),
            bankAccountTypeCode: v.pipe(
              v.union([v.literal('0'), v.literal('1'), v.literal('2')]),
              v.description(
                'Type of bank account: 1 = Checking, 2 = Savings. If unspecified, defaults to Checking.',
              ),
              v.metadata({ examples: [1] }),
            ),
          }),
          v.check((input) => Object.keys(input).length >= 4),
          v.check((input) => Object.keys(input).length <= 4),
        ),
        v.description('External bank account details for the ACH instruction.'),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 7),
    v.check((input) => Object.keys(input).length <= 7),
  ),
  v.description(
    'Request to create an ACH bank instruction linking an external US or Canada bank account.',
  ),
)

export type AchInstruction = v.InferOutput<typeof AchInstructionSchema>

export const AmRequestStatusResponseSchema = v.partial(
  v.object({
    requestId: v.string(),
    requestType: v.string(),
    status: v.string(),
    message: v.string(),
    acctId: v.string(),
  }),
)

export type AmRequestStatusResponse = v.InferOutput<typeof AmRequestStatusResponseSchema>

export const AnswerResponseSchema = v.partial(
  v.object({
    answerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    answer: v.string(),
    dependentQuestionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dependentAnswerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    multiAnswerDetail: v.array(v.string()),
  }),
)

export type AnswerResponse = v.InferOutput<typeof AnswerResponseSchema>

export const QuestionnairesSchema = v.partial(
  v.object({ questionnaire: v.array(QuestionnaireSchema) }),
)

export type Questionnaires = v.InferOutput<typeof QuestionnairesSchema>

export const ApplicationSchema = v.partial(
  v.object({
    customer: CustomerSchema,
    accounts: v.array(AccountSchema),
    users: v.array(UserSchema),
    documents: v.array(DocumentSchema),
    additionalAccounts: v.array(AddAdditionalAccountSchema),
    masterAccountId: v.string(),
    id: v.string(),
    inputLanguage: v.picklist([
      'en',
      'zh-Hans',
      'ja',
      'ru',
      'fr',
      'pt',
      'es',
      'it',
      'ar-AE',
      'de',
      'he-IL',
      'hu',
    ]),
    translation: v.boolean(),
    paperAccount: v.boolean(),
    questionnaires: QuestionnairesSchema,
  }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationPayloadSchema = v.partial(v.object({ application: ApplicationSchema }))

export type ApplicationPayload = v.InferOutput<typeof ApplicationPayloadSchema>

export const ArrayNodeSchema = v.object({})

export type ArrayNode = v.InferOutput<typeof ArrayNodeSchema>

export const OpenBankingInstructionResultDetailsSchema = v.partial(
  v.object({
    bankInstructionName: v.pipe(v.string(), v.metadata({ examples: ['Starling(1111)'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['DEBIT'] })),
    currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
    bankRoutingNumber: v.pipe(v.string(), v.metadata({ examples: ['MONGBFDFXXX'] })),
    bankAccountNumber: v.pipe(v.string(), v.metadata({ examples: ['*****1111'] })),
    serviceProvider: v.pipe(v.literal('PLAID'), v.metadata({ examples: ['PLAID'] })),
    providerResponse: v.pipe(
      v.partial(
        v.object({
          hostedlinkUrl: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss'],
            }),
          ),
          linkToken: v.pipe(
            v.string(),
            v.metadata({ examples: ['link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff'] }),
          ),
        }),
      ),
      v.description(
        'Provider-specific data. For PLAID, populated with hostedlinkUrl/linkToken only while account linkage is pending; absent once the account is linked.',
      ),
    ),
  }),
)

export type OpenBankingInstructionResultDetails = v.InferOutput<
  typeof OpenBankingInstructionResultDetailsSchema
>

export const WithdrawalInstructionResultDetailsSchema = v.partial(
  v.object({
    bankInstructionName: v.pipe(v.string(), v.metadata({ examples: ['Starling - LVP'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['CREDIT'] })),
    currency: v.pipe(v.string(), v.metadata({ examples: ['GBP'] })),
    bankRoutingNumber: v.pipe(v.string(), v.metadata({ examples: ['MONZGB2LXXX'] })),
    bankAccountNumber: v.pipe(v.string(), v.metadata({ examples: ['*****1111'] })),
  }),
)

export type WithdrawalInstructionResultDetails = v.InferOutput<
  typeof WithdrawalInstructionResultDetailsSchema
>

export const DepositDetailsSchema = v.partial(
  v.object({
    amount: v.pipe(v.number(), v.metadata({ examples: [100] })),
    currency: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
    whenAvailable: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    openBanking: v.pipe(
      v.partial(
        v.object({
          serviceProvider: v.pipe(v.literal('PLAID'), v.metadata({ examples: ['PLAID'] })),
          providerResponse: v.pipe(
            v.partial(
              v.object({
                paymentId: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['payment-sandbox-3c4c4c1c-9c1a-4d4d-8c1a-9c1a4d4d8c1a'],
                  }),
                ),
                hostedlinkUrl: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss'],
                  }),
                ),
                linkToken: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff'] }),
                ),
              }),
            ),
            v.description(
              'Provider-specific data returned once the Plaid payment has been initiated.',
            ),
          ),
        }),
      ),
      v.description('Present only when bankInstructionMethod is OPEN_BANKING.'),
    ),
  }),
)

export type DepositDetails = v.InferOutput<typeof DepositDetailsSchema>

export const InstructionResultSchema = v.pipe(
  v.object({
    clientInstructionId: v.pipe(
      v.number(),
      v.description(
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      ),
      v.metadata({ examples: [1012983] }),
    ),
    instructionType: v.pipe(
      v.picklist([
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
      ]),
      v.description('Type of the instruction.'),
      v.metadata({ examples: ['INTERNAL_CASH_TRANSFER'] }),
    ),
    instructionStatus: v.pipe(
      v.picklist(['PENDING', 'PROCESSED', 'REJECTED', 'PENDING_VERIFICATION']),
      v.description('Processing state of the instruction.'),
      v.metadata({ examples: ['PENDING'] }),
    ),
    instructionId: v.pipe(
      v.number(),
      v.description('Funds and Banking identifier of the instruction.'),
      v.metadata({ examples: [45123654] }),
    ),
    ibReferenceId: v.optional(
      v.pipe(
        v.number(),
        v.description('Interactive Brokers global identifier of the request.'),
        v.metadata({ examples: [23456745] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable note about the result (e.g. polling guidance).'),
        v.metadata({ examples: ['Please poll for status after 10 minutes'] }),
      ),
    ),
    processedTimestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp at which the instruction was processed.'),
      ),
    ),
    details: v.optional(
      v.pipe(
        v.union([
          OpenBankingInstructionResultDetailsSchema,
          WithdrawalInstructionResultDetailsSchema,
        ]),
        v.description(
          'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
        ),
      ),
    ),
    depositDetails: v.optional(
      v.pipe(DepositDetailsSchema, v.description('Present only for the DEPOSIT instruction type.')),
    ),
  }),
  v.description('Result of a submitted instruction.'),
)

export type InstructionResult = v.InferOutput<typeof InstructionResultSchema>

export const InstructionResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.number(),
      v.description('HTTP status code for the request.'),
      v.metadata({ examples: [202] }),
    ),
    instructionSetId: v.pipe(
      v.number(),
      v.description('Identifier of the instruction set grouping the submitted instructions.'),
      v.metadata({ examples: [-1988905739] }),
    ),
    instructionResult: v.optional(
      v.pipe(InstructionResultSchema, v.description('Result of the submitted instruction.')),
    ),
  }),
  v.description('Response acknowledging a submitted instruction.'),
)

export type InstructionResponse = v.InferOutput<typeof InstructionResponseSchema>

export const AsynchronousInstructionResponseSchema = v.pipe(
  InstructionResponseSchema,
  v.description('Response acknowledging an asynchronously processed instruction.'),
)

export type AsynchronousInstructionResponse = v.InferOutput<
  typeof AsynchronousInstructionResponseSchema
>

export const AsynchronousInstructionSetResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('HTTP status code for the request.'),
      v.metadata({ examples: [202] }),
    ),
    instructionSetId: v.pipe(
      v.number(),
      v.description('Identifier of the instruction set grouping the submitted instructions.'),
      v.metadata({ examples: [-1988905739] }),
    ),
    instructionResults: v.optional(
      v.pipe(
        v.array(
          v.object({
            status: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Processing status.'),
              v.metadata({ examples: [202] }),
            ),
            instructionSetId: v.pipe(
              v.number(),
              v.description(
                'Identifier of the instruction set grouping the submitted instructions.',
              ),
              v.metadata({ examples: [9094] }),
            ),
            instructionResult: v.pipe(
              InstructionResultSchema,
              v.description('Result of the submitted instruction.'),
            ),
          }),
        ),
        v.description('Per-instruction results for the bulk request.'),
      ),
    ),
  }),
  v.description('Response acknowledging an asynchronously processed set of instructions.'),
)

export type AsynchronousInstructionSetResponse = v.InferOutput<
  typeof AsynchronousInstructionSetResponseSchema
>

export const Au10TixDetailResponseSchema = v.partial(
  v.object({
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expiryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    error: ErrorResponseSchema,
    hasError: v.boolean(),
    errorDescription: v.string(),
    url: v.string(),
    externalId: v.string(),
    entityId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    state: v.string(),
  }),
)

export type Au10TixDetailResponse = v.InferOutput<typeof Au10TixDetailResponseSchema>

export const AvailableStatementDatesDataSchema = v.partial(
  v.object({
    dataType: v.pipe(v.string(), v.metadata({ examples: ['String'] })),
    value: v.partial(
      v.object({
        daily: v.partial(
          v.object({
            startDate: v.pipe(v.string(), v.description('daily report start date')),
            endDate: v.pipe(v.string(), v.description('daily report end date')),
          }),
        ),
        monthly: v.pipe(v.array(v.string()), v.description('monthly available reports')),
        annual: v.pipe(v.array(v.string()), v.description('annual available reports')),
      }),
    ),
  }),
)

export type AvailableStatementDatesData = v.InferOutput<typeof AvailableStatementDatesDataSchema>

export const TaxFormTypeSchema = v.partial(
  v.object({
    isForm: v.boolean(),
    taxFormName: v.pipe(v.string(), v.metadata({ examples: ['1099'] })),
    formats: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['PDF'] }))),
      v.description('available tax form formats'),
    ),
  }),
)

export type TaxFormType = v.InferOutput<typeof TaxFormTypeSchema>

export const AvailableTaxFormsDataSchema = v.partial(
  v.object({
    dataType: v.pipe(v.string(), v.metadata({ examples: ['String'] })),
    value: v.partial(
      v.object({ forms: v.pipe(v.array(TaxFormTypeSchema), v.description('available tax forms')) }),
    ),
  }),
)

export type AvailableTaxFormsData = v.InferOutput<typeof AvailableTaxFormsDataSchema>

export const BulkMultiStatusResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('HTTP status code for the bulk request.'),
      v.metadata({ examples: [207] }),
    ),
    instructionSetId: v.pipe(
      v.number(),
      v.description('Identifier of the instruction set grouping the submitted instructions.'),
      v.metadata({ examples: [-1988905739] }),
    ),
    instructionResults: v.optional(
      v.pipe(v.array(v.any()), v.description('Per-instruction results for the bulk request.')),
    ),
  }),
  v.description('Multi-status response for a bulk instruction request.'),
)

export type BulkMultiStatusResponse = v.InferOutput<typeof BulkMultiStatusResponseSchema>

export const InstructionErrorResultSchema = v.pipe(
  InstructionResultSchema,
  v.description('Instruction result carrying error details for a rejected instruction.'),
)

export type InstructionErrorResult = v.InferOutput<typeof InstructionErrorResultSchema>

export const BusinessRejectResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('URI reference identifying the problem type.'),
      v.metadata({ examples: ['/simple'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Short, human-readable summary of the problem.'),
      v.metadata({ examples: ['Business Error'] }),
    ),
    status: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('HTTP status code (422).'),
      v.metadata({ examples: [422] }),
    ),
    instructionSetId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier of the instruction set grouping the submitted instructions.'),
      v.metadata({ examples: [8389943] }),
    ),
    instructionResult: v.optional(
      v.pipe(InstructionErrorResultSchema, v.description('Result of the submitted instruction.')),
    ),
  }),
  v.description(
    'Error response returned when an instruction is rejected for a business reason (HTTP 422).',
  ),
)

export type BusinessRejectResponse = v.InferOutput<typeof BusinessRejectResponseSchema>

export const CSVResponseSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.description('Indicates whether the operation succeeded.')),
    requestId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Echoed from the request. Absent only on early apply failures (inactive body token, missing payload) where the `requestId` has not yet been parsed.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
          v.pipe(v.object({}), v.description('Structured bridge validation error detail.')),
        ]),
        v.description(
          '`OK` on success. On failure, either a plain string describing the error or a JSON object for structured bridge validation errors.',
        ),
      ),
    ),
  }),
  v.description('Response body for all CSV endpoints. Always returned with HTTP 200.'),
)

export type CSVResponse = v.InferOutput<typeof CSVResponseSchema>

export const CancelInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      instructionId: v.pipe(
        v.number(),
        v.description('Funds and Banking identifier of the instruction to cancel.'),
        v.metadata({ examples: [43085477] }),
      ),
      reason: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Free-text reason for the request.'),
        v.metadata({ examples: ['Testing'] }),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 3),
    v.check((input) => Object.keys(input).length <= 3),
  ),
  v.description('Request to cancel a previously submitted instruction.'),
)

export type CancelInstruction = v.InferOutput<typeof CancelInstructionSchema>

export const CashAmountV2Schema = v.pipe(
  v.looseObject({
    currency: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
      v.metadata({ examples: ['USD'] }),
    ),
    amount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Send as a positive figure. A MARGIN_LOAN is recorded as a negative amount. Omit when transferAll is true, as the whole balance is transferred.',
        ),
        v.metadata({ examples: [1500] }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['BALANCE', 'MARGIN_LOAN']),
        v.description('Mandatory for ACATS and ATON, optional for other transfer methods.'),
        v.metadata({ examples: ['BALANCE'] }),
      ),
    ),
    transferAll: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Transfer the whole balance in this currency. Optional, defaults to false.'),
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 1),
  v.check((input) => Object.keys(input).length <= 4),
)

export type CashAmountV2 = v.InferOutput<typeof CashAmountV2Schema>

export const TradingInstrumentRefSchema = v.pipe(
  v.union([
    v.object({
      conid: v.pipe(
        v.number(),
        v.description('Interactive Brokers contract identifier of the instrument.'),
        v.metadata({ examples: [459200101] }),
      ),
    }),
    v.object({
      tradingInstrumentDescription: v.pipe(
        v.pipe(
          v.looseObject({
            securityIdType: v.pipe(
              v.picklist(['CUSIP', 'ISIN', 'CASH']),
              v.description('Type of the security identifier (CUSIP, ISIN, or CASH).'),
              v.metadata({ examples: ['ISIN'] }),
            ),
            securityId: v.pipe(
              v.string(),
              v.description('Security identifier value.'),
              v.metadata({ examples: ['459200101'] }),
            ),
            assetType: v.pipe(
              v.picklist(['STK', 'CASH', 'UNKNOWN', 'BILL', 'BOND', 'FUND', 'OPT', 'WAR']),
              v.description('Asset class of the instrument.'),
              v.metadata({ examples: ['STK'] }),
            ),
          }),
          v.check((input) => Object.keys(input).length <= 3),
        ),
        v.description(
          'Instrument identified by security id and asset type (used when no contract id is supplied).',
        ),
      ),
    }),
  ]),
  v.description('Identifies a security by contract id or by security id and asset type.'),
)

export type TradingInstrumentRef = v.InferOutput<typeof TradingInstrumentRefSchema>

export const ContraBrokerInfoRefSchema = v.pipe(
  v.pipe(
    v.looseObject({
      accountType: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Type of the contra broker account. One of: INDIVIDUAL, ORG, POOL, COMPANY.'),
        v.metadata({ examples: ['ORG'] }),
      ),
      brokerName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'Name of the external broker; must exactly match a value from the GET participating brokers API.',
        ),
        v.metadata({ examples: ['JP MORGAN'] }),
      ),
      depositoryId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Depository / DTC identifier of the contra broker.'),
          v.metadata({ examples: ['1234'] }),
        ),
      ),
      brokerAccountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Account identifier held at the contra broker.'),
        v.metadata({ examples: ['as3456567678578N'] }),
      ),
      country: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Country of the contra broker.'),
        v.metadata({ examples: ['United States'] }),
      ),
      contactName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Name of the contra broker contact.'),
          v.metadata({ examples: ['as'] }),
        ),
      ),
      contactEmail: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Email address of the contra broker contact.'),
        v.metadata({ examples: ['a@gmail.com'] }),
      ),
      contactPhone: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('Phone number of the contra broker contact.'),
        v.metadata({ examples: ['2039126155'] }),
      ),
      accountTitle: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Title of the account.'),
          v.metadata({
            examples: ['Equatex U.S. Inc. For the Benefit of the Plan Participants of UBS AG'],
          }),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 6),
    v.check((input) => Object.keys(input).length <= 9),
  ),
  v.description('Details of the contra (external) broker for the transfer.'),
)

export type ContraBrokerInfoRef = v.InferOutput<typeof ContraBrokerInfoRefSchema>

export const NonDisclosedDetailRefSchema = v.pipe(
  v.pipe(
    v.looseObject({
      tradeDate: v.pipe(
        v.string(),
        v.description('Trade date of the transfer.'),
        v.metadata({ examples: ['2023-07-08'] }),
      ),
      settleDate: v.pipe(
        v.string(),
        v.description('Settlement date of the transfer.'),
        v.metadata({ examples: ['2023-07-18'] }),
      ),
      psetBic: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('Place-of-settlement BIC/SWIFT code.'),
          v.metadata({ examples: ['DTCYUS33XXX'] }),
        ),
      ),
      reagDeagBic: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('Receiving/delivering agent BIC/SWIFT code.'),
          v.metadata({ examples: ['CH100164'] }),
        ),
      ),
      buyerSellBic: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('Buyer/seller BIC/SWIFT code.'),
          v.metadata({ examples: ['320043'] }),
        ),
      ),
      memberAccountId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('Member account identifier at the settlement location.'),
          v.metadata({ examples: ['123456'] }),
        ),
      ),
      safeKeepingAccountId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('Safekeeping account identifier at the settlement location.'),
          v.metadata({ examples: ['123456'] }),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 2),
    v.check((input) => Object.keys(input).length <= 8),
  ),
  v.description('Non-disclosed settlement details for the transfer.'),
)

export type NonDisclosedDetailRef = v.InferOutput<typeof NonDisclosedDetailRefSchema>

export const ComplexAssetTransferInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      direction: v.pipe(
        v.picklist(['IN', 'OUT']),
        v.description('Direction of the transfer (IN or OUT).'),
        v.metadata({ examples: ['IN'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U46377'] }),
      ),
      accountIdAtCurrentBroker: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description("Client's account identifier at the current (contra) broker."),
          v.metadata({ examples: ['7NXXXX0'] }),
        ),
      ),
      quantity: v.pipe(
        v.number(),
        v.description('Quantity of the instrument.'),
        v.metadata({ examples: [1000] }),
      ),
      tradingInstrument: TradingInstrumentRefSchema,
      contraBrokerInfo: ContraBrokerInfoRefSchema,
      nonDisclosedDetail: v.optional(NonDisclosedDetailRefSchema),
    }),
    v.check((input) => Object.keys(input).length >= 6),
    v.check((input) => Object.keys(input).length <= 8),
  ),
  v.description(
    'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  ),
)

export type ComplexAssetTransferInstruction = v.InferOutput<
  typeof ComplexAssetTransferInstructionSchema
>

export const TradingInstrumentV2Schema = v.pipe(
  v.union([
    v.object({
      conid: v.pipe(
        v.number(),
        v.description('Interactive Brokers contract identifier of the instrument.'),
        v.metadata({ examples: [459200101] }),
      ),
    }),
    v.object({
      tradingInstrumentDescription: v.pipe(
        v.pipe(
          v.looseObject({
            securityIdType: v.pipe(
              v.picklist(['CUSIP', 'ISIN', 'CASH']),
              v.description('Type of the security identifier (CUSIP, ISIN, or CASH).'),
              v.metadata({ examples: ['ISIN'] }),
            ),
            securityId: v.pipe(
              v.string(),
              v.description('Security identifier value.'),
              v.metadata({ examples: ['459200101'] }),
            ),
            assetType: v.pipe(
              v.picklist(['STK', 'CASH', 'UNKNOWN', 'BILL', 'BOND', 'FUND', 'OPT', 'WAR']),
              v.description('Asset class of the instrument.'),
              v.metadata({ examples: ['STK'] }),
            ),
          }),
          v.check((input) => Object.keys(input).length <= 3),
        ),
        v.description(
          'Instrument identified by security id and asset type (used when no contract id is supplied).',
        ),
      ),
    }),
  ]),
  v.description('Identifies a security by contract id or by security id and asset type (v2).'),
)

export type TradingInstrumentV2 = v.InferOutput<typeof TradingInstrumentV2Schema>

export const ComplexAssetTransferInstructionV2Schema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      direction: v.pipe(
        v.picklist(['IN', 'OUT']),
        v.description('Direction of the transfer (IN or OUT).'),
        v.metadata({ examples: ['IN'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U46377'] }),
      ),
      accountIdAtCurrentBroker: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description("Client's account identifier at the current (contra) broker."),
          v.metadata({ examples: ['7NXXXX0'] }),
        ),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
      positions: v.pipe(
        v.array(TradingInstrumentV2Schema),
        v.description('Positions to be transferred.'),
      ),
      contraBrokerInfo: ContraBrokerInfoRefSchema,
      nonDisclosedDetail: v.optional(NonDisclosedDetailRefSchema),
    }),
    v.check((input) => Object.keys(input).length >= 5),
    v.check((input) => Object.keys(input).length <= 8),
  ),
  v.description(
    'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  ),
)

export type ComplexAssetTransferInstructionV2 = v.InferOutput<
  typeof ComplexAssetTransferInstructionV2Schema
>

export const CountrySchema = v.partial(
  v.object({
    country: v.string(),
    fee: v.number(),
    currency: v.string(),
    countryCode: v.string(),
    disabled: v.boolean(),
  }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CreateBrowserSessionRequestSchema = v.object({
  credential: v.pipe(v.string(), v.metadata({ examples: ['ddowney2'] })),
  ip: v.pipe(v.string(), v.metadata({ examples: ['10.10.10.10'] })),
})

export type CreateBrowserSessionRequest = v.InferOutput<typeof CreateBrowserSessionRequestSchema>

export const CreateBrowserSessionResponseSchema = v.pipe(
  v.looseObject({
    active: v.optional(v.boolean()),
    url: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['https://www.interactivebrokers.com/sso/...'] })),
    ),
  }),
  v.check((input) => ['access_token'].every((key) => key in input)),
)

export type CreateBrowserSessionResponse = v.InferOutput<typeof CreateBrowserSessionResponseSchema>

export const CreateSessionRequestSchema = v.object({
  credential: v.pipe(v.string(), v.metadata({ examples: ['ddowney2'] })),
  ip: v.pipe(v.string(), v.metadata({ examples: ['10.10.10.10'] })),
  service: v.optional(v.string()),
  alternativeIps: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['10.10.10.11'] }))),
      v.metadata({ examples: [['10.10.10.11', '10.10.10.12']] }),
    ),
  ),
})

export type CreateSessionRequest = v.InferOutput<typeof CreateSessionRequestSchema>

export const CreateSessionResponseSchema = v.object({
  active: v.optional(v.boolean()),
  access_token: v.pipe(v.string(), v.metadata({ examples: ['eyJ0eXAiOiJKV1...'] })),
  token_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Bearer'] }))),
})

export type CreateSessionResponse = v.InferOutput<typeof CreateSessionResponseSchema>

export const DeleteBankInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U399192'] }),
      ),
      bankInstructionName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
        v.description('Name identifying the saved bank instruction / destination.'),
        v.metadata({ examples: ['Test-instruction'] }),
      ),
      bankInstructionMethod: v.pipe(
        v.picklist(['WIRE', 'ACH']),
        v.description('Funding method / payment rail for the bank instruction.'),
        v.metadata({ examples: ['WIRE'] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 5),
    v.check((input) => Object.keys(input).length <= 5),
  ),
  v.description('Request to delete a saved bank instruction.'),
)

export type DeleteBankInstruction = v.InferOutput<typeof DeleteBankInstructionSchema>

export const RecurringInstructionDetailRefSchema = v.pipe(
  v.pipe(
    v.looseObject({
      instructionName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Name of the recurring instruction.'),
        v.metadata({ examples: ['Arkansas-Test'] }),
      ),
      frequency: v.pipe(
        v.picklist(['MONTHLY', 'QUARTERLY', 'YEARLY']),
        v.description('Frequency at which the recurring instruction runs.'),
        v.metadata({ examples: ['MONTHLY'] }),
      ),
      startDate: v.pipe(
        v.string(),
        v.description('Start date of the recurring schedule.'),
        v.metadata({ examples: ['2023-10-16'] }),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.description('End date of the recurring schedule.'),
          v.metadata({ examples: ['2023-10-16'] }),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 3),
    v.check((input) => Object.keys(input).length <= 4),
  ),
  v.description('Recurring schedule configuration for the instruction.'),
)

export type RecurringInstructionDetailRef = v.InferOutput<
  typeof RecurringInstructionDetailRefSchema
>

export const DepositFundsInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U46377'] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
      amount: v.pipe(
        v.pipe(v.number(), v.multipleOf(0.01)),
        v.description('Monetary amount for the transaction.'),
        v.metadata({ examples: [100] }),
      ),
      bankInstructionMethod: v.pipe(
        v.picklist(['ACH', 'WIRE', 'eDDA', 'OPEN_BANKING']),
        v.description('Funding method / payment rail for the bank instruction.'),
        v.metadata({ examples: ['WIRE'] }),
      ),
      openBanking: v.optional(
        v.pipe(
          v.object({
            serviceProvider: v.pipe(
              v.literal('PLAID'),
              v.description('Open banking service provider.'),
              v.metadata({ examples: ['PLAID'] }),
            ),
            plaidOptions: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    completionRedirectUri: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(0)),
                      v.description(
                        "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
                      ),
                      v.metadata({ examples: ['wonderwallet://hosted-link-complete'] }),
                    ),
                    linkDisplayName: v.pipe(
                      v.string(),
                      v.description('Client Name displayed on Plaid Link UI'),
                      v.metadata({ examples: ['WonderWallet'] }),
                    ),
                    isMobileApp: v.pipe(
                      v.boolean(),
                      v.description('Whether the Plaid Link session runs inside a mobile app.'),
                    ),
                  }),
                ),
                v.description('Plaid-specific options.'),
              ),
            ),
          }),
          v.description('Open banking configuration for the deposit.'),
        ),
      ),
      sendingInstitution: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description('Name of the institution sending the funds.'),
          v.metadata({ examples: ['Sending Institution name'] }),
        ),
      ),
      identifier: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description(
            "Represents the remitter's bank account number. This field is mandatory for WIRE deposits with following currencies: ILS, AED, AUD, and INR.",
          ),
          v.metadata({ examples: ['AC523456'] }),
        ),
      ),
      specialInstruction: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description('Free-text special handling instruction.'),
          v.metadata({ examples: ['U46377'] }),
        ),
      ),
      bankInstructionName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
          v.description('Name identifying the saved bank instruction / destination.'),
          v.metadata({ examples: ['Instruction'] }),
        ),
      ),
      senderInstitutionName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description("Name of the sender's institution."),
          v.metadata({ examples: ['Senders Institution name'] }),
        ),
      ),
      iraDepositDetail: v.optional(
        v.pipe(
          v.object({
            iraContributionType: v.pipe(
              v.picklist([
                'ROLLOVER',
                'LATE_ROLLOVER',
                'DIRECT_ROLLOVER',
                'CONTRIBUTION',
                'SPOUSAL_CONTRIBUTION',
                'EMPLOYER_SEP_CONTRIBUTION',
              ]),
              v.description('Type of IRA contribution.'),
              v.metadata({ examples: ['ROLLOVER'] }),
            ),
            iraTaxYearType: v.pipe(
              v.picklist(['CURRENT', 'PRIOR']),
              v.description('Tax year the IRA contribution applies to (CURRENT or PRIOR).'),
              v.metadata({ examples: ['CURRENT'] }),
            ),
            fromIraType: v.pipe(
              v.picklist([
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
              ]),
              v.description('Source IRA type the funds originate from.'),
              v.metadata({ examples: ['TRADITIONAL'] }),
            ),
          }),
          v.description('IRA (US Individual Retirement Account) deposit details.'),
        ),
      ),
      recurringInstructionDetail: v.optional(RecurringInstructionDetailRefSchema),
    }),
    v.check((input) => Object.keys(input).length >= 5),
    v.check((input) => Object.keys(input).length <= 13),
  ),
  v.description(
    'Request to deposit funds into an Interactive Brokers account via ACH, Wire, eDDA, or Open Banking.',
  ),
)

export type DepositFundsInstruction = v.InferOutput<typeof DepositFundsInstructionSchema>

export const PollingInstructionResultSchema = v.pipe(
  v.object({
    clientInstructionId: v.pipe(
      v.number(),
      v.description(
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      ),
      v.metadata({ examples: [1012983] }),
    ),
    instructionType: v.pipe(
      v.picklist([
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
      ]),
      v.description('Type of the instruction.'),
      v.metadata({ examples: ['INTERNAL_CASH_TRANSFER'] }),
    ),
    instructionStatus: v.pipe(
      v.picklist(['PENDING', 'REJECTED', 'PROCESSED']),
      v.description('Processing state of the instruction.'),
      v.metadata({ examples: ['PENDING'] }),
    ),
    instructionId: v.pipe(
      v.number(),
      v.description('Funds and Banking identifier of the instruction.'),
      v.metadata({ examples: [45123654] }),
    ),
    ibReferenceId: v.optional(
      v.pipe(
        v.number(),
        v.description('Interactive Brokers global identifier of the request.'),
        v.metadata({ examples: [23456745] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable note about the result.'),
        v.metadata({ examples: ['Please poll for status after 10 minutes'] }),
      ),
    ),
    details: v.optional(
      v.pipe(
        v.union([
          OpenBankingInstructionResultDetailsSchema,
          WithdrawalInstructionResultDetailsSchema,
        ]),
        v.description(
          'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
        ),
      ),
    ),
    depositDetails: v.optional(
      v.pipe(DepositDetailsSchema, v.description('Present only for the DEPOSIT instruction type.')),
    ),
    error: v.optional(
      v.pipe(
        v.object({
          errorCode: v.pipe(v.string(), v.description('Machine-readable error code.')),
          errorMessage: v.pipe(v.string(), v.description('Human-readable error message.')),
        }),
        v.description('Error details returned when the instruction is rejected.'),
      ),
    ),
    processedTimestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp at which the instruction was processed.'),
      ),
    ),
  }),
  v.description('Result of polling a submitted instruction.'),
)

export type PollingInstructionResult = v.InferOutput<typeof PollingInstructionResultSchema>

export const InstructionPollingResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.number(),
      v.description('HTTP status code for the request.'),
      v.metadata({ examples: [202] }),
    ),
    instructionSetId: v.pipe(
      v.number(),
      v.description('Identifier of the instruction set grouping the submitted instructions.'),
      v.metadata({ examples: [-1988905739] }),
    ),
    instructionResult: v.optional(
      v.pipe(PollingInstructionResultSchema, v.description('Result of the submitted instruction.')),
    ),
  }),
  v.description('Polling response for a submitted instruction.'),
)

export type InstructionPollingResponse = v.InferOutput<typeof InstructionPollingResponseSchema>

export const DepositFundsPollingResultSchema = v.pipe(
  v.intersect([
    PollingInstructionResultSchema,
    v.partial(v.object({ depositDetails: DepositDetailsSchema })),
  ]),
  v.description('Result of polling a deposit funds instruction.'),
)

export type DepositFundsPollingResult = v.InferOutput<typeof DepositFundsPollingResultSchema>

export const DepositFundsPollingResponseSchema = v.pipe(
  v.intersect([
    InstructionPollingResponseSchema,
    v.partial(v.object({ instructionResult: DepositFundsPollingResultSchema })),
  ]),
  v.description('Polling response for a deposit funds instruction.'),
)

export type DepositFundsPollingResponse = v.InferOutput<typeof DepositFundsPollingResponseSchema>

export const TaxVoucherDTOSchema = v.partial(
  v.object({
    requestId: v.string(),
    custAcctId: v.string(),
    corpactionId: v.string(),
    requestState: v.string(),
    fee: v.number(),
    divAmount: v.number(),
    withHeldAmount: v.number(),
    quantity: v.number(),
    countryCode: v.string(),
    year: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    migratedCustAcctId: v.string(),
  }),
)

export type TaxVoucherDTO = v.InferOutput<typeof TaxVoucherDTOSchema>

export const DividendDTOSchema = v.partial(
  v.object({
    currency: v.string(),
    exDate: v.string(),
    payDate: v.string(),
    corpactionId: v.string(),
    country: v.string(),
    isin: v.string(),
    securityDesc: v.string(),
    symbol: v.string(),
    voucher: TaxVoucherDTOSchema,
  }),
)

export type DividendDTO = v.InferOutput<typeof DividendDTOSchema>

export const DwacInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      direction: v.pipe(
        v.literal('IN'),
        v.description('Direction of the transfer (IN or OUT).'),
        v.metadata({ examples: ['IN'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U46377'] }),
      ),
      contraBrokerAccountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description('Account identifier at the contra broker.'),
        v.metadata({ examples: ['12345678A'] }),
      ),
      contraBrokerTaxId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
        v.description('Tax ID associated with the contra broker.'),
        v.metadata({ examples: ['123456789'] }),
      ),
      quantity: v.pipe(
        v.number(),
        v.description('Quantity of the instrument.'),
        v.metadata({ examples: [1000] }),
      ),
      tradingInstrument: TradingInstrumentRefSchema,
      accountTitle: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description('Account title of the receiving account at IBKR.'),
          v.metadata({ examples: ['Title'] }),
        ),
      ),
      referenceId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
          v.description('Client reference identifier for the instruction.'),
          v.metadata({ examples: ['refId'] }),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length <= 9),
  ),
  v.description('Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian).'),
)

export type DwacInstruction = v.InferOutput<typeof DwacInstructionSchema>

export const DwacInstructionV2Schema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      direction: v.pipe(
        v.literal('IN'),
        v.description('Direction of the transfer (IN or OUT).'),
        v.metadata({ examples: ['IN'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U46377'] }),
      ),
      contraBrokerAccountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description('Account identifier at the contra broker.'),
        v.metadata({ examples: ['12345678A'] }),
      ),
      contraBrokerTaxId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
        v.description('Tax ID associated with the contra broker.'),
        v.metadata({ examples: ['123456789'] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
      positions: v.pipe(
        v.array(TradingInstrumentV2Schema),
        v.description('Positions to be transferred.'),
      ),
      accountTitle: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description('Account title of the receiving account at IBKR.'),
          v.metadata({ examples: ['Title'] }),
        ),
      ),
      referenceId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
          v.description('Client reference identifier for the instruction.'),
          v.metadata({ examples: ['refId'] }),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length <= 9),
  ),
  v.description('Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian, v2).'),
)

export type DwacInstructionV2 = v.InferOutput<typeof DwacInstructionV2Schema>

export const EchoResponseSchema = v.object({
  requestMethod: v.pipe(
    v.picklist(['GET', 'POST', 'PATCH', 'PUT']),
    v.metadata({ examples: ['GET'] }),
  ),
  securityPolicy: v.pipe(
    v.picklist(['HTTPS', 'SIGNED_JWT', 'ENCRYPTED_JWE']),
    v.metadata({ examples: ['HTTPS'] }),
  ),
  queryParameters: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{}] }))),
})

export type EchoResponse = v.InferOutput<typeof EchoResponseSchema>

export const EddaInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      bankInstructionName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Name identifying the saved bank instruction / destination.'),
        v.metadata({ examples: ['Instruction Name'] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['CNH'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U2323232'] }),
      ),
      bankBranchCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('Bank branch code.'),
        v.metadata({ examples: ['003'] }),
      ),
      bankAccountNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Bank account number.'),
        v.metadata({ examples: ['132456'] }),
      ),
      bankClearingCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description(
          'Bank clearing code; can be found in the participating bank list returned by the GET API.',
        ),
        v.metadata({ examples: ['003'] }),
      ),
      debtorIdentificationDocumentType: v.pipe(
        v.picklist(['hkId', 'passport', 'chinaId', 'hkMacaoEntryPermit']),
        v.description("Type of the debtor's identification document."),
        v.metadata({ examples: ['hkId'] }),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 8),
    v.check((input) => Object.keys(input).length <= 8),
  ),
  v.description(
    'Request to set up an electronic Direct Debit Authorization (eDDA) bank instruction.',
  ),
)

export type EddaInstruction = v.InferOutput<typeof EddaInstructionSchema>

export const EnumerationResponseSchema = v.partial(
  v.object({ enumerationsType: v.string(), formNumber: v.string(), jsonData: ArrayNodeSchema }),
)

export type EnumerationResponse = v.InferOutput<typeof EnumerationResponseSchema>

export const EnumerationTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    '<ul><li>exchange-bundles - query most up to date list of exchange-bundles for tradingPermissions</li><li>business-and-occupation - list of occupation and employerBusiness for employmentDetails</li><li>employee-track - query most up to date companyId for account. For affiliation details, if company has an existing IBKR Employee Track account</li><li>fin-info-ranges - query most up to date range IDs by currency for annualNetIncome, netWorth, liquidNetWorth</li><li>acats - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>aton - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>market-data - query most up to date values for brokerId and brokerName. Used if funding via ATON Canada extPositionsTransfers</li><li>edd-avt - query questions associated with EDD (Enhanced Due Diligence) or AVT (Additional Verification) tasks assigned to an account</li><li>prohibited-country - view list of prohibited countries. Applicants that reside in prohibited country are restricted from opening an account with IBKR. Error will be thrown IF legalResidenceCountry, OR country (included within Residence, mailingAddress and employerAddress, taxResidency node) is a prohibited country</li><li>employee-plans - view EPA that are linked to master account (applicable IF offering SEP IRA accounts)</li><li>questionnaires - obtain list of questionnaires</li><li>security-questions - obtain list of questions supported for IBKR security questions</li><li>quiz-questions - obtain list of questions associated with IBKR knowledge assessment</li><li>wire-instructions - obtain list of wire instructions</li><li>product-country-bundles - obtain list of product country bundles</li><li>countries - obtain list of countries</li><li>states - obtain list of states</li><li>identification - obtain catalog of required ID documents by country (including MiFIR rules). Pass type=mifir and one or more citizenship params to instead obtain the MiFIR-required ID document(s) for the given citizenship(s)</li></ul>',
  ),
)

export type EnumerationType = v.InferOutput<typeof EnumerationTypeSchema>

export const ExternalPositionTransferSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      type: v.pipe(
        v.literal('FULL'),
        v.description('Transfer type (FULL).'),
        v.metadata({ examples: ['FULL'] }),
      ),
      subType: v.pipe(
        v.picklist(['ACATS', 'ATON']),
        v.description('Asset transfer protocol (ACATS or ATON).'),
        v.metadata({ examples: ['ACATS'] }),
      ),
      brokerId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description('Identifier of the external broker.'),
        v.metadata({ examples: ['0226'] }),
      ),
      brokerName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'Name of the external broker; must exactly match a value from the GET participating brokers API.',
        ),
        v.metadata({ examples: ['Wall Street Financial Group'] }),
      ),
      accountAtBroker: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
        v.description("Client's account number at the external broker."),
        v.metadata({ examples: ['SOL12345'] }),
      ),
      sourceIRAType: v.optional(
        v.pipe(
          v.picklist(['RO', 'RI', 'RT', 'SP', 'ED', 'TH', 'RH', 'SH']),
          v.description('Source IRA type code.'),
          v.metadata({ examples: ['RO'] }),
        ),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U2323232'] }),
      ),
      signature: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description(
          'Client signature authorizing the instruction. Expected to input the account title at IBKR.',
        ),
        v.metadata({ examples: ['John Doe'] }),
      ),
    }),
    v.check((input) => Object.keys(input).length <= 9),
  ),
  v.description('Request to transfer positions from an external broker via ACATS or ATON.'),
)

export type ExternalPositionTransfer = v.InferOutput<typeof ExternalPositionTransferSchema>

export const ExternalPositionTransferV2Schema = v.pipe(
  v.looseObject({
    clientInstructionId: v.pipe(v.number(), v.metadata({ examples: [1012983] })),
    type: v.pipe(v.picklist(['FULL', 'PARTIAL']), v.metadata({ examples: ['PARTIAL'] })),
    subType: v.pipe(v.picklist(['ACATS', 'ATON']), v.metadata({ examples: ['ACATS'] })),
    brokerId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
      v.metadata({ examples: ['0226'] }),
    ),
    brokerName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.metadata({ examples: ['Wall Street Financial Group'] }),
    ),
    accountAtBroker: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
      v.metadata({ examples: ['SOL12345'] }),
    ),
    sourceIRAType: v.optional(
      v.pipe(
        v.picklist(['RO', 'RI', 'RT', 'SP', 'ED', 'TH', 'RH', 'SH']),
        v.metadata({ examples: ['RO'] }),
      ),
    ),
    accountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      v.metadata({ examples: ['U2323232'] }),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
      v.metadata({ examples: ['sample signature'] }),
    ),
    positions: v.pipe(v.array(AcatsPositionV2Schema), v.minLength(1)),
    cash: v.optional(v.pipe(v.array(CashAmountV2Schema), v.minLength(1))),
  }),
  v.check((input) => Object.keys(input).length <= 11),
)

export type ExternalPositionTransferV2 = v.InferOutput<typeof ExternalPositionTransferV2Schema>

export const FileDataSchema = v.partial(v.object({ data: v.object({}), name: v.string() }))

export type FileData = v.InferOutput<typeof FileDataSchema>

export const FileDetailsResponseSchema = v.partial(
  v.object({ accountId: v.string(), requestFileName: v.string(), responseFileName: v.string() }),
)

export type FileDetailsResponse = v.InferOutput<typeof FileDetailsResponseSchema>

export const FopInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      direction: v.pipe(
        v.picklist(['IN', 'OUT']),
        v.description('Direction of the transfer (IN or OUT).'),
        v.metadata({ examples: ['IN'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U46377'] }),
      ),
      contraBrokerAccountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description('Account identifier at the contra broker.'),
        v.metadata({ examples: ['12345678A'] }),
      ),
      contraBrokerDtcCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description('DTC participant code of the contra broker.'),
        v.metadata({ examples: ['534'] }),
      ),
      quantity: v.pipe(
        v.number(),
        v.description('Quantity of the instrument.'),
        v.metadata({ examples: [1000] }),
      ),
      tradingInstrument: TradingInstrumentRefSchema,
    }),
    v.check((input) => Object.keys(input).length <= 7),
  ),
  v.description('Request to transfer a position free of payment (FOP).'),
)

export type FopInstruction = v.InferOutput<typeof FopInstructionSchema>

export const FopInstructionV2Schema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      direction: v.pipe(
        v.picklist(['IN', 'OUT']),
        v.description('Direction of the transfer (IN or OUT).'),
        v.metadata({ examples: ['IN'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U46377'] }),
      ),
      contraBrokerAccountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description('Account identifier at the contra broker.'),
        v.metadata({ examples: ['12345678A'] }),
      ),
      contraBrokerDtcCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description('DTC participant code of the contra broker.'),
        v.metadata({ examples: ['534'] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
      positions: v.pipe(
        v.array(TradingInstrumentV2Schema),
        v.description('Positions to be transferred.'),
      ),
    }),
    v.check((input) => Object.keys(input).length <= 7),
  ),
  v.description('Request to transfer a position free of payment (FOP, v2).'),
)

export type FopInstructionV2 = v.InferOutput<typeof FopInstructionV2Schema>

export const ForbiddenInstructionResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('URI reference identifying the problem type.'),
      v.metadata({ examples: ['/invalid-argument'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Short, human-readable summary of the problem.'),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    status: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('HTTP status code.'),
      v.metadata({ examples: [400] }),
    ),
    detail: v.pipe(
      v.string(),
      v.description('Human-readable explanation of the problem.'),
      v.metadata({
        examples: ["Input is not a JSON Object or doesn't contain all expected fields"],
      }),
    ),
    instructionSetId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier of the instruction set grouping the submitted instructions.'),
      v.metadata({ examples: [8389943] }),
    ),
    instructionResult: v.pipe(
      InstructionErrorResultSchema,
      v.description('Result of the submitted instruction.'),
    ),
  }),
  v.description('Error response returned when the instruction is not permitted.'),
)

export type ForbiddenInstructionResponse = v.InferOutput<typeof ForbiddenInstructionResponseSchema>

export const FormPayloadSchema = v.partial(v.object({ mimeType: v.string(), data: v.string() }))

export type FormPayload = v.InferOutput<typeof FormPayloadSchema>

export const QuestionnaireResponseSchema = v.partial(
  v.object({
    questionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    question: v.string(),
    isMandatoryToAnswer: v.boolean(),
    questionType: v.string(),
    answers: v.array(AnswerResponseSchema),
  }),
)

export type QuestionnaireResponse = v.InferOutput<typeof QuestionnaireResponseSchema>

export const FormDetailsSchema = v.partial(
  v.object({
    formNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sha1Checksum: v.string(),
    dateModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fileName: v.string(),
    language: v.string(),
    formName: v.string(),
    payload: FormPayloadSchema,
    apiSupportedTask: v.boolean(),
    type: v.string(),
    action: v.string(),
    acceptableDocs: v.array(v.string()),
    questionnaire: v.array(QuestionnaireResponseSchema),
    error: ErrorResponseSchema,
    hasError: v.boolean(),
    errorDescription: v.string(),
    fileLength: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type FormDetails = v.InferOutput<typeof FormDetailsSchema>

export const FormFileResponseSchema = v.partial(
  v.object({
    error: ErrorResponseSchema,
    hasError: v.boolean(),
    errorDescription: v.string(),
    fileData: FileDataSchema,
    formDetails: v.array(FormDetailsSchema),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type FormFileResponse = v.InferOutput<typeof FormFileResponseSchema>

export const GetAvailableStmtDatesResponseSchema = v.partial(
  v.object({ data: AvailableStatementDatesDataSchema }),
)

export type GetAvailableStmtDatesResponse = v.InferOutput<
  typeof GetAvailableStmtDatesResponseSchema
>

export const GetAvailableTaxFormsResponseSchema = v.partial(
  v.object({ data: AvailableTaxFormsDataSchema }),
)

export type GetAvailableTaxFormsResponse = v.InferOutput<typeof GetAvailableTaxFormsResponseSchema>

export const GetAvailableTradeConfirmationDatesResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        dataType: v.pipe(v.string(), v.metadata({ examples: ['String'] })),
        value: v.pipe(v.array(v.string()), v.description('available trade confirmation dates')),
      }),
    ),
  }),
)

export type GetAvailableTradeConfirmationDatesResponse = v.InferOutput<
  typeof GetAvailableTradeConfirmationDatesResponseSchema
>

export const GetBrokerListResponseSchema = v.pipe(
  v.object({
    instructionType: v.pipe(
      v.string(),
      v.description('Type of the instruction.'),
      v.metadata({ examples: ['COMPLEX_ASSET_TRANSFER'] }),
    ),
    brokers: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
      v.description('List of supported broker names.'),
    ),
  }),
  v.description('List of brokers supported for asset transfers.'),
)

export type GetBrokerListResponse = v.InferOutput<typeof GetBrokerListResponseSchema>

export const GetParticipatingListResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('Scheme/instruction type the participating bank list applies to.'),
      v.metadata({ examples: ['eDDA'] }),
    ),
    participatingBanks: v.pipe(
      v.array(
        v.object({
          institutionName: v.pipe(
            v.string(),
            v.description('Name of the institution.'),
            v.metadata({ examples: ['WELAB BANK LIMITED'] }),
          ),
          clearingCode: v.pipe(
            v.string(),
            v.description('Clearing code of the institution.'),
            v.metadata({ examples: ['390'] }),
          ),
          BIC: v.pipe(
            v.string(),
            v.description('BIC/SWIFT code of the institution.'),
            v.metadata({ examples: ['WEDIHKHHXXX'] }),
          ),
        }),
      ),
      v.description('List of participating banks.'),
    ),
  }),
  v.description('List of banks participating in a scheme (e.g. eDDA).'),
)

export type GetParticipatingListResponse = v.InferOutput<typeof GetParticipatingListResponseSchema>

export const GetStatementsResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        dataType: v.pipe(v.string(), v.description('the data type of the value after decoding')),
        encoding: v.pipe(v.string(), v.description('encoding used for the value')),
        value: v.pipe(
          v.string(),
          v.description(
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
          ),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description('mimeType of document after decoding and serializing the value'),
        ),
        gzip: v.pipe(
          v.boolean(),
          v.description('content encoding flag. Represents whether the response is compressed'),
        ),
        accept: v.pipe(
          v.string(),
          v.description('specify response media types that are acceptable'),
        ),
      }),
    ),
  }),
)

export type GetStatementsResponse = v.InferOutput<typeof GetStatementsResponseSchema>

export const InsufficientScopeResponseSchema = v.object({
  type: v.pipe(v.string(), v.metadata({ examples: ['/simple'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Forbidden'] })),
  status: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [403] }),
  ),
  detail: v.optional(
    v.pipe(
      v.string(),
      v.metadata({ examples: ['The access token fails to have sufficient scope'] }),
    ),
  ),
})

export type InsufficientScopeResponse = v.InferOutput<typeof InsufficientScopeResponseSchema>

export const InternalCashTransferInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      sourceAccountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Interactive Brokers account the funds are transferred from.'),
        v.metadata({ examples: ['U46377'] }),
      ),
      targetAccountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Interactive Brokers account the funds are transferred to.'),
        v.metadata({ examples: ['U15667'] }),
      ),
      amount: v.pipe(
        v.pipe(v.number(), v.multipleOf(0.01)),
        v.description('Monetary amount for the transaction.'),
        v.metadata({ examples: [123] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['GBP'] }),
      ),
      clientNote: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Optional free-text note attached to the transfer.'),
          v.metadata({ examples: ['Note'] }),
        ),
      ),
      dateTimeToOccur: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
          ),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 5),
    v.check((input) => Object.keys(input).length <= 7),
  ),
  v.description('Request to transfer cash between two Interactive Brokers accounts.'),
)

export type InternalCashTransferInstruction = v.InferOutput<
  typeof InternalCashTransferInstructionSchema
>

export const InternalPositionTransferInstructionSchema = v.pipe(
  v.object({
    clientInstructionId: v.pipe(
      v.number(),
      v.description(
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      ),
      v.metadata({ examples: [1012983] }),
    ),
    sourceAccountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Interactive Brokers account the asset is transferred from.'),
      v.metadata({ examples: ['U46377'] }),
    ),
    targetAccountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Interactive Brokers account the asset is transferred to.'),
      v.metadata({ examples: ['U463756'] }),
    ),
    transferQuantity: v.pipe(
      v.number(),
      v.description('Quantity of the instrument to transfer.'),
      v.metadata({ examples: [100] }),
    ),
    tradingInstrument: TradingInstrumentRefSchema,
    transferPrice: v.optional(
      v.pipe(
        v.pipe(v.number(), v.multipleOf(1e-9)),
        v.description(
          'If transferPrice is provided then tradeDate and settleDate are also required',
        ),
        v.metadata({ examples: [123] }),
      ),
    ),
    tradeDate: v.optional(
      v.pipe(
        v.string(),
        v.description('If tradeDate is provided then settleDate is also required'),
        v.metadata({ examples: ['2025-02-17'] }),
      ),
    ),
    settleDate: v.optional(
      v.pipe(
        v.string(),
        v.description('If settleDate is provided then tradeDate is also required'),
        v.metadata({ examples: ['2025-02-25'] }),
      ),
    ),
  }),
  v.description('Request to transfer a position between two Interactive Brokers accounts.'),
)

export type InternalPositionTransferInstruction = v.InferOutput<
  typeof InternalPositionTransferInstructionSchema
>

export const InternalServerErrorResponseSchema = v.object({
  type: v.pipe(v.string(), v.metadata({ examples: ['/simple'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Internal Server Error'] })),
  status: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [500] }),
  ),
})

export type InternalServerErrorResponse = v.InferOutput<typeof InternalServerErrorResponseSchema>

export const InvalidAccessTokenResponseSchema = v.object({
  type: v.pipe(v.string(), v.metadata({ examples: ['/simple'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })),
  status: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [401] }),
  ),
  detail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['The access token request is invalid'] })),
  ),
})

export type InvalidAccessTokenResponse = v.InferOutput<typeof InvalidAccessTokenResponseSchema>

export const InvalidArgumentSchema = v.object({
  field: v.pipe(v.string(), v.metadata({ examples: ['accountId'] })),
  description: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['Missing required parameter'] })),
  ),
})

export type InvalidArgument = v.InferOutput<typeof InvalidArgumentSchema>

export const IsaTransferInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U1234567'] }),
      ),
      providerName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'Name of the current ISA provider; must exactly match a provider name returned by the GET ISA providers API.',
        ),
        v.metadata({ examples: ['Hargreaves Lansdown'] }),
      ),
      accountAtProvider: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description("Client's account reference at the ISA provider."),
        v.metadata({ examples: ['HL-ACC-9999'] }),
      ),
      totalAmountTransferredInGBP: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.metadata({ examples: [5000] }),
      ),
      authorizationType: v.pipe(
        v.union([
          v.pipe(
            v.any(),
            v.description('Authorize IB to sell all your investments and transfers as cash'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'Authorize IB to transfer eligible investments, sell ineligible investments and transfers as cash',
            ),
          ),
          v.pipe(
            v.any(),
            v.description(
              'Expect IB to further consult with you on ineligible investments. Note that this might add significant delays to the transfer',
            ),
          ),
          v.pipe(v.any(), v.description('Current ISA contains cash only')),
        ]),
        v.description('How the ISA transfer should be authorized/handled.'),
        v.metadata({ examples: ['SELL_INV_AND_TRANSFER_AS_CASH'] }),
      ),
      signature: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Client signature authorizing the instruction.'),
        v.metadata({ examples: ['John Doe'] }),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 7),
    v.check((input) => Object.keys(input).length <= 7),
  ),
  v.description('Request to transfer a UK ISA to Interactive Brokers from another ISA provider.'),
)

export type IsaTransferInstruction = v.InferOutput<typeof IsaTransferInstructionSchema>

export const ListEntryParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        symbol: v.pipe(
          v.string(),
          v.description('Instrument identifier. Format depends on entry type.'),
          v.metadata({ examples: ['ISIN:US0000000000'] }),
        ),
        symboldesc: v.pipe(
          v.string(),
          v.description('Human-readable instrument description.'),
          v.metadata({
            examples: ['Bond, Example Corp - Ultimate Issuer: Example Corp, ISIN: US0000000000'],
          }),
        ),
        val: v.pipe(
          v.string(),
          v.description('Internal entity identifier.'),
          v.metadata({ examples: ['e0000001'] }),
        ),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['symbol', 'symboldesc', 'val'].includes(key) || v.safeParse(v.string(), value).success,
      ),
    ),
  ),
  v.description(
    'Instrument identifier parameters. Keys depend on entry type: ISSUER/CONID entries use `symbol`, `symboldesc`, `val`; INDUSTRY entries use `indgroup`; other types may use different keys.',
  ),
)

export type ListEntryParams = v.InferOutput<typeof ListEntryParamsSchema>

export const ListEntrySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Entry ID.'),
        v.metadata({ examples: [300001] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Example values: ISSUER, CONID, SYMBOL, INDUSTRY.'),
        v.metadata({ examples: ['ISSUER'] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Creation timestamp in epoch milliseconds.'),
        v.metadata({ examples: [-807049216] }),
      ),
      params: ListEntryParamsSchema,
    }),
  ),
  v.description('A single instrument entry in a list.'),
)

export type ListEntry = v.InferOutput<typeof ListEntrySchema>

export const ListDetailsResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('Always `ok` on success.'),
      v.metadata({ examples: ['ok'] }),
    ),
    listId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(2147483647n),
      ),
      v.description('Range 1–2147483647.'),
      v.metadata({ examples: [2001] }),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description('Example values: SYMBOL, CONID, EXCHANGE, SECTOR, ISSUERORCONID.'),
        v.metadata({ examples: ['ISSUERORCONID'] }),
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('List name.'), v.metadata({ examples: ['My Issuer List'] })),
    ),
    description: v.optional(v.pipe(v.nullable(v.string()), v.description('List description.'))),
    entries: v.pipe(
      v.array(ListEntrySchema),
      v.description('Instrument entries. Empty array when none.'),
    ),
  }),
  v.description('Response body for GET /external/listdetails.'),
)

export type ListDetailsResponse = v.InferOutput<typeof ListDetailsResponseSchema>

export const LoginMessageSchema = v.partial(
  v.object({
    recordDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    username: v.string(),
    messageType: v.string(),
    contentId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    state: v.string(),
    description: v.string(),
    tasks: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type LoginMessage = v.InferOutput<typeof LoginMessageSchema>

export const LoginMessageRequestSchema = v.object({
  startDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  offset: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(1000n),
    ),
  ),
  status: v.optional(
    v.picklist(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
  ),
  type: v.optional(v.string()),
})

export type LoginMessageRequest = v.InferOutput<typeof LoginMessageRequestSchema>

export const LoginMessageResponseSchema = v.partial(
  v.object({
    accountId: v.string(),
    clearingStatus: v.string(),
    clearingStatusDescription: v.string(),
    loginMessages: v.array(LoginMessageSchema),
    loginMessagePresent: v.boolean(),
  }),
)

export type LoginMessageResponse = v.InferOutput<typeof LoginMessageResponseSchema>

export const MasterListEntrySchema = v.pipe(
  v.partial(
    v.object({
      listId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('List ID.'),
        v.metadata({ examples: [2001] }),
      ),
      byOperator: v.pipe(
        v.boolean(),
        v.description(
          '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
        ),
      ),
    }),
  ),
  v.description('A single list ID with its creator-type flag.'),
)

export type MasterListEntry = v.InferOutput<typeof MasterListEntrySchema>

export const MasterListIdsResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('Always `ok` on success.'),
      v.metadata({ examples: ['ok'] }),
    ),
    masterUserName: v.pipe(
      v.string(),
      v.description('Echoed from the request.'),
      v.metadata({ examples: ['user1'] }),
    ),
    lists: v.pipe(
      v.array(MasterListEntrySchema),
      v.description(
        "Lists created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
      ),
    ),
  }),
  v.description('Response body for GET /external/listids'),
)

export type MasterListIdsResponse = v.InferOutput<typeof MasterListIdsResponseSchema>

export const MasterRestrictionEntrySchema = v.pipe(
  v.partial(
    v.object({
      restrictionId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Restriction ID.'),
        v.metadata({ examples: [1001] }),
      ),
      byOperator: v.pipe(
        v.boolean(),
        v.description(
          '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
        ),
      ),
    }),
  ),
  v.description('A single restriction ID with its creator-type flag.'),
)

export type MasterRestrictionEntry = v.InferOutput<typeof MasterRestrictionEntrySchema>

export const MasterRestrictionsResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('Always `ok` on success.'),
      v.metadata({ examples: ['ok'] }),
    ),
    masterUserName: v.pipe(
      v.string(),
      v.description('Echoed from the request.'),
      v.metadata({ examples: ['user1'] }),
    ),
    restrictions: v.pipe(
      v.array(MasterRestrictionEntrySchema),
      v.description(
        "Restrictions created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
      ),
    ),
  }),
  v.description('Response body for GET /external/restrids'),
)

export type MasterRestrictionsResponse = v.InferOutput<typeof MasterRestrictionsResponseSchema>

export const MissingRequiredParameterResponseSchema = v.object({
  type: v.pipe(v.string(), v.metadata({ examples: ['/invalid-argument'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
  status: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [400] }),
  ),
  invalidArguments: v.optional(v.array(InvalidArgumentSchema)),
})

export type MissingRequiredParameterResponse = v.InferOutput<
  typeof MissingRequiredParameterResponseSchema
>

export const NoSuchInstructionResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('URI reference identifying the problem type.'),
      v.metadata({ examples: ['/simple'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Short, human-readable summary of the problem.'),
      v.metadata({ examples: ['Not found'] }),
    ),
    status: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('HTTP status code (404).'),
      v.metadata({ examples: [404] }),
    ),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable explanation of the problem.'),
        v.metadata({ examples: ['No such instruction found'] }),
      ),
    ),
  }),
  v.description(
    'Error response returned when the referenced instruction does not exist (HTTP 404).',
  ),
)

export type NoSuchInstructionResponse = v.InferOutput<typeof NoSuchInstructionResponseSchema>

export const NoSuchInstructionSetResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('URI reference identifying the problem type.'),
      v.metadata({ examples: ['/simple'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Short, human-readable summary of the problem.'),
      v.metadata({ examples: ['Not found'] }),
    ),
    status: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('HTTP status code (404).'),
      v.metadata({ examples: [404] }),
    ),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable explanation of the problem.'),
        v.metadata({ examples: ['No such instruction set found'] }),
      ),
    ),
    instructionSetId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier of the instruction set grouping the submitted instructions.'),
      v.metadata({ examples: [8389943] }),
    ),
  }),
  v.description(
    'Error response returned when the referenced instruction set does not exist (HTTP 404).',
  ),
)

export type NoSuchInstructionSetResponse = v.InferOutput<typeof NoSuchInstructionSetResponseSchema>

export const OpenBankingInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U223454'] }),
      ),
      serviceProvider: v.pipe(
        v.literal('PLAID'),
        v.description('Open banking service provider.'),
        v.metadata({ examples: ['PLAID'] }),
      ),
      plaidOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              completionRedirectUri: v.pipe(
                v.pipe(v.string(), v.minCodePoints(0)),
                v.description(
                  "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
                ),
                v.metadata({ examples: ['wonderwallet://hosted-link-complete'] }),
              ),
              linkDisplayName: v.pipe(
                v.string(),
                v.description('Client Name displayed on Plaid Link UI'),
                v.metadata({ examples: ['WonderWallet'] }),
              ),
              isMobileApp: v.pipe(
                v.boolean(),
                v.description('Whether the Plaid Link session runs inside a mobile app.'),
              ),
            }),
          ),
          v.description('Plaid-specific options.'),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 4),
    v.check((input) => Object.keys(input).length <= 5),
  ),
  v.description('Request to link a bank account via an open banking provider.'),
)

export type OpenBankingInstruction = v.InferOutput<typeof OpenBankingInstructionSchema>

export const PendingTaskSchema = v.partial(
  v.object({
    taskNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    formNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    formName: v.string(),
    action: v.string(),
    externalId: v.string(),
    state: v.string(),
    documentRejectReason: v.array(v.string()),
    url: v.string(),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    au10tixCreatedDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    au10tixExpiryDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    entityId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    onlineTask: v.boolean(),
    requiredForApproval: v.boolean(),
    requiredForTrading: v.boolean(),
    questionIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type PendingTask = v.InferOutput<typeof PendingTaskSchema>

export const PendingTasksResponseSchema = v.partial(
  v.object({
    empty: v.boolean(),
    error: ErrorResponseSchema,
    hasError: v.boolean(),
    errorDescription: v.string(),
    accountId: v.string(),
    status: v.string(),
    description: v.string(),
    state: v.string(),
    pendingTasks: v.array(PendingTaskSchema),
    pendingTaskPresent: v.boolean(),
  }),
)

export type PendingTasksResponse = v.InferOutput<typeof PendingTasksResponseSchema>

export const PredefinedDestinationInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      bankInstructionName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Name identifying the saved bank instruction / destination.'),
        v.metadata({ examples: ['Instruction'] }),
      ),
      bankInstructionMethod: v.pipe(
        v.picklist(['LVP', 'SEPA', 'WIRE', 'ACH', 'CPA']),
        v.description('Funding method / payment rail for the bank instruction.'),
        v.metadata({ examples: ['ACH'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U2323232'] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
      financialInstitution: v.pipe(
        v.pipe(
          v.looseObject({
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
              v.description('Name of the financial institution.'),
              v.metadata({ examples: ['SBI BANK'] }),
            ),
            branchCode: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32)),
                v.description('Branch code of the financial institution.'),
              ),
            ),
            branchCodeType: v.optional(
              v.pipe(
                v.picklist(['BSB_AUD', 'BANK_CODE_CAD', 'NONE']),
                v.description('Type of the branch code.'),
                v.metadata({ examples: ['BSB_AUD'] }),
              ),
            ),
            identifier: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)),
              v.description(
                'Identifier of the financial institution (e.g. SWIFT/BIC or IFSC value).',
              ),
              v.metadata({ examples: ['SBIN001000'] }),
            ),
            identifierType: v.pipe(
              v.picklist(['BIC', 'IFSC']),
              v.description('Type of the institution identifier (BIC or IFSC).'),
              v.metadata({ examples: ['BIC'] }),
            ),
            clientAccountId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
              v.description("Client's account identifier at the financial institution."),
              v.metadata({ examples: ['132456789'] }),
            ),
          }),
          v.check((input) => Object.keys(input).length >= 4),
          v.check((input) => Object.keys(input).length <= 6),
        ),
        v.description('Destination financial institution details.'),
      ),
    }),
    v.check((input) => Object.keys(input).length <= 6),
  ),
  v.description('Request to create a predefined withdrawal destination bank instruction.'),
)

export type PredefinedDestinationInstruction = v.InferOutput<
  typeof PredefinedDestinationInstructionSchema
>

export const ProblemDetailResponseSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.url()),
    title: v.string(),
    status: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    detail: v.string(),
    instance: v.pipe(v.string(), v.url()),
  }),
)

export type ProblemDetailResponse = v.InferOutput<typeof ProblemDetailResponseSchema>

export const ProcessDocumentsPayloadSchema = v.partial(
  v.object({ processDocuments: ProcessDocumentsSchema }),
)

export type ProcessDocumentsPayload = v.InferOutput<typeof ProcessDocumentsPayloadSchema>

export const QueryBankInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U399192'] }),
      ),
      bankInstructionMethod: v.pipe(
        v.picklist(['ACH', 'WIRE', 'USACH', 'CAACH', 'SEPA', 'eDDA', 'eGIRO', 'OPEN_BANKING']),
        v.description('Funding method / payment rail for the bank instruction.'),
        v.metadata({ examples: ['WIRE'] }),
      ),
    }),
    v.check((input) => Object.keys(input).length <= 3),
  ),
  v.description('Request to query saved bank instructions for an account.'),
)

export type QueryBankInstruction = v.InferOutput<typeof QueryBankInstructionSchema>

export const QueryBankInstructionResultSchema = v.pipe(
  InstructionResultSchema,
  v.description('Saved bank instructions for an account.'),
)

export type QueryBankInstructionResult = v.InferOutput<typeof QueryBankInstructionResultSchema>

export const QueryBankInstructionResponseSchema = v.pipe(
  v.intersect([
    InstructionPollingResponseSchema,
    v.partial(v.object({ instructionResult: QueryBankInstructionResultSchema })),
  ]),
  v.description('Response containing saved bank instructions for an account.'),
)

export type QueryBankInstructionResponse = v.InferOutput<typeof QueryBankInstructionResponseSchema>

export const QueryIRAContributionsSchema = v.pipe(
  v.object({
    clientInstructionId: v.pipe(
      v.number(),
      v.description(
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      ),
      v.metadata({ examples: [1012983] }),
    ),
    accountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      ),
      v.metadata({ examples: ['U399192'] }),
    ),
    year: v.pipe(
      v.pipe(v.string(), v.codePoints(4)),
      v.description('Contribution tax year.'),
      v.metadata({ examples: ['2003'] }),
    ),
  }),
  v.description('Request to query IRA contribution limits and usage for an account.'),
)

export type QueryIRAContributions = v.InferOutput<typeof QueryIRAContributionsSchema>

export const QueryIRAContributionsResultSchema = v.pipe(
  v.intersect([
    PollingInstructionResultSchema,
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
      ),
      year: v.pipe(v.string(), v.description('Contribution tax year.')),
      iraType: v.pipe(v.string(), v.description('Type of IRA.')),
      contributions: v.pipe(
        v.array(
          v.object({
            maximumContributionLimit: v.pipe(
              v.number(),
              v.description('Maximum contribution allowed for the year.'),
            ),
            yearToDateContribution: v.pipe(
              v.number(),
              v.description('Amount contributed year-to-date.'),
            ),
            allowedContributionLimit: v.pipe(
              v.number(),
              v.description('Remaining allowed contribution.'),
            ),
          }),
        ),
        v.description('List of contribution limit records.'),
      ),
    }),
  ]),
  v.description('IRA contribution limits and usage for an account.'),
)

export type QueryIRAContributionsResult = v.InferOutput<typeof QueryIRAContributionsResultSchema>

export const QueryIRAContributionsResponseSchema = v.pipe(
  v.intersect([
    InstructionPollingResponseSchema,
    v.partial(v.object({ instructionResult: QueryIRAContributionsResultSchema })),
  ]),
  v.description('Response containing IRA contribution information for an account.'),
)

export type QueryIRAContributionsResponse = v.InferOutput<
  typeof QueryIRAContributionsResponseSchema
>

export const QueryRecentInstructionResultSchema = v.pipe(
  v.intersect([
    PollingInstructionResultSchema,
    v.object({
      instructionHistory: v.pipe(
        v.object({
          historyMaxDepthNumberOfDays: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Maximum look-back window, in days.'),
          ),
          historyMaxDepthNumberOfInstruction: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Maximum number of instructions returned.'),
          ),
          result: v.pipe(
            v.object({
              clientInstructionId: v.pipe(
                v.number(),
                v.description(
                  'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
                ),
              ),
              ibInstructionId: v.pipe(
                v.number(),
                v.description('Funds and Banking identifier of the instruction.'),
              ),
              instructionType: v.pipe(v.string(), v.description('Type of the instruction.')),
              requestDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date-time when the instruction was requested.'),
              ),
              status: v.pipe(v.string(), v.description('Processing status.')),
              instructionSetId: v.pipe(
                v.number(),
                v.description(
                  'Identifier of the instruction set grouping the submitted instructions.',
                ),
              ),
            }),
            v.description('List of matching records.'),
          ),
        }),
        v.description('Recent instruction history.'),
      ),
    }),
  ]),
  v.description('Recent instructions for an account.'),
)

export type QueryRecentInstructionResult = v.InferOutput<typeof QueryRecentInstructionResultSchema>

export const QueryRecentInstructionResponseSchema = v.pipe(
  v.intersect([
    InstructionPollingResponseSchema,
    v.partial(v.object({ instructionResult: QueryRecentInstructionResultSchema })),
  ]),
  v.description('Response containing recent instructions for an account.'),
)

export type QueryRecentInstructionResponse = v.InferOutput<
  typeof QueryRecentInstructionResponseSchema
>

export const QueryRecentInstructionsSchema = v.pipe(
  v.object({
    clientInstructionId: v.pipe(
      v.number(),
      v.description(
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      ),
      v.metadata({ examples: [1012983] }),
    ),
    accountId: v.pipe(
      v.string(),
      v.description(
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      ),
      v.metadata({ examples: ['U399192'] }),
    ),
    transactionHistory: v.pipe(
      v.object({
        daysToGoBack: v.pipe(
          v.pipe(v.number(), v.minValue(1)),
          v.description('Number of days to look back for matching instructions.'),
          v.metadata({ examples: [5] }),
        ),
        transactionType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Type of the transaction.'),
            v.metadata({ examples: ['INTERNAL_CASH_TRANSFER'] }),
          ),
        ),
      }),
      v.description('Filter/summary of the transaction history.'),
    ),
  }),
  v.description('Request to query recent instructions for an account.'),
)

export type QueryRecentInstructions = v.InferOutput<typeof QueryRecentInstructionsSchema>

export const QueryRecentRecurringEventResultSchema = v.pipe(
  InstructionResultSchema,
  v.description('Recent occurrences of a recurring instruction.'),
)

export type QueryRecentRecurringEventResult = v.InferOutput<
  typeof QueryRecentRecurringEventResultSchema
>

export const QueryRecentRecurringEventResponseSchema = v.pipe(
  v.intersect([
    InstructionPollingResponseSchema,
    v.partial(v.object({ instructionResult: QueryRecentRecurringEventResultSchema })),
  ]),
  v.description('Response containing recent occurrences of a recurring instruction.'),
)

export type QueryRecentRecurringEventResponse = v.InferOutput<
  typeof QueryRecentRecurringEventResponseSchema
>

export const QueryRecentRecurringEventsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      ibReferenceId: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'Interactive Brokers global identifier of the recurring instruction request.',
        ),
        v.metadata({ examples: [-343872793] }),
      ),
      numberOfTransactions: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(1)),
          v.description('Number of recent transactions to return.'),
          v.metadata({ examples: [15] }),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length <= 3),
  ),
  v.description('Request to query recent occurrences of a recurring instruction.'),
)

export type QueryRecentRecurringEvents = v.InferOutput<typeof QueryRecentRecurringEventsSchema>

export const QueryRecurringInstructionsSchema = v.pipe(
  v.object({
    clientInstructionId: v.pipe(
      v.number(),
      v.description(
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      ),
      v.metadata({ examples: [1012983] }),
    ),
    accountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      ),
      v.metadata({ examples: ['U399192'] }),
    ),
  }),
  v.description('Request to query recurring instructions for an account.'),
)

export type QueryRecurringInstructions = v.InferOutput<typeof QueryRecurringInstructionsSchema>

export const QueryRecurringInstructionsResultSchema = v.pipe(
  InstructionResultSchema,
  v.description('Recurring instructions for an account.'),
)

export type QueryRecurringInstructionsResult = v.InferOutput<
  typeof QueryRecurringInstructionsResultSchema
>

export const QueryRecurringInstructionsResponseSchema = v.pipe(
  v.partial(v.object({ instructionResult: QueryRecurringInstructionsResultSchema })),
  v.description('Response containing recurring instructions for an account.'),
)

export type QueryRecurringInstructionsResponse = v.InferOutput<
  typeof QueryRecurringInstructionsResponseSchema
>

export const QueryWithdrawableAmountsInstructionResultSchema = v.pipe(
  v.intersect([
    PollingInstructionResultSchema,
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
      ),
      currency: v.pipe(v.string(), v.description('ISO 4217 currency code (e.g. "USD").')),
      withdrawableAmount: v.pipe(v.number(), v.description('Amount available to withdraw.')),
      withdrawableAmountNoBorrow: v.pipe(
        v.number(),
        v.description('Amount available to withdraw, excluding borrowing.'),
      ),
      allowedTransferAmountToMaster: v.pipe(
        v.number(),
        v.description('Amount allowed to transfer to the master account.'),
      ),
      allowedTransferAmountToMasterNoBorrow: v.pipe(
        v.number(),
        v.description('Amount allowed to transfer to the master account, excluding borrowing.'),
      ),
    }),
  ]),
  v.description('Withdrawable amounts for an account.'),
)

export type QueryWithdrawableAmountsInstructionResult = v.InferOutput<
  typeof QueryWithdrawableAmountsInstructionResultSchema
>

export const QueryWithdrawableAmountsResponseSchema = v.pipe(
  v.intersect([
    InstructionPollingResponseSchema,
    v.partial(v.object({ instructionResult: QueryWithdrawableAmountsInstructionResultSchema })),
  ]),
  v.description('Response containing withdrawable amounts for an account.'),
)

export type QueryWithdrawableAmountsResponse = v.InferOutput<
  typeof QueryWithdrawableAmountsResponseSchema
>

export const QueryWithdrawableAmountsWithoutOriginHoldResultSchema = v.pipe(
  v.intersect([
    PollingInstructionResultSchema,
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
      ),
      currency: v.pipe(v.string(), v.description('ISO 4217 currency code (e.g. "USD").')),
      withdrawableAmountWithoutOriginationHold: v.pipe(
        v.number(),
        v.description('Amount available to withdraw excluding funds under origination hold.'),
      ),
      withdrawableAmountWithoutOriginationHoldNoBorrow: v.pipe(
        v.number(),
        v.description('Amount available to withdraw excluding origination hold and borrowing.'),
      ),
    }),
  ]),
  v.description('Withdrawable amounts excluding origination hold.'),
)

export type QueryWithdrawableAmountsWithoutOriginHoldResult = v.InferOutput<
  typeof QueryWithdrawableAmountsWithoutOriginHoldResultSchema
>

export const QueryWithdrawableAmountsWithoutOriginHoldResponseSchema = v.pipe(
  v.intersect([
    InstructionPollingResponseSchema,
    v.partial(
      v.object({ instructionResult: QueryWithdrawableAmountsWithoutOriginHoldResultSchema }),
    ),
  ]),
  v.description('Response containing withdrawable amounts excluding origination hold.'),
)

export type QueryWithdrawableAmountsWithoutOriginHoldResponse = v.InferOutput<
  typeof QueryWithdrawableAmountsWithoutOriginHoldResponseSchema
>

export const QueryWithdrawableCashEquitySchema = v.pipe(
  v.object({
    clientInstructionId: v.pipe(
      v.number(),
      v.description(
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      ),
      v.metadata({ examples: [1012983] }),
    ),
    accountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      ),
      v.metadata({ examples: ['U399192'] }),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
      v.description('ISO 4217 currency code (e.g. "USD").'),
      v.metadata({ examples: ['USD'] }),
    ),
  }),
  v.description('Request to query withdrawable cash and equity for an account.'),
)

export type QueryWithdrawableCashEquity = v.InferOutput<typeof QueryWithdrawableCashEquitySchema>

export const QueryWithdrawableCashEquityResultSchema = v.pipe(
  v.intersect([
    PollingInstructionResultSchema,
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
      ),
      currency: v.pipe(v.string(), v.description('ISO 4217 currency code (e.g. "USD").')),
      withdrawableCashAmount: v.pipe(
        v.number(),
        v.description('Cash amount available to withdraw.'),
      ),
      availableEquityValue: v.pipe(
        v.number(),
        v.description('Available equity value of the account.'),
      ),
    }),
  ]),
  v.description('Withdrawable cash and equity for an account.'),
)

export type QueryWithdrawableCashEquityResult = v.InferOutput<
  typeof QueryWithdrawableCashEquityResultSchema
>

export const QueryWithdrawableCashEquityResponseSchema = v.pipe(
  v.intersect([
    InstructionPollingResponseSchema,
    v.partial(v.object({ instructionResult: QueryWithdrawableCashEquityResultSchema })),
  ]),
  v.description('Response containing withdrawable cash and equity for an account.'),
)

export type QueryWithdrawableCashEquityResponse = v.InferOutput<
  typeof QueryWithdrawableCashEquityResponseSchema
>

export const QueryWithdrawableFundsSchema = v.pipe(
  v.any(),
  v.description('Request to query withdrawable funds for an account.'),
)

export type QueryWithdrawableFunds = v.InferOutput<typeof QueryWithdrawableFundsSchema>

export const RegistrationTaskSchema = v.partial(
  v.object({
    externalId: v.string(),
    formNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    formName: v.string(),
    action: v.string(),
    dateCompleted: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    state: v.string(),
    questionIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    warning: v.string(),
    isRequiredForApproval: v.boolean(),
    isCompleted: v.boolean(),
    isDeclined: v.boolean(),
  }),
)

export type RegistrationTask = v.InferOutput<typeof RegistrationTaskSchema>

export const RegistrationTasksResponseSchema = v.partial(
  v.object({
    registrationTaskPresent: v.boolean(),
    empty: v.boolean(),
    error: ErrorResponseSchema,
    hasError: v.boolean(),
    errorDescription: v.string(),
    accountId: v.string(),
    status: v.string(),
    description: v.string(),
    state: v.string(),
    registrationTasks: v.array(RegistrationTaskSchema),
  }),
)

export type RegistrationTasksResponse = v.InferOutput<typeof RegistrationTasksResponseSchema>

export const RequestDetailSchema = v.partial(
  v.object({
    requestId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dateSubmitted: v.string(),
    status: v.string(),
    accountID: v.string(),
    requestType: v.string(),
  }),
)

export type RequestDetail = v.InferOutput<typeof RequestDetailSchema>

export const RequestDetailsRequestSchema = v.object({
  startDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  offset: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(1000n),
    ),
  ),
  status: v.optional(
    v.picklist(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
  ),
})

export type RequestDetailsRequest = v.InferOutput<typeof RequestDetailsRequestSchema>

export const RequestDetailsResponseSchema = v.partial(
  v.object({
    requestDetails: v.array(RequestDetailSchema),
    offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    limit: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type RequestDetailsResponse = v.InferOutput<typeof RequestDetailsResponseSchema>

export const RequestInfoResponseSchema = v.partial(
  v.object({
    requestId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    executedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type RequestInfoResponse = v.InferOutput<typeof RequestInfoResponseSchema>

export const RequiredFormsRequestSchema = v.partial(
  v.object({
    residenceCountry: v.string(),
    accountType: v.string(),
    applicantType: v.string(),
    processType: v.string(),
    ira: v.boolean(),
    iraType: v.string(),
    requestedSYEP: v.boolean(),
    requestedFCBP: v.boolean(),
    additionalAccount: v.boolean(),
    additionalApplicant: v.boolean(),
    mifidCategory: v.string(),
    tradingPermissions: v.array(v.string()),
    capability: v.array(v.string()),
    faTradingAccount: v.boolean(),
  }),
)

export type RequiredFormsRequest = v.InferOutput<typeof RequiredFormsRequestSchema>

export const RequiredFormsResponseSchema = v.partial(
  v.object({
    forms: v.array(v.string()),
    error: ErrorResponseSchema,
    hasError: v.boolean(),
    errorDescription: v.string(),
  }),
)

export type RequiredFormsResponse = v.InferOutput<typeof RequiredFormsResponseSchema>

export const ResponseFileResponseSchema = v.partial(
  v.object({
    isProcessed: v.boolean(),
    name: v.string(),
    data: v.object({}),
    error: ErrorResponseSchema,
    hasError: v.boolean(),
    errorDescription: v.string(),
  }),
)

export type ResponseFileResponse = v.InferOutput<typeof ResponseFileResponseSchema>

export const RuleParamSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    'Rule parameter as a single key-value object. The key is the parameter name (e.g. `orderside`) and the value is the parameter value (e.g. `ALL`).',
  ),
  v.metadata({ examples: [{ orderside: 'ALL' }] }),
)

export type RuleParam = v.InferOutput<typeof RuleParamSchema>

export const RestrictionRuleSchema = v.pipe(
  v.partial(
    v.object({
      ruleId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Rule ID within the restriction.'),
        v.metadata({ examples: [5001] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Example values: CLOSINGONLY, RESTRICTALLORDERS, CONCENTRATIONLIMIT, RESTRICTEDASSETCLASS, ISSUER, CONID, UNDERLYING, WHITELIST.',
        ),
        v.metadata({ examples: ['RESTRICTALLORDERS'] }),
      ),
      validityType: v.pipe(
        v.string(),
        v.description('GTC = Good Till Cancelled, GTD = Good Till Date.'),
        v.metadata({ examples: ['GTC'] }),
      ),
      startDate: v.pipe(
        v.string(),
        v.description('GTD rules only. Format: MM/dd/yyyy.'),
        v.metadata({ examples: ['01/01/2025'] }),
      ),
      endDate: v.pipe(
        v.string(),
        v.description('GTD rules only. Format: MM/dd/yyyy.'),
        v.metadata({ examples: ['12/31/2025'] }),
      ),
      params: v.pipe(
        v.array(RuleParamSchema),
        v.description('Rule parameters. Absent when the rule has no parameters.'),
      ),
    }),
  ),
  v.description(
    'A single rule within a restriction. Field order: `ruleId`, `type`, `validityType`, `startDate`/`endDate` (GTD only), `params` (absent when empty).',
  ),
)

export type RestrictionRule = v.InferOutput<typeof RestrictionRuleSchema>

export const RestrictionDetailsResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('Always `ok` on success.'),
      v.metadata({ examples: ['ok'] }),
    ),
    restrictionId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Echoed from the request.'),
      v.metadata({ examples: [1001] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Restriction name.'),
        v.metadata({ examples: ['My Restriction'] }),
      ),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Restriction description.')),
    ),
    message: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Shown to users when the restriction triggers.'),
      ),
    ),
    applicationType: v.optional(
      v.pipe(
        v.string(),
        v.description('Example values: Restrict.'),
        v.metadata({ examples: ['Restrict'] }),
      ),
    ),
    usageType: v.optional(
      v.pipe(
        v.string(),
        v.description('Example values: Trading, Compliance, Monitor.'),
        v.metadata({ examples: ['Trading'] }),
      ),
    ),
    allowOnly: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Null when not applicable. The value `F` returned by the database is normalized to null.',
        ),
      ),
    ),
    matchAll: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Null when not applicable. The value `F` returned by the database is normalized to null.',
        ),
      ),
    ),
    isWhiteList: v.optional(
      v.pipe(v.string(), v.description('Whitelist flag.'), v.metadata({ examples: ['F'] })),
    ),
    rules: v.pipe(
      v.array(RestrictionRuleSchema),
      v.description('Rules attached to this restriction. Empty array when none.'),
    ),
    tmFrequency: v.optional(
      v.pipe(
        v.string(),
        v.description('Trade-monitoring recurrence. Present only when configured.'),
        v.metadata({ examples: ['Daily'] }),
      ),
    ),
    tmFirstDate: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Trade-monitoring start timestamp in epoch milliseconds. Present only when configured.',
        ),
        v.metadata({ examples: [-807049216] }),
      ),
    ),
  }),
  v.description('Response body for GET /external/restrdetails.'),
)

export type RestrictionDetailsResponse = v.InferOutput<typeof RestrictionDetailsResponseSchema>

export const RestrictionScopeResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('Always `ok` on success.'),
      v.metadata({ examples: ['ok'] }),
    ),
    restrictionId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Echoed from the request.'),
      v.metadata({ examples: [1001] }),
    ),
    scope: v.pipe(
      v.string(),
      v.description(
        "The restriction's scope. One of: `Active For Family`, `Active Except`, `Active For Some`, `Inactive`.",
      ),
      v.metadata({ examples: ['Active For Family'] }),
    ),
    accountIds: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
              ),
            ),
          ),
        ),
        v.description(
          'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
        ),
      ),
    ),
    truncated: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Present only for `Active For Some`. `true` if the account list was capped at the configured limit and more accounts exist beyond it; `false` if the full list was returned. Never present for other scopes (`Active Except` is always returned in full, uncapped).',
        ),
      ),
    ),
  }),
  v.description('Response body for GET /external/restrictionscope'),
)

export type RestrictionScopeResponse = v.InferOutput<typeof RestrictionScopeResponseSchema>

export const SignedJwtEchoRequestSchema = v.partial(
  v.object({ iss: v.pipe(v.string(), v.metadata({ examples: ['prodtester'] })) }),
)

export type SignedJwtEchoRequest = v.InferOutput<typeof SignedJwtEchoRequestSchema>

export const StatusResponseSchema = v.partial(
  v.object({
    requestId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    problemDetail: v.pipe(v.record(v.string(), v.object({})), v.metadata({ writeOnly: true })),
    dateSubmitted: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fileData: FileDataSchema,
  }),
)

export type StatusResponse = v.InferOutput<typeof StatusResponseSchema>

export const StmtRequestSchema = v.object({
  accountId: v.pipe(v.string(), v.description('account id')),
  accountIds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description("array of account id's"),
      v.metadata({ examples: [['U123', 'U456']] }),
    ),
  ),
  startDate: v.pipe(v.string(), v.description('from date')),
  endDate: v.pipe(v.string(), v.description('to date')),
  multiAccountFormat: v.optional(
    v.pipe(
      v.string(),
      v.description('possible values are consolidate, concatenate, or customConsolidate'),
    ),
  ),
  cryptoConsolIfAvailable: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'crypto consolidate flag, If request contains any accounts with crypto segment, will turn request into Crypto Consolidated',
    ),
  ),
  mimeType: v.optional(
    v.pipe(
      v.string(),
      v.description('output format'),
      v.metadata({ examples: ['application/pdf, text/html, or text/csv'] }),
    ),
  ),
  language: v.pipe(
    v.optional(v.string(), 'en'),
    v.description('two character ISO language code'),
    v.metadata({ examples: ['en, fr defaults to en (english)'] }),
  ),
  gzip: v.pipe(
    v.optional(v.boolean(), false),
    v.description('to gzip the whole response pass true'),
  ),
})

export type StmtRequest = v.InferOutput<typeof StmtRequestSchema>

export const SynchronousInstructionResponseSchema = v.pipe(
  InstructionResponseSchema,
  v.description('Response for a synchronously processed instruction.'),
)

export type SynchronousInstructionResponse = v.InferOutput<
  typeof SynchronousInstructionResponseSchema
>

export const TaskActionSchema = v.partial(
  v.object({
    formNumber: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.string(),
    message: v.string(),
  }),
)

export type TaskAction = v.InferOutput<typeof TaskActionSchema>

export const TaskActionResponseSchema = v.partial(
  v.object({ accountId: v.string(), taskAction: v.array(TaskActionSchema) }),
)

export type TaskActionResponse = v.InferOutput<typeof TaskActionResponseSchema>

export const TaxFormRequestSchema = v.object({
  accountId: v.pipe(v.string(), v.description('Account id'), v.metadata({ examples: ['UXXXX'] })),
  year: v.pipe(v.string(), v.description('Tax Year'), v.metadata({ examples: ['2023'] })),
  type: v.pipe(
    v.string(),
    v.description(
      'Tax Form Type (can retrieve available tax documents via /api/v1/tax-documents/available)',
    ),
    v.metadata({ examples: ['ALL,1099,1099R,1042S,8949'] }),
  ),
  format: v.pipe(v.string(), v.description('format'), v.metadata({ examples: ['HTML,CSV,PDF'] })),
  gzip: v.pipe(
    v.optional(v.boolean(), false),
    v.description('to gzip the whole response pass true'),
  ),
})

export type TaxFormRequest = v.InferOutput<typeof TaxFormRequestSchema>

export const TaxFormResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        dataType: v.pipe(v.string(), v.description('the data type of the value after decoding')),
        encoding: v.pipe(v.string(), v.description('encoding used for the value')),
        value: v.pipe(
          v.string(),
          v.description(
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
          ),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description('mimeType of document after decoding and serializing the value'),
        ),
        gzip: v.pipe(
          v.boolean(),
          v.description('content encoding flag. Represents whether the response is compressed'),
        ),
        accept: v.pipe(
          v.string(),
          v.description('specify response media types that are acceptable'),
        ),
      }),
    ),
  }),
)

export type TaxFormResponse = v.InferOutput<typeof TaxFormResponseSchema>

export const TaxVoucherJWTListWrapperSchema = v.partial(
  v.object({ taxVoucherRequests: v.array(TaxVoucherDTOSchema) }),
)

export type TaxVoucherJWTListWrapper = v.InferOutput<typeof TaxVoucherJWTListWrapperSchema>

export const TokenRequestSchema = v.partial(
  v.object({
    scope: v.string(),
    clientAuthenticationMethod: v.picklist([
      'none',
      'private_key_jwt',
      'client_secret_basic',
      'client_secret_post',
    ]),
    clientId: v.string(),
    clientSecret: v.string(),
    clientAssertion: v.string(),
    clientAssertionType: v.string(),
  }),
)

export type TokenRequest = v.InferOutput<typeof TokenRequestSchema>

export const TokenResponseSchema = v.partial(
  v.object({
    access_token: v.pipe(v.string(), v.description('The serialized access token')),
    refresh_token: v.pipe(v.string(), v.description('The serialized refresh token if applicable')),
    id_token: v.pipe(v.string(), v.description('The serialized ID token if applicable')),
    token_type: v.pipe(v.string(), v.description('The token type (e.g., Bearer)')),
    scope: v.pipe(v.string(), v.description('The space-delimited list of granted scopes')),
    expires_in: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of seconds from now until the access token expires'),
    ),
  }),
)

export type TokenResponse = v.InferOutput<typeof TokenResponseSchema>

export const TradeConfirmationRequestSchema = v.object({
  accountId: v.pipe(v.string(), v.description('accound id'), v.metadata({ examples: ['UXXXX'] })),
  startDate: v.pipe(v.string(), v.description('from date'), v.metadata({ examples: ['20230102'] })),
  endDate: v.pipe(v.string(), v.description('to date'), v.metadata({ examples: ['20230115'] })),
  mimeType: v.optional(
    v.pipe(
      v.string(),
      v.description('output format'),
      v.metadata({ examples: ['application/pdf'] }),
    ),
  ),
})

export type TradeConfirmationRequest = v.InferOutput<typeof TradeConfirmationRequestSchema>

export const TradeConfirmationResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        dataType: v.pipe(v.string(), v.description('the data type of the value after decoding')),
        encoding: v.pipe(v.string(), v.description('encoding used for the value')),
        value: v.pipe(
          v.string(),
          v.description(
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
          ),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description('mimeType of document after decoding and serializing the value'),
        ),
        gzip: v.pipe(
          v.boolean(),
          v.description('content encoding flag. Represents whether the response is compressed'),
        ),
        accept: v.pipe(
          v.string(),
          v.description('specify response media types that are acceptable'),
        ),
      }),
    ),
  }),
)

export type TradeConfirmationResponse = v.InferOutput<typeof TradeConfirmationResponseSchema>

export const TraditionalBankInstructionVerificationSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      bankInstructionCode: v.pipe(
        v.picklist(['USACH', 'CAACH', 'ACHUS', 'WIRE']),
        v.description('Code identifying the type of bank instruction.'),
        v.metadata({ examples: ['ACHUS'] }),
      ),
      bankInstructionName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Name identifying the saved bank instruction / destination.'),
        v.metadata({ examples: ['TestInstr'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U453454'] }),
      ),
      pendingInstructionId: v.pipe(
        v.number(),
        v.description('Funds and Banking identifier of the pending instruction being verified.'),
        v.metadata({ examples: [35354345] }),
      ),
      creditAmount1: v.pipe(
        v.number(),
        v.description(
          'First micro-deposit amount used to verify the bank instruction; Order is not important.',
        ),
        v.metadata({ examples: [1] }),
      ),
      creditAmount2: v.pipe(
        v.number(),
        v.description(
          'Second micro-deposit amount used to verify the bank instruction; Order is not important.',
        ),
        v.metadata({ examples: [2] }),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 7),
    v.check((input) => Object.keys(input).length <= 7),
  ),
  v.description('Request to verify a pending bank instruction using micro-deposit amounts.'),
)

export type TraditionalBankInstructionVerification = v.InferOutput<
  typeof TraditionalBankInstructionVerificationSchema
>

export const UnauthorizedAccessResponseSchema = v.object({
  type: v.pipe(v.string(), v.metadata({ examples: ['/simple'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })),
  status: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [402] }),
  ),
  detail: v.optional(
    v.pipe(
      v.string(),
      v.metadata({ examples: ['The request cannot be fulfilled for the account'] }),
    ),
  ),
})

export type UnauthorizedAccessResponse = v.InferOutput<typeof UnauthorizedAccessResponseSchema>

export const UserNameAvailableResponseSchema = v.partial(
  v.object({
    error: ErrorResponseSchema,
    hasError: v.boolean(),
    errorDescription: v.string(),
    isValid: v.boolean(),
    isAvailable: v.boolean(),
    suggestedUserName: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type UserNameAvailableResponse = v.InferOutput<typeof UserNameAvailableResponseSchema>

export const UserRestrictionsResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('Always `ok` on success.'),
      v.metadata({ examples: ['ok'] }),
    ),
    userName: v.pipe(
      v.string(),
      v.description(
        'Echoed from the request. If the supplied `userName` was an alias, the alias is returned as-is.',
      ),
      v.metadata({ examples: ['user1'] }),
    ),
    restrictionIds: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Restriction IDs for the user. Empty array when none.'),
        ),
      ),
      v.description('Restriction IDs for the user. Empty array when none.'),
    ),
  }),
  v.description('Response body for GET /external/restridsforuser'),
)

export type UserRestrictionsResponse = v.InferOutput<typeof UserRestrictionsResponseSchema>

export const WithdrawFundsInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U46377'] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
      amount: v.pipe(
        v.pipe(v.number(), v.multipleOf(0.01)),
        v.description('Monetary amount for the transaction.'),
        v.metadata({ examples: [100] }),
      ),
      bankInstructionName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
        v.description('Name identifying the saved bank instruction / destination.'),
        v.metadata({ examples: ['Instruction'] }),
      ),
      bankInstructionMethod: v.pipe(
        v.picklist(['ACH', 'WIRE', 'SEPA']),
        v.description('Funding method / payment rail for the bank instruction.'),
        v.metadata({ examples: ['WIRE'] }),
      ),
      dateTimeToOccur: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
          ),
        ),
      ),
      iraWithdrawalDetail: v.optional(
        v.pipe(
          v.pipe(
            v.looseObject({
              fedIncomeTaxPercentage: v.pipe(
                v.number(),
                v.description('Federal income tax withholding percentage.'),
                v.metadata({ examples: [12] }),
              ),
              stateIncomeTaxPercentage: v.pipe(
                v.number(),
                v.description('State income tax withholding percentage.'),
                v.metadata({ examples: [10] }),
              ),
              stateCd: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
                v.description('Two-letter US state code for tax withholding.'),
                v.metadata({ examples: ['TE'] }),
              ),
              iraWithholdType: v.pipe(
                v.picklist([
                  'DIRECT_ROLLOVER',
                  'ROTH_DISTRIBUTION',
                  'NORMAL',
                  'EARLY',
                  'DEATH',
                  'EXCESS_CY',
                  'EXCESS_PY',
                  'EXCESS_SC',
                ]),
                v.description('IRA withholding/distribution type.'),
                v.metadata({ examples: ['NORMAL'] }),
              ),
            }),
            v.check((input) => Object.keys(input).length >= 4),
            v.check((input) => Object.keys(input).length <= 4),
          ),
          v.description(
            'IRA (US Individual Retirement Account) withdrawal tax/withholding details.',
          ),
        ),
      ),
      recurringInstructionDetail: v.optional(RecurringInstructionDetailRefSchema),
    }),
    v.check((input) => Object.keys(input).length >= 6),
    v.check((input) => Object.keys(input).length <= 9),
  ),
  v.description('Request to withdraw funds from an Interactive Brokers account.'),
)

export type WithdrawFundsInstruction = v.InferOutput<typeof WithdrawFundsInstructionSchema>

export const WithdrawalBankInstructionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      clientInstructionId: v.pipe(
        v.number(),
        v.description(
          'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        ),
        v.metadata({ examples: [1012983] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description('ISO 4217 currency code (e.g. "USD").'),
        v.metadata({ examples: ['USD'] }),
      ),
      accountId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
        ),
        v.metadata({ examples: ['U223454'] }),
      ),
      sourceDepositInstruction: v.pipe(
        v.object({
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
              v.description('Name of the source deposit instruction.'),
              v.metadata({ examples: ['Test Instruction Name'] }),
            ),
          ),
          type: v.pipe(
            v.literal('OPEN_BANKING'),
            v.description(
              'Type of the source deposit instruction the withdrawal is based on (currently only OPEN_BANKING).',
            ),
            v.metadata({ examples: ['OPEN_BANKING'] }),
          ),
          ibReferenceId: v.optional(
            v.pipe(
              v.number(),
              v.description('Interactive Brokers global identifier of the request.'),
              v.metadata({ examples: [459200101] }),
            ),
          ),
        }),
        v.description('Existing deposit instruction the withdrawal link is based on.'),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 4),
    v.check((input) => Object.keys(input).length <= 4),
  ),
  v.description(
    'Request to create a withdrawal bank instruction based on an existing deposit link.',
  ),
)

export type WithdrawalBankInstruction = v.InferOutput<typeof WithdrawalBankInstructionSchema>

export const AccountAttributesSchema = v.partial(
  v.object({
    'PrepaidCrypto-P': v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether account has a prepaid crypto segment (Crypto Plus) with PAXOS.',
      ),
    ),
    'PrepaidCrypto-Z': v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether account has a prepaid crypto segment (Crypto Plus) with ZEROHASH.',
      ),
    ),
    accountAlias: v.pipe(
      v.nullable(v.string()),
      v.description('User-defined alias assigned to the account for easy identification.'),
    ),
    accountId: v.pipe(
      v.string(),
      v.description('Indicates the identifying number for the account.'),
    ),
    accountStatus: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch timestamp of account opening.'),
    ),
    accountTitle: v.pipe(
      v.string(),
      v.description(
        'A name assigned to the account, typically the account holder name or business entity.',
      ),
    ),
    accountVan: v.pipe(
      v.string(),
      v.description(
        "The account's virtual account number, or otherwise its IB accountId if no VAN is set.",
      ),
    ),
    acctCustType: v.pipe(
      v.string(),
      v.description(
        'Identifies the type of client with which the account is associated, such as an individual or LLC.',
      ),
    ),
    brokerageAccess: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether account can receive live orders (do not mix with paper trading).',
      ),
    ),
    businessType: v.pipe(
      v.picklist([
        'IB_SALES',
        'IB_PROSERVE',
        'FA',
        'FA_CLIENT',
        'INTR_BROK',
        'INTR_BROK_CLIENT',
        'FD_CLIENT',
        'INSTITUTIONAL',
        'IB_DEVELOPERS',
      ]),
      v.description(
        'A descriptor of the nature of the account, reflecting the responsible group within IB.',
      ),
    ),
    category: v.pipe(
      v.string(),
      v.description('Designated account category. Only used in non-standard account structures.'),
    ),
    clearingStatus: v.pipe(
      v.picklist(['A', 'N', 'O', 'C', 'P', 'R', 'E', 'Q']),
      v.description(
        'Status of the account with respect to clearing at IB. O is open, P pending, N new, A abandoned, C closed, R rejected.',
      ),
    ),
    covestor: v.pipe(v.boolean(), v.description('Indicates a Covestor account.')),
    currency: v.pipe(
      v.picklist([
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
      ]),
      v.description('Base currency of the account.'),
    ),
    desc: v.pipe(v.string(), v.description('Internal human-readable description of the account.')),
    displayName: v.pipe(
      v.string(),
      v.description(
        'Displayed name of the account in UI. Will reflect either the accountId or accountAlias, if set.',
      ),
    ),
    faClient: v.pipe(
      v.boolean(),
      v.description('Indicates that the account is managed by a financial advisor.'),
    ),
    ibEntity: v.pipe(
      v.picklist([
        'IBLLC-US',
        'IB-CAN',
        'IB-UK',
        'IB-IE',
        'IB-AU',
        'IB-HK',
        'IB-IN',
        'IB-JP',
        'IB-SG',
      ]),
      v.description('IB business entity under which the account resides.'),
    ),
    id: v.pipe(v.string(), v.description("The account's IB accountId.")),
    noClientTrading: v.pipe(
      v.boolean(),
      v.description('Indicates that trading by the client is disabled in the account.'),
    ),
    parent: v.pipe(
      v.partial(
        v.object({
          accountId: v.pipe(
            v.string(),
            v.description('Account ID of the parent account in a multiplex account structure.'),
          ),
          isMChild: v.pipe(
            v.boolean(),
            v.description('Indicates that the given account is a multiplex child account.'),
          ),
          isMParent: v.pipe(
            v.boolean(),
            v.description('Indicates that the given account is itself a multiplex parent account.'),
          ),
          isMultiplex: v.pipe(
            v.boolean(),
            v.description('Indicates that the account is a multiplex account.'),
          ),
          mmc: v.pipe(v.array(v.any()), v.description('Money manager client.')),
        }),
      ),
      v.description(
        'Describes account relations in partitioned or multiplexed (segemented) account structures.',
      ),
    ),
    trackVirtualFXPortfolio: v.pipe(
      v.boolean(),
      v.description('Indicates that virtual forex positions are tracked in the account.'),
    ),
    tradingType: v.pipe(
      v.picklist(['IRAMRGN', 'FUTNOPT', 'GPMRGN', 'PMRGN', 'STKCASH', 'STKMRGN', 'STKNOPT']),
      v.description(
        'Internal identifier used by IB to reflect the trading permissions of the account.',
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Indicates whether the account exists in production, paper, or demo environments.',
      ),
    ),
  }),
)

export type AccountAttributes = v.InferOutput<typeof AccountAttributesSchema>

export const AccountSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountType: v.pipe(
        v.string(),
        v.description(
          'Describes the unique account type. For standard individual accounts, an empty string is returned.',
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'If the account is currently non-tradeable, a status message will be dispalyed.',
        ),
      ),
      balance: v.pipe(v.number(), v.description('Returns the total account balance.')),
      SMA: v.pipe(v.number(), v.description('Simple Moving Average of the account.')),
      buyingPower: v.pipe(
        v.number(),
        v.description('Total buying power available for the account.'),
      ),
      availableFunds: v.pipe(
        v.number(),
        v.description(
          'The amount of equity you have available for trading. For both the Securities and Commodities segments, this is calculated as: Equity with Loan Value – Initial Margin.',
        ),
      ),
      excessLiquidity: v.pipe(
        v.number(),
        v.description('The amount of cash in excess of the usual requirement in your account.'),
      ),
      netLiquidationValue: v.pipe(
        v.number(),
        v.description('The basis for determining the price of the assets in your account.'),
      ),
      equityWithLoanValue: v.pipe(
        v.number(),
        v.description(
          'The basis for determining whether you have the necessary assets to either initiate or maintain security assets.',
        ),
      ),
      regTLoan: v.pipe(
        v.number(),
        v.description(
          'The Federal Reserve Board regulation governing the amount of credit that broker dealers may extend to clients who borrow money to buy securities on margin.',
        ),
      ),
      securitiesGVP: v.pipe(
        v.number(),
        v.description(
          'Absolute value of the Long Stock Value + Short Stock Value + Long Option Value + Short Option Value + Fund Value.',
        ),
      ),
      totalCashValue: v.pipe(
        v.number(),
        v.description(
          'Cash recognized at the time of trade + futures P&L. This value reflects real-time currency positions, including:\n *  Trades executed directly through the FX market.\n *  Trades executed as a result of automatic IB conversions, which occur when you trade a product in a non-base currency.\n *  Trades deliberately executed to close non-base currency positions using the FXCONV destination.\n',
        ),
      ),
      accruedInterest: v.pipe(
        v.number(),
        v.description(
          'Accrued interest is the interest accruing on a security since the previous coupon date. If a security is sold between two payment dates, the buyer usually compensates the seller for the interest accrued, either within the price or as a separate payment.',
        ),
      ),
      regTMargin: v.pipe(
        v.number(),
        v.description(
          'The initial margin requirements calculated under US Regulation T rules for both the securities and commodities segment of your account.',
        ),
      ),
      initialMargin: v.pipe(
        v.number(),
        v.description('The available initial margin for the account.'),
      ),
      maintenanceMargin: v.pipe(
        v.number(),
        v.description('The available maintenance margin for the account.'),
      ),
      cashBalances: v.pipe(
        v.array(
          v.partial(
            v.object({
              currency: v.pipe(
                v.string(),
                v.description(
                  'The currency the values represent. Base currency represented as "Total (in {BaseCurrency})"\n',
                ),
              ),
              balance: v.pipe(
                v.number(),
                v.description('The total available currency held in the account.'),
              ),
              settledCash: v.pipe(
                v.number(),
                v.description('The available settled cash that can be withdrawn from the account.'),
              ),
            }),
          ),
        ),
        v.description(
          'An array containing balance information for all currencies held by the account.',
        ),
      ),
    }),
  ),
  v.description('Successful return contianing an array of at-a-glance account details.'),
)

export type AccountSummaryResponse = v.InferOutput<typeof AccountSummaryResponseSchema>

export const AdvancedOrderRejectSchema = v.pipe(
  v.partial(
    v.object({
      orderId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The order ID assigned by IB to the rejected order ticket.'),
      ),
      reqId: v.pipe(
        v.string(),
        v.description("IB's internal identifier assigned to the returned message."),
      ),
      dismissable: v.pipe(
        v.array(v.any()),
        v.description('Indicates whether this prompt is dismissable.'),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'Human-readable text of the messages emitted by IB in response to order submission.',
        ),
      ),
      options: v.pipe(
        v.array(v.string()),
        v.description('Choices available to the client in response to the rejection message.'),
      ),
      type: v.pipe(v.string(), v.description('The specific type of message returned.')),
      messageId: v.pipe(
        v.string(),
        v.description('IB internal identifier for the nature or category of the returned message.'),
      ),
      prompt: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the message is a prompt offering a set of decisions, one or more of which may permit the rejected order to be resubmitted.',
        ),
      ),
    }),
  ),
  v.description(
    'Relates a message generated in response to the rejection of the submitted order ticket. In some cases, it may also present a mechanism to resubmit the same order following a prompted decision.',
  ),
)

export type AdvancedOrderReject = v.InferOutput<typeof AdvancedOrderRejectSchema>

export const AlertSchema = v.pipe(
  v.partial(
    v.object({
      order_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The order id (alert id)'),
      ),
      account: v.pipe(v.string(), v.description('The account the alert was attributed to.')),
      alert_name: v.pipe(v.string(), v.description('The requested name for the alert.')),
      alert_active: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(1n), v.literal(0n)]),
        ),
        v.description('Determines if the alert is active [1] or not [0]'),
      ),
      order_time: v.pipe(v.string(), v.description("UTC-formatted time of the alert's creation.")),
      alert_triggered: v.pipe(
        v.boolean(),
        v.description('Confirms if the order is triggered or not.'),
      ),
      alert_repeatable: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(1n), v.literal(0n)]),
        ),
        v.description('Confirms if the alert is enabled to occur more than once.'),
      ),
    }),
  ),
  v.description('An array containing all alerts as separate objects.'),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const AlertActivationRequestSchema = v.object({
  alertId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The alert Identifier'),
  ),
  alertActive: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(1n), v.literal(0n)]),
    ),
    v.description('Set whether or not the alert should be active (1) or inactive (0).'),
  ),
})

export type AlertActivationRequest = v.InferOutput<typeof AlertActivationRequestSchema>

export const AlertActivationResponseSchema = v.partial(
  v.object({
    request_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    order_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
      ),
    ),
    success: v.pipe(v.boolean(), v.description('Displays result status of alert request')),
    text: v.pipe(v.string(), v.description('Response message to clarify success status reason.')),
    failure_list: v.pipe(
      v.string(),
      v.description('If "success" returns false, will list failed order Ids'),
    ),
  }),
)

export type AlertActivationResponse = v.InferOutput<typeof AlertActivationResponseSchema>

export const AlertConditionSchema = v.partial(
  v.object({
    condition_type: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The type of condition set.'),
    ),
    conidex: v.pipe(
      v.string(),
      v.description('Returns conid and exchange in the format "conid@exchange"'),
    ),
    contract_description_1: v.pipe(
      v.string(),
      v.description('Includes relevant descriptions (if applicable).'),
    ),
    condition_operator: v.pipe(v.string(), v.description('Condition operator set for alert.')),
    condition_trigger_method: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('TriggerMethod value set.'),
    ),
    condition_value: v.pipe(v.string(), v.description('Condition value set.')),
    condition_logic_bind: v.pipe(v.boolean(), v.description('Condition logic_bind value set.')),
    condition_time_zone: v.pipe(v.string(), v.description('Condition timeZone value set.')),
  }),
)

export type AlertCondition = v.InferOutput<typeof AlertConditionSchema>

export const AlertCreationRequestSchema = v.object({
  orderId: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('optional; used in case of modification and represent Alert Id'),
    ),
  ),
  alertName: v.pipe(v.string(), v.description('Alert name.')),
  alertMessage: v.pipe(v.string(), v.description('Alert message which will be sent')),
  alertRepeatable: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(0n), v.literal(1n)]),
    ),
    v.description(
      "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
    ),
  ),
  email: v.optional(
    v.pipe(v.string(), v.description('Email address you want to send email alerts to')),
  ),
  expireTime: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
      ),
    ),
  ),
  iTWSOrdersOnly: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('allow (0) or disallow (1) alerts to trigger alerts through the mobile app'),
    ),
  ),
  outsideRth: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.union([v.literal(0n), v.literal(1n)]),
    ),
    v.description(
      'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
    ),
  ),
  sendMessage: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      v.description('allow (1) or disallow (0) alerts to trigger email messages'),
    ),
  ),
  showPopup: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('allow (1) or disallow (0) alerts to trigger TWS Pop-up messages'),
    ),
  ),
  tif: v.pipe(v.picklist(['GTC', 'GTD']), v.description('Time in Force duration of alert.')),
  conditions: v.pipe(
    v.array(
      v.object({
        conidex: v.pipe(
          v.string(),
          v.description('Concatenation of conid and exchange. Formatted as "conid@exchange"'),
          v.metadata({ examples: ['265598@SMART'] }),
        ),
        logicBind: v.pipe(
          v.optional(v.picklist(['a', 'o', 'n']), 'a'),
          v.description(
            'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
          ),
        ),
        operator: v.pipe(
          v.picklist(['>=', '<=', '>', '<', '==']),
          v.description('Indicates whether the trigger should be above or below the given value.'),
        ),
        timeZone: v.optional(
          v.pipe(v.string(), v.description('Only needed for some MTA alert condition.')),
        ),
        triggerMethod: v.pipe(
          v.string(),
          v.description('Pass the string representation of zero, "0"'),
        ),
        type: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([
              v.literal(1n),
              v.literal(3n),
              v.literal(4n),
              v.literal(5n),
              v.literal(6n),
              v.literal(7n),
              v.literal(8n),
              v.literal(9n),
            ]),
          ),
          v.description(
            'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
          ),
        ),
        value: v.pipe(v.optional(v.string(), '*'), v.description('Trigger value based on Type.')),
      }),
    ),
    v.description('Container for all conditions applied for an alert to trigger.'),
  ),
})

export type AlertCreationRequest = v.InferOutput<typeof AlertCreationRequestSchema>

export const AlertCreationResponseSchema = v.partial(
  v.object({
    request_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Not applicable'),
    ),
    order_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The tracking number of the alert. Alert identifier internally referenced as order id.',
      ),
    ),
    success: v.pipe(v.boolean(), v.description('Displays result status of alert request')),
    text: v.pipe(v.string(), v.description('Response message to clarify submission status.')),
    order_status: v.pipe(v.string(), v.description('Not applicable')),
    warning_message: v.pipe(v.string(), v.description("Returns 'null'")),
  }),
)

export type AlertCreationResponse = v.InferOutput<typeof AlertCreationResponseSchema>

export const AlertDeletionResponseSchema = v.partial(
  v.object({
    request_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Not applicable'),
    ),
    order_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
      ),
    ),
    success: v.pipe(v.boolean(), v.description('Displays result status of alert request')),
    text: v.pipe(v.string(), v.description('Response message to clarify success status reason.')),
    failure_list: v.pipe(
      v.string(),
      v.description('If "success" returns false, will list failed order Ids'),
    ),
  }),
)

export type AlertDeletionResponse = v.InferOutput<typeof AlertDeletionResponseSchema>

export const AlertDetailsSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.description("Requestor's account ID")),
      order_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("Alert's tracking ID. Can be used for modifying or deleting alerts."),
      ),
      alertName: v.pipe(v.string(), v.description('Human readable name of the alert.')),
      tif: v.pipe(v.string(), v.description('Time in Force effective for the Alert')),
      expire_time: v.pipe(
        v.string(),
        v.description('Returns the UTC formatted date used in GTD orders.'),
      ),
      alert_active: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(1n), v.literal(0n)]),
        ),
        v.description('Returns if the alert is active [1] or disabled [0].'),
      ),
      alert_repeatable: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns if the alert can be sent more than once.'),
      ),
      alert_email: v.pipe(
        v.string(),
        v.description('Returns the designated email address for sendMessage functionality.'),
      ),
      alert_send_message: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns whether or not the alert will send an email.'),
      ),
      alert_message: v.pipe(
        v.string(),
        v.description('Returns the body content of what your alert will report once triggered'),
      ),
      alert_show_popup: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns whether or not the alert will trigger TWS Pop-up messages'),
      ),
      alert_play_audio: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns whether or not the alert will play audio'),
      ),
      order_status: v.pipe(
        v.picklist(['Presubmitted', 'Submitted']),
        v.description('represent order statusAlways returns "Presubmitted".'),
      ),
      alert_triggered: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns whether or not the alert was triggered yet.'),
      ),
      fg_color: v.pipe(v.string(), v.description('Foreground color. Not applicable to API.')),
      bg_color: v.pipe(v.string(), v.description('Background color. Not applicable to API.')),
      order_not_editable: v.pipe(v.boolean(), v.description('Returns if the order can be edited.')),
      itws_orders_only: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns whether or not the alert will trigger mobile notifications.'),
      ),
      alert_mta_currency: v.pipe(
        v.string(),
        v.description('Returns currency set for MTA alerts. Only valid for alert type 8 & 9.'),
      ),
      alert_mta_defaults: v.pipe(v.string(), v.description('Returns current MTA default values.')),
      tool_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("Tracking ID for MTA alerts only. Returns 'null' for standard alerts."),
      ),
      time_zone: v.pipe(v.string(), v.description('Returned for time-specific conditions.')),
      alert_default_type: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns default type set for alerts. Configured in Client Portal.'),
      ),
      condition_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns the total number of conditions in the alert.'),
      ),
      condition_outside_rth: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Returns whether or not the alert will trigger outside of regular trading hours.',
        ),
      ),
      conditions: v.pipe(v.array(AlertConditionSchema), v.description('Returns all conditions')),
    }),
  ),
  v.description('details of the specified alert'),
)

export type AlertDetails = v.InferOutput<typeof AlertDetailsSchema>

export const AlertsSchema = v.pipe(
  v.array(AlertSchema),
  v.check((input) => new Set(input).size === input.length),
)

export type Alerts = v.InferOutput<typeof AlertsSchema>

export const AlgoParamSchema = v.partial(
  v.object({
    guiRank: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Positional ranking for the algo. Used for Client Portal.'),
    ),
    defaultValue: v.pipe(
      v.union([
        v.string(),
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.boolean(),
        v.number(),
      ]),
      v.description('Default parameter value. Type defined in valueClassName field'),
    ),
    minValue: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    maxValue: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.pipe(v.string(), v.description('Parameter name.')),
    id: v.pipe(v.string(), v.description('Parameter identifier for the algo.')),
    description: v.string(),
    legalStrings: v.pipe(v.array(v.string()), v.description('Allowed values for the parameter.')),
    required: v.pipe(
      v.boolean(),
      v.description('States whether the parameter is required for the given algo order to place.'),
    ),
    valueClassName: v.pipe(
      v.picklist(['String', 'Boolean', 'Time', 'Double', 'Integer']),
      v.description('Returns the variable type of the parameter.'),
    ),
  }),
)

export type AlgoParam = v.InferOutput<typeof AlgoParamSchema>

export const AlgosResponseSchema = v.pipe(
  v.partial(
    v.object({
      algos: v.pipe(
        v.array(
          v.object({
            name: v.pipe(v.string(), v.description('Common name of the algo')),
            id: v.pipe(v.string(), v.description('Algo identifier used for requests.')),
            parameters: v.optional(v.array(AlgoParamSchema)),
          }),
        ),
        v.description('Contains all relevant algos for the contract.'),
      ),
    }),
  ),
  v.description('available algos'),
)

export type AlgosResponse = v.InferOutput<typeof AlgosResponseSchema>

export const AllocationMethodSchema = v.pipe(
  v.optional(v.picklist(['A', 'E', 'N', 'C', 'P', 'R', 'S']), 'N'),
  v.description(
    'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
  ),
)

export type AllocationMethod = v.InferOutput<typeof AllocationMethodSchema>

export const AllocationGroupSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name used to refer to your allocation group. This will be used while placing orders.',
      ),
    ),
    accounts: v.pipe(
      v.array(
        v.partial(
          v.object({
            amount: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The total distribution value for each sub-account for user-defined allocation methods.',
              ),
            ),
            name: v.pipe(v.string(), v.description('The accountId of a given sub-account.')),
          }),
        ),
      ),
      v.description(
        'Contains a series of objects depicting which accounts are involved and, for user-defined allocation methods, the distribution value for each sub-account.',
      ),
    ),
    default_method: AllocationMethodSchema,
  }),
)

export type AllocationGroup = v.InferOutput<typeof AllocationGroupSchema>

export const AllocationGroupsSchema = v.partial(
  v.object({
    data: v.pipe(
      v.array(
        v.partial(
          v.object({
            allocation_method: AllocationMethodSchema,
            size: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Represents the total number of sub-accounts within the group.'),
            ),
            name: v.pipe(v.string(), v.description('The name set for the given allocation group.')),
          }),
        ),
      ),
      v.description('array, which contains all allocation groups under the advisor account'),
    ),
  }),
)

export type AllocationGroups = v.InferOutput<typeof AllocationGroupsSchema>

export const AllocationResponseSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Response identifier.'),
      v.metadata({ examples: ['getAllocation'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'Three character currency code. Currency of NAV values, as specified in the request.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    realtime: v.pipe(
      v.boolean(),
      v.description('true indicates the response is for current day data.'),
    ),
    date: v.pipe(
      v.string(),
      v.description('The as-of date for the NAV and allocations. Formatted as yyyymmdd.'),
      v.metadata({ examples: ['20240611'] }),
    ),
    allocations: v.pipe(
      v.record(
        v.string(),
        v.partial(
          v.object({
            long: v.pipe(
              v.partial(
                v.object({
                  total: v.partial(
                    v.object({
                      nav: v.pipe(v.number(), v.description('Total NAV for long positions.')),
                      weight: v.pipe(
                        v.number(),
                        v.description(
                          'Total weight for long positions. Multiply by 100 to get as percentage.',
                        ),
                      ),
                    }),
                  ),
                  items: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('Identifier for the category.')),
                          name: v.pipe(
                            v.string(),
                            v.description('English display name of the category.'),
                          ),
                          nav: v.pipe(
                            v.number(),
                            v.description('Amount held in this category. Precision 8.'),
                          ),
                          weight: v.pipe(
                            v.number(),
                            v.description(
                              'Proportion of the long portfolio held in this category. Multiply by 100 to get as percentage.',
                            ),
                          ),
                          color: v.pipe(
                            v.string(),
                            v.description('RGB color code in hex format.'),
                            v.metadata({ examples: ['#007aa0'] }),
                          ),
                        }),
                      ),
                    ),
                    v.description('Long allocation entries.'),
                  ),
                }),
              ),
              v.description('Long positions allocation breakdown.'),
            ),
            short: v.pipe(
              v.partial(
                v.object({
                  total: v.partial(
                    v.object({
                      nav: v.pipe(v.number(), v.description('Total NAV for short positions.')),
                      weight: v.pipe(
                        v.number(),
                        v.description(
                          'Total weight for short positions. Multiply by 100 to get as percentage.',
                        ),
                      ),
                    }),
                  ),
                  items: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('Identifier for the category.')),
                          name: v.pipe(
                            v.string(),
                            v.description('English display name of the category.'),
                          ),
                          nav: v.pipe(
                            v.number(),
                            v.description('Amount held in this category. Precision 8.'),
                          ),
                          weight: v.pipe(
                            v.number(),
                            v.description(
                              'Proportion of the short portfolio held in this category. Multiply by 100 to get as percentage.',
                            ),
                          ),
                          color: v.pipe(
                            v.string(),
                            v.description('RGB color code in hex format.'),
                            v.metadata({ examples: ['#007aa0'] }),
                          ),
                        }),
                      ),
                    ),
                    v.description('Short allocation entries.'),
                  ),
                }),
              ),
              v.description('Short positions allocation breakdown.'),
            ),
          }),
        ),
      ),
      v.description(
        'Object keyed by allocation type (FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, or COUNTRY). When type=ALL is requested, multiple keys may be present.\n',
      ),
    ),
    excluded: v.pipe(
      v.array(v.string()),
      v.description('Requested accounts that were not included in the result due to an error.'),
    ),
    warning: v.pipe(v.string(), v.description('Warning message, if any.')),
  }),
)

export type AllocationResponse = v.InferOutput<typeof AllocationResponseSchema>

export const FundsSchema = v.pipe(
  v.partial(
    v.object({
      current_available: v.pipe(
        v.string(),
        v.description('Describes currently avialable funds in your account for trading.'),
      ),
      current_excess: v.pipe(v.string(), v.description('Describes total value of the account.')),
      'Prdctd Pst-xpry Excss': v.pipe(
        v.string(),
        v.description('Displays predicted post-expiration account value.'),
      ),
      'Lk Ahd Avlbl Fnds': v.pipe(
        v.string(),
        v.description('This value reflects your available funds at the next margin change.'),
      ),
      overnight_available: v.pipe(
        v.string(),
        v.description('Describes available funds for overnight trading.'),
      ),
      overnight_excess: v.pipe(
        v.string(),
        v.description(
          'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
        ),
      ),
    }),
  ),
  v.description('Contains commodities specific fund values.'),
)

export type Funds = v.InferOutput<typeof FundsSchema>

export const AvailableFundsResponseSchema = v.pipe(
  v.partial(
    v.object({
      total: v.pipe(
        v.partial(
          v.object({
            current_available: v.pipe(
              v.string(),
              v.description('Describes currently avialable funds in your account for trading.'),
            ),
            current_excess: v.pipe(
              v.string(),
              v.description('Describes total value of the account.'),
            ),
            'Prdctd Pst-xpry Excss': v.pipe(
              v.string(),
              v.description('Displays predicted post-expiration account value.'),
            ),
            'Lk Ahd Avlbl Fnds': v.pipe(
              v.string(),
              v.description('This value reflects your available funds at the next margin change.'),
            ),
            'Lk Ahd Excss Lqdty': v.pipe(
              v.string(),
              v.description(
                '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
              ),
            ),
            overnight_available: v.pipe(
              v.string(),
              v.description('Describes available funds for overnight trading.'),
            ),
            overnight_excess: v.pipe(
              v.string(),
              v.description(
                'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
              ),
            ),
            buying_power: v.pipe(
              v.string(),
              v.description(
                'Describes the total buying power of the account including existing balance with margin.',
              ),
            ),
            leverage: v.pipe(v.string(), v.description('Describes the total combined leverage.')),
            'Lk Ahd Nxt Chng': v.pipe(
              v.string(),
              v.description("Describes when the next 'Look Ahead' calculation will take place."),
            ),
            day_trades_left: v.pipe(
              v.string(),
              v.description(
                'Describes the number of trades remaining before flagging the Pattern Day Trader status. "Unlimited" is used for existing Pattern Day Traders.',
              ),
            ),
          }),
        ),
        v.description('total values'),
      ),
      'Crypto at Paxos': FundsSchema,
      commodities: FundsSchema,
      securities: v.pipe(
        v.partial(
          v.object({
            current_available: v.pipe(
              v.string(),
              v.description('Describes currently avialable funds in your account for trading.'),
            ),
            current_excess: v.pipe(
              v.string(),
              v.description('Describes total value of the account.'),
            ),
            'Prdctd Pst-xpry Excss': v.pipe(
              v.string(),
              v.description('Displays predicted post-expiration account value.'),
            ),
            SMA: v.string(),
            'Lk Ahd Avlbl Fnds': v.pipe(
              v.string(),
              v.description('This value reflects your available funds at the next margin change.'),
            ),
            'Lk Ahd Excss Lqdty': v.pipe(
              v.string(),
              v.description(
                '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
              ),
            ),
            overnight_available: v.pipe(
              v.string(),
              v.description('Describes available funds for overnight trading.'),
            ),
            overnight_excess: v.pipe(
              v.string(),
              v.description(
                'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
              ),
            ),
            leverage: v.pipe(v.string(), v.description('Describes the total combined leverage.')),
          }),
        ),
        v.description('Contains an overview of Security specific fund values.'),
      ),
    }),
  ),
  v.description('Contains a combined overview of Commidity, Security and Crypto fund values.'),
)

export type AvailableFundsResponse = v.InferOutput<typeof AvailableFundsResponseSchema>

export const BondFiltersResponseSchema = v.partial(
  v.object({
    bondFilters: v.pipe(
      v.array(
        v.partial(
          v.object({
            displayText: v.pipe(
              v.picklist(['Maturity Date', 'Issue Date', 'Coupon', 'Currency']),
              v.description(
                'An identifier used to document returned options/values. This can be thought of as a key value.',
              ),
            ),
            columnId: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Used for user interfaces. Internal use only.'),
            ),
            options: v.pipe(
              v.array(
                v.object({
                  text: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'In some instances, a text value will be returned, which indicates the standardized value format such as plaintext dates, rather than solely numerical values.',
                      ),
                    ),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description(
                      'Returns value directly correlating to the displayText key. This may include exchange, maturity date, issue date, coupon, or currency.',
                    ),
                  ),
                }),
              ),
              v.description(
                'Contains all objects with values corresponding to the parent displayText key.',
              ),
            ),
          }),
        ),
      ),
      v.description('Contains all filters pertaining to the given issuerId'),
    ),
  }),
)

export type BondFiltersResponse = v.InferOutput<typeof BondFiltersResponseSchema>

export const BrokerageSessionInitRequestSchema = v.partial(
  v.object({
    publish: v.pipe(
      v.boolean(),
      v.description(
        'publish brokerage session token at the same time when brokerage session initialized. If set false, then session token should be published before calling init. Setting true is preferred way.',
      ),
    ),
    compete: v.pipe(
      v.boolean(),
      v.description(
        'Determines if other brokerage sessions should be disconnected to prioritize this connection.',
      ),
    ),
  }),
)

export type BrokerageSessionInitRequest = v.InferOutput<typeof BrokerageSessionInitRequestSchema>

export const BrokerageSessionStatusSchema = v.partial(
  v.object({
    authenticated: v.pipe(
      v.boolean(),
      v.description('Returns whether your brokerage session is authenticated or not.'),
    ),
    established: v.pipe(
      v.boolean(),
      v.description(
        'Returns whether your brokerage session is fully established and ready to handle requests. Set to true when the login message is received from underlying brokerage infrastructure, indicating authentication is complete and account information is loaded.',
      ),
    ),
    competing: v.pipe(
      v.boolean(),
      v.description(
        'Returns whether you have a competing brokerage session in another connection.',
      ),
    ),
    connected: v.pipe(
      v.boolean(),
      v.description('Returns whether you are connected to the gateway or not.'),
    ),
    message: v.pipe(v.string(), v.description('A message about your authenticate status if any.')),
    MAC: v.pipe(v.string(), v.description('Device MAC information.')),
    serverInfo: v.partial(
      v.object({
        serverName: v.pipe(
          v.string(),
          v.description('IBKR server information. Internal use only.'),
        ),
        serverVersion: v.pipe(
          v.string(),
          v.description('IBKR version information. Internal use only.'),
        ),
      }),
    ),
    hardware_info: v.pipe(v.string(), v.description('Client Portal use only.')),
    fail: v.pipe(
      v.string(),
      v.description('Returns the reason for failing to retrieve authentication status.'),
    ),
  }),
)

export type BrokerageSessionStatus = v.InferOutput<typeof BrokerageSessionStatusSchema>

export const TwsInvestDivestCashTransferSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.description('Account the cash transfer applies to.')),
      amt: v.pipe(v.string(), v.description('Amount of cash to transfer, expressed in `ccy`.')),
      batchNumber: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Batch grouping used to order the submitted transfers.'),
      ),
      ccy: v.pipe(v.string(), v.description('Currency of the cash transfer (ISO 4217).')),
      destinationModel: v.pipe(v.string(), v.description('Model receiving the cash.')),
      sourceModel: v.pipe(
        v.string(),
        v.description('Model supplying the cash (e.g. `Core` for the independent cash pool).'),
      ),
    }),
  ),
  v.description(
    'Cash transfer between a source and destination model produced by the TWS invest/divest planner.',
  ),
)

export type TwsInvestDivestCashTransfer = v.InferOutput<typeof TwsInvestDivestCashTransferSchema>

export const CashAnalyzerResponseSchema = v.pipe(
  v.partial(
    v.object({
      cashTransfers: v.pipe(
        v.array(TwsInvestDivestCashTransferSchema),
        v.description('Cash transfers required by the current allocation plan.'),
      ),
      error: v.pipe(
        v.nullable(v.string()),
        v.description('Error message produced by the analyzer, or `null` if none.'),
      ),
      fxconvorders: v.pipe(
        v.array(v.object({})),
        v.description('FX conversion orders required to fund the plan.'),
      ),
      marginWarning: v.pipe(
        v.boolean(),
        v.description('True if the plan would trigger a margin warning.'),
      ),
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier echoed from the originating request.'),
      ),
      subscriptionStatus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Describes if the model is in polling mode.'),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Signifies that the analyzer completed successfully.'),
      ),
      transfersInstructionId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
        ),
      ),
    }),
  ),
  v.description(
    'Response envelope returned by `/fa/model/cash-analyzer`, summarizing the cash transfers, FX conversion orders, and margin warnings for the currently pending model allocation plan.\n',
  ),
)

export type CashAnalyzerResponse = v.InferOutput<typeof CashAnalyzerResponseSchema>

export const CategoryTreeResponseSchema = v.partial(
  v.object({
    categories: v.pipe(
      v.partial(
        v.object({
          categoryId: v.pipe(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('Category name.')),
                parent_id: v.pipe(
                  v.string(),
                  v.description('Identifier of parent category (if applicable).'),
                ),
                markets: v.pipe(
                  v.partial(
                    v.object({
                      name: v.pipe(v.string(), v.description("Market contract's full name.")),
                      symbol: v.pipe(
                        v.string(),
                        v.description("Market contract's trading symbol."),
                      ),
                      exchange: v.pipe(
                        v.string(),
                        v.description("Market contract's listing exchange."),
                      ),
                      conid: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('Market contract identifier.'),
                      ),
                    }),
                  ),
                  v.description('List of affiliated markets (if applicable).'),
                ),
              }),
            ),
            v.description('Category identifier.'),
          ),
        }),
      ),
      v.description('A JSON object containing all category IDs and their relevant information.'),
    ),
  }),
)

export type CategoryTreeResponse = v.InferOutput<typeof CategoryTreeResponseSchema>

export const IndividualComboPositionSchema = v.partial(
  v.object({
    acctId: v.pipe(
      v.string(),
      v.description('IB accountId of an account with a position in the requested conid.'),
    ),
    assetClass: v.pipe(v.string(), v.description('Asset class of the requested instrument.')),
    avgCost: v.pipe(v.number(), v.description("The account's average cost for its position.")),
    avgPrice: v.pipe(v.number(), v.description("The account's average price for its position.")),
    conExchMap: v.array(v.any()),
    conid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('IB contract ID for the instrument.'),
    ),
    contractDesc: v.pipe(
      v.string(),
      v.description('Human-readable description of the instrument.'),
    ),
    currency: v.pipe(v.string(), v.description('Currency in which the instrument trades.')),
    exchs: v.nullable(v.object({})),
    exerciseStyle: v.pipe(v.nullable(v.string()), v.description('Style of exercise for options.')),
    expiry: v.pipe(v.string(), v.description('Expiration of instrument, if applicable.')),
    mktPrice: v.pipe(
      v.number(),
      v.description("Current market price of the instrument, in the instrument's currency."),
    ),
    mktValue: v.pipe(
      v.number(),
      v.description(
        "Current market value of the account's position in the instrument, in the instrument's currency.",
      ),
    ),
    multiplier: v.pipe(v.number(), v.description("Instrument's multiplier, if applicable.")),
    position: v.pipe(v.number(), v.description('Size of position in units of instrument.')),
    putOrCall: v.pipe(
      v.picklist(['P', 'C', 'None']),
      v.description('The right of an options contract, if applicable.'),
    ),
    realizedPnl: v.pipe(
      v.number(),
      v.description("Realized PnL for the instrument in the instrument's currency."),
    ),
    strike: v.pipe(v.string(), v.description('Strike price, if applicable. Returned as string.')),
    undConid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Contract ID of underlying instrument, if applicable.'),
    ),
    unrealizedPnl: v.pipe(
      v.number(),
      v.description('Unrealized PnL for the instrument in the account.'),
    ),
  }),
)

export type IndividualComboPosition = v.InferOutput<typeof IndividualComboPositionSchema>

export const ComboPositionResponseSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('The ratio and conids included in the position.'),
        ),
        legs: v.pipe(
          v.array(
            v.partial(
              v.object({
                conid: v.pipe(v.string(), v.description('Contract identifier of the given leg.')),
                ratio: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Ratio of the leg compared to the quantity.'),
                ),
              }),
            ),
          ),
          v.description('List of the legs that make up a position.'),
        ),
        name: v.pipe(v.string(), v.description('Internal identifier of a combination position.')),
        positions: v.pipe(
          v.array(IndividualComboPositionSchema),
          v.description('List of the positions that make up a combination.'),
        ),
      }),
    ),
  ),
  v.description('Array of objects each containing a single combo position.'),
)

export type ComboPositionResponse = v.InferOutput<typeof ComboPositionResponseSchema>

export const ContractInfoSchema = v.partial(
  v.object({
    cfi_code: v.pipe(v.string(), v.description('Classification of Financial Instrument codes')),
    symbol: v.pipe(v.string(), v.description('Underlying symbol')),
    cusip: v.pipe(
      v.nullable(v.string()),
      v.description('Returns the CUSIP for the given instrument. Only used in BOND trading.'),
    ),
    expiry_full: v.pipe(v.string(), v.description('Returns the expiration month of the contract.')),
    con_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Indicates the contract identifier of the given contract.'),
    ),
    maturity_date: v.pipe(
      v.string(),
      v.description('Indicates the final maturity date of the given contract.'),
    ),
    industry: v.pipe(v.string(), v.description('Specific group of companies or businesses.')),
    instrument_type: v.pipe(v.string(), v.description('Asset class of the instrument.')),
    trading_class: v.pipe(v.string(), v.description('Designated trading class of the contract.')),
    valid_exchanges: v.pipe(
      v.string(),
      v.description('Comma separated list of support exchanges or trading venues.'),
    ),
    allow_sell_long: v.pipe(v.boolean(), v.description('Allowed to sell shares you own.')),
    is_zero_commission_security: v.pipe(
      v.boolean(),
      v.description('Indicates if the contract supports zero commission trading.'),
    ),
    local_symbol: v.pipe(
      v.string(),
      v.description("Contract's symbol from primary exchange. For options it is the OCC symbol."),
    ),
    contract_clarification_type: v.string(),
    classifier: v.string(),
    currency: v.pipe(v.string(), v.description('Base currency contract is traded in.')),
    text: v.pipe(
      v.string(),
      v.description('Indicates the display name of the contract, as shown with Client Portal.'),
    ),
    underlying_con_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Underlying contract identifier for the requested contract.'),
    ),
    r_t_h: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the contract can be traded outside regular trading hours or not.',
      ),
    ),
    multiplier: v.pipe(v.string(), v.description('Indicates the multiplier of the contract.')),
    underlying_issuer: v.pipe(v.string(), v.description('Indicates the issuer of the underlying.')),
    contract_month: v.pipe(
      v.string(),
      v.description('Indicates the year and month the contract expires.'),
    ),
    company_name: v.pipe(v.string(), v.description('Indicates the name of the company or index.')),
    smart_available: v.pipe(
      v.boolean(),
      v.description('Indicates if the contract can be smart routed or not.'),
    ),
    exchange: v.pipe(
      v.string(),
      v.description('Indicates the primary exchange for which the contract can be traded.'),
    ),
    category: v.pipe(
      v.string(),
      v.description('Indicates the industry category of the instrument.'),
    ),
  }),
)

export type ContractInfo = v.InferOutput<typeof ContractInfoSchema>

export const ContractRulesSchema = v.pipe(
  v.partial(
    v.object({
      algoEligible: v.pipe(
        v.boolean(),
        v.description('Indicates if the contract can trade algos or not.'),
      ),
      allOrNoneEligible: v.pipe(
        v.boolean(),
        v.description('indicates all or non option is eligible for given contract.'),
      ),
      costReport: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether or not a cost report has been requested (Client Portal only).',
        ),
      ),
      canTradeAcctIds: v.pipe(
        v.array(v.string()),
        v.description('Indicates permitted accountIDs that may trade the contract.'),
      ),
      error: v.pipe(
        v.nullable(v.string()),
        v.description(
          'If rules information can not be received for any reason, it will be expressed here.',
        ),
      ),
      orderTypes: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('Indicates permitted order types for use with standard quantity trading.'),
      ),
      ibAlgoTypes: v.pipe(
        v.array(
          v.picklist([
            'limit',
            'stop_limit',
            'lit',
            'trailing_stop_limit',
            'relative',
            'marketonclose',
            'limitonclose',
          ]),
        ),
        v.description('Indicates permitted algo types for use with the given contract.'),
      ),
      fraqTypes: v.pipe(
        v.array(
          v.picklist([
            'limit',
            'market',
            'stop',
            'stop_limit',
            'mit',
            'lit',
            'trailing_stop',
            'trailing_stop_limit',
          ]),
        ),
        v.description('Indicates permitted order types for use with fractional trading.'),
      ),
      forceOrderPreview: v.pipe(
        v.boolean(),
        v.description('Indicates if the order preview is forced upon the user before submission.'),
      ),
      cqtTypes: v.pipe(
        v.array(
          v.picklist([
            'limit',
            'market',
            'stop',
            'stop_limit',
            'mit',
            'lit',
            'trailing_stop',
            'trailing_stop_limit',
          ]),
        ),
        v.description('Indicates accepted order types for use with cash quantity.'),
      ),
      orderDefaults: v.pipe(
        v.partial(
          v.object({
            LMT: v.partial(
              v.object({
                LP: v.pipe(v.string(), v.description('Indicates a Limit Price default value.')),
              }),
            ),
          }),
        ),
        v.description('Indicates default order type for the given security type.'),
      ),
      orderTypesOutside: v.pipe(
        v.array(v.picklist(['limit', 'stop_limit', 'lit', 'trailing_stop_limit', 'relative'])),
        v.description('Indicates permitted order types for use outside of regular trading hours.'),
      ),
      defaultSize: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Default total quantity value for orders.'),
      ),
      cashSize: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Default cash value quantity.'),
      ),
      sizeIncrement: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Indicates quantity increase for the contract.'),
      ),
      tifTypes: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'Defines supported time in force values by order types.  Returned in the format of `{TIF}/{OrderType},{OrderType}`. If an `a` is displayed, the tif is supported with algos. If an `o` is displayed, the tif is supported outside of regular trading hours.\n',
            ),
          ),
        ),
        v.description('Indicates allowed tif types supported for the contract.'),
      ),
      fractionsInTif: v.pipe(
        v.boolean(),
        v.description(
          'When true, fractional and cash-quantity support depends on the TIF.  Fractional size is allowed only if the selected tifTypes entry has fqt and the order type is in fraqTypes.  Cash quantity is allowed only if the entry has cqt and the order type is cqtTypes. When the field is absent, the existing behavior applies.\n',
        ),
      ),
      tifDefaults: v.pipe(
        v.partial(
          v.object({
            TIF: v.pipe(
              v.picklist(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']),
              v.description('The default TIF type for orders.'),
            ),
            SIZE: v.pipe(v.string(), v.description('The default size value for orders.')),
            DEFAULT_ACCT: v.pipe(v.string(), v.description('default account (multi account only)')),
            PMALGO: v.boolean(),
          }),
        ),
        v.description(
          "Object containing details about your TIF value defaults. These defaults can be viewed and modified in TWS's within the Global Configuration.\n",
        ),
      ),
      limitPrice: v.pipe(v.number(), v.description('Default limit price for the given contract.')),
      stopPrice: v.pipe(v.number(), v.description('Default stop price for the given contract.')),
      orderOrigination: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Order origin designation for US securities options and Options Clearing Corporation',
        ),
      ),
      preview: v.pipe(
        v.boolean(),
        v.description('Indicates if the order preview is required (for client portal only)'),
      ),
      displaySize: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Standard display increment rule for the instrument.'),
      ),
      fraqInt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Indicates decimal places for fractional order size.'),
      ),
      cashCcy: v.pipe(v.string(), v.description('Indicates base currency for the instrument.')),
      cashQtyIncr: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Indicates cash quantity increment rules.'),
      ),
      priceMagnifier: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          "Signifies the magnifier of a given contract. This is separate from the price multiplier, and will typically return 'null'\n",
        ),
      ),
      negativeCapable: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the value of the contract can be negative (true) or if it is always positive (false).',
        ),
      ),
      incrementType: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Indicates the type of increment style.'),
      ),
      incrementRules: v.pipe(
        v.array(
          v.partial(
            v.object({
              lowerEdge: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
                ),
              ),
              increment: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The price of the instrument must be submitted as a mulitple of the increment value.',
                ),
              ),
            }),
          ),
        ),
        v.description('Indicates increment rule values including lowerEdge and increment value.'),
      ),
      hasSecondary: v.boolean(),
      modTypes: v.pipe(
        v.array(v.any()),
        v.description('Lists the available order types supported when modifying the order.'),
      ),
      increment: v.pipe(v.number(), v.description('Minimum increment values for prices')),
      incrementDigits: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of decimal places to indicate the increment value.'),
      ),
    }),
  ),
  v.description('detailed contract information'),
)

export type ContractRules = v.InferOutput<typeof ContractRulesSchema>

export const CurrencyPairsSchema = v.record(
  v.string(),
  v.array(
    v.partial(
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description('The official symbol of the given currency pair.'),
        ),
        conid: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The official contract identifier of the given currency pair.'),
        ),
        ccyPair: v.pipe(v.string(), v.description('Returns the symbol counterpart.')),
      }),
    ),
  ),
)

export type CurrencyPairs = v.InferOutput<typeof CurrencyPairsSchema>

export const DeliveryOptionsSchema = v.partial(
  v.object({
    E: v.pipe(
      v.array(
        v.partial(
          v.object({
            NM: v.pipe(v.string(), v.description('Returns the human readable device name.')),
            I: v.pipe(v.string(), v.description('Returns the deice identifier.')),
            UI: v.pipe(v.string(), v.description('Returns the unique device ID.')),
            A: v.pipe(v.string(), v.description('Device is enabled or not.')),
          }),
        ),
      ),
      v.description('Returns an array of device information.'),
    ),
    M: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Email option is enabled or not.'),
    ),
  }),
)

export type DeliveryOptions = v.InferOutput<typeof DeliveryOptionsSchema>

export const DetailedContractInformationSchema = v.pipe(
  v.partial(
    v.looseObject({
      currencyType: v.pipe(
        v.string(),
        v.description(
          'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
        ),
      ),
      rc: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns the data identifier (Internal Use Only).'),
      ),
      view: v.pipe(
        v.array(v.string()),
        v.description('Returns the accountIds being viewed and returned.'),
      ),
      nd: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns the total data points.'),
      ),
      id: v.pipe(
        v.string(),
        v.description('Returns the request identifier, getPerformanceAllPeriods.'),
      ),
      included: v.pipe(
        v.array(v.string()),
        v.description('Returns an array containing accounts reviewed.'),
      ),
      pm: v.pipe(
        v.string(),
        v.description('Portfolio Measure. Used to indicate TWR or MWR values returned.'),
      ),
    }),
  ),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['currencyType', 'rc', 'view', 'nd', 'id', 'included', 'pm'].includes(key) ||
        v.safeParse(
          v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  lastSuccessfulUpdate: v.pipe(
                    v.string(),
                    v.description(
                      'Returns the datetime in EST of the last successful call to the /pa endpoint.',
                    ),
                  ),
                  start: v.pipe(
                    v.string(),
                    v.description('Returns the start date of the request range.'),
                  ),
                  periods: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Returns the valid period values returned by the /pa/allperiods endpoint.',
                    ),
                  ),
                  end: v.pipe(
                    v.string(),
                    v.description('Returns the end date of the request range.'),
                  ),
                  baseCurrency: v.pipe(
                    v.string(),
                    v.description('Clarifies the base currency of the primary accountId.'),
                  ),
                }),
              ),
              v.check((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['lastSuccessfulUpdate', 'start', 'periods', 'end', 'baseCurrency'].includes(
                      key,
                    ) ||
                    v.safeParse(
                      v.pipe(
                        v.partial(
                          v.object({
                            cps: v.pipe(
                              v.array(v.number()),
                              v.description(
                                'Returns the object containing the Cumulative performance data. Correlates to the same index position of data reutnred by the "nav" field.',
                              ),
                            ),
                            dates: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'Returns the dates corresponding to the frequency of data.',
                              ),
                            ),
                            freq: v.pipe(
                              v.string(),
                              v.description('Returns the determining frequency of the data range.'),
                            ),
                            nav: v.pipe(
                              v.array(v.number()),
                              v.description(
                                'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
                              ),
                            ),
                            startNav: v.pipe(
                              v.partial(
                                v.object({
                                  date: v.pipe(
                                    v.string(),
                                    v.description(
                                      "Returns the starting date for the current period's NAV range.",
                                    ),
                                  ),
                                  val: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.description(
                                      'Returns the inital NAV value of {Period Range} from the current date.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Returns the starting data for the current NAV details.',
                              ),
                            ),
                          }),
                        ),
                        v.description('Returns the performance data for the given period value.'),
                      ),
                      value,
                    ).success,
                ),
              ),
            ),
            v.description('Contains the relevant performance data for the specified accountId.'),
          ),
          value,
        ).success,
    ),
  ),
)

export type DetailedContractInformation = v.InferOutput<typeof DetailedContractInformationSchema>

export const DisclaimerInfoSchema = v.partial(
  v.object({
    FC: v.pipe(v.string(), v.description('Returns the Typecode for the given disclaimer.')),
    DT: v.pipe(v.string(), v.description('Returns the Disclaimer message.')),
  }),
)

export type DisclaimerInfo = v.InferOutput<typeof DisclaimerInfoSchema>

export const DynAccountSearchResponseSchema = v.partial(
  v.object({
    matchedAccounts: v.pipe(
      v.array(
        v.partial(
          v.object({
            accountId: v.pipe(
              v.string(),
              v.description(
                'Returns a matching account ID that corresponds to the matching value.',
              ),
            ),
            alias: v.pipe(
              v.string(),
              v.description(
                'Returns the corresponding alias or alternative name for the specific account ID. May be a duplicate of the accountId value in most cases.',
              ),
            ),
            allocationId: v.pipe(
              v.string(),
              v.description('Returns the allocation identifier used internally for the account.'),
            ),
          }),
        ),
      ),
      v.description(
        'Contains a series of objects that pertain to the account information requested.',
      ),
    ),
    pattern: v.pipe(v.string(), v.description('Displays the searchPattern used for the request.')),
  }),
)

export type DynAccountSearchResponse = v.InferOutput<typeof DynAccountSearchResponseSchema>

export const ErrorOnlyResponseSchema = v.partial(
  v.object({ error: v.pipe(v.string(), v.description('error reason')) }),
)

export type ErrorOnlyResponse = v.InferOutput<typeof ErrorOnlyResponseSchema>

export const ErrorResponse2Schema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('error reason')),
    statusCode: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('mimic response status code'),
    ),
  }),
)

export type ErrorResponse2 = v.InferOutput<typeof ErrorResponse2Schema>

export const FailedTickleResponseSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('reason why tickle was accepted by not processed')),
  }),
)

export type FailedTickleResponse = v.InferOutput<typeof FailedTickleResponseSchema>

export const FeaturesSchema = v.partial(
  v.object({
    symbol: v.pipe(
      v.array(
        v.partial(
          v.object({
            symbol: v.pipe(v.string(), v.description('The requested symbol value.')),
            conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Contract identifier for the specific symbol'),
            ),
            underlyingConid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description("Contract identifier for the future's underlying contract."),
            ),
            expirationDate: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Expiration date of the specific future contract.'),
            ),
            ltd: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Last trade date of the future contract.'),
            ),
            shortFuturesCutOff: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Represents the final day for contract rollover for shorted futures.'),
            ),
            longFuturesCutOff: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Represents the final day for contract rollover for long futures.'),
            ),
          }),
        ),
      ),
      v.description(
        'Displayed as the string of your symbol Contains a series of objects for each symbol that matches the requested.\n',
      ),
    ),
  }),
)

export type Features = v.InferOutput<typeof FeaturesSchema>

export const ForecastDetailsResponseSchema = v.partial(
  v.object({
    conid_yes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Contract identifier of "yes" contract'),
    ),
    conid_no: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Contract identifier of "no" contract'),
    ),
    question: v.pipe(
      v.string(),
      v.description('Contract question (i.e. "Will this happen on this date?")'),
    ),
    side: v.pipe(v.string(), v.description('"Y" or "N", yes or no contract.')),
    strike_label: v.pipe(v.string(), v.description('Strike label to display.')),
    strike: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Contract strike.'),
    ),
    exchange: v.pipe(v.string(), v.description('Contract exchange.')),
    expiration: v.pipe(v.string(), v.description('Contract expiration date in YYYYMMDD format.')),
    symbol: v.pipe(v.string(), v.description('Contract symbol.')),
    category: v.pipe(
      v.string(),
      v.description('The affiliated market category declared in /forecast/category/tree.'),
    ),
    logo_category: v.pipe(
      v.string(),
      v.description('Logo category to use in logo service to get image.'),
    ),
    measured_period: v.pipe(v.string(), v.description('measured period')),
    market_name: v.pipe(v.string(), v.description("name of contract's market.")),
    underlying_conid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Immediate underlier to contract (i.e. future conid for FOPs)'),
    ),
    payout: v.pipe(v.number(), v.description('Ratio of payout scaling.')),
  }),
)

export type ForecastDetailsResponse = v.InferOutput<typeof ForecastDetailsResponseSchema>

export const ForecastMarketResponseSchema = v.partial(
  v.object({
    market_name: v.pipe(v.string(), v.description('Market contract identifier.')),
    exchange: v.pipe(
      v.string(),
      v.description('Exchange that was passed in request or determined internally.'),
    ),
    symbol: v.pipe(v.string(), v.description('Market symbol.')),
    logo_category: v.pipe(
      v.string(),
      v.description('Logo category to use in logo service to retrieve image.'),
    ),
    exclude_historical_data: v.pipe(
      v.boolean(),
      v.description('Indicates whether UI should or should not display underlying chart.'),
    ),
    payout: v.pipe(v.number(), v.description('Ratio of payout scaling.')),
    contracts: v.pipe(
      v.array(
        v.partial(
          v.object({
            conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Market contract identifier.'),
            ),
            side: v.pipe(v.string(), v.description('"Y" or "N" denoting a Yes or No contract.')),
            expiration: v.pipe(
              v.string(),
              v.description('Contract expiration date in YYYYMMDD format.'),
            ),
            strike: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Contract strike price.'),
            ),
            strike_label: v.pipe(v.string(), v.description('Strike label to display.')),
            expiry_label: v.pipe(
              v.string(),
              v.description('Label UI to show for the expiration tabs.'),
            ),
            underlying_conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Immediate underlier to contract (i.e. future conid for FOPs).'),
            ),
            time_specifier: v.pipe(v.string(), v.description('Specified date of expiration.')),
          }),
        ),
      ),
      v.description('List of contracts matching the requested market.'),
    ),
  }),
)

export type ForecastMarketResponse = v.InferOutput<typeof ForecastMarketResponseSchema>

export const ForecastRulesResponseSchema = v.partial(
  v.object({
    asset_class: v.pipe(v.string(), v.description('Product asset class.')),
    description: v.pipe(v.string(), v.description('Long product description.')),
    market_name: v.pipe(v.string(), v.description("Name of the contract's market.")),
    measured_period: v.pipe(v.string(), v.description('Measured period of the contract.')),
    threshold: v.pipe(
      v.string(),
      v.description('Either strike or strike label depending on contract type.'),
    ),
    source_agency: v.pipe(v.string(), v.description("Name of the contract's source agency.")),
    data_and_resolution_link: v.pipe(v.string(), v.description('Link to data from source agency.')),
    last_trade_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last trade time in epoch seconds.'),
    ),
    product_code: v.pipe(v.string(), v.description('Product code (symbol).')),
    market_rules_link: v.pipe(v.string(), v.description('Link to market rules document.')),
    release_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Release time in epoch seconds.'),
    ),
    payout_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Payout time in epoch seconds.'),
    ),
    payout: v.pipe(v.string(), v.description('Formatted payout amount.')),
    price_increment: v.pipe(v.string(), v.description('Formatted price increment amount.')),
    exchange_timezone: v.pipe(v.string(), v.description('Exchange timezone.')),
  }),
)

export type ForecastRulesResponse = v.InferOutput<typeof ForecastRulesResponseSchema>

export const ForecastSchedulesResponseSchema = v.partial(
  v.object({
    timezone: v.pipe(v.string(), v.description('Exchange timezone of event contract.')),
    trading_schedules: v.pipe(
      v.array(
        v.partial(
          v.object({
            day_of_week: v.pipe(
              v.string(),
              v.description('Provides the day of the week corresponding to the trading schedule.'),
            ),
            trading_times: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    open: v.pipe(
                      v.string(),
                      v.description('The opening time for the given trading session.'),
                    ),
                    close: v.pipe(
                      v.string(),
                      v.description('The closing time for the given trading session.'),
                    ),
                  }),
                ),
              ),
              v.description(
                'List containing the opening times for the event contract. Multiple trading blocks may be returned if the contract has an intraday trading closure.',
              ),
            ),
          }),
        ),
      ),
      v.description('List containing trading objects for each date.'),
    ),
  }),
)

export type ForecastSchedulesResponse = v.InferOutput<typeof ForecastSchedulesResponseSchema>

export const FyiEnableDeviceOptionSchema = v.partial(
  v.object({
    deviceName: v.string(),
    deviceId: v.string(),
    uiName: v.string(),
    enabled: v.pipe(v.boolean(), v.description('enable or disable device')),
  }),
)

export type FyiEnableDeviceOption = v.InferOutput<typeof FyiEnableDeviceOptionSchema>

export const FyiSettingsSchema = v.array(
  v.partial(
    v.object({
      A: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Returns ony if the subscription can be disabled/enabled manually. See /fyi/settings/{typecode} for how to enable/disable.\n',
        ),
      ),
      FC: v.pipe(v.string(), v.description('Fyi code for enabling or disabling the notification.')),
      H: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Disclaimer if the notification was read.'),
      ),
      FD: v.pipe(v.string(), v.description('Returns a detailed description of the topic.')),
      FN: v.pipe(v.string(), v.description('Returns a human readable title for the notification.')),
    }),
  ),
)

export type FyiSettings = v.InferOutput<typeof FyiSettingsSchema>

export const FyiVTSchema = v.partial(
  v.object({
    V: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns 1 to state message was acknowledged.'),
    ),
    T: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the time in ms to complete the edit.'),
    ),
  }),
)

export type FyiVT = v.InferOutput<typeof FyiVTSchema>

export const GetInvestedAccountsSummarySchema = v.partial(
  v.object({
    accountList: v.pipe(
      v.array(
        v.partial(
          v.object({
            account: v.pipe(v.string(), v.description('Account identifier (account number)')),
            accountModelNlv: v.pipe(
              v.string(),
              v.description('Net liquidation value for positions in the current model portfolio'),
            ),
            accountOtherModelsNlv: v.pipe(
              v.string(),
              v.description('Net liquidation value for positions in other model portfolios'),
            ),
            alias: v.pipe(
              v.string(),
              v.description('User-defined alias for the account (empty string if not set)'),
            ),
            baseCcyAccount: v.pipe(
              v.string(),
              v.description('Base currency for this account (ISO 4217 currency code)'),
            ),
            baseCcyAccountPrecision: v.pipe(
              v.string(),
              v.description('Precision for the account base currency (decimal places)'),
            ),
            exchangeRate: v.pipe(
              v.number(),
              v.description('Exchange rate from account base currency to master base currency'),
            ),
            cashInIndependentNlv: v.pipe(
              v.string(),
              v.description('Individual cash net liquidation value in base currency'),
            ),
            positionsInIndependentNlv: v.pipe(
              v.string(),
              v.description('Individual position net liquidation value in base currency'),
            ),
            nlv: v.pipe(
              v.string(),
              v.description('Total net liquidation value (cash + positions) in base currency'),
            ),
          }),
        ),
      ),
      v.description(
        'Array of account details with net liquidation values and currency information',
      ),
    ),
    baseCcyMaster: v.pipe(
      v.string(),
      v.description('Base currency for the master account (ISO 4217 currency code)'),
    ),
    baseCcyMasterPrecision: v.pipe(
      v.string(),
      v.description('Precision for the master account base currency (decimal places)'),
    ),
    model: v.pipe(
      v.string(),
      v.description('Model portfolio identifier associated with this account list'),
    ),
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unique request identifier for tracking API calls'),
    ),
    subscriptionStatus: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(0n), v.literal(1n)]),
      ),
      v.description('Market data subscription status (1 = active, 0 = inactive)'),
    ),
  }),
)

export type GetInvestedAccountsSummary = v.InferOutput<typeof GetInvestedAccountsSummarySchema>

export const IndividualPositionSchema = v.pipe(
  v.partial(
    v.object({
      acctId: v.pipe(
        v.string(),
        v.description('IB accountId of an account with a position in the requested conid.'),
      ),
      allExchanges: v.pipe(
        v.string(),
        v.description('Comma separated all exchanges on which the instrument trades.'),
      ),
      assetClass: v.pipe(v.string(), v.description('Asset class of the requested instrument.')),
      avgCost: v.pipe(v.number(), v.description("The account's average cost for its position.")),
      avgPrice: v.pipe(v.number(), v.description("The account's average price for its position.")),
      baseAvgCost: v.pipe(
        v.number(),
        v.description("Average cost in the account's base currency."),
      ),
      baseAvgPrice: v.pipe(
        v.number(),
        v.description("Average price in the account's base currency."),
      ),
      baseMktPrice: v.pipe(
        v.number(),
        v.description("Market price of instrument in the account's base currency."),
      ),
      baseMktValue: v.pipe(
        v.number(),
        v.description("Market value of the position in the account's base currency."),
      ),
      baseRealizedPnl: v.pipe(
        v.number(),
        v.description("Realized PnL for the instrument in the account's base currency."),
      ),
      baseUnrealizedPnl: v.pipe(
        v.number(),
        v.description("Unrealized PnL for the instrument in the account's base currency."),
      ),
      chineseName: v.pipe(v.string(), v.description('Chinese name of the instrument.')),
      conExchMap: v.array(v.any()),
      conid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('IB contract ID for the instrument.'),
      ),
      contractDesc: v.pipe(
        v.string(),
        v.description('Human-readable description of the instrument.'),
      ),
      countryCode: v.pipe(v.string(), v.description('Country in which the instrument is issued.')),
      currency: v.pipe(v.string(), v.description('Currency in which the instrument trades.')),
      displayRule: v.pipe(
        v.partial(
          v.object({
            displayRuleStep: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      decimalDigits: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('Number of decimal digits to display.'),
                      ),
                      lowerEdge: v.pipe(
                        v.number(),
                        v.description('Lower edge from which the display rule is effective.'),
                      ),
                      wholeDigits: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('Number of integer digits to display.'),
                      ),
                    }),
                  ),
                  v.description('A single display rule increment.'),
                ),
              ),
              v.description('Array containing objects corresponding to display rule increments.'),
            ),
            magnification: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Magnifier applied to pricing, if applicable.'),
            ),
          }),
        ),
        v.description(
          'Object defining minimum increments used in displaying market data for the instrument.',
        ),
      ),
      exchs: v.nullable(v.object({})),
      exerciseStyle: v.pipe(
        v.nullable(v.string()),
        v.description('Style of exercise for options.'),
      ),
      expiry: v.pipe(
        v.nullable(v.string()),
        v.description('Expiration of instrument, if applicable.'),
      ),
      fullName: v.pipe(v.string(), v.description('Full display name of the instrument.')),
      group: v.pipe(v.string(), v.description('Industry sub-categorization of the instrument.')),
      hasOptions: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether instrument has options contracts available for trading at IB.',
        ),
      ),
      incrementRules: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                increment: v.pipe(v.number(), v.description('The pricing increment.')),
                lowerEdge: v.pipe(
                  v.number(),
                  v.description('Lower edge from which the price increment rule is effective.'),
                ),
              }),
            ),
            v.description('Objects describing a single increment rule.'),
          ),
        ),
        v.description(
          'Array containing increment rules used when pricing orders for the instrument.',
        ),
      ),
      isEventContract: v.pipe(
        v.boolean(),
        v.description('Indicates whether the instrument is an Event Contract.'),
      ),
      isUS: v.pipe(
        v.boolean(),
        v.description('Indicates whether the instrument is issued in the US.'),
      ),
      lastTradingDay: v.pipe(
        v.string(),
        v.description(
          'Last day of trading in the instrument, if applicable. Formatted `YYYYMMDD`.',
        ),
      ),
      listingExchange: v.pipe(
        v.string(),
        v.description(
          'The exchange on which the instrument is listed, or the primary exchange recognized by IB for the instrument.',
        ),
      ),
      mktPrice: v.pipe(
        v.number(),
        v.description("Current market price of the instrument, in the instrument's currency."),
      ),
      mktValue: v.pipe(
        v.number(),
        v.description(
          "Current market value of the account's position in the instrument, in the instrument's currency.",
        ),
      ),
      model: v.pipe(
        v.string(),
        v.description(
          'Name of the model portfolio in which the account is invested that contributes this position.',
        ),
      ),
      multiplier: v.pipe(v.number(), v.description("Instrument's multiplier, if applicable.")),
      name: v.pipe(
        v.string(),
        v.description('Formal name of the entity or asset to which the instrument relates.'),
      ),
      pageSize: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximum number of accounts that can be returned in a single request.'),
      ),
      position: v.pipe(v.number(), v.description('Size of position in units of instrument.')),
      putOrCall: v.pipe(
        v.picklist(['P', 'C']),
        v.description('The right of an options contract, if applicable.'),
      ),
      realizedPnl: v.pipe(
        v.number(),
        v.description("Realized PnL for the instrument in the instrument's currency."),
      ),
      sector: v.pipe(
        v.string(),
        v.description('Industry sector categorization of the instrument.'),
      ),
      sectorGroup: v.pipe(
        v.string(),
        v.description('Industry sub-categorization of the instrument.'),
      ),
      strike: v.pipe(v.string(), v.description('Strike price, if applicable. Returned as string.')),
      ticker: v.pipe(v.string(), v.description('Symbol associated with the instrument.')),
      time: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time taken to retrieve position data in milliseconds.'),
      ),
      type: v.pipe(
        v.string(),
        v.description('Description of instrument, used to differentiate classes, if applicable.'),
      ),
      undConid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Contract ID of underlying instrument, if applicable.'),
      ),
      unrealizedPnl: v.pipe(
        v.number(),
        v.description('Unrealized PnL for the instrument in the account.'),
      ),
    }),
  ),
  v.description("A specific account's position in the requested conid."),
)

export type IndividualPosition = v.InferOutput<typeof IndividualPositionSchema>

export const IndividualPositionArraySchema = v.array(IndividualPositionSchema)

export type IndividualPositionArray = v.InferOutput<typeof IndividualPositionArraySchema>

export const SingleHistoricalBarBidAskSchema = v.pipe(
  v.partial(
    v.object({
      o: v.pipe(
        v.number(),
        v.description('Opening value of the bar. Indicates the time average bid during the bar.'),
      ),
      c: v.pipe(
        v.number(),
        v.description('Closing value of the bar. Indicates the time average ask during the bar.'),
      ),
      h: v.pipe(
        v.number(),
        v.description('High value of the bar. Indicates the highest ask price during the bar.'),
      ),
      l: v.pipe(
        v.number(),
        v.description('Low value of the bar. Indicates the lowest bid price during the bar.'),
      ),
      v: v.pipe(v.number(), v.description('Volume value of the bar. Always returns 0.')),
      t: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of the start (chronologically earlier) of the bar.'),
      ),
    }),
  ),
  v.description('Object containing Bid and Ask data for a single OHLC bar.'),
)

export type SingleHistoricalBarBidAsk = v.InferOutput<typeof SingleHistoricalBarBidAskSchema>

export const IserverHistoryBidAskResponseSchema = v.pipe(
  v.partial(
    v.object({
      serverId: v.pipe(v.string(), v.description('Internal use. Identifier of the request.')),
      symbol: v.pipe(v.string(), v.description('Symbol of the request instrument.')),
      text: v.pipe(v.string(), v.description('Description or company name of the instrument.')),
      priceFactor: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Used to scale Client Portal chart Y-axis.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
        ),
      ),
      high: v.pipe(
        v.string(),
        v.description(
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
        ),
      ),
      low: v.pipe(
        v.string(),
        v.description(
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
        ),
      ),
      timePeriod: v.pipe(v.string(), v.description('The client-specified period value.')),
      barLength: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The client-specified bar width, represented in seconds.'),
      ),
      mdAvailability: v.pipe(
        v.string(),
        v.description(
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
        ),
      ),
      outsideRth: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether data from outside regular trading hours is included in the response.',
        ),
      ),
      tradingDayDuration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("Length of instrument's trading day in seconds."),
      ),
      volumeFactor: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Used to scale volume histograms.'),
      ),
      priceDisplayRule: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Governs application of pricing display rule.'),
      ),
      priceDisplayValue: v.pipe(
        v.string(),
        v.description('Internal use. Governs rendering of displayed pricing.'),
      ),
      chartPanStartTime: v.pipe(
        v.string(),
        v.description(
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
        ),
      ),
      direction: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.literal(-1n),
        ),
        v.description(
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
        ),
      ),
      negativeCapable: v.pipe(
        v.boolean(),
        v.description('Indicates whether instrument is capable of negative pricing.'),
      ),
      messageVersion: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Reflects the version of the response schema used.'),
      ),
      travelTime: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal time in flight to serve the request.'),
      ),
      data: v.pipe(
        v.array(SingleHistoricalBarBidAskSchema),
        v.description('Array containing OHLC bars for the requested period.'),
      ),
      points: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of the number of bars returned in the data array.'),
      ),
      mktDataDelay: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of milliseconds taken to satisfy this historical data request.'),
      ),
    }),
  ),
  v.description('Object containing the requested historical data and related metadata.'),
)

export type IserverHistoryBidAskResponse = v.InferOutput<typeof IserverHistoryBidAskResponseSchema>

export const SingleHistoricalBarLastSchema = v.pipe(
  v.partial(
    v.object({
      o: v.pipe(
        v.number(),
        v.description('Opening value of the bar. Indicates first traded price of the bar.'),
      ),
      c: v.pipe(
        v.number(),
        v.description('Closing value of the bar. Indicates the final traded price of the bar.'),
      ),
      h: v.pipe(
        v.number(),
        v.description('High value of the bar. Indicates the highest traded price of the bar.'),
      ),
      l: v.pipe(
        v.number(),
        v.description('Low value of the bar. Indicates the lowest traded price of the bar.'),
      ),
      v: v.pipe(
        v.number(),
        v.description('Volume value of the bar, returned only for "Last" barType.'),
      ),
      t: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of the start (chronologically earlier) of the bar.'),
      ),
    }),
  ),
  v.description('Object containing Last or Trades data for a single OHLC bar.'),
)

export type SingleHistoricalBarLast = v.InferOutput<typeof SingleHistoricalBarLastSchema>

export const IserverHistoryLastResponseSchema = v.pipe(
  v.partial(
    v.object({
      serverId: v.pipe(v.string(), v.description('Internal use. Identifier of the request.')),
      symbol: v.pipe(v.string(), v.description('Symbol of the request instrument.')),
      text: v.pipe(v.string(), v.description('Description or company name of the instrument.')),
      priceFactor: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Used to scale Client Portal chart Y-axis.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
        ),
      ),
      high: v.pipe(
        v.string(),
        v.description(
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
        ),
      ),
      low: v.pipe(
        v.string(),
        v.description(
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
        ),
      ),
      timePeriod: v.pipe(v.string(), v.description('The client-specified period value.')),
      barLength: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The client-specified bar width, represented in seconds.'),
      ),
      mdAvailability: v.pipe(
        v.string(),
        v.description(
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
        ),
      ),
      outsideRth: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether data from outside regular trading hours is included in the response.',
        ),
      ),
      tradingDayDuration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("Length of instrument's trading day in seconds."),
      ),
      volumeFactor: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Used to scale volume histograms.'),
      ),
      priceDisplayRule: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Governs application of pricing display rule.'),
      ),
      priceDisplayValue: v.pipe(
        v.string(),
        v.description('Internal use. Governs rendering of displayed pricing.'),
      ),
      chartPanStartTime: v.pipe(
        v.string(),
        v.description(
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
        ),
      ),
      direction: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.literal(-1n),
        ),
        v.description(
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
        ),
      ),
      negativeCapable: v.pipe(
        v.boolean(),
        v.description('Indicates whether instrument is capable of negative pricing.'),
      ),
      messageVersion: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Reflects the version of the response schema used.'),
      ),
      travelTime: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal time in flight to serve the request.'),
      ),
      data: v.pipe(
        v.array(SingleHistoricalBarLastSchema),
        v.description('Array containing OHLC bars for the requested period.'),
      ),
      points: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of the number of bars returned in the data array.'),
      ),
      mktDataDelay: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of milliseconds taken to satisfy this historical data request.'),
      ),
    }),
  ),
  v.description('Object containing the requested historical data and related metadata.'),
)

export type IserverHistoryLastResponse = v.InferOutput<typeof IserverHistoryLastResponseSchema>

export const SingleHistoricalBarMidpointSchema = v.pipe(
  v.partial(
    v.object({
      o: v.pipe(
        v.number(),
        v.description(
          'Opening value of the bar. Indicates the starting midpoint price traded price during the bar.',
        ),
      ),
      c: v.pipe(
        v.number(),
        v.description(
          'Closing value of the bar. Indicates the last midpoint price traded price during the bar.',
        ),
      ),
      h: v.pipe(
        v.number(),
        v.description(
          'High value of the bar. Indicates the highest midpoint price traded price during the bar.',
        ),
      ),
      l: v.pipe(
        v.number(),
        v.description(
          'Low value of the bar. Indicates the lowest midpoint price traded price during the bar.',
        ),
      ),
      v: v.pipe(v.number(), v.description('Volume value of the bar. Always returns 0.')),
      t: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of the start (chronologically earlier) of the bar.'),
      ),
    }),
  ),
  v.description('Object containing Midpoint data for a single OHLC bar.'),
)

export type SingleHistoricalBarMidpoint = v.InferOutput<typeof SingleHistoricalBarMidpointSchema>

export const IserverHistoryMidpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      serverId: v.pipe(v.string(), v.description('Internal use. Identifier of the request.')),
      symbol: v.pipe(v.string(), v.description('Symbol of the request instrument.')),
      text: v.pipe(v.string(), v.description('Description or company name of the instrument.')),
      priceFactor: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Used to scale Client Portal chart Y-axis.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
        ),
      ),
      high: v.pipe(
        v.string(),
        v.description(
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
        ),
      ),
      low: v.pipe(
        v.string(),
        v.description(
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
        ),
      ),
      timePeriod: v.pipe(v.string(), v.description('The client-specified period value.')),
      barLength: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The client-specified bar width, represented in seconds.'),
      ),
      mdAvailability: v.pipe(
        v.string(),
        v.description(
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
        ),
      ),
      outsideRth: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether data from outside regular trading hours is included in the response.',
        ),
      ),
      tradingDayDuration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("Length of instrument's trading day in seconds."),
      ),
      volumeFactor: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Used to scale volume histograms.'),
      ),
      priceDisplayRule: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Governs application of pricing display rule.'),
      ),
      priceDisplayValue: v.pipe(
        v.string(),
        v.description('Internal use. Governs rendering of displayed pricing.'),
      ),
      chartPanStartTime: v.pipe(
        v.string(),
        v.description(
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
        ),
      ),
      direction: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.literal(-1n),
        ),
        v.description(
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
        ),
      ),
      negativeCapable: v.pipe(
        v.boolean(),
        v.description('Indicates whether instrument is capable of negative pricing.'),
      ),
      messageVersion: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal use. Reflects the version of the response schema used.'),
      ),
      travelTime: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Internal time in flight to serve the request.'),
      ),
      data: v.pipe(
        v.array(SingleHistoricalBarMidpointSchema),
        v.description('Array containing OHLC bars for the requested period.'),
      ),
      points: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Count of the number of bars returned in the data array.'),
      ),
      mktDataDelay: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of milliseconds taken to satisfy this historical data request.'),
      ),
    }),
  ),
  v.description('Object containing the requested historical data and related metadata.'),
)

export type IserverHistoryMidpointResponse = v.InferOutput<
  typeof IserverHistoryMidpointResponseSchema
>

export const IserverScannerParamsSchema = v.partial(
  v.object({
    scan_type_list: v.pipe(
      v.array(
        v.partial(
          v.object({
            display_name: v.pipe(
              v.string(),
              v.description('Human readable name for the scanner "type"'),
            ),
            code: v.pipe(v.string(), v.description('Value used for the market scanner request.')),
            instruments: v.pipe(
              v.array(v.any()),
              v.description('Returns all instruments the scanner type can be used with.'),
            ),
          }),
        ),
      ),
      v.description('Contains all values used as the scanner "type" in the request.'),
    ),
    instrument_list: v.pipe(
      v.array(
        v.partial(
          v.object({
            display_name: v.pipe(
              v.string(),
              v.description('Human readable representation of the instrument type.'),
            ),
            type: v.pipe(v.string(), v.description('Value used for the market scanner request.')),
            filters: v.pipe(
              v.array(v.any()),
              v.description(
                'Returns an array of all filters uniquely avaliable to that instrument type.',
              ),
            ),
          }),
        ),
      ),
      v.description('Contains all values relevant to the scanner "instrument" request field.'),
    ),
    filter_list: v.array(
      v.partial(
        v.object({
          group: v.pipe(
            v.string(),
            v.description('Returns the group of filters the request is affiliated with.'),
          ),
          display_name: v.pipe(
            v.string(),
            v.description('Returns the human-readable identifier for the filter.'),
          ),
          code: v.pipe(v.string(), v.description('Value used for the market scanner request.')),
          type: v.pipe(
            v.string(),
            v.description(
              'Returns the type of value to be used in the request. This can indicate a range based value, or if it should be a single value.',
            ),
          ),
          combo_values: v.pipe(
            v.array(v.partial(v.object({ default: v.boolean(), vendor: v.object({}) }))),
            v.description('combo values when type equals to combo'),
          ),
        }),
      ),
    ),
    location_tree: v.pipe(
      v.array(
        v.partial(
          v.object({
            display_name: v.pipe(
              v.string(),
              v.description('Returns the overarching instrument type to designate the location.'),
            ),
            type: v.pipe(
              v.string(),
              v.description('Returns the code value of the market scanner instrument type value.'),
            ),
            locations: v.array(
              v.partial(
                v.object({
                  display_name: v.pipe(
                    v.string(),
                    v.description(
                      "Returns the human-readable value of the market scanner's location value.",
                    ),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('Returns the code value of the market scanner location value.'),
                  ),
                  locations: v.array(
                    v.partial(v.object({ display_name: v.string(), type: v.string() })),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
      v.description(
        'Contains all values relevant to the location field of the market scanner request.',
      ),
    ),
  }),
)

export type IserverScannerParams = v.InferOutput<typeof IserverScannerParamsSchema>

export const IserverScannerRunRequestSchema = v.partial(
  v.object({
    instrument: v.pipe(
      v.string(),
      v.description(
        'Instrument type as the target of the market scanner request. Found in the "instrument_list" section of the /iserver/scanner/params response.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'Scanner value the market scanner is sorted by. Based on the "scan_type_list" section of the /iserver/scanner/params response.',
      ),
    ),
    location: v.pipe(
      v.string(),
      v.description(
        'Location value the market scanner is searching through. Based on the "location_tree" section of the /iserver/scanner/params response.',
      ),
    ),
    filter: v.pipe(
      v.array(
        v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.description(
                'Code value of the filter. Based on the "code" value within the "filter_list" section of the /iserver/scanner/params response.',
              ),
            ),
            value: v.pipe(
              v.union([
                v.string(),
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.boolean(),
                v.number(),
              ]),
              v.description('Value corresponding to the input for "code".'),
            ),
          }),
        ),
      ),
      v.description('Contains any additional filters that should apply to response.'),
    ),
  }),
)

export type IserverScannerRunRequest = v.InferOutput<typeof IserverScannerRunRequestSchema>

export const IserverScannerRunResponseSchema = v.partial(
  v.object({
    contracts: v.pipe(
      v.array(
        v.partial(
          v.object({
            server_id: v.pipe(
              v.string(),
              v.description(
                "Contract's index in relation to the market scanner type's sorting priority.",
              ),
            ),
            column_name: v.pipe(
              v.string(),
              v.description('Always returned for the first contract.'),
            ),
            symbol: v.pipe(v.string(), v.description("Returns the contract's ticker symbol.")),
            conidex: v.pipe(v.string(), v.description('Returns the contract ID of the contract.')),
            con_id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Returns the contract ID of the contract.'),
            ),
            available_chart_periods: v.pipe(v.string(), v.description('Internal Use Only')),
            company_name: v.pipe(v.string(), v.description('Returns the company long name.')),
            contract_description_1: v.pipe(
              v.string(),
              v.description(
                'For derivatives like Futures, the local symbol of the contract will be returned.',
              ),
            ),
            listing_exchange: v.pipe(
              v.string(),
              v.description('Returns the primary listing exchange of the contract.'),
            ),
            sec_type: v.pipe(
              v.string(),
              v.description('Returns the security type of the contract.'),
            ),
          }),
        ),
      ),
      v.description('Contains contracts related to the market scanner request.'),
    ),
    scan_data_column_name: v.pipe(v.string(), v.description('Internal Use Only')),
  }),
)

export type IserverScannerRunResponse = v.InferOutput<typeof IserverScannerRunResponseSchema>

export const IserverSnapshotSchema = v.pipe(
  v.array(v.union([v.any()])),
  v.description('Returns an object for each conId requested.'),
)

export type IserverSnapshot = v.InferOutput<typeof IserverSnapshotSchema>

export const LedgerSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.partial(
        v.object({
          acctcode: v.pipe(v.string(), v.description('The Account ID of the requested account.')),
          cashbalance: v.pipe(
            v.number(),
            v.description("The given account's cash balance in this currency."),
          ),
          cashbalancefxsegment: v.pipe(
            v.number(),
            v.description(
              "The given account's cash balance in its dedicated forex segment in this currency, if applicable.",
            ),
          ),
          commoditymarketvalue: v.pipe(
            v.number(),
            v.description(
              "Market value of the given account's commodity positions in this currency.",
            ),
          ),
          corporatebondsmarketvalue: v.pipe(
            v.number(),
            v.description(
              "Market value of the given account's corporate bond positions in this currency.",
            ),
          ),
          currency: v.pipe(
            v.string(),
            v.description(
              "Three-letter name of the currency reflected by this object, or 'BASE' for the account's base currency.",
            ),
          ),
          dividends: v.pipe(
            v.number(),
            v.description(
              "The given account's receivable (not yet disbursed) dividend balance in this currency.",
            ),
          ),
          exchangerate: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              "Exchange rate of this currency relative to the account's base currency.",
            ),
          ),
          funds: v.pipe(
            v.number(),
            v.description(
              "The value of the given account's mutual fund holdings in this currency.",
            ),
          ),
          futuremarketvalue: v.pipe(
            v.number(),
            v.description(
              "Market value of the given account's futures positions in this currency.",
            ),
          ),
          futureoptionmarketvalue: v.pipe(
            v.number(),
            v.description(
              "Market value of the given account's futures options positions in this currency.",
            ),
          ),
          futuresonlypnl: v.pipe(
            v.number(),
            v.description("PnL of the given account's futures positions in this currency."),
          ),
          interest: v.pipe(
            v.number(),
            v.description("The given account's receivable interest balance in this currency."),
          ),
          issueroptionsmarketvalue: v.pipe(
            v.number(),
            v.description(
              "Market value of the given account's issuer options positions in this currency.",
            ),
          ),
          key: v.pipe(
            v.literal('LedgerList'),
            v.description("Identifies the nature of data. Always takes values 'LedgerList'."),
          ),
          moneyfunds: v.pipe(
            v.number(),
            v.description(
              "The value of the given account's money market fund holdings in this currency.",
            ),
          ),
          netliquidationvalue: v.pipe(
            v.number(),
            v.description(
              "The given account's net liquidation value of positions in this currency.",
            ),
          ),
          realizedpnl: v.pipe(
            v.number(),
            v.description("The given account's realized PnL for positions in this currency."),
          ),
          secondkey: v.pipe(
            v.string(),
            v.description(
              "Additional identifier of the currency reflected in this object. Always matches 'currency' field.",
            ),
          ),
          sessionid: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          settledcash: v.pipe(
            v.number(),
            v.description("The given account's settled cash balance in this currency."),
          ),
          severity: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          stockmarketvalue: v.pipe(
            v.number(),
            v.description("Market value of the given account's stock positions in this currency."),
          ),
          stockoptionmarketvalue: v.pipe(
            v.number(),
            v.description(
              "Market value of the given account's stock options positions in this currency.",
            ),
          ),
          tbillsmarketvalue: v.pipe(
            v.number(),
            v.description(
              "Market value of the given account's treasury bill positions in this currency.",
            ),
          ),
          tbondsmarketvalue: v.pipe(
            v.number(),
            v.description(
              "Market value of the given account's treasury bond positions in this currency.",
            ),
          ),
          timestamp: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Timestamp of retrievable of this account ledger data.'),
          ),
          unrealizedpnl: v.pipe(
            v.number(),
            v.description("The given account's unrealied PnL for positions in this currency."),
          ),
          warrantsmarketvalue: v.pipe(
            v.number(),
            v.description(
              "Market value of the given account's warrant positions in this currency.",
            ),
          ),
        }),
      ),
      v.description(
        "Object describing the account's balances in its base currency, by asset class and account segments. Will be duplicated by another object in response bearing the currency's name.",
      ),
    ),
  ),
  v.description(
    "Contains objects reflecting all currencies in which the account's positions trade.",
  ),
)

export type Ledger = v.InferOutput<typeof LedgerSchema>

export const LiveOrdersResponseSchema = v.partial(
  v.object({
    orders: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              account: v.pipe(
                v.string(),
                v.description('IB account ID to which the order was placed.'),
              ),
              acct: v.pipe(
                v.string(),
                v.description('IB account ID to which the order was placed.'),
              ),
              avgPrice: v.pipe(
                v.string(),
                v.description('Average price of fills against the order, if any.'),
              ),
              bgColor: v.pipe(
                v.string(),
                v.description("Internal use. IB's UI background color in hex."),
              ),
              cashCcy: v.pipe(
                v.string(),
                v.description("Currency of the order ticket's Cash Quantity, if applicable."),
              ),
              companyName: v.pipe(
                v.string(),
                v.description(
                  'Name of business associated with instrument, or otherwise description of instrument.',
                ),
              ),
              conid: v.pipe(v.string(), v.description("Contract ID of the order's instrument.")),
              conidex: v.pipe(
                v.string(),
                v.description('Contract ID and routing destination in format 123456@EXCHANGE.'),
              ),
              description1: v.pipe(
                v.string(),
                v.description(
                  'Descriptive text, or additional details that specific the instrument.',
                ),
              ),
              description2: v.pipe(
                v.string(),
                v.description(
                  'Only present for derivatives. Shows Expiry, Strike, Right, And Exchange information.',
                ),
              ),
              exchange: v.pipe(
                v.string(),
                v.description('Routing destination of the order ticket.'),
              ),
              fgColor: v.pipe(
                v.string(),
                v.description("Internal use. IB's UI foreground color in hex."),
              ),
              filledQuantity: v.pipe(
                v.string(),
                v.description('Quantity filled in units of the instrument.'),
              ),
              isEventTrading: v.pipe(
                v.picklist(['0', '1']),
                v.description('Indicates whether the order ticket is an Event Trading order.'),
              ),
              lastExecutionTime: v.pipe(
                v.string(),
                v.description('Time of last execution against the order in format YYMMDDhhmmss.'),
              ),
              lastExecutionTime_r: v.pipe(
                v.string(),
                v.description('Unix timestamp of the last execution against the order.'),
              ),
              listingExchange: v.pipe(
                v.string(),
                v.description('Exchange on which the instrument is listed.'),
              ),
              orderDesc: v.pipe(
                v.string(),
                v.description('Human-readable shorthand rendering of the order ticket.'),
              ),
              orderId: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('IB-assigned order identifier.'),
              ),
              orderType: v.pipe(v.string(), v.description('Order type of a working order ticket.')),
              order_cancellation_by_system_reason: v.pipe(
                v.string(),
                v.description(
                  'Only present for Cancelled orders. Provides the reason for order to have been cancelled or rejected by the system.\n',
                ),
              ),
              order_ccp_status: v.pipe(v.string(), v.description('IB internal order status.')),
              origOrderType: v.pipe(v.string(), v.description('Order type of a filled order.')),
              price: v.pipe(
                v.string(),
                v.description('Price of the order, if applicable to the order type.'),
              ),
              remainingQuantity: v.pipe(
                v.string(),
                v.description('Quantity remaining to be filled in units of the instrument.'),
              ),
              secType: v.pipe(v.string(), v.description('Asset class of the instrument.')),
              side: v.pipe(v.string(), v.description('Side of the order.')),
              sizeAndFills: v.pipe(
                v.string(),
                v.description(
                  'Human-readable shorthand rendering of the filled and total quantities of the order.',
                ),
              ),
              status: v.pipe(
                v.picklist([
                  'Inactive',
                  'PendingSubmit',
                  'PreSubmitted',
                  'Submitted',
                  'Filled',
                  'PendingCancel',
                  'Cancelled',
                  'WarnState',
                ]),
                v.description('Status of the order ticket.'),
              ),
              supportsTaxOpt: v.pipe(
                v.picklist(['0', '1']),
                v.description(
                  "Indicates whether the order is supported by IB's Tax Optimization tool.",
                ),
              ),
              taxOptimizerId: v.pipe(
                v.string(),
                v.description(
                  'Tax Optimizer id, identifies set of tax lots selected, for gains and losses management.',
                ),
              ),
              ticker: v.pipe(
                v.string(),
                v.description('Symbol or base product code of the instrument.'),
              ),
              timeInForce: v.pipe(v.string(), v.description('Time of force of the order.')),
              totalCashSize: v.pipe(
                v.string(),
                v.description('Total size of a cash quantity order.'),
              ),
              totalSize: v.pipe(
                v.string(),
                v.description("Total size of an order in the instrument's units."),
              ),
            }),
          ),
          v.description('Object representing one order.'),
        ),
      ),
      v.description(
        'Array of orders that are currently working, or were filled/cancelled in the current brokerage session.',
      ),
    ),
    snapshot: v.pipe(v.boolean(), v.description('Whether the response is a snapshot.')),
  }),
)

export type LiveOrdersResponse = v.InferOutput<typeof LiveOrdersResponseSchema>

export const MdFieldsSchema = v.pipe(
  v.string(),
  v.description(
    "Market Data fields enumerating tick ids to their respective value. May provide a comma-separated series of fields. A maximum of 50 fields may be specified at one time.\n  * `31` - Last Price. The last price at which the contract traded. May contain one of the following prefixes: C - Previous day's closing price. H - Trading has halted.\n  * `55` - Symbol. \n  * `58` - Text. \n  * `70` - High. Current day high price\n  * `71` - Low. Current day low price\n  * `73` - Market Value. The current market value of your position in the security. Market Value is calculated with real time market data (even when not subscribed to market data).\n  * `74` - Avg Price. The average price of the position.\n  * `75` - Unrealized PnL. Unrealized profit or loss. Unrealized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `76` - Formatted position. \n  * `77` - Formatted Unrealized PnL. \n  * `78` - Daily PnL. Your profit or loss of the day since prior close. Daily PnL is calculated with real time market data (even when not subscribed to market data).\n  * `79` - Realized PnL. Realized profit or loss. Realized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `80` - Unrealized PnL %. Unrealized profit or loss expressed in percentage.\n  * `82` - Change. The difference between the last price and the close on the previous trading day\n  * `83` - Change %. The difference between the last price and the close on the previous trading day in percentage.\n  * `84` - Bid Price. The highest-priced bid on the contract.\n  * `85` - Ask Size. The number of contracts or shares offered at the ask price. For US stocks\n  * `86` - Ask Price. The lowest-priced offer on the contract.\n  * `87` - Volume. Volume for the day\n  * `88` - Bid Size. The number of contracts or shares bid for at the bid price. For US stocks\n  * `201` - Right. Declares the Right of the Option, Call or Put.\n  * `6004` - Exchange. \n  * `6008` - Conid. Contract identifier from IBKR's database.\n  * `6070` - SecType. The asset class of the instrument.\n  * `6072` - Months. \n  * `6073` - Regular Expiry. \n  * `6119` - Marker for market data delivery method (similar to request id). \n  * `6457` - Underlying Conid. Use /trsrv/secdef to get more information about the security. \n  * `6508` - Service Params.. \n  * `6509` - Market Data Availability. The field may contain three chars. First char defines: R = RealTime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed, i - incomplete, v - VDR Exempt (Vendor Display Rule 603c). Second char defines: P = Snapshot, p = Consolidated. Third char defines: B = Book. RealTime Data is relayed back in real time without delay, market data subscription(s) are required. Delayed - Data is relayed back 15-20 min delayed. Frozen - Last recorded data at market close.  relayed back in real time. Frozen Delayed - Last recorded data at market close, relayed back delayed. Not Subscribed - User does not have the required market data subscription(s) to relay back either real time or delayed data. Snapshot - Snapshot request is available for contract. Consolidated - Market data is aggregated across multiple exchanges or venues. Book - Top of the book data is available for contract.\n  * `7051` - Company name. \n  * `7057` - Ask Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7058` - Last Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7059` - Last Size. The number of unites traded at the last price\n  * `7068` - Bid Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7084` - Implied Vol./Hist. Vol %. The ratio of the implied volatility over the historical volatility, expressed as a percentage.\n  * `7085` - Total Put option open interest divided by the Call option open interest for the trading day. May only be used on underlyings.\n  * `7086` - Put/Call Volume. Put option volume/call option volume for the trading day.\n  * `7087` - Hist. Vol. %. 30-day real-time historical volatility.\n  * `7088` - Hist. Vol. Close %. Shows the historical volatility based on previous close price.\n  * `7089` - Opt. Volume. Option Volume\n  * `7094` - Conid + Exchange.\n  * `7184` - canBeTraded. If contract is a trade-able instrument. Returns 1(true) or 0(false).\n  * `7219` - Contract Description.\n  * `7220` - Contract Description.\n  * `7221` - Listing Exchange.\n  * `7280` - Industry. Displays the type of industry under which the underlying company can be categorized.\n  * `7281` - Category. Displays a more detailed level of description within the industry under which the underlying company can be categorized.\n  * `7282` - Average Volume. The average daily trading volume over 90 days.\n  * `7283` - Option Implied Vol. %. A prediction of how volatile an underlying will be in the future.At the market volatility estimated for a maturity thirty calendar days forward of the current trading day, and based on option prices from two consecutive expiration months. To query the Implied Vol. % of a specific strike refer to field 7633.\n  * `7284` - Historical volatility %. Deprecated\n  * `7285` - Put/Call Ratio.\n  * `7292` - Cost Basis. Your current position in this security multiplied by the average price and multiplier.        \n  * `7293` - 52 Week High. The highest price for the past 52 weeks.\n  * `7294` - 52 Week Low. The lowest price for the past 52 weeks.\n  * `7295` - Open. Today's opening price.\n  * `7296` - Close. Today's closing price.\n  * `7308` - Delta. The ratio of the change in the price of the option to the corresponding change in the price of the underlying.\n  * `7309` - Gamma. The rate of change for the delta with respect to the underlying asset's price.\n  * `7310` - Theta. A measure of the rate of decline the value of an option due to the passage of time.\n  * `7311` - Vega. The amount that the price of an option changes compared to a 1% change in the volatility.\n  * `7607` - Opt. Volume Change %. Today's option volume as a percentage of the average option volume.\n  * `7633` - Implied Vol. %. The implied volatility for the specific strike of the option in percentage. To query the Option Implied Vol. % from the underlying refer to field 7283.\n  * `7635` - Mark. The mark price is\n  * `7636` - Shortable Shares. Number of shares available for shorting.\n  * `7637` - Fee Rate. Interest rate charged on borrowed shares.\n  * `7638` - Option Open Interest. Available for Underlyings and Derivatives.\n  * `7639` - % of Mark Value. Displays the market value of the contract as a percentage of the total market value of the account. Mark Value is calculated with real time market data (even when not subscribed to market data).\n  * `7644` - Shortable. Describes the level of difficulty with which the security can be sold short.       \n  * `7671` - Dividends. This value is the total of the expected dividend payments over the next twelve months per share.\n  * `7672` - Dividends TTM. This value is the total of the expected dividend payments over the last twelve months per share.\n  * `7674` - EMA(200). Exponential moving average (N=200).\n  * `7675` - EMA(100). Exponential moving average (N=100).\n  * `7676` - EMA(50). Exponential moving average (N=50).\n  * `7677` - EMA(20). Exponential moving average (N=20).\n  * `7678` - Price/EMA(200). Price to Exponential moving average (N=200) ratio -1\n  * `7679` - Price/EMA(100). Price to Exponential moving average (N=100) ratio -1\n  * `7724` - Price/EMA(50). Price to Exponential moving average (N=50) ratio -1\n  * `7681` - Price/EMA(20). Price to Exponential moving average (N=20) ratio -1\n  * `7682` - Change Since Open. The difference between the last price and the open price.\n  * `7683` - Upcoming Event. Shows the next major company event. Requires Wall Street Horizon subscription.\n  * `7684` - Upcoming Event Date. The date of the next major company event. Requires Wall Street Horizon subscription. \n  * `7685` - Upcoming Analyst Meeting. The date and time of the next scheduled analyst meeting. Requires Wall Street Horizon subscription.\n  * `7686` - Upcoming Earnings. The date and time of the next scheduled earnings/earnings call event. Requires Wall Street Horizon subscription.\n  * `7687` - Upcoming Misc Event. The date and time of the next shareholder meeting\n  * `7688` - Recent Analyst Meeting. The date and time of the most recent analyst meeting. Requires Wall Street Horizon subscription.\n  * `7689` - Recent Earnings. The date and time of the most recent earnings/earning call event. Requires Wall Street Horizon subscription.\n  * `7690` - Recent Misc Event. The date and time of the most recent shareholder meeting\n  * `7694` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7695` - Break Even. Break even points\n  * `7696` - SPX Delta. Beta Weighted Delta is calculated using the formula; Delta x dollar adjusted beta\n  * `7697` - Futures Open Interest. Total number of outstanding futures contracts\n  * `7698` - Last Yield. Implied yield of the bond if it is purchased at the current last price. Last yield is calculated using the Last price on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7699` - Bid Yield. Implied yield of the bond if it is purchased at the current bid price. Bid yield is calculated using the Ask on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7700` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7702` - Probability of Max Loss. Customer implied probability of maximum potential loss.\n  * `7703` - Profit Probability. Customer implied probability of any gain.\n  * `7704` - Organization Type.\n  * `7705` - Debt Class.\n  * `7706` - Ratings. Ratings issued for bond contract.\n  * `7707` - Bond State Code.\n  * `7708` - Bond Type.\n  * `7714` - Last Trading Date.\n  * `7715` - Issue Date.\n  * `7720` - Ask Yield. Implied yield of the bond if it is purchased at the current offer. Ask yield is calculated using the Bid on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7741` - Prior Close. Yesterday's closing price\n  * `7762` - Volume Long. High precision volume for the day. For formatted volume refer to field 87.\n  * `7768` - hasTradingPermissions. if user has trading permissions for specified contract. Returns 1(true) or 0(false).\n  * `7899` - Stock Type. Determines the stock type. Includes: Common, CORP, ADR, ETF, ETN, EFN, REIT, CEF, ETMF.\n  * `7920` - Daily PnL Raw. Your profit or loss of the day since prior close. Daily PnL is calculated with real-time market data (even when not subscribed to market data).\n  * `7921` - Cost Basis Raw. Your current position in this security multiplied by the average price and and multiplier.\n  * `7943` - Rebate Rate. Fed funds or other currency-relevant Benchmark rate minus the interest rate charged on borrowed shares.\n",
  ),
  v.metadata({ examples: ['55,31,84,86'] }),
)

export type MdFields = v.InferOutput<typeof MdFieldsSchema>

export const ModelListResponseSchema = v.partial(
  v.object({
    baseCcy: v.pipe(v.string(), v.description('Base currency of the established model.')),
    masterAccount: v.pipe(v.string(), v.description('Advisor account responsible for the model.')),
    models: v.pipe(
      v.array(
        v.partial(
          v.object({
            bootstrapped: v.pipe(
              v.boolean(),
              v.description('Used internally for client portal designation. Should be ignored.'),
            ),
            customIndex: v.pipe(
              v.boolean(),
              v.description('Used internally for client portal. Should be ignored.'),
            ),
            desc: v.pipe(
              v.string(),
              v.description('Personal description of model to read in IBKR GUI elements.'),
            ),
            isStatic: v.pipe(
              v.boolean(),
              v.description(
                'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
              ),
            ),
            mismatch: v.pipe(
              v.boolean(),
              v.description(
                'Notes if the Actual allocation has become misalligned with the Target.',
              ),
            ),
            model: v.pipe(v.string(), v.description('Name of the model.')),
            nlv: v.pipe(v.number(), v.description('Market value of the model.')),
            numAccounts: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Lists the number of accounts held within the model.'),
            ),
          }),
        ),
      ),
      v.description('List of all models held under the masterAccount.'),
    ),
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [540607] }),
    ),
    subscriptionStatus: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Describes if the model is in polling mode.'),
    ),
  }),
)

export type ModelListResponse = v.InferOutput<typeof ModelListResponseSchema>

export const ModelPositionResponseSchema = v.partial(
  v.object({
    cash: v.pipe(
      v.array(
        v.partial(
          v.object({
            actual: v.pipe(
              v.number(),
              v.description('Actual percent of the model held in the postion.'),
            ),
            ccy: v.pipe(v.string(), v.description('Currency symbol.')),
            exchangeRate: v.pipe(
              v.number(),
              v.description(
                'Exchange rate of the account base currency to the model base currency.',
              ),
            ),
            instrumentImbalance: v.pipe(
              v.number(),
              v.description(
                'Describes the percentage of imbalance of the actual allocation from the model.',
              ),
            ),
            mv: v.pipe(v.number(), v.description('Market value of the position.')),
            target: v.pipe(
              v.number(),
              v.description('Target percentage of the model to hold in the position.'),
            ),
          }),
        ),
      ),
      v.description('An object representing each currency held in the model.'),
    ),
    mismatched: v.pipe(
      v.boolean(),
      v.description('Notes if the Actual allocation has become misalligned with the Target.'),
    ),
    model: v.pipe(v.string(), v.description('Name of the model.')),
    nlv: v.pipe(v.number(), v.description('Market value of the model.')),
    positionList: v.pipe(
      v.array(
        v.partial(
          v.object({
            actual: v.pipe(
              v.number(),
              v.description('Actual percent of the model held in the postion.'),
            ),
            actualRangeMax: v.pipe(
              v.number(),
              v.description('Maximum accepted tolerance above the target.'),
            ),
            actualRangeMin: v.pipe(
              v.number(),
              v.description('Minimum accepted tolerance below the target.'),
            ),
            ccy: v.pipe(v.string(), v.description('Currency symbol.')),
            conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Contract identifier for the instrument.'),
            ),
            dlv: v.pipe(v.number(), v.description('Displayed liquidation value.')),
            exchangeRate: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Used internally for client portal. Should be ignored.'),
            ),
            flags: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Used internally for client portal. Should be ignored.'),
            ),
            instrumentImbalance: v.pipe(
              v.number(),
              v.description(
                'Describes the percentage of imbalance of the actual allocation from the model.',
              ),
            ),
            instrument: v.pipe(v.string(), v.description('Symbol of the position.')),
            mismatchType: v.pipe(
              v.number(),
              v.description('Used internally for client portal. Should be ignored.'),
            ),
            mv: v.pipe(v.number(), v.description('Market Value.')),
            position: v.pipe(
              v.number(),
              v.description('The total size of the position held in the model.'),
            ),
            target: v.pipe(
              v.number(),
              v.description('The desired allocation percentage of the position in the model.'),
            ),
          }),
        ),
      ),
      v.description('List of object containing each equity in the model.'),
    ),
    positionTs: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Epoch timestamp when the position was retrieved.'),
    ),
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
    ),
    stkOnly: v.pipe(v.boolean(), v.description('Describes if the model contains only stocks.')),
    subscriptionStatus: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Describes if the model is in polling mode.'),
    ),
    totalDlv: v.pipe(v.number(), v.description('Diplayed total liquidation value of the model.')),
    totalMv: v.pipe(v.number(), v.description('Market value of the entire position.')),
  }),
)

export type ModelPositionResponse = v.InferOutput<typeof ModelPositionResponseSchema>

export const ModelPresetsResponseSchema = v.partial(
  v.object({
    avoidNegativeCashInIndependent: v.pipe(
      v.boolean(),
      v.description('Avoid negative offsetting cash in Independent'),
    ),
    closeDivestIndependentPosition: v.pipe(
      v.boolean(),
      v.description('Close out the full position while divesting.'),
    ),
    fullyInvestExistingLongPositions: v.pipe(
      v.boolean(),
      v.description('Use the maximum avialble funds to increase long positions.'),
    ),
    keepModelOpen: v.pipe(
      v.boolean(),
      v.description('Keep model open for fully divested accounts.'),
    ),
    preferCrossWithIndependent: v.pipe(
      v.boolean(),
      v.description('Transfer positions to Independent instead of liquidating.'),
    ),
    preferTransferFromIndependent: v.pipe(
      v.boolean(),
      v.description('Transfer positions from Independent structure when possible.'),
    ),
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
    ),
    roundAllocationQuantityToExchangeBoardLot: v.pipe(
      v.boolean(),
      v.description('Determine if allocation quantities should be handled by lot size.'),
    ),
    subscriptionStatus: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Describes if the model is in polling mode.'),
    ),
    useNonBaseCcy: v.pipe(v.boolean(), v.description('Use non-base balances when available.')),
    useToleranceRange: v.pipe(
      v.boolean(),
      v.description('Designate of tolerance ranges should be used for rebalancing.'),
    ),
  }),
)

export type ModelPresetsResponse = v.InferOutput<typeof ModelPresetsResponseSchema>

export const ModelSummaryResponseSchema = v.partial(
  v.object({
    bootstrapped: v.pipe(
      v.boolean(),
      v.description('Used internally for client portal designation. Should be ignored.'),
    ),
    customIndex: v.pipe(
      v.boolean(),
      v.description('Used internally for client portal. Should be ignored.'),
    ),
    desc: v.pipe(
      v.string(),
      v.description('Personal description of model to read in IBKR GUI elements.'),
    ),
    isStatic: v.pipe(
      v.boolean(),
      v.description(
        'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
      ),
    ),
    mismatch: v.pipe(
      v.boolean(),
      v.description('Notes if the Actual allocation has become misalligned with the Target.'),
    ),
    model: v.pipe(v.string(), v.description('Name of the model.')),
    nlv: v.pipe(v.number(), v.description('Net Liquidation of the model.')),
    numAccounts: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Lists the number of accounts held within the model.'),
    ),
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [540609] }),
    ),
    subscriptionStatus: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Describes if the model is in polling mode.'),
    ),
  }),
)

export type ModelSummaryResponse = v.InferOutput<typeof ModelSummaryResponseSchema>

export const NotificationReadAcknowledgeSchema = v.partial(
  v.object({
    V: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns 1 to state message was acknowledged.'),
    ),
    T: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the time in ms to complete the edit.'),
    ),
    P: v.pipe(
      v.partial(
        v.object({
          R: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Returns if the message was read (1) or unread (0).'),
          ),
          ID: v.pipe(v.string(), v.description('Returns the ID for the notification.')),
        }),
      ),
      v.description('Returns details about the notification read status.'),
    ),
  }),
)

export type NotificationReadAcknowledge = v.InferOutput<typeof NotificationReadAcknowledgeSchema>

export const NotificationsSchema = v.array(
  v.partial(
    v.object({
      R: v.pipe(
        v.string(),
        v.description(
          'Return if the notification was read or not. Value Format: 0: Disabled; 1: Enabled.\n',
        ),
      ),
      D: v.pipe(v.string(), v.description('Notification date as an epoch string.')),
      MS: v.pipe(v.string(), v.description('Title of notification.')),
      MD: v.pipe(v.string(), v.description('Content of notification.')),
      ID: v.pipe(v.string(), v.description('Unique way to reference the notification.')),
      HT: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('HT'),
        v.metadata({ examples: [0] }),
      ),
      FC: v.pipe(
        v.string(),
        v.description(
          'FYI code, we can use it to find whether the disclaimer is accepted or not in settings',
        ),
      ),
    }),
  ),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const OrderCancelSuccessSchema = v.pipe(
  v.partial(
    v.object({
      msg: v.pipe(
        v.literal('Request was submitted'),
        v.description("Indicates success with value 'Request was submitted'"),
      ),
      order_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('IB order ID of the order ticket requested for cancellation.'),
      ),
      conid: v.pipe(v.string(), v.description("IB contract ID of the order ticket's instrument.")),
      account: v.pipe(
        v.nullable(v.string()),
        v.description('IB account to which the order was originally set to clear.'),
      ),
    }),
  ),
  v.description(
    "Acknowledges IB's acceptance of the request to cancel the order. Does not report whether the cancellation can or will ultimately be enacted.",
  ),
)

export type OrderCancelSuccess = v.InferOutput<typeof OrderCancelSuccessSchema>

export const OrderPreviewSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.partial(
          v.object({
            amount: v.pipe(
              v.string(),
              v.description(
                'Projected cost of the order, current reference price times total quantity.',
              ),
            ),
            commission: v.pipe(
              v.string(),
              v.description('Projected commissions and fees associated with the order.'),
            ),
            total: v.pipe(
              v.string(),
              v.description('Sum of projected cost and commission values for the order.'),
            ),
          }),
        ),
        v.description('Describes the projected costs associated with the order ticket.'),
      ),
      equity: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(v.string(), v.description('Current equity.')),
            change: v.pipe(
              v.string(),
              v.description('Difference between current and projected equity values.'),
            ),
            after: v.pipe(
              v.string(),
              v.description('Projected equity after execution of the order.'),
            ),
          }),
        ),
        v.description("Describes the projected change to the account's equity."),
      ),
      initial: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(v.string(), v.description('Current initial margin.')),
            change: v.pipe(
              v.string(),
              v.description('Difference between current and projected initial margin values.'),
            ),
            after: v.pipe(
              v.string(),
              v.description('Projected initial margin after execution of the order.'),
            ),
          }),
        ),
        v.description('Describes the projected change to initial margin.'),
      ),
      maintenance: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(v.string(), v.description('Current maintenance margin.')),
            change: v.pipe(
              v.string(),
              v.description('Difference between current and projected maintenance margin values.'),
            ),
            after: v.pipe(
              v.string(),
              v.description('Projected maintenance margin after execution of the order.'),
            ),
          }),
        ),
        v.description('Describes the projected change to maintenance margin.'),
      ),
      position: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(v.string(), v.description('Current position in the instrument.')),
            change: v.pipe(
              v.string(),
              v.description('Difference between current and projected position sizes.'),
            ),
            after: v.pipe(
              v.string(),
              v.description('Projected position size after execution of the order.'),
            ),
          }),
        ),
        v.description(
          "Describes the projected change to the account's position in the instrument.",
        ),
      ),
      warn: v.pipe(
        v.string(),
        v.description('Human-readable text of warning message, if applicable. Otherwise null.'),
      ),
      error: v.pipe(
        v.nullable(v.string()),
        v.description('Human-readable text of an error message, if applicable. Otherwise null.'),
      ),
    }),
  ),
  v.description(
    'Projected costs and changes to margin and equity values in the account, if the order ticket were executed in full.',
  ),
)

export type OrderPreview = v.InferOutput<typeof OrderPreviewSchema>

export const OrderReplyMessageSchema = v.pipe(
  v.array(
    v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              "The replyId UUID of the order ticket's emitted order reply messages, used to confirm them and proceed. Use the POST /iserver/reply/{replyId} endpoint to confirm an order reply message.\n",
            ),
          ),
          isSuppressed: v.pipe(
            v.boolean(),
            v.description("Internal use. Always delivers value 'false'."),
          ),
          message: v.pipe(
            v.array(
              v.pipe(v.string(), v.description('A single human-readable order reply message.')),
            ),
            v.description(
              'An array containing the human-readable text of all order reply messages emitted for the order ticket.',
            ),
          ),
          messageIds: v.pipe(
            v.array(v.pipe(v.string(), v.description('A single messageId identifier.'))),
            v.description(
              "An array containing identifiers that categorize the types of order reply messages that have been emitted.  Elements of this array are ordered so that indicies match the corresponding human-readable text strings in the 'message' array. A messageId can typically be passed in the POST /iserver/questions/suppress endpoint to auto-accept a given warning message.\n",
            ),
          ),
        }),
      ),
      v.description(
        'An object containing order reply messages emitted against a single order ticket.',
      ),
    ),
  ),
  v.description(
    "An array containing objects that each deliver the order reply messages emitted against one order ticket in the submission request's array.  Indicies of the order reply message objects in this array correspond to the indicies of the order tickets in the submission request's array.\n",
  ),
)

export type OrderReplyMessage = v.InferOutput<typeof OrderReplyMessageSchema>

export const OrderReplyNotFoundSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('Message indicating that order reply id was not found.'),
      ),
    }),
  ),
  v.description('Indicates that the order reply ID does not exist.'),
)

export type OrderReplyNotFound = v.InferOutput<typeof OrderReplyNotFoundSchema>

export const OrderStatusSchema = v.pipe(
  v.partial(
    v.object({
      sub_type: v.pipe(v.nullable(v.string()), v.description('Internal use only.')),
      request_id: v.pipe(
        v.string(),
        v.description('Internal use only. IB-assigned identifier for the status request.'),
      ),
      server_id: v.pipe(
        v.string(),
        v.description(
          'IB-assigned meta-identifier used to associate rejected and resubmitted orders following Server Prompts.',
        ),
      ),
      order_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The IB-assigned order identifier of the order, as provided in the request path.',
        ),
      ),
      conidex: v.pipe(
        v.string(),
        v.description('Contract ID and routing destination in format 123456@EXCHANGE.'),
      ),
      conid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("Contract ID of the order's instrument."),
      ),
      symbol: v.pipe(v.string(), v.description("Symbol of the order ticket's instrument.")),
      side: v.pipe(v.picklist(['BUY', 'SELL']), v.description('Side of the order ticket.')),
      contract_description_1: v.pipe(
        v.string(),
        v.description("Human-readable description of the order's instrument."),
      ),
      listing_exchange: v.pipe(
        v.string(),
        v.description("Primary listing exchange of the order ticket's instrument."),
      ),
      option_acct: v.pipe(v.string(), v.description('Internal use only.')),
      company_name: v.pipe(
        v.string(),
        v.description('Name of the company or asset associated with the instrument.'),
      ),
      size: v.pipe(
        v.string(),
        v.description(
          'Remaining unfilled size of the order ticket. Will reflect 0.0 if order is filled in full, cancelled, or otherwise resolved and no longer working.',
        ),
      ),
      total_size: v.pipe(v.string(), v.description('The total size of the order ticket.')),
      currency: v.pipe(
        v.string(),
        v.description('The currency in which the instrument trades and executions are conducted.'),
      ),
      account: v.pipe(
        v.string(),
        v.description('The account receiving executions against this order ticket.'),
      ),
      order_type: v.pipe(v.string(), v.description("The order's  IB order type.")),
      cum_fill: v.pipe(
        v.string(),
        v.description('Cumulative filled quantity of the instrument against the order ticket.'),
      ),
      order_status: v.pipe(
        v.picklist([
          'Inactive',
          'PendingSubmit',
          'PreSubmitted',
          'Submitted',
          'Filled',
          'PendingCancel',
          'Cancelled',
          'WarnState',
        ]),
        v.description('Status of the order ticket.'),
      ),
      order_ccp_status: v.pipe(v.string(), v.description('IB internal order status.')),
      order_status_description: v.pipe(
        v.string(),
        v.description(
          "Human-readable rendering of the order's status meant for presentation in UI.",
        ),
      ),
      tif: v.pipe(
        v.picklist(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']),
        v.description('Time in force of the order ticket.'),
      ),
      fgColor: v.pipe(v.string(), v.description("Internal use. IB's UI foreground color in hex.")),
      bgColor: v.pipe(v.string(), v.description("Internal use. IB's UI background color in hex.")),
      order_not_editable: v.pipe(
        v.boolean(),
        v.description('Indicates whether the order ticket can be modified.'),
      ),
      editable_fields: v.pipe(
        v.string(),
        v.description('Indicates which fields of the order ticket can be modified currently.'),
      ),
      cannot_cancel_order: v.pipe(
        v.boolean(),
        v.description('Indicates whether the order ticket can be cancelled.'),
      ),
      deactivate_order: v.pipe(
        v.boolean(),
        v.description('Indicates whether the order ticket can be deactivated.'),
      ),
      sec_type: v.pipe(
        v.picklist(['STK', 'OPT', 'FUT', 'FOP', 'CASH', 'CRYPTO', 'BOND', 'WAR', 'FUND']),
        v.description('IB asset class identifier.'),
      ),
      available_chart_periods: v.pipe(
        v.string(),
        v.description('Internal use. Indicates chart periods available for the instrument.'),
      ),
      order_description: v.pipe(
        v.string(),
        v.description(
          'Human-readable description of the status or current result of the order ticket, meant for UI presentation.',
        ),
      ),
      order_description_with_contract: v.pipe(
        v.string(),
        v.description(
          'Human-readable description of the status or current result of the order ticket, meant for UI presentation. Includes instrument name.',
        ),
      ),
      alert_active: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(0n), v.literal(1n)]),
        ),
        v.description('Indicates that an alert is active for the order ticket.'),
      ),
      child_order_type: v.pipe(
        v.picklist(['0', 'A', 'B']),
        v.description(
          'Indicates if the order ticket is hedged, and if so, in what way. 0 = No hedge, A = Attached child hedge order, B = Beta/portfolio hedge',
        ),
      ),
      order_clearing_account: v.pipe(
        v.string(),
        v.description('The IB account to which the order ticket clears.'),
      ),
      size_and_fills: v.pipe(
        v.string(),
        v.description('A string reflecting the cumulative fills and total size of the order.'),
      ),
      exit_strategy_display_price: v.pipe(
        v.string(),
        v.description(
          'Internal use. The UI-displayed price associated with a Client Portal exist strategy.',
        ),
      ),
      exit_strategy_chart_description: v.pipe(
        v.string(),
        v.description(
          'Internal use. A string describing an active Client Portal exit strategy, or the result of its execution.',
        ),
      ),
      average_price: v.pipe(
        v.string(),
        v.description('Average price of fills against the order, if any.'),
      ),
      exit_strategy_tool_availability: v.pipe(
        v.string(),
        v.description(
          'Internal use. Indicates the availability of Client Portal exit strategy tool for the order.',
        ),
      ),
      allowed_duplicate_opposite: v.pipe(
        v.boolean(),
        v.description('Indicates whether an identical order on the opposite side can be placed.'),
      ),
      order_time: v.pipe(
        v.string(),
        v.description("Time of the order's submission in format YYMMDDhhmmss."),
      ),
    }),
  ),
  v.description('Object containing information about the status of an order ticket.'),
)

export type OrderStatus = v.InferOutput<typeof OrderStatusSchema>

export const OrderSubmitErrorSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('Message indicating that order submission was not successful.'),
      ),
    }),
  ),
  v.description('Indicates that the order reply message or submission was not accepted.'),
)

export type OrderSubmitError = v.InferOutput<typeof OrderSubmitErrorSchema>

export const OrderSubmitSuccessSchema = v.pipe(
  v.array(
    v.pipe(
      v.partial(
        v.object({
          order_id: v.pipe(
            v.string(),
            v.description(
              'The order ID assigned to your order ticket by IB. Contains only numerals.',
            ),
          ),
          order_status: v.pipe(
            v.string(),
            v.description('Status describing where the order stands in its lifecycle.'),
          ),
          encrypt_message: v.pipe(v.string(), v.description('Internal use only.')),
        }),
      ),
      v.description('Result of successful submission of one order ticket.'),
    ),
  ),
  v.description('A successful submission of one or more order tickets.'),
)

export type OrderSubmitSuccess = v.InferOutput<typeof OrderSubmitSuccessSchema>

export const SingleOrderSubmissionRequestSchema = v.pipe(
  v.object({
    acctId: v.optional(v.pipe(v.string(), v.description('Receiving account of the order ticket.'))),
    conid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('IB contract ID of the instrument.'),
    ),
    conidex: v.optional(
      v.pipe(
        v.string(),
        v.description('Contract ID and routing destination together in format 123456@EXCHANGE.'),
      ),
    ),
    secType: v.optional(v.pipe(v.string(), v.description('IB asset class identifier.'))),
    cOID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
        ),
      ),
    ),
    parentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
        ),
      ),
    ),
    listingExchange: v.optional(
      v.pipe(v.string(), v.description('The listing exchange of the instrument.')),
    ),
    isSingleGroup: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates that all orders in the containing array are to be treated as an OCA group.',
        ),
      ),
    ),
    outsideRTH: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Instructs IB to permit the order to execute outside of regular trading hours.',
        ),
      ),
    ),
    allOrNone: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Instructs IB to execute the order  entirely or not execute at all.'),
      ),
    ),
    auxPrice: v.optional(
      v.pipe(
        v.number(),
        v.description('Additional price value used in certain order types, such as stop orders.'),
      ),
    ),
    ticker: v.optional(v.pipe(v.string(), v.description('Ticker symbol of the instrument.'))),
    trailingAmt: v.optional(v.pipe(v.number(), v.description('Offset used with Trailing orders.'))),
    trailingType: v.optional(
      v.pipe(
        v.picklist(['amt', '%']),
        v.description('Specifies the type of trailing used with a Trailing order.'),
      ),
    ),
    referrer: v.optional(
      v.pipe(v.string(), v.description('IB internal identifier for order entry UI element.')),
    ),
    cashQty: v.optional(
      v.pipe(v.number(), v.description('Quantity of currency used with cash quantity orders.')),
    ),
    useAdaptive: v.optional(
      v.pipe(v.boolean(), v.description('Instructs IB to apply the Price Management Algo.')),
    ),
    isCcyConv: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
        ),
      ),
    ),
    orderType: v.pipe(v.string(), v.description('IB order type identifier.')),
    price: v.optional(
      v.pipe(v.number(), v.description('Price of the order ticket, where applicable.')),
    ),
    side: v.pipe(v.picklist(['BUY', 'SELL']), v.description('Side of the order ticket.')),
    tif: v.pipe(
      v.picklist(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']),
      v.description('Time in force of the order ticket.'),
    ),
    quantity: v.pipe(
      v.number(),
      v.description('Quantity of the order ticket in units of the instrument.'),
    ),
    strategy: v.optional(v.pipe(v.string(), v.description('The name of an execution algorithm.'))),
    strategyParameters: v.optional(
      v.pipe(
        v.partial(
          v.object({
            PLACEHOLDER: v.pipe(
              v.string(),
              v.description(
                'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
              ),
            ),
          }),
        ),
        v.description('Parameters governing the selected algorithm, if applicable.'),
      ),
    ),
    extOperator: v.optional(
      v.pipe(v.string(), v.description('ExtOperator is used to identify external operator')),
    ),
    manualIndicator: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
        ),
      ),
    ),
    taxOptimizerId: v.optional(
      v.pipe(
        v.string(),
        v.description('Identifies set of tax lots selected, for gains and losses management.'),
      ),
    ),
    jsonPayload: v.optional(
      v.partial(
        v.object({
          allocation_profile: v.pipe(
            v.partial(
              v.object({
                alloc_type: v.pipe(
                  v.picklist(['SHARE', 'CASH']),
                  v.description(
                    'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
                  ),
                ),
                allocations: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        account: v.pipe(
                          v.string(),
                          v.description('Account to allocate trades to.'),
                        ),
                        amount: v.pipe(
                          v.number(),
                          v.description('Allocation to the given account based on the alloc_type.'),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'List of accounts to allocate a trade and the affiliated quantity.',
                  ),
                ),
              }),
            ),
            v.description(
              'The assigned contents for how the order should be allocated amongst subaccount(s).',
            ),
          ),
        }),
      ),
    ),
  }),
  v.description('A single order ticket.'),
)

export type SingleOrderSubmissionRequest = v.InferOutput<typeof SingleOrderSubmissionRequestSchema>

export const OrdersSubmissionRequestSchema = v.partial(
  v.object({
    orders: v.pipe(
      v.array(SingleOrderSubmissionRequestSchema),
      v.description(
        'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
      ),
    ),
  }),
)

export type OrdersSubmissionRequest = v.InferOutput<typeof OrdersSubmissionRequestSchema>

export const PerformanceResponseSchema = v.partial(
  v.object({
    currencyType: v.pipe(
      v.string(),
      v.description(
        'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
      ),
    ),
    rc: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the data identifier (Internal Use Only).'),
    ),
    nav: v.pipe(
      v.partial(
        v.object({
          data: v.pipe(
            v.array(
              v.partial(
                v.object({
                  idType: v.pipe(
                    v.string(),
                    v.description('Returns how identifiers are determined.'),
                  ),
                  navs: v.pipe(
                    v.array(v.any()),
                    v.description(
                      'Returns sequential data points corresponding to the net asset value between the "start" and "end" days.',
                    ),
                  ),
                  start: v.pipe(
                    v.string(),
                    v.description('Returns the first available date for data.'),
                  ),
                  end: v.pipe(
                    v.string(),
                    v.description('Returns the end of the available frequency.'),
                  ),
                  id: v.pipe(v.string(), v.description('Returns the account identifier.')),
                  startNAV: v.pipe(
                    v.partial(
                      v.object({
                        date: v.pipe(
                          v.string(),
                          v.description('Returns the starting date for the request.'),
                        ),
                        val: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description('Returns the Net Asset Value of the account.'),
                        ),
                      }),
                    ),
                    v.description('Returns the intiial NAV available.'),
                  ),
                  baseCurrency: v.pipe(
                    v.string(),
                    v.description('Returns the base currency used in the account.'),
                  ),
                }),
              ),
            ),
            v.description("Contains the affiliated 'nav' data."),
          ),
          freq: v.pipe(
            v.string(),
            v.description('Displays the values corresponding to a given frequency.'),
          ),
          dates: v.pipe(
            v.array(v.any()),
            v.description(
              'Returns the array of dates formatted as strings corresponding to your frequency, the length should be same as the length of returns inside data.',
            ),
          ),
        }),
      ),
      v.description(
        'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
      ),
    ),
    nd: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the total data points.'),
    ),
    cps: v.pipe(
      v.partial(
        v.object({
          data: v.pipe(
            v.array(
              v.partial(
                v.object({
                  idType: v.pipe(
                    v.string(),
                    v.description('Returns the key value of the request.'),
                  ),
                  start: v.pipe(
                    v.string(),
                    v.description('Returns the starting value of the value range.'),
                  ),
                  end: v.pipe(
                    v.string(),
                    v.description('Returns the ending value of the value range.'),
                  ),
                  returns: v.pipe(
                    v.array(v.any()),
                    v.description(
                      'Returns all cps values in order between the start and end times.',
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('Returns the account identifier.')),
                  baseCurrency: v.pipe(
                    v.string(),
                    v.description('Returns the base curency for the account.'),
                  ),
                }),
              ),
            ),
            v.description('Returns the array of cps data available.'),
          ),
          freq: v.pipe(
            v.string(),
            v.description('Returns the determining frequency of the data range.'),
          ),
          dates: v.pipe(
            v.array(v.any()),
            v.description('Returns the dates corresponding to the frequency of data.'),
          ),
        }),
      ),
      v.description('Returns the object containing the Cumulative performance data.'),
    ),
    tpps: v.pipe(
      v.partial(
        v.object({
          data: v.pipe(
            v.array(
              v.partial(
                v.object({
                  idType: v.pipe(
                    v.string(),
                    v.description('Returns the key value of the request.'),
                  ),
                  start: v.pipe(
                    v.string(),
                    v.description('Returns the starting value of the value range.'),
                  ),
                  end: v.pipe(
                    v.string(),
                    v.description('Returns the ending value of the value range.'),
                  ),
                  returns: v.pipe(
                    v.array(v.any()),
                    v.description(
                      'Returns all cps values in order between the start and end times.',
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('Returns the account identifier.')),
                  baseCurrency: v.pipe(
                    v.string(),
                    v.description('Returns the base curency for the account.'),
                  ),
                }),
              ),
            ),
            v.description('Object containing all data about tpps.'),
          ),
          freq: v.pipe(
            v.string(),
            v.description('Returns the determining frequency of the data range.'),
          ),
          dates: v.pipe(
            v.array(v.any()),
            v.description('Returns the dates corresponding to the frequency of data.'),
          ),
        }),
      ),
      v.description('Returns the time period performance data.'),
    ),
    id: v.pipe(v.string(), v.description('Returns the request identifier, getPerformanceData.')),
    included: v.pipe(
      v.array(v.any()),
      v.description('Returns an array containing accounts reviewed.'),
    ),
    pm: v.pipe(
      v.string(),
      v.description('Portfolio Measure. Used to indicate TWR or MWR values returned.'),
    ),
  }),
)

export type PerformanceResponse = v.InferOutput<typeof PerformanceResponseSchema>

export const PnlPartitionedResponseSchema = v.partial(
  v.object({
    upnl: v.pipe(
      v.partial(
        v.object({
          'U1234567.Core': v.pipe(
            v.partial(
              v.object({
                rowType: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Returns the positional value of the returned account. Always returns 1 for individual accounts.',
                  ),
                ),
                dpl: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Daily PnL for the specified account profile.'),
                ),
                nl: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Net Liquidity for the specified account profile.'),
                ),
                upl: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Unrealized PnL for the specified account profile.'),
                ),
                el: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Excess Liquidity for the specified account profile.'),
                ),
                mv: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Margin value for the specified account profile.'),
                ),
              }),
            ),
            v.description("The account or model's Profit and Loss."),
          ),
        }),
      ),
      v.description('Refers to the U accounts PnL. This does reference Realized Profit and Loss.'),
    ),
  }),
)

export type PnlPartitionedResponse = v.InferOutput<typeof PnlPartitionedResponseSchema>

export const Portfolio2PositionsSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        assetClass: v.pipe(v.string(), v.description('Asset class of the requested instrument.')),
        avgCost: v.pipe(v.any(), v.description("The account's average cost for its position.")),
        avgPrice: v.pipe(
          v.number(),
          v.description("The account's average price for its position."),
        ),
        conid: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('IB contract ID for the instrument.'),
        ),
        currency: v.pipe(v.string(), v.description('Currency in which the instrument trades.')),
        description: v.pipe(v.string(), v.description("Contract's local symbol")),
        group: v.pipe(v.string(), v.description('Industry sub-categorization of the instrument.')),
        isLastToLoq: v.boolean(),
        marketPrice: v.pipe(
          v.number(),
          v.description("Current market price of the instrument, in the instrument's currency."),
        ),
        marketValue: v.pipe(
          v.number(),
          v.description(
            "Current market value of the account's position in the instrument, in the instrument's currency.",
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'Name of the model portfolio in which the account is invested that contributes this position.',
          ),
        ),
        position: v.pipe(v.number(), v.description('Size of position in units of instrument.')),
        realizedPnl: v.pipe(
          v.number(),
          v.description("Realized PnL for the instrument in the instrument's currency."),
        ),
        secType: v.pipe(v.string(), v.description('The security type of the instrument.')),
        sector: v.pipe(
          v.string(),
          v.description('Industry sector categorization of the instrument.'),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Time taken to retrieve position data in milliseconds.'),
        ),
        unrealizedPnl: v.pipe(
          v.number(),
          v.description('Unrealized PnL for the instrument in the account.'),
        ),
      }),
    ),
  ),
  v.description('Array of position objects, each defining a position held in the account.'),
)

export type Portfolio2Positions = v.InferOutput<typeof Portfolio2PositionsSchema>

export const PortfolioAllocationsSchema = v.partial(
  v.object({
    assetClass: v.pipe(
      v.partial(
        v.object({
          long: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.number(),
                v.description('Value of long position in account for specific asset class.'),
              ),
            ),
            v.description(
              'Object containing value of long positions in the account aggregated by asset class.',
            ),
          ),
          short: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.number(),
                v.description('Value of short positions in account for specfic asset class.'),
              ),
            ),
            v.description(
              'Object containing value of short positions in the account aggregated by asset class.',
            ),
          ),
        }),
      ),
      v.description('Object containing values of positions sorted by long/short and asset class.'),
    ),
    group: v.pipe(
      v.partial(
        v.object({
          long: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.number(),
                v.description('Value of long positions in account for specfic Sector Group.'),
              ),
            ),
            v.description(
              'Object containing value of long positions in the account aggregated by Sector Group.',
            ),
          ),
          short: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.number(),
                v.description('Value of short positions in account for specfic Sector Group.'),
              ),
            ),
            v.description(
              'Object containing value of short positions in the account aggregated by Sector Group.',
            ),
          ),
        }),
      ),
      v.description('Object containing values of positions sorted by long/short and Sector Group.'),
    ),
    sector: v.pipe(
      v.partial(
        v.object({
          long: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.number(),
                v.description('Value of long positions in account for specfic Sector.'),
              ),
            ),
            v.description(
              'Object containing value of long positions in the account aggregated by Sector.',
            ),
          ),
          short: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.number(),
                v.description('Value of short positions in account for specfic Sector.'),
              ),
            ),
            v.description(
              'Object containing value of short positions in the account aggregated by Sector.',
            ),
          ),
        }),
      ),
      v.description('Object containing values of positions sorted by long/short and Sector.'),
    ),
  }),
)

export type PortfolioAllocations = v.InferOutput<typeof PortfolioAllocationsSchema>

export const PortfolioSummaryValueSchema = v.partial(
  v.object({
    amount: v.pipe(v.number(), v.description('Numerical data for the associated key.')),
    currency: v.pipe(
      v.number(),
      v.description("The currency in which the value of the 'amount' field is denominated."),
    ),
    isNull: v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether the associated key's value does not exist, as opposed to a value of zero.",
      ),
    ),
    severity: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('severity'),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix epoch timestamp of returned data in milliseconds.'),
    ),
    value: v.pipe(
      v.string(),
      v.description('String and boolean (non-numerical) data for the associated key.'),
    ),
  }),
)

export type PortfolioSummaryValue = v.InferOutput<typeof PortfolioSummaryValueSchema>

export const PortfolioSummarySchema = v.partial(
  v.object({
    accountcode: v.intersect([
      v.pipe(v.object({}), v.description('The Account ID of the requested account. (value)')),
      PortfolioSummaryValueSchema,
    ]),
    accountready: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Indicates whether the account is fully open and tradable. (value)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    accounttype: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Identifies the type of client with which the account is associated, such as an individual or LLC. (value)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    accruedcash: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Amount of cash accrued (not yet disbursed) for all segments in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'accruedcash-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Amount of cash accrued (not yet disbursed) for the commodities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'accruedcash-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Amount of cash accrued (not yet disbursed) for the securities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    accrueddividend: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Amount of dividends accrued (not yet disbursed) for all segments in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'accrueddividend-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Amount of dividends accrued (not yet disbursed) for the commodities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'accrueddividend-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Amount of dividends accrued (not yet disbursed) for the securities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    availablefunds: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Available funds (ELV minus Initial Margin) for all segments in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'availablefunds-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Available funds (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'availablefunds-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Available funds (ELV minus Initial Margin) for the securities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    availabletotrade: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Funds available for trading (ELV minus Initial Margin) for all segments in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'availabletotrade-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Funds available for trading (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'availabletotrade-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Funds available for trading (ELV minus Initial Margin) for the securities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    availabletowithdraw: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Funds available for withdrawal for all segments in the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'availabletowithdraw-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Funds available for withdrawal for the commodities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'availabletowithdraw-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Funds available for withdrawal for the securities segment in the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    billable: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Billable commissions for all segments in the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'billable-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description('Billable commissions for the commodities segment in the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'billable-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description('Billable commissions for the securities segment in the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    buyingpower: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Buying power (maximum value of securities that can be bought without adding funds) for the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'columnprio-c': v.intersect([
      v.pipe(v.object({}), v.description('columnprio-c')),
      PortfolioSummaryValueSchema,
    ]),
    'columnprio-s': v.intersect([
      v.pipe(v.object({}), v.description('columnprio-s')),
      PortfolioSummaryValueSchema,
    ]),
    cushion: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Margin cushion as a decimal ratio, (ELV-Maintenance)/ELV. (value)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    daytradesremaining: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Number of day trades currently still available for 4-day pattern day trader period. (value)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'daytradesremainingt+1': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Number of day trades available tomorrow for 4-day pattern day trader period. (value)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'daytradesremainingt+2': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Number of day trades available in two days for 4-day pattern day trader period. (value)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'daytradesremainingt+3': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Number of day trades available in three days for 4-day pattern day trader period. (value)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'daytradesremainingt+4': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Number of day trades available in four days for 4-day pattern day trader period. (value)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'daytradingstatus-s': v.intersect([
      v.pipe(v.object({}), v.description('daytradingstatus-s')),
      PortfolioSummaryValueSchema,
    ]),
    depositoncredithold: v.intersect([
      v.pipe(v.object({}), v.description('Indicates whether a deposit is on credit hold. (value)')),
      PortfolioSummaryValueSchema,
    ]),
    equitywithloanvalue: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Equity with Loan Value for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'equitywithloanvalue-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Equity with Loan Value for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'equitywithloanvalue-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description('Equity with Loan Value for the securities segment of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    excessliquidity: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'excessliquidity-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'excessliquidity-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    fullavailablefunds: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Full available funds for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'fullavailablefunds-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full available funds (NLV minus Initial Margin) for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'fullavailablefunds-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full available funds (ELV minus Initial Margin) for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    fullexcessliquidity: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'fullexcessliquidity-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'fullexcessliquidity-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    fullinitmarginreq: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Full Initial Margin requirement for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'fullinitmarginreq-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full Initial Margin requirement for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'fullinitmarginreq-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full Initial Margin requirement for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    fullmaintmarginreq: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full Maintenance Margin requirement for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'fullmaintmarginreq-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full Maintenance Margin requirement for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'fullmaintmarginreq-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Full Maintenance Margin requirement for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    grosspositionvalue: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Gross Position Value (sum of Long and Short position values for stocks and options) for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'grosspositionvalue-s': v.intersect([
      v.pipe(v.object({}), v.description('grosspositionvalue-s')),
      PortfolioSummaryValueSchema,
    ]),
    guarantee: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'For accounts that clear away, value of Guarantee for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'guarantee-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'For accounts that clear away, value of Guarantee for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'guarantee-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'For accounts that clear away, value of Guarantee for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    highestseverity: v.intersect([
      v.pipe(v.object({}), v.description('highestseverity')),
      PortfolioSummaryValueSchema,
    ]),
    indianstockhaircut: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Indian Stock Haircut value for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'indianstockhaircut-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Indian Stock Haircut value for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'indianstockhaircut-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Indian Stock Haircut value for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    initmarginreq: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Initial Margin requirement for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'initmarginreq-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Initial Margin requirement for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'initmarginreq-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Initial Margin requirement for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'leverage-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description('Leverage ratio (GPV/NLV) of the securities segment of the account. (value)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    lookaheadavailablefunds: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Look-ahead Available Funds for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'lookaheadavailablefunds-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Available Funds for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'lookaheadavailablefunds-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Available Funds for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    lookaheadexcessliquidity: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Look-ahead Excess Liquidity for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'lookaheadexcessliquidity-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Excess Liquidity for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'lookaheadexcessliquidity-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Excess Liquidity for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    lookaheadinitmarginreq: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Intial Margin requirement (as of next margin period) for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'lookaheadinitmarginreq-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Intial Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'lookaheadinitmarginreq-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Intial Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    lookaheadmaintmarginreq: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Maintenance Margin requirement (as of next margin period) for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'lookaheadmaintmarginreq-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Maintenance Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'lookaheadmaintmarginreq-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Look-ahead Maintenance Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    lookaheadnextchange: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Unix epoch timestamp in seconds of start of next margin period. (value)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    maintmarginreq: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Maintenance Margin requirement for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'maintmarginreq-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Maintenance Margin requirement for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'maintmarginreq-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Maintenance Margin requirement for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    netliquidation: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Net Liquidation Value (NLV) for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'netliquidation-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Net Liquidation Value (sum of values of cash and commodities options) for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'netliquidation-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Net Liquidation Value (sum of values of cash, stocks, securities options, bonds) for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    netliquidationuncertainty: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Uncertainty of Net Liquidation Value associated with after-hours price changes. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    nlvandmargininreview: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Indicates whether the NLV and/or margin values for the account are in review. (value)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    pasharesvalue: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Personal Account shares value for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'pasharesvalue-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Personal Account shares value for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'pasharesvalue-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Personal Account shares value for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    physicalcertificatevalue: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Physical Certificate value for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'physicalcertificatevalue-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Physical Certificate value for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'physicalcertificatevalue-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Physical Certificate value for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    postexpirationexcess: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Projected at-expiration Excess Liquidity for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'postexpirationexcess-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Projected at-expiration Excess Liquidity for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'postexpirationexcess-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Projected at-expiration Excess Liquidity for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    postexpirationmargin: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Projected at-expiration margin requirement for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'postexpirationmargin-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Projected at-expiration margin requirement for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'postexpirationmargin-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Projected at-expiration margin requirement for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    previousdayequitywithloanvalue: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for all segments of the account. (amount)",
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'previousdayequitywithloanvalue-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for the securities segment of the account. (amount)",
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    regtequity: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Value of equity computed under Reg-T rules for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'regtequity-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Value of equity computed under Reg-T rules for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    regtmargin: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Margin computed under Reg-T rules for all segments of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'regtmargin-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Margin computed under Reg-T rules for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'segmenttitle-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          "Human-readable title of the commodities account segment to which the '-c' postfix character refers. (value)",
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'segmenttitle-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          "Human-readable title of the securities account segment to which the '-s' postfix character refers. (value)",
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    sma: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          "Value of the Reg-T Special Memoradum Account for all account segments, reflecting credit extended when the market value of the account's positions increases. (amount)",
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'sma-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          "Value of the Reg-T Special Memoradum Account for the securities account segment, reflecting credit extended when the market value of the account's positions increases. (amount)",
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    totalcashvalue: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Total cash value for all segments of the account (cash balance plus Futures PnL). (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'totalcashvalue-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description('Cash value of Futures PnL for the commodities account segment. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'totalcashvalue-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description('Cash balance in the securities account segment. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    totaldebitcardpendingcharges: v.intersect([
      v.pipe(
        v.object({}),
        v.description('Total pending debit card charges for all segments of the account. (amount)'),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'totaldebitcardpendingcharges-c': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Total pending debit card charges for the commodities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'totaldebitcardpendingcharges-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Total pending debit card charges for the securities segment of the account. (amount)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    'tradingtype-s': v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          'Identifier used internally to reflect the trading capabilities of the account, with respect to asset classes. (value)',
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
    whatifpmenabled: v.intersect([
      v.pipe(
        v.object({}),
        v.description(
          "Indicates whether 'whatif' order preview functionality is enabled for a Portfolio-Margined account. (value)",
        ),
      ),
      PortfolioSummaryValueSchema,
    ]),
  }),
)

export type PortfolioSummary = v.InferOutput<typeof PortfolioSummarySchema>

export const PresetsSchema = v.partial(
  v.object({
    group_auto_close_positions: v.pipe(
      v.boolean(),
      v.description(
        'Determines if allocation groups should prioritize closing positions over equal distribution.',
      ),
    ),
    default_method_for_all: v.pipe(
      v.picklist(['AvailableEquity', 'E', 'N', 'C', 'P', 'R', 'S']),
      v.description(
        'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
      ),
    ),
    profiles_auto_close_positions: v.pipe(
      v.boolean(),
      v.description(
        'Determines if allocation profiles should prioritize closing positions over equal distribution.',
      ),
    ),
    strict_credit_check: v.pipe(
      v.boolean(),
      v.description(
        'Determines if the system should always check user credit before beginning the order process every time, or only at the time of order placement and execution.',
      ),
    ),
    group_proportional_allocation: v.pipe(
      v.boolean(),
      v.description(
        'Determines if the system should keep allocation groups proportional for scaling.',
      ),
    ),
  }),
)

export type Presets = v.InferOutput<typeof PresetsSchema>

export const RebalanceAllocationSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        v.string(),
        v.description(
          'Account identifier the allocation applies to (may be qualified with the model name).',
        ),
      ),
      batchNumber: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Batch grouping used to order the submitted transfers.'),
      ),
      cashQty: v.pipe(v.string(), v.description('Cash-denominated quantity for the allocation.')),
      closePosition: v.pipe(
        v.boolean(),
        v.description('True if this allocation fully closes the position.'),
      ),
      conid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Contract identifier for the instrument being allocated.'),
      ),
      fxHedgeConid: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contract identifier for the FX hedge, when applicable.'),
      ),
      fxHedgeQuantity: v.pipe(
        v.nullable(v.string()),
        v.description('Quantity of the FX hedge, when applicable.'),
      ),
      isCashQty: v.pipe(
        v.boolean(),
        v.description(
          'True if the allocation is expressed as a cash amount rather than a share quantity.',
        ),
      ),
      quantity: v.pipe(v.string(), v.description('Share quantity for the allocation.')),
      secType: v.pipe(v.string(), v.description('Security type (e.g. `STK`).')),
    }),
  ),
  v.description('Individual allocation instruction produced by the rebalancer.'),
)

export type RebalanceAllocation = v.InferOutput<typeof RebalanceAllocationSchema>

export const RebalanceAllocationTotalSchema = v.pipe(
  v.partial(
    v.object({
      conid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Contract identifier for the instrument.'),
      ),
      secType: v.pipe(v.string(), v.description('Security type (e.g. `STK`).')),
      totalBuy: v.pipe(
        v.nullable(v.string()),
        v.description('Total shares to buy across all accounts.'),
      ),
      totalCashQtyBuy: v.pipe(
        v.nullable(v.string()),
        v.description('Total cash-denominated buy quantity across all accounts.'),
      ),
      totalCashQtySell: v.pipe(
        v.nullable(v.string()),
        v.description('Total cash-denominated sell quantity across all accounts.'),
      ),
      totalSell: v.pipe(
        v.nullable(v.string()),
        v.description('Total shares to sell across all accounts.'),
      ),
    }),
  ),
  v.description('Aggregate buy/sell totals for a single instrument in the rebalance preview.'),
)

export type RebalanceAllocationTotal = v.InferOutput<typeof RebalanceAllocationTotalSchema>

export const RebalanceAllocationPreviewSchema = v.pipe(
  v.partial(
    v.object({
      accountsCanTradeFractions: v.pipe(
        v.array(v.string()),
        v.description('Accounts eligible to trade fractional shares.'),
      ),
      allocationTotals: v.pipe(
        v.array(RebalanceAllocationTotalSchema),
        v.description('Aggregate buy/sell totals per instrument.'),
      ),
      allocations: v.pipe(
        v.array(RebalanceAllocationSchema),
        v.description('Individual allocation instructions produced by the rebalancer.'),
      ),
      baseCcy: v.pipe(v.string(), v.description('Base currency of the model.')),
      contractsAllocEnabled: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contract identifiers for which allocation is enabled.'),
      ),
      contractsCashQtyEnabled: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contract identifiers for which cash-quantity allocation is enabled.'),
      ),
      contractsFracEligible: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Contract identifiers eligible for fractional-share allocation.'),
      ),
      errors: v.pipe(
        v.array(v.string()),
        v.description(
          'List of errors produced by the rebalancer. Empty when the preview is successful.',
        ),
      ),
      miPositionTransfers: v.pipe(
        v.array(v.object({})),
        v.description('Position transfers scheduled between managed-independent accounts.'),
      ),
      model: v.pipe(v.string(), v.description('Name of the model that was rebalanced.')),
      positionTransfers: v.pipe(
        v.array(v.object({})),
        v.description('Position transfers scheduled between the model and its accounts.'),
      ),
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier echoed from the originating request.'),
      ),
      subscriptionStatus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Describes if the model is in polling mode.'),
      ),
      transfersInstructionId: v.pipe(
        v.string(),
        v.description(
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
        ),
      ),
      warnings: v.pipe(
        v.array(v.string()),
        v.description('Non-fatal warnings produced by the rebalancer.'),
      ),
    }),
  ),
  v.description(
    'Fully computed rebalance allocation preview returned by `/fa/model/rebalance/to-specific-targets`. Includes per-account allocations, per-instrument totals, transfer plans, and any warnings/errors produced by the rebalancer.\n',
  ),
)

export type RebalanceAllocationPreview = v.InferOutput<typeof RebalanceAllocationPreviewSchema>

export const RebalanceSubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      reqID: v.pipe(
        v.string(),
        v.description('Request identifier echoed from the originating request.'),
        v.metadata({ examples: ['398899'] }),
      ),
      subscriptionKey: v.pipe(
        v.string(),
        v.description('Subscription key to include on follow-up poll requests.'),
        v.metadata({ examples: ['1'] }),
      ),
      subscriptionStatus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Polling state indicator.\n * `0` - Result is still being computed; continue polling.\n * `1` - Result is ready.\n',
        ),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  v.description(
    'Envelope returned by the polling-style rebalance endpoints (`/fa/model/rebalance/to-existing-targets` and `/fa/model/rebalance/to-new-targets`). Callers should re-issue the request supplying the returned `subscriptionKey` until `subscriptionStatus` transitions out of the pending state.\n',
  ),
)

export type RebalanceSubscriptionResponse = v.InferOutput<
  typeof RebalanceSubscriptionResponseSchema
>

export const ScheduleResponseSchema = v.partial(
  v.object({
    exchange_time_zone: v.pipe(
      v.string(),
      v.description('Returns the time zone the exchange trades in.'),
    ),
    schedules: v.pipe(
      v.partial(
        v.object({
          date: v.pipe(
            v.partial(
              v.object({
                extended_hours: v.array(
                  v.partial(
                    v.object({
                      cancel_daily_orders: v.pipe(
                        v.boolean(),
                        v.description(
                          "Determines if DAY orders are canceled after 'closing' time.",
                        ),
                      ),
                      closing: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description("Epoch timestamp of the exchange's close."),
                      ),
                      opening: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description("Epoch timestamp of the exchange's open."),
                      ),
                    }),
                  ),
                ),
                liquid_hours: v.array(
                  v.partial(
                    v.object({
                      closing: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description("Epoch timestamp of the exchange's close."),
                      ),
                      opening: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description("Epoch timestamp of the exchange's open."),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            v.description(
              'object containing the  of hours objects detailing extended and liquid trading.',
            ),
          ),
        }),
      ),
      v.description('Returns a series of date objects of the given contract.'),
    ),
  }),
)

export type ScheduleResponse = v.InferOutput<typeof ScheduleResponseSchema>

export const SecDefInfoResponseSchema = v.partial(
  v.object({
    conid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Contract Identifier of the given contract.'),
    ),
    ticker: v.pipe(v.string(), v.description('Ticker symbol for the given contract')),
    secType: v.pipe(v.string(), v.description('Security type for the given contract.')),
    listingExchange: v.pipe(
      v.string(),
      v.description('Primary listing exchange for the given contract.'),
    ),
    exchange: v.pipe(v.string(), v.description('Exchange requesting data for.')),
    companyName: v.pipe(v.string(), v.description('Name of the company for the given contract.')),
    currency: v.pipe(v.string(), v.description('Traded currency allowed for the given contract.')),
    validExchanges: v.pipe(
      v.string(),
      v.description(
        'Series of all valid exchanges the contract can be traded on in a single comma-separated string.',
      ),
    ),
    priceRendering: v.nullable(v.string()),
    maturityDate: v.pipe(
      v.nullable(v.string()),
      v.description('Date of expiration for the given contract.'),
    ),
    right: v.pipe(
      v.picklist(['P', 'C']),
      v.description(
        'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
      ),
    ),
    strike: v.pipe(
      v.number(),
      v.description('Returns the given strike value for the given contract.'),
    ),
  }),
)

export type SecDefInfoResponse = v.InferOutput<typeof SecDefInfoResponseSchema>

export const SecdefSearchResponseSchema = v.array(
  v.partial(
    v.object({
      bondid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('applicable for bonds'),
      ),
      conid: v.pipe(v.string(), v.description('Contract identifier for the unique contract.')),
      companyHeader: v.pipe(v.string(), v.description('Company Name - Exchange')),
      companyName: v.pipe(v.nullable(v.string()), v.description('Formal name of the company.')),
      symbol: v.pipe(v.string(), v.description('Underlying ticker symbol.')),
      description: v.pipe(v.string(), v.description('Primary exchange of the contract')),
      restricted: v.pipe(
        v.nullable(v.boolean()),
        v.description('Returns if the contract is available for trading.'),
      ),
      fop: v.pipe(
        v.nullable(v.string()),
        v.description('Returns a string of dates, separated by semicolons.'),
      ),
      opt: v.pipe(
        v.nullable(v.string()),
        v.description('Returns a string of dates, separated by semicolons.'),
      ),
      war: v.pipe(
        v.nullable(v.string()),
        v.description('Returns a string of dates, separated by semicolons.'),
      ),
      sections: v.array(
        v.partial(
          v.object({
            secType: v.string(),
            months: v.pipe(v.string(), v.description('semicolon separated list of months')),
            exchange: v.pipe(v.string(), v.description('semicolon separated list of exchanges')),
          }),
        ),
      ),
      issuers: v.array(v.partial(v.object({ id: v.string(), name: v.string() }))),
    }),
  ),
)

export type SecdefSearchResponse = v.InferOutput<typeof SecdefSearchResponseSchema>

export const SetAccountResponseSchema = v.partial(
  v.object({
    set: v.pipe(v.boolean(), v.description('Confirms that the account change was set')),
    acctId: v.pipe(v.string(), v.description('Confirms the account switched to.')),
  }),
)

export type SetAccountResponse = v.InferOutput<typeof SetAccountResponseSchema>

export const User2Schema = v.partial(
  v.object({
    roleId: v.pipe(
      v.string(),
      v.description('The role of the username as it relates to the account'),
    ),
    hasRightCodeInd: v.pipe(v.boolean(), v.description('Internally used')),
    userName: v.pipe(
      v.string(),
      v.description('Identifies the username for the designated entity.'),
    ),
    entity: v.pipe(
      v.partial(
        v.object({
          entityName: v.pipe(
            v.string(),
            v.description("The full entity's name, concatenating the first and last name fields"),
          ),
          entityType: v.pipe(
            v.picklist(['INDIVIDUAL', 'Joint', 'ORG']),
            v.description('The type of entity assigned to the user'),
          ),
          firstName: v.pipe(v.string(), v.description('The first name of the user')),
          lastName: v.pipe(v.string(), v.description('The last name of the user')),
        }),
      ),
      v.description('Provide information about the particular entity'),
    ),
  }),
)

export type User2 = v.InferOutput<typeof User2Schema>

export const SignatureAndOwnersSchema = v.partial(
  v.object({
    accountId: v.pipe(v.string(), v.description('Account identifier')),
    users: v.array(User2Schema),
    applicant: v.partial(
      v.object({
        signatures: v.pipe(v.array(v.string()), v.description('All names attached to the account')),
      }),
    ),
  }),
)

export type SignatureAndOwners = v.InferOutput<typeof SignatureAndOwnersSchema>

export const SingleWatchlistEntrySchema = v.pipe(
  v.partial(
    v.object({
      ST: v.pipe(
        v.picklist(['STK', 'OPT', 'FUT', 'BOND', 'FUND', 'WAR', 'CASH', 'CRYPTO']),
        v.description('All-capital, shorthand security type identifier of the instrument.'),
      ),
      C: v.pipe(v.string(), v.description('Instrument conid as a string.')),
      conid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('IB contract ID of the instrument.'),
      ),
      name: v.pipe(v.string(), v.description('Complete display name of the instrument.')),
      fullName: v.pipe(
        v.string(),
        v.description('Full display presentation of the instrument symbol.'),
      ),
      assetClass: v.pipe(
        v.picklist(['STK', 'OPT', 'FUT', 'BOND', 'FUND', 'WAR', 'CASH', 'CRYPTO']),
        v.description('All-capital, shorthand security type identifier of the instrument.'),
      ),
      ticker: v.pipe(v.string(), v.description('Symbol of the instrument.')),
      chineseName: v.pipe(
        v.string(),
        v.description('Rendering of the instrument name in Chinese.'),
      ),
    }),
  ),
  v.description('Object containing watchlist entry for a single instrument.'),
)

export type SingleWatchlistEntry = v.InferOutput<typeof SingleWatchlistEntrySchema>

export const SingleWatchlistSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Identifier of the watchlist.')),
      hash: v.pipe(v.string(), v.description('Internal use. Unique hash of the watchlist.')),
      name: v.pipe(v.string(), v.description('Human-readable display name of the watchlist.')),
      readOnly: v.pipe(
        v.boolean(),
        v.description('Indicates whether the watchlist can be edited.'),
      ),
      instruments: v.pipe(
        v.array(SingleWatchlistEntrySchema),
        v.description('Array of instruments contained in the watchlist.'),
      ),
    }),
  ),
  v.description('Object detailing a single watchlist.'),
)

export type SingleWatchlist = v.InferOutput<typeof SingleWatchlistSchema>

export const SsoValidateResponseSchema = v.partial(
  v.object({
    USER_ID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Internal user identifier.'),
    ),
    USER_NAME: v.pipe(v.string(), v.description('current username logged in for the session.')),
    RESULT: v.pipe(
      v.boolean(),
      v.description(
        'Confirms if validation was successful. True if session was validated; false if not.',
      ),
    ),
    AUTH_TIME: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the time of authentication in epoch time.'),
    ),
    SF_ENABLED: v.pipe(v.boolean(), v.description('(Internal use only)')),
    IS_FREE_TRIAL: v.pipe(
      v.boolean(),
      v.description('Returns if the account is a trial account or a funded account.'),
    ),
    CREDENTIAL: v.pipe(
      v.string(),
      v.description('Returns the underlying username of the account.'),
    ),
    IP: v.pipe(
      v.string(),
      v.description('Internal use only. Does not reflect the IP address of the user.'),
    ),
    EXPIRES: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the time until SSO session expiration in milliseconds.'),
    ),
    QUALIFIED_FOR_MOBILE_AUTH: v.pipe(
      v.boolean(),
      v.description('Returns if the customer requires two factor authentication.'),
    ),
    LANDING_APP: v.pipe(v.string(), v.description('Used for Client Portal (Internal use only)')),
    IS_MASTER: v.pipe(
      v.boolean(),
      v.description(
        'Returns whether the account is a master account (true) or subaccount (false).',
      ),
    ),
    lastAccessed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the last time the user was accessed in epoch time.'),
    ),
    loginType: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the login type. 1 for Live, 2 for Paper'),
    ),
    PAPER_USER_NAME: v.pipe(
      v.string(),
      v.description('Returns the paper username for the account.'),
    ),
    features: v.pipe(
      v.partial(
        v.object({
          envs: v.pipe(
            v.string(),
            v.description('Returns the connecting environment to distinguish production or paper.'),
          ),
          wlms: v.pipe(v.boolean(), v.description('Internal Use Only')),
          realtime: v.pipe(
            v.boolean(),
            v.description('Returns if realtime market data is available'),
          ),
          bond: v.pipe(v.boolean(), v.description('Returns if bonds can be traded.')),
          optionChains: v.pipe(
            v.boolean(),
            v.description('Returns if option chains can be retrieved in the account.'),
          ),
          calendar: v.pipe(v.boolean(), v.description('Returns if trading calendars are enabled')),
          newMf: v.pipe(v.boolean(), v.description('Internal Use Only')),
        }),
      ),
      v.description('Returns supported features such as bonds and option trading.'),
    ),
    region: v.pipe(v.string(), v.description('Returns the region connected to internally.')),
  }),
)

export type SsoValidateResponse = v.InferOutput<typeof SsoValidateResponseSchema>

export const StocksSchema = v.record(
  v.string(),
  v.array(
    v.pipe(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Full company name for the given contract.')),
          chineseName: v.pipe(
            v.string(),
            v.description('Chinese name for the given company as unicode.'),
          ),
          assetClass: v.pipe(v.string(), v.description('Asset class for the given company.')),
          contracts: v.pipe(
            v.array(
              v.partial(
                v.object({
                  conid: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Contract ID for the specific contract.'),
                  ),
                  exchange: v.pipe(
                    v.string(),
                    v.description('Primary exchange for the given contract.'),
                  ),
                  isUS: v.pipe(
                    v.boolean(),
                    v.description(
                      'States whether the contract is hosted in the United States or not.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'A series of arrays pertaining to the same company listed by "name". Typically differentiated based on currency of the primary exchange.\n',
            ),
          ),
        }),
      ),
      v.description('Contains a series of objects for each symbol that matches the requested'),
    ),
  ),
)

export type Stocks = v.InferOutput<typeof StocksSchema>

export const SubAccountsSchema = v.partial(
  v.object({
    accounts: v.pipe(
      v.array(
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    value: v.pipe(
                      v.string(),
                      v.description('Contains the price value affiliated with the key.'),
                    ),
                    key: v.pipe(
                      v.picklist(['AvailableEquity', 'NetLiquidation']),
                      v.description(
                        'Defines the value of the object\n * `AvailableEquity` - Indicates the value relates to the Available Equity held within the account\n * `NetLiquidation` - Indicates the value relates to the Net Liquidation held within the account\n',
                      ),
                    ),
                  }),
                ),
              ),
              v.description(
                'Contains Net liquidation and available equity of the given account Id.',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description('Returns the account ID affiliated with the balance data.'),
            ),
          }),
        ),
      ),
      v.description('An array containing all sub-accounts held by the advisor.'),
    ),
  }),
)

export type SubAccounts = v.InferOutput<typeof SubAccountsSchema>

export const Subaccounts2ResponseSchema = v.partial(
  v.object({
    metadata: v.pipe(
      v.partial(
        v.object({
          pageNum: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The active page number.'),
          ),
          pageSize: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Items contained in the returning page.'),
          ),
          total: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The total number of accounts returned for the page.'),
          ),
        }),
      ),
      v.description('Metadata container describing the subaccounts.'),
    ),
    subaccounts: v.pipe(
      v.array(AccountAttributesSchema),
      v.description('List containing all subaccounts of the account structure.'),
    ),
  }),
)

export type Subaccounts2Response = v.InferOutput<typeof Subaccounts2ResponseSchema>

export const SuccessfulTickleResponseSchema = v.partial(
  v.object({
    session: v.pipe(v.string(), v.description('Returns the session token of the contract.')),
    ssoExpires: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the number of milliseconds until the current sso session expires.'),
    ),
    collission: v.pipe(v.boolean(), v.description('(Internal Use Only)')),
    userId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('(Internal Use Only)'),
    ),
    hmds: v.pipe(
      v.partial(
        v.object({
          error: v.pipe(v.string(), v.description('Relays any internal connection errors.')),
          authStatus: v.pipe(
            v.partial(
              v.object({
                authenticated: v.pipe(
                  v.boolean(),
                  v.description('Returns if the brokerage session is authenticated.'),
                ),
                connected: v.pipe(
                  v.boolean(),
                  v.description('Returns if the system is connected with HMDS'),
                ),
              }),
            ),
            v.description('Returns authentication details.'),
          ),
        }),
      ),
      v.description('Returns connection details for the historical market data server.'),
    ),
    iserver: v.partial(v.object({ authStatus: BrokerageSessionStatusSchema })),
  }),
)

export type SuccessfulTickleResponse = v.InferOutput<typeof SuccessfulTickleResponseSchema>

export const SummaryMarketValueResponseSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.partial(
        v.object({
          total_cash: v.pipe(
            v.string(),
            v.description('Lists the total cash held for the given currency.'),
          ),
          settled_cash: v.pipe(
            v.string(),
            v.description(
              'Cash recognized at the time of settlement minus the purchases at time of trade, commissions, taxes, and fees.',
            ),
          ),
          'MTD Interest': v.pipe(v.string(), v.description('Total Month-to-date interest.')),
          stock: v.pipe(v.string(), v.description('Total cash value of stocks held.')),
          options: v.pipe(v.string(), v.description('Total cash value of options held.')),
          futures: v.pipe(v.string(), v.description('Total cash value of futures held.')),
          future_options: v.pipe(
            v.string(),
            v.description('Total cash value of future options held.'),
          ),
          funds: v.pipe(v.string(), v.description('Total cash value of funds held.')),
          dividends_receivable: v.pipe(
            v.string(),
            v.description('Total cash value of receivable dividends.'),
          ),
          mutual_funds: v.pipe(v.string(), v.description('Total cash value of mutual funds held.')),
          money_market: v.pipe(
            v.string(),
            v.description('Total cash value of money market securities held.'),
          ),
          bonds: v.pipe(v.string(), v.description('Total cash value of bonds held.')),
          'Govt Bonds': v.pipe(
            v.string(),
            v.description('Total cash value of goverment bonds held.'),
          ),
          t_bills: v.pipe(v.string(), v.description('Total cash value of t-bill bonds held.')),
          warrants: v.pipe(v.string(), v.description('Total cash value of warrants held.')),
          issuer_option: v.pipe(
            v.string(),
            v.description('Total cash value of issuer options held.'),
          ),
          commodity: v.pipe(v.string(), v.description('Total cash value of commodities held.')),
          'Notional CFD': v.pipe(
            v.string(),
            v.description('Total cash value of notional CFDs held.'),
          ),
          cfd: v.pipe(v.string(), v.description('Total cash value of CFDs held.')),
          Cryptocurrency: v.pipe(
            v.string(),
            v.description('Total cash value of Cryptocurrencies held.'),
          ),
          net_liquidation: v.pipe(
            v.string(),
            v.description('Total cash value of your net liquidty.'),
          ),
          unrealized_pnl: v.pipe(
            v.string(),
            v.description('Total daily unrealized profit and loss.'),
          ),
          realized_pnl: v.pipe(v.string(), v.description('Total daily realized profit and loss.')),
          'Exchange Rate': v.pipe(
            v.string(),
            v.description('Exchange rate of the labeled currency to the base currency.'),
          ),
        }),
      ),
      v.description(
        'Returns an object containing market value details of the currency and positions held using that currency.',
      ),
    ),
  }),
)

export type SummaryMarketValueResponse = v.InferOutput<typeof SummaryMarketValueResponseSchema>

export const SummaryOfAccountBalancesResponseSchema = v.partial(
  v.object({
    total: v.pipe(
      v.partial(
        v.object({
          net_liquidation: v.pipe(
            v.string(),
            v.description('The basis for determining the price of the assets in your account.'),
          ),
          'Nt Lqdtn Uncrtnty': v.pipe(
            v.string(),
            v.description(
              'Displays the uncertainty of the Net Liquidating Value associated with after-hours price changes.',
            ),
          ),
          equity_with_loan: v.pipe(
            v.string(),
            v.description(
              '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
            ),
          ),
          'Prvs Dy Eqty Wth Ln Vl': v.pipe(
            v.string(),
            v.description('The accounts equity balance including loan value.'),
          ),
          sec_gross_pos_val: v.pipe(
            v.string(),
            v.description(
              'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
            ),
          ),
          cash: v.pipe(v.string(), v.description('Total cash balance in the account')),
          'MTD Interest': v.pipe(v.string(), v.description('Total Month-to-date interest.')),
          'Pndng Dbt Crd Chrgs': v.pipe(
            v.string(),
            v.description('Any pending charges for the IBKR debit account.'),
          ),
        }),
      ),
      v.description('Contains total balance details for the account.'),
    ),
    commodities: v.pipe(
      v.partial(
        v.object({
          net_liquidation: v.pipe(
            v.string(),
            v.description('The basis for determining the price of the assets in your account.'),
          ),
          equity_with_loan: v.pipe(
            v.string(),
            v.description(
              '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
            ),
          ),
          cash: v.pipe(v.string(), v.description('Total cash balance in the account')),
          'MTD Interest': v.pipe(v.string(), v.description('Total Month-to-date interest.')),
          'Pndng Dbt Crd Chrgs': v.pipe(
            v.string(),
            v.description('Any pending charges for the IBKR debit account.'),
          ),
        }),
      ),
      v.description('Contains Commodity-specific balance details.'),
    ),
    securities: v.pipe(
      v.partial(
        v.object({
          net_liquidation: v.pipe(
            v.string(),
            v.description('The basis for determining the price of the assets in your account.'),
          ),
          equity_with_loan: v.pipe(
            v.string(),
            v.description(
              '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
            ),
          ),
          'Prvs Dy Eqty Wth Ln Vl': v.pipe(
            v.string(),
            v.description('The accounts equity balance including loan value.'),
          ),
          sec_gross_pos_val: v.pipe(
            v.string(),
            v.description(
              'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
            ),
          ),
          cash: v.pipe(v.string(), v.description('Total cash balance in the account')),
          'MTD Interest': v.pipe(v.string(), v.description('Total Month-to-date interest.')),
          'Pndng Dbt Crd Chrgs': v.pipe(
            v.string(),
            v.description('Any pending charges for the IBKR debit account.'),
          ),
        }),
      ),
      v.description('Contains Security-specific balance details.'),
    ),
  }),
)

export type SummaryOfAccountBalancesResponse = v.InferOutput<
  typeof SummaryOfAccountBalancesResponseSchema
>

export const SummaryOfAccountMarginResponseSchema = v.partial(
  v.object({
    total: v.partial(
      v.object({
        current_initial: v.pipe(
          v.string(),
          v.description('The minimum amount required to open a new position.'),
        ),
        'Prdctd Pst-xpry Mrgn @ Opn': v.pipe(
          v.string(),
          v.description(
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
          ),
        ),
        current_maint: v.pipe(
          v.string(),
          v.description('The amount of equity required to maintain your positions.'),
        ),
        projected_liquidity_inital_margin: v.pipe(
          v.string(),
          v.description(
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
          ),
        ),
        'Prjctd Lk Ahd Mntnnc Mrgn': v.pipe(
          v.string(),
          v.description(
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
          ),
        ),
        projected_overnight_initial_margin: v.pipe(
          v.string(),
          v.description(
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          ),
        ),
        'Prjctd Ovrnght Mntnnc Mrgn': v.pipe(
          v.string(),
          v.description(
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          ),
        ),
      }),
    ),
    'Crypto at Paxos': v.partial(
      v.object({
        current_initial: v.pipe(
          v.string(),
          v.description('The minimum amount required to open a new position.'),
        ),
        'Prdctd Pst-xpry Mrgn @ Opn': v.pipe(
          v.string(),
          v.description(
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
          ),
        ),
        current_maint: v.pipe(
          v.string(),
          v.description('The amount of equity required to maintain your positions.'),
        ),
        projected_liquidity_inital_margin: v.pipe(
          v.string(),
          v.description(
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
          ),
        ),
        'Prjctd Lk Ahd Mntnnc Mrgn': v.pipe(
          v.string(),
          v.description(
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
          ),
        ),
        projected_overnight_initial_margin: v.pipe(
          v.string(),
          v.description(
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          ),
        ),
        'Prjctd Ovrnght Mntnnc Mrgn': v.pipe(
          v.string(),
          v.description(
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          ),
        ),
      }),
    ),
    commodities: v.partial(
      v.object({
        'RegT Margin': v.pipe(v.string(), v.description('The current RegT margin in use.')),
        current_initial: v.pipe(
          v.string(),
          v.description('The minimum amount required to open a new position.'),
        ),
        'Prdctd Pst-xpry Mrgn @ Opn': v.pipe(
          v.string(),
          v.description(
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
          ),
        ),
        current_maint: v.pipe(
          v.string(),
          v.description('The amount of equity required to maintain your positions.'),
        ),
        projected_liquidity_inital_margin: v.pipe(
          v.string(),
          v.description(
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
          ),
        ),
        'Prjctd Lk Ahd Mntnnc Mrgn': v.pipe(
          v.string(),
          v.description(
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
          ),
        ),
        projected_overnight_initial_margin: v.pipe(
          v.string(),
          v.description(
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          ),
        ),
        'Prjctd Ovrnght Mntnnc Mrgn': v.pipe(
          v.string(),
          v.description(
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          ),
        ),
      }),
    ),
    securities: v.partial(
      v.object({
        current_initial: v.pipe(
          v.string(),
          v.description('The minimum amount required to open a new position.'),
        ),
        'Prdctd Pst-xpry Mrgn @ Opn': v.pipe(
          v.string(),
          v.description(
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
          ),
        ),
        current_maint: v.pipe(
          v.string(),
          v.description('The amount of equity required to maintain your positions.'),
        ),
        projected_liquidity_inital_margin: v.pipe(
          v.string(),
          v.description(
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
          ),
        ),
        'Prjctd Lk Ahd Mntnnc Mrgn': v.pipe(
          v.string(),
          v.description(
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
          ),
        ),
        projected_overnight_initial_margin: v.pipe(
          v.string(),
          v.description(
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          ),
        ),
        'Prjctd Ovrnght Mntnnc Mrgn': v.pipe(
          v.string(),
          v.description(
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.  \n',
          ),
        ),
      }),
    ),
  }),
)

export type SummaryOfAccountMarginResponse = v.InferOutput<
  typeof SummaryOfAccountMarginResponseSchema
>

export const TickleResponseSchema = v.union([
  SuccessfulTickleResponseSchema,
  FailedTickleResponseSchema,
])

export type TickleResponse = v.InferOutput<typeof TickleResponseSchema>

export const TradesResponseSchema = v.pipe(
  v.array(
    v.pipe(
      v.partial(
        v.object({
          execution_id: v.pipe(v.string(), v.description('IB-assigned execution identifier.')),
          symbol: v.pipe(
            v.string(),
            v.description('Symbol of the instrument involved in the execution.'),
          ),
          supports_tax_opt: v.pipe(
            v.picklist(['0', '1']),
            v.description(
              "Indicates whether the order is supported by IB's Tax Optimization tool.",
            ),
          ),
          side: v.pipe(
            v.picklist(['B', 'S', 'N', 'X', 'L', 'A', 'F', 'E', 'U']),
            v.description(
              'Side of the execution. \n * `"B"`: Buy\n * `"S"`: Sell\n * `"N"`: Net - Shares netted from trading Event Contracts.\n * `"X"`: Expiration - Event Contract expired.\n * `"L"` : Lapse\n * `"A"` : Assigned\n * `"F"` : Fund exchange\n * `"E"` : Exercise\n * `"U"` : Automated Exercise\n',
            ),
          ),
          order_description: v.pipe(
            v.string(),
            v.description('Human-readable description of the outcome of the execution.'),
          ),
          trade_time: v.pipe(
            v.string(),
            v.description('UTC date and time of the execution in format YYYYMMDD-hh:mm:ss.'),
          ),
          trade_time_r: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp of the execution time in milliseconds.'),
          ),
          size: v.pipe(
            v.number(),
            v.description('The size of the execution in units of the instrument.'),
          ),
          price: v.pipe(v.string(), v.description('The price at which the execution occurred.')),
          order_ref: v.pipe(
            v.string(),
            v.description(
              'The client-provided customer order identifier. Specified via cOID during order submission in the Web API.',
            ),
          ),
          submitter: v.pipe(
            v.string(),
            v.description(
              'The IB username that originated the order ticket against which the execution occurred.',
            ),
          ),
          exchange: v.pipe(
            v.string(),
            v.description('The exchange or other venue on which the execution occurred.'),
          ),
          commission: v.pipe(
            v.string(),
            v.description('Commissions incurred by the execution. May also include'),
          ),
          net_amount: v.pipe(v.number(), v.description('net_amount')),
          account: v.pipe(
            v.string(),
            v.description('The IB account ID of the account that received the execution.'),
          ),
          accountCode: v.pipe(
            v.string(),
            v.description('The IB account ID of the account that received the execution.'),
          ),
          account_allocation_name: v.pipe(
            v.string(),
            v.description('The IB account ID of the account that received the execution.'),
          ),
          company_name: v.pipe(
            v.string(),
            v.description(
              'Name of business associated with instrument, or otherwise description of instrument.',
            ),
          ),
          contract_description_1: v.pipe(
            v.string(),
            v.description("Human-readable description of the order's instrument."),
          ),
          sec_type: v.pipe(
            v.picklist(['STK', 'OPT', 'FUT', 'FOP', 'CASH', 'CRYPTO', 'BOND', 'WAR', 'FUND']),
            v.description('IB asset class identifier.'),
          ),
          listing_exchange: v.pipe(
            v.string(),
            v.description('The primary exchange on which the instrument is listed.'),
          ),
          conid: v.pipe(v.string(), v.description("Contract ID of the order's instrument.")),
          conidEx: v.pipe(
            v.string(),
            v.description('Contract ID and routing destination in format 123456@EXCHANGE.'),
          ),
          clearing_id: v.pipe(
            v.string(),
            v.description(
              'Identifier of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
            ),
          ),
          clearing_name: v.pipe(
            v.string(),
            v.description(
              'Name of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
            ),
          ),
          liquidation_trade: v.pipe(
            v.picklist(['0', '1']),
            v.description('Indicates whether the trade is the result of a liquidiation by IB.'),
          ),
          is_event_trading: v.pipe(
            v.picklist(['0', '1']),
            v.description('Indicates whether the order ticket is an Event Trading order.'),
          ),
          order_id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Order ID'),
          ),
        }),
      ),
      v.description('Object containing details of a single execution.'),
    ),
  ),
  v.description('Array of objects representing executions.'),
)

export type TradesResponse = v.InferOutput<typeof TradesResponseSchema>

export const TradingScheduleSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Exchange parameter id')),
        tradeVenueId: v.pipe(
          v.string(),
          v.description('Reference on a trade venue of given exchange parameter'),
        ),
        exchange: v.pipe(v.string(), v.description('short exchange name')),
        description: v.pipe(v.string(), v.description('exchange description')),
        timezone: v.pipe(
          v.string(),
          v.description('References the time zone corresponding to the listed dates and times.'),
        ),
        schedules: v.pipe(
          v.array(
            v.partial(
              v.object({
                clearingCycleEndTime: v.pipe(
                  v.string(),
                  v.description('End time of clearing cycle.'),
                ),
                tradingScheduleDate: v.pipe(
                  v.string(),
                  v.description(
                    'Date of the clearing schedule. 20000101 stands for any Sat, 20000102 stands for any Sun, … 20000107 stands for any Fri.  Any other date stands for itself.\n',
                  ),
                ),
                sessions: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        openingTime: v.pipe(
                          v.string(),
                          v.description('Opening date time of the session.'),
                        ),
                        closingTime: v.pipe(
                          v.string(),
                          v.description('Closing date time of the sesion.'),
                        ),
                        prop: v.pipe(
                          v.string(),
                          v.description(
                            "If the whole trading day is considered LIQUID then the value 'LIQUID' is returned.",
                          ),
                          v.metadata({ examples: ['LIQUID'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    "Lists the avialble trading sessions. This displays the regular trading hours. If the LIQUID hours differs from the total trading day then a separate 'session' tag is returned.",
                  ),
                ),
                tradingTimes: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        openingTime: v.pipe(
                          v.string(),
                          v.description('Opening time of the trading day.'),
                        ),
                        closingTime: v.pipe(
                          v.string(),
                          v.description('Closing time of the trading day.'),
                        ),
                        prop: v.pipe(v.string(), v.metadata({ examples: ['LIQUID'] })),
                        cancelDayOrders: v.pipe(
                          v.string(),
                          v.description('Cancel time for day orders.'),
                          v.metadata({ examples: ['Y'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description('Object containing trading times.'),
                ),
              }),
            ),
          ),
          v.description(
            "Always contains at least one 'tradingTime' and zero or more 'sessionTime' tags",
          ),
        ),
      }),
    ),
  ),
  v.description("trading's schedules"),
)

export type TradingSchedule = v.InferOutput<typeof TradingScheduleSchema>

export const TransactionsResponseSchema = v.partial(
  v.object({
    rc: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Client portal use only'),
    ),
    nd: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Client portal use only'),
    ),
    rpnl: v.pipe(
      v.partial(
        v.object({
          data: v.pipe(
            v.array(v.any()),
            v.description('Returns an array of realized pnl objects.'),
          ),
          items: v.partial(
            v.object({
              date: v.pipe(v.string(), v.description('Specifies the date for the transaction.')),
              cur: v.pipe(
                v.string(),
                v.description('Specifies the currency of the realized value.'),
              ),
              fxRate: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Returns the foreign exchnage rate.'),
              ),
              side: v.pipe(
                v.picklist(['L', 'G']),
                v.description(
                  'Determines if the day was a loss or gain * `L` - LOSS * `G` - GAIN\n',
                ),
              ),
              acctid: v.pipe(
                v.string(),
                v.description('Returns the account ID the trade transacted on.'),
              ),
              amt: v.pipe(
                v.string(),
                v.description('Returns the amount gained or lost on the day.'),
              ),
              conid: v.pipe(
                v.string(),
                v.description('Returns the contract ID of the transaction.'),
              ),
            }),
          ),
          amt: v.pipe(
            v.string(),
            v.description('Provides the total amount gained or lost from all days returned'),
          ),
        }),
      ),
      v.description('Returns the object containing the realized pnl for the contract on the date.'),
    ),
    currency: v.pipe(v.string(), v.description('Returns the currency the account is traded in.')),
    from: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the epoch time for the start of requests.'),
    ),
    id: v.pipe(v.string(), v.description('Returns the request identifier, getTransactions.')),
    to: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Returns the epoch time for the end of requests.'),
    ),
    includesRealTime: v.pipe(
      v.boolean(),
      v.description('Returns if the trades are up to date or not.'),
    ),
    transactions: v.pipe(
      v.array(
        v.partial(
          v.object({
            date: v.pipe(
              v.string(),
              v.description('Reutrns the human-readable datetime of the transaction.'),
            ),
            cur: v.pipe(
              v.string(),
              v.description('Returns the currency of the traded insturment.'),
            ),
            fxRate: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Returns the forex conversion rate.'),
            ),
            pr: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Returns the price per share of the transaction.'),
            ),
            qty: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Returns the total quantity traded. Will display a negative value for sell orders, and a positive value for buy orders.\n',
              ),
            ),
            acctid: v.pipe(
              v.string(),
              v.description('Returns the account which made the transaction.'),
            ),
            amt: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Returns the total value of the trade.'),
            ),
            conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Returns the contract identifier.'),
            ),
            type: v.pipe(v.string(), v.description('Returns the order side.')),
            desc: v.pipe(v.string(), v.description('Returns the long name for the company.')),
          }),
        ),
      ),
      v.description('Lists all supported transaction values.'),
    ),
  }),
)

export type TransactionsResponse = v.InferOutput<typeof TransactionsResponseSchema>

export const TrsrvSecDefResponseSchema = v.pipe(
  v.partial(
    v.object({
      secdef: v.array(
        v.partial(
          v.object({
            conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The conID'),
            ),
            currency: v.pipe(v.string(), v.description('The traded currency for the contract.')),
            time: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Amount of time in ms to generate the data.'),
            ),
            chineseName: v.pipe(
              v.string(),
              v.description('The Chinese characters for the symbol.'),
            ),
            allExchanges: v.pipe(
              v.string(),
              v.description('A series of exchanges the given symbol can trade on.'),
            ),
            listingExchange: v.pipe(
              v.string(),
              v.description('The primary or listing exchange the contract is hosted on.'),
            ),
            countryCode: v.pipe(
              v.string(),
              v.description('The country code the contract is traded on.'),
            ),
            name: v.pipe(v.string(), v.description('The company name.')),
            assetClass: v.pipe(
              v.string(),
              v.description('The asset class or security type of the contract.'),
            ),
            expiry: v.pipe(
              v.nullable(v.string()),
              v.description('The expiry of the contract. Returns null for non-expiry instruments.'),
            ),
            lastTradingDay: v.pipe(
              v.nullable(v.string()),
              v.description('The last trading day of the contract.'),
            ),
            group: v.pipe(
              v.string(),
              v.description('The group or industry the contract is affilated with.'),
            ),
            putOrCall: v.pipe(v.nullable(v.string()), v.description('a Put or Call option.')),
            sector: v.pipe(v.string(), v.description("The contract's sector.")),
            sectorGroup: v.pipe(v.string(), v.description("The sector's group.")),
            strike: v.pipe(v.string(), v.description('The strike of the contract.')),
            ticker: v.pipe(v.string(), v.description('The ticker symbol of the traded contract.')),
            undConid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description("The contract's underlyer."),
            ),
            multiplier: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The contract multiplier.'),
            ),
            type: v.pipe(v.string(), v.description('Stock type.')),
            hasOptions: v.pipe(
              v.boolean(),
              v.description('contract has tradable options contracts.'),
            ),
            fullName: v.pipe(
              v.string(),
              v.description('Returns symbol name for requested contract.'),
            ),
            isUS: v.pipe(v.boolean(), v.description('The contract is US based or not.')),
            incrementRules: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    lowerEdge: v.pipe(
                      v.number(),
                      v.description(
                        'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
                      ),
                      v.metadata({ examples: [0] }),
                    ),
                    increment: v.pipe(
                      v.number(),
                      v.description(
                        'The price of the instrument must be submitted as a mulitple of the increment value.',
                      ),
                      v.metadata({ examples: [0] }),
                    ),
                  }),
                ),
              ),
              v.description(
                'Indicates increment rule values including lowerEdge and increment value.',
              ),
            ),
            displayRule: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    magnification: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'If the displayed contract information is multiplied based on a given magnitude, the value will be reflected here.',
                      ),
                    ),
                    displayRuleStep: v.array(
                      v.partial(
                        v.object({
                          decimalDigits: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'Displays the total number of digits used after the decimal value.',
                            ),
                          ),
                          lowerEdge: v.pipe(
                            v.number(),
                            v.description(
                              'The lowerEdge display value to correspond to increment rules.',
                            ),
                          ),
                          wholeDigits: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'Displays valid display prices for before and after the decimal value.',
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              v.description(
                'Returns rules regarding incrementation for order placement. Not functional for all exchanges. Please see /iserver/contract/rules for more accurate rule details.',
              ),
            ),
            isEventContract: v.pipe(
              v.boolean(),
              v.description('The contract is an event contract or not.'),
            ),
            pageSize: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Returns the content size of the request.'),
            ),
          }),
        ),
      ),
    }),
  ),
  v.description("a contract's security definition"),
)

export type TrsrvSecDefResponse = v.InferOutput<typeof TrsrvSecDefResponseSchema>

export const TwsInvestDivestAllocationSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.description('Account the allocation applies to.')),
      batchNumber: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Batch grouping used to order the submitted transfers.'),
      ),
      cashQty: v.pipe(v.string(), v.description('Cash-denominated quantity for the allocation.')),
      closePosition: v.pipe(
        v.boolean(),
        v.description('True if this allocation fully closes the position.'),
      ),
      conid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Contract identifier for the instrument being allocated.'),
      ),
      isCashQty: v.pipe(
        v.boolean(),
        v.description(
          'True if the allocation is expressed as a cash amount rather than a share quantity.',
        ),
      ),
      model: v.pipe(v.string(), v.description('Destination model for the allocation.')),
      price: v.pipe(v.string(), v.description('Price used to compute the allocation.')),
      quantity: v.pipe(v.string(), v.description('Share quantity for the allocation.')),
      relatedRequestAccount: v.pipe(
        v.string(),
        v.description('Account associated with the related upstream request.'),
      ),
      relatedRequestID: v.pipe(
        v.string(),
        v.description('Identifier of the related upstream request that produced this allocation.'),
      ),
      secType: v.pipe(v.string(), v.description('Security type (e.g. `STK`).')),
    }),
  ),
  v.description('Allocation instruction produced by the TWS invest/divest planner.'),
)

export type TwsInvestDivestAllocation = v.InferOutput<typeof TwsInvestDivestAllocationSchema>

export const TwsInvestDivestResponseSchema = v.pipe(
  v.partial(
    v.object({
      allocations: v.pipe(
        v.array(TwsInvestDivestAllocationSchema),
        v.description(
          'Per-instrument allocation instructions produced by the invest/divest planner.',
        ),
      ),
      cashTransfers: v.pipe(
        v.array(TwsInvestDivestCashTransferSchema),
        v.description(
          'Cash movements between source and destination models required to fund the plan.',
        ),
      ),
      errors: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Errors produced by the planner. `null` when the plan is successful.'),
      ),
      positionTransfers: v.pipe(
        v.array(v.object({})),
        v.description('Position transfers scheduled between the source and destination models.'),
      ),
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier echoed from the originating request.'),
      ),
      subscriptionStatus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Describes if the model is in polling mode.'),
      ),
      transfersInstructionId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
        ),
      ),
    }),
  ),
  v.description(
    'Response envelope returned by `/fa/model/tws-invest-divest`, containing the computed allocation plan, cash transfers between models, and any errors or pending position transfers.\n',
  ),
)

export type TwsInvestDivestResponse = v.InferOutput<typeof TwsInvestDivestResponseSchema>

export const TypecodesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Many FYI endpoints reference a "typecode" value. The table below lists the available codes and what they correspond to.\n  * `BA` - Borrow Availability\n  * `CA` - Comparable Algo\n  * `DA` - Dividends Advisory\n  * `EA` - Upcoming Earnings\n  * `MF` - Mutual Fund Advisory\n  * `OE` - Option Expiration\n  * `PR` - Portfolio Builder Rebalance\n  * `SE` - Suspend Order on Economic Event\n  * `SG` - Short Term Gain turning Long Term\n  * `SM` - System Messages\n  * `T2` - Assignment Realizing Long-Term Gains\n  * `TO` - Takeover\n  * `UA` - User Alert\n  * `M8` - M871 Trades\n  * `PS` - Platform Use Suggestions\n  * `DL` - Unexercised Option Loss Prevention Reminder\n  * `PT` - Position Transfer\n  * `CB` - Missing Cost Basis\n  * `MS` - Milestones\n  * `TD` - MiFID || 10% Deprecation Notice\n  * `ST` - Save Taxes\n  * `TI` - Trade Idea\n  * `CT` - Cash Transfer\n',
  ),
)

export type Typecodes = v.InferOutput<typeof TypecodesSchema>

export const UserAccountsResponseSchema = v.partial(
  v.object({
    accounts: v.pipe(
      v.array(v.pipe(v.string(), v.description('An accessible accountId'))),
      v.description('Returns an array of all accessible accountIds.'),
    ),
    acctProps: v.pipe(
      v.partial(
        v.object({
          U1234567: v.partial(
            v.object({
              hasChildAccounts: v.boolean(),
              supportsCashQty: v.boolean(),
              liteUnderPro: v.boolean(),
              noFXConv: v.boolean(),
              isProp: v.boolean(),
              supportsFractions: v.boolean(),
              allowCustomerTime: v.boolean(),
              autoFx: v.boolean(),
            }),
          ),
        }),
      ),
      v.description("Returns an json object for each accessible account's properties."),
    ),
    aliases: v.partial(v.object({ U1234567: v.string() })),
    allowFeatures: v.partial(
      v.object({
        showGFIS: v.boolean(),
        showEUCostReport: v.boolean(),
        allowEventContract: v.boolean(),
        allowFXConv: v.boolean(),
        allowFinancialLens: v.boolean(),
        allowMTA: v.boolean(),
        allowTypeAhead: v.boolean(),
        allowEventTrading: v.boolean(),
        snapshotRefreshTimeout: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [30] }),
        ),
        liteUser: v.boolean(),
        showWebNews: v.boolean(),
        research: v.boolean(),
        debugPnl: v.boolean(),
        showTaxOpt: v.boolean(),
        showImpactDashboard: v.boolean(),
        allowDynAccount: v.boolean(),
        allowCrypto: v.boolean(),
        allowedAssetTypes: v.string(),
        restrictTradeSubscription: v.boolean(),
        showUkUserLabels: v.boolean(),
        sideBySide: v.boolean(),
      }),
    ),
    chartPeriods: v.partial(
      v.object({
        STK: v.array(v.string()),
        CFD: v.array(v.string()),
        OPT: v.array(v.string()),
        FOP: v.array(v.string()),
        WAR: v.array(v.string()),
        IOPT: v.array(v.string()),
        FUT: v.array(v.string()),
        CASH: v.array(v.string()),
        IND: v.array(v.string()),
        BOND: v.array(v.string()),
        FUND: v.array(v.string()),
        CMDTY: v.array(v.string()),
        PHYSS: v.array(v.string()),
        CRYPTO: v.array(v.string()),
      }),
    ),
    groups: v.array(v.string()),
    profiles: v.array(v.string()),
    selectedAccount: v.string(),
    serverInfo: v.partial(v.object({ serverName: v.string(), serverVersion: v.string() })),
    sessionId: v.string(),
    isFt: v.boolean(),
    isPaper: v.boolean(),
  }),
)

export type UserAccountsResponse = v.InferOutput<typeof UserAccountsResponseSchema>

export const UtcDateTimeSchema = v.pipe(
  v.string(),
  v.description('UTC datetime string in format YYYYMMDD-hh:mm:ss.'),
  v.metadata({ examples: ['20231018-16:00:00'] }),
)

export type UtcDateTime = v.InferOutput<typeof UtcDateTimeSchema>

export const WatchlistDeleteSuccessSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          deleted: v.pipe(v.string(), v.description('Watchlist ID of the deleted watchlist.')),
        }),
      ),
      action: v.pipe(
        v.literal('context'),
        v.description("Internal use. Always has value 'context'."),
      ),
      MID: v.pipe(
        v.string(),
        v.description('Internal use. Number of times endpoint has been visited during session.'),
      ),
    }),
  ),
  v.description('Object detailing the successful deletion of a watchlist.'),
)

export type WatchlistDeleteSuccess = v.InferOutput<typeof WatchlistDeleteSuccessSchema>

export const WatchlistsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.partial(
          v.object({
            scanners_only: v.pipe(
              v.boolean(),
              v.description('Indicates if query results contain only market scanners.'),
            ),
            show_scanners: v.pipe(
              v.boolean(),
              v.description('Indicates if market scanners are included in query results.'),
            ),
            bulk_delete: v.pipe(
              v.boolean(),
              v.description("Indicates if username's watchlists can be bulk-deleted."),
            ),
            user_lists: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      is_open: v.pipe(
                        v.boolean(),
                        v.description(
                          'Internal use. Indicates if the watchlist is currently in use.',
                        ),
                      ),
                      read_only: v.pipe(
                        v.boolean(),
                        v.description('Indicates if the watchlist can be edited.'),
                      ),
                      name: v.pipe(v.string(), v.description('Display name of the watchlist.')),
                      modified: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description(
                          'Unix timestamp in milliseconds of the last modification of the watchlist.',
                        ),
                      ),
                      id: v.pipe(v.string(), v.description('Watchlist ID of the watchlist.')),
                      type: v.pipe(
                        v.literal('watchlist'),
                        v.description("Always has value 'watchlist'."),
                      ),
                    }),
                  ),
                  v.description('Details of a single watchlist.'),
                ),
              ),
              v.description(
                'Array of objects detailing the watchlists saved for the username in use in the current Web API session.',
              ),
            ),
          }),
        ),
        v.description('Contains the watchlist query results.'),
      ),
      action: v.pipe(
        v.literal('content'),
        v.description("Internal use. Always has value 'content'."),
      ),
      MID: v.pipe(
        v.string(),
        v.description('Internal use. Number of times endpoint has been visited during session.'),
      ),
    }),
  ),
  v.description(
    'Object containing a successful query for watchlists saved for the username in use in the current Web API session.',
  ),
)

export type WatchlistsResponse = v.InferOutput<typeof WatchlistsResponseSchema>

export const AccountIdRequestParamParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['UXXXX'] }),
)
export const AuthorizationHeaderParamParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] }),
)
export const IsEmpTrackParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['T'] }))
export const MasterUserNameParamsSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(64)),
  v.metadata({ examples: ['user1'] }),
)
export const TaxYearRequestParamParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2024'] }),
)
export const ClientIdPathParamParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['abc123'] }),
)
export const ClientInstructionIdPathParamParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ examples: [-1988905739] }),
)
export const InstructionIdPathParamParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ examples: [-1988905739] }),
)
export const InstructionSetIdPathParamParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ examples: [-1988905739] }),
)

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
  query: v.partial(v.object({ accountId: v.string(), externalId: v.string() })),
  response: v.union([FileDetailsResponseSchema, ResponseFileResponseSchema]),
})

export const postGwApiV1AccountsHandler = defineHandler({
  response: v.union([StatusResponseSchema, RequestInfoResponseSchema]),
})

export const patchGwApiV1AccountsHandler = defineHandler({
  response: v.union([StatusResponseSchema, RequestInfoResponseSchema]),
})

export const postGwApiV1AccountsDocumentsHandler = defineHandler({ response: StatusResponseSchema })

export const getGwApiV1AccountsAccountIdTasksHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.object({ type: v.optional(v.picklist(['pending', 'registration']), 'registration') }),
  response: v.union([RegistrationTasksResponseSchema, PendingTasksResponseSchema]),
})

export const postGwApiV1AccountsAccountIdTasksHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  response: v.array(TaskActionResponseSchema),
})

export const patchGwApiV1AccountsAccountIdTasksHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  response: v.array(TaskActionResponseSchema),
})

export const postGwApiV1BalancesQueryHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
    instruction: v.union([QueryWithdrawableCashEquitySchema]),
  }),
  response: v.union([QueryWithdrawableCashEquityResponseSchema]),
})

export const postGwApiV1BankInstructionsHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist([
      'ACH_INSTRUCTION',
      'OPEN_BANKING_INSTRUCTION',
      'WITHDRAWAL_INSTRUCTION',
      'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
      'DELETE_BANK_INSTRUCTION',
      'PREDEFINED_DESTINATION_INSTRUCTION',
      'EDDA_INSTRUCTION',
    ]),
    instruction: v.union([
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
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist([
      'QUERY_BANK_INSTRUCTION',
      'QUERY_RECENT_RECURRING_EVENTS',
      'QUERY_RECURRING_INSTRUCTIONS',
    ]),
    instruction: v.union([
      QueryBankInstructionSchema,
      QueryRecentRecurringEventsSchema,
      QueryRecurringInstructionsSchema,
    ]),
  }),
  response: v.union([
    QueryRecentRecurringEventResponseSchema,
    QueryBankInstructionResponseSchema,
    QueryRecurringInstructionsResponseSchema,
  ]),
})

export const postGwApiV1BankInstructionsBulkHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist([
      'ACH_INSTRUCTION',
      'OPEN_BANKING_INSTRUCTION',
      'WITHDRAWAL_INSTRUCTION',
      'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
      'DELETE_BANK_INSTRUCTION',
      'PREDEFINED_DESTINATION_INSTRUCTION',
      'EDDA_INSTRUCTION',
    ]),
    instructions: v.array(v.any()),
  }),
  response: v.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1EchoSignedJwtHandler = defineHandler({ response: EchoResponseSchema })

export const postGwApiV1ExternalAssetTransfersHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist([
      'DWAC',
      'FOP',
      'COMPLEX_ASSET_TRANSFER',
      'EXTERNAL_POSITION_TRANSFER',
      'ISA_TRANSFER',
    ]),
    instruction: v.union([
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
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist([
      'DWAC',
      'FOP',
      'COMPLEX_ASSET_TRANSFER',
      'EXTERNAL_POSITION_TRANSFER',
    ]),
    instructions: v.array(v.any()),
  }),
  response: v.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1ExternalCashTransfersHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist(['DEPOSIT', 'WITHDRAWAL']),
    instruction: v.union([DepositFundsInstructionSchema, WithdrawFundsInstructionSchema]),
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV1ExternalCashTransfersQueryHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS']),
    instruction: v.union([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
  }),
  response: v.union([
    v.union([
      QueryWithdrawableAmountsResponseSchema,
      QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
    ]),
    v.union([AsynchronousInstructionResponseSchema]),
  ]),
})

export const postGwApiV1ExternalCashTransfersBulkHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist(['DEPOSIT', 'WITHDRAWAL']),
    instructions: v.array(v.any()),
  }),
  response: v.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1InstructionsCancelHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.literal('CANCEL_INSTRUCTION'),
    instruction: CancelInstructionSchema,
  }),
  response: SynchronousInstructionResponseSchema,
})

export const postGwApiV1InstructionsCancelBulkHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.literal('CANCEL_INSTRUCTION'),
    instructions: v.array(v.any()),
  }),
  response: v.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1InstructionsQueryHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.literal('QUERY_RECENT_INSTRUCTIONS'),
    instruction: QueryRecentInstructionsSchema,
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV1InternalAssetTransfersHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.literal('INTERNAL_POSITION_TRANSFER'),
    instruction: InternalPositionTransferInstructionSchema,
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV1InternalAssetTransfersBulkHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.literal('INTERNAL_POSITION_TRANSFER'),
    instructions: v.array(v.any()),
  }),
  response: v.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1InternalCashTransfersHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.literal('INTERNAL_CASH_TRANSFER'),
    instruction: InternalCashTransferInstructionSchema,
  }),
  response: v.union([SynchronousInstructionResponseSchema, AsynchronousInstructionResponseSchema]),
})

export const postGwApiV1InternalCashTransfersBulkHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.literal('INTERNAL_CASH_TRANSFER'),
    instructions: v.array(v.any()),
  }),
  response: v.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const postGwApiV1RestrictionsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
      }),
    ),
  }),
  response: CSVResponseSchema,
})

export const postGwApiV1RestrictionsVerifyHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
      }),
    ),
  }),
  response: CSVResponseSchema,
})

export const postGwApiV1SsoBrowserSessionsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
  }),
  response: CreateBrowserSessionResponseSchema,
})

export const postGwApiV1SsoSessionsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
  }),
  response: CreateSessionResponseSchema,
})

export const postGwApiV1StatementsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
  }),
  json: StmtRequestSchema,
  response: GetStatementsResponseSchema,
})

export const postGwApiV1TaxDocumentsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
  }),
  json: TaxFormRequestSchema,
  response: TaxFormResponseSchema,
})

export const postGwApiV1TaxVouchersHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(
        v.string(),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
    }),
  ),
  response: v.array(TaxVoucherDTOSchema),
})

export const postGwApiV1TradeConfirmationsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
  }),
  json: TradeConfirmationRequestSchema,
  response: TradeConfirmationResponseSchema,
})

export const postGwApiV2ExternalAssetTransfersHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist([
      'DWAC',
      'FOP',
      'COMPLEX_ASSET_TRANSFER',
      'EXTERNAL_POSITION_TRANSFER',
    ]),
    instruction: v.union([
      FopInstructionV2Schema,
      DwacInstructionV2Schema,
      ComplexAssetTransferInstructionV2Schema,
      ExternalPositionTransferV2Schema,
    ]),
  }),
  response: AsynchronousInstructionResponseSchema,
})

export const postGwApiV2ExternalAssetTransfersBulkHandler = defineHandler({
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  json: v.object({
    instructionType: v.picklist([
      'DWAC',
      'FOP',
      'COMPLEX_ASSET_TRANSFER',
      'EXTERNAL_POSITION_TRANSFER',
    ]),
    instructions: v.array(v.any()),
  }),
  response: v.union([AsynchronousInstructionSetResponseSchema, BulkMultiStatusResponseSchema]),
})

export const getGwApiV1AccountsAccountIdStatusHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  response: AccountStatusResponseSchema,
})

export const patchGwApiV1AccountsAccountIdStatusHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  response: AccountStatusResponseSchema,
})

export const getGwApiV1RequestsRequestIdStatusHandler = defineHandler({
  param: v.object({
    requestId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ type: v.picklist(['response', 'update']) }),
  response: v.union([AmRequestStatusResponseSchema, StatusResponseSchema]),
})

export const patchGwApiV1RequestsRequestIdStatusHandler = defineHandler({
  param: v.object({
    requestId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: AmRequestStatusResponseSchema,
})

export const getGwApiV1AccountsLoginMessagesHandler = defineHandler({
  query: v.object({
    loginMessageRequest: v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      status: v.optional(
        v.picklist(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
      ),
      type: v.optional(v.string()),
    }),
  }),
  response: LoginMessageResponseSchema,
})

export const getGwApiV1AccountsStatusHandler = defineHandler({
  query: v.object({
    accountStatusRequest: v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      status: v.optional(
        v.picklist(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
      ),
    }),
  }),
  response: AccountStatusBulkResponseSchema,
})

export const getGwApiV1AccountsAccountIdDetailsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  response: AccountDetailsResponseSchema,
})

export const getGwApiV1AccountsAccountIdKycHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  response: Au10TixDetailResponseSchema,
})

export const getGwApiV1AccountsAccountIdLoginMessagesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(v.object({ type: v.string() })),
  response: LoginMessageResponseSchema,
})

export const getGwApiV1ClientInstructionsClientInstructionIdHandler = defineHandler({
  param: v.object({
    'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
    clientInstructionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [-1988905739] }),
    ),
  }),
  response: v.union([
    v.union([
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
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  query: v.object({ instructionType: v.string() }),
  response: GetBrokerListResponseSchema,
})

export const getGwApiV1EnumerationsEnumerationTypeHandler = defineHandler({
  param: v.object({ enumeration: EnumerationTypeSchema }),
  query: v.partial(
    v.object({
      currency: v.string(),
      ibEntity: v.string(),
      mdStatusNonPro: v.string(),
      'form-number': v.string(),
      language: v.picklist([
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
      ]),
      accountId: v.string(),
      userName: v.string(),
      type: v.string(),
      citizenship: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: EnumerationResponseSchema,
})

export const getGwApiV1FormsHandler = defineHandler({
  query: v.object({
    formNo: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    getDocs: v.optional(v.string()),
    fromDate: v.optional(v.string()),
    toDate: v.optional(v.string()),
    language: v.optional(v.string()),
    projection: v.optional(v.picklist(['PAYLOAD', 'DOCS', 'NONE']), 'NONE'),
  }),
  response: FormFileResponseSchema,
})

export const getGwApiV1FormsRequiredFormsHandler = defineHandler({
  query: v.object({
    requiredFormsRequest: v.partial(
      v.object({
        residenceCountry: v.string(),
        accountType: v.string(),
        applicantType: v.string(),
        processType: v.string(),
        ira: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        iraType: v.string(),
        requestedSYEP: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        requestedFCBP: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        additionalAccount: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        additionalApplicant: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        mifidCategory: v.string(),
        tradingPermissions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        capability: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        faTradingAccount: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  }),
  response: RequiredFormsResponseSchema,
})

export const getGwApiV1InstructionSetsInstructionSetIdHandler = defineHandler({
  param: v.object({
    'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
    instructionSetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [-1988905739] }),
    ),
  }),
  response: BulkMultiStatusResponseSchema,
})

export const getGwApiV1InstructionsInstructionIdHandler = defineHandler({
  param: v.object({
    'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
    instructionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [-1988905739] }),
    ),
  }),
  response: v.union([
    v.union([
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
  param: v.object({ 'client-id': v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
  query: v.object({ type: v.string() }),
  response: GetParticipatingListResponseSchema,
})

export const getGwApiV1RequestsHandler = defineHandler({
  query: v.object({
    requestDetails: v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      status: v.optional(
        v.picklist(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
      ),
    }),
  }),
  response: RequestDetailsResponseSchema,
})

export const getGwApiV1RestrictionsAccountHandler = defineHandler({
  query: v.object({
    masterUserName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.metadata({ examples: ['user1'] }),
    ),
    accountId: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.metadata({ examples: ['U1000000'] }),
    ),
    isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
      }),
    ),
  }),
  response: AccountRestrictionsResponseSchema,
})

export const getGwApiV1RestrictionsIdsHandler = defineHandler({
  query: v.object({
    masterUserName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.metadata({ examples: ['user1'] }),
    ),
    isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
      }),
    ),
  }),
  response: MasterRestrictionsResponseSchema,
})

export const getGwApiV1RestrictionsListHandler = defineHandler({
  query: v.object({
    masterUserName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.metadata({ examples: ['user1'] }),
    ),
    listId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(2147483647n),
      ),
      v.metadata({ examples: [2001] }),
    ),
    isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
      }),
    ),
  }),
  response: ListDetailsResponseSchema,
})

export const getGwApiV1RestrictionsListsIdsHandler = defineHandler({
  query: v.object({
    masterUserName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.metadata({ examples: ['user1'] }),
    ),
    isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
      }),
    ),
  }),
  response: MasterListIdsResponseSchema,
})

export const getGwApiV1RestrictionsRestrictionHandler = defineHandler({
  query: v.object({
    masterUserName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.metadata({ examples: ['user1'] }),
    ),
    restrictionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.metadata({ examples: [1001] }),
    ),
    isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
      }),
    ),
  }),
  response: RestrictionDetailsResponseSchema,
})

export const getGwApiV1RestrictionsRestrictionScopeHandler = defineHandler({
  query: v.object({
    masterUserName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.metadata({ examples: ['user1'] }),
    ),
    restrictionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.metadata({ examples: [1001] }),
    ),
    isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
      }),
    ),
  }),
  response: RestrictionScopeResponseSchema,
})

export const getGwApiV1RestrictionsUserHandler = defineHandler({
  query: v.object({
    masterUserName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.metadata({ examples: ['user1'] }),
    ),
    userName: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.metadata({ examples: ['user1'] })),
    isEmpTrack: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...'],
      }),
    ),
  }),
  response: UserRestrictionsResponseSchema,
})

export const getGwApiV1StatementsAvailableHandler = defineHandler({
  query: v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })) }),
  header: v.object({
    authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
  }),
  response: GetAvailableStmtDatesResponseSchema,
})

export const getGwApiV1TaxDocumentsAvailableHandler = defineHandler({
  query: v.object({
    accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })),
    year: v.pipe(v.string(), v.metadata({ examples: ['2024'] })),
  }),
  header: v.object({
    authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
  }),
  response: GetAvailableTaxFormsResponseSchema,
})

export const getGwApiV1TaxVouchersActiveCountriesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(
        v.string(),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
    }),
  ),
  response: v.array(CountrySchema),
})

export const getGwApiV1TaxVouchersDividendsHandler = defineHandler({
  query: v.object({ custAcctId: v.string(), year: v.string(), countryCode: v.string() }),
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(
        v.string(),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
    }),
  ),
  response: v.array(DividendDTOSchema),
})

export const getGwApiV1TaxVouchersYearsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(
        v.string(),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
    }),
  ),
  response: v.array(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [2023] }),
    ),
  ),
})

export const getGwApiV1TaxVouchersRequestIdDownloadHandler = defineHandler({
  param: v.object({ requestPublicId: v.string() }),
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(
        v.string(),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
    }),
  ),
})

export const getGwApiV1TaxVouchersRequestIdStateHandler = defineHandler({
  param: v.object({ requestPublicId: v.string() }),
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(
        v.string(),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
    }),
  ),
  response: TaxVoucherDTOSchema,
})

export const getGwApiV1TradeConfirmationsAvailableHandler = defineHandler({
  query: v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['UXXXX'] })) }),
  header: v.object({
    authorization: v.pipe(v.string(), v.metadata({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
  }),
  response: GetAvailableTradeConfirmationDatesResponseSchema,
})

export const getGwApiV1ValidationsUsernamesUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: UserNameAvailableResponseSchema,
})

export const postOauth2ApiV1TokenHandler = defineHandler({
  form: TokenRequestSchema,
  response: TokenResponseSchema,
})

export const postV1ApiFaFaPresetGetHandler = defineHandler({
  json: v.object({
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [540608] }),
    ),
  }),
  response: ModelPresetsResponseSchema,
})

export const postV1ApiFaFaPresetSaveHandler = defineHandler({
  json: ModelPresetsResponseSchema,
  response: v.partial(
    v.object({
      error: v.pipe(v.string(), v.description('Report the behavior when attempting to save.')),
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
      ),
      subscriptionStatus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Describes if the model is in polling mode.'),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Signifies that the request was successfully submitted.'),
      ),
    }),
  ),
})

export const postV1ApiFaIsFullMasterHandler = defineHandler({
  json: v.object({
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [398899] }),
    ),
    subscriptionKey: v.optional(
      v.pipe(
        v.string(),
        v.description('Subscription key. Send an empty string on the initial request.'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      isFullMaster: v.pipe(
        v.boolean(),
        v.description('True if the authenticated advisor is a full master account.'),
      ),
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
        v.metadata({ examples: [398899] }),
      ),
      subscriptionStatus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Describes if the model is in polling mode.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
})

export const postV1ApiFaModelAccountsDetailsHandler = defineHandler({
  json: v.partial(
    v.object({
      calcPnls: v.pipe(v.boolean(), v.description('Determine if Profit and Loss values')),
      model: v.pipe(v.string(), v.description('Request model to pull account details from.')),
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
        v.metadata({ examples: [540608] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      accountInfoList: v.pipe(
        v.array(
          v.partial(
            v.object({
              account: v.pipe(v.string(), v.description('Account identifier.')),
              accountImbalance: v.pipe(
                v.string(),
                v.description("Account's imbalance from the target allocation."),
              ),
              alias: v.pipe(v.string(), v.description('Account alias.')),
              baseCcyAccount: v.pipe(v.string(), v.description('Base currency of the account.')),
              costBasis: v.pipe(v.string(), v.description('Cost basis.')),
              exchangeRate: v.pipe(
                v.number(),
                v.description(
                  'Exchange rate of the account base currency to the model base currency.',
                ),
              ),
              nlv: v.pipe(
                v.string(),
                v.description('The net liquidation value of the instrument.'),
              ),
              numInstrumentsOutsideRange: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description(
                  'The number of instruments held by the account outside of the alloted range from the presets.',
                ),
              ),
              unrealizedPnL: v.pipe(
                v.string(),
                v.description('The unrealized profit and loss of the model within the account.'),
              ),
            }),
          ),
        ),
        v.description('Collection of accounts held in the model.'),
      ),
      baseCcyMaster: v.pipe(v.string(), v.description('Base currency of the model.')),
      model: v.pipe(v.string(), v.description('Model retrieving accounts from.')),
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier for the request.'),
      ),
    }),
  ),
})

export const postV1ApiFaModelCashAnalyzerHandler = defineHandler({
  json: v.object({
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [398899] }),
    ),
    subscriptionKey: v.optional(
      v.pipe(
        v.string(),
        v.description('Subscription key. Send an empty string on the initial request.'),
      ),
    ),
  }),
  response: CashAnalyzerResponseSchema,
})

export const postV1ApiFaModelInvestDivestHandler = defineHandler({
  json: v.partial(
    v.object({
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
      ),
      model: v.pipe(v.string(), v.description('Define the model to invest accounts into.')),
      accountList: v.pipe(
        v.array(
          v.partial(
            v.object({
              account: v.pipe(v.string(), v.description('Account identifier to invest.')),
              amtToInvest: v.pipe(
                v.number(),
                v.description('Amount of cash to invest in the model from the account.'),
              ),
            }),
          ),
        ),
        v.description('Collection of accounts to invest in a model.'),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      reqID: v.pipe(
        v.string(),
        v.description('Request identifier to uniquely track a request.'),
        v.metadata({ examples: ['540607'] }),
      ),
      subscriptionStatus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Describes if the model is in polling mode.'),
      ),
    }),
  ),
})

export const postV1ApiFaModelInvestDivestPositionsHandler = defineHandler({
  json: v.partial(
    v.object({
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
      ),
      model: v.pipe(v.string(), v.description('Define the model to retrieve accounts from.')),
      subscriptionStatus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Describes if the model is in polling mode.'),
      ),
    }),
  ),
  response: GetInvestedAccountsSummarySchema,
})

export const postV1ApiFaModelListHandler = defineHandler({
  json: v.object({
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [540608] }),
    ),
  }),
  response: ModelListResponseSchema,
})

export const postV1ApiFaModelPositionsHandler = defineHandler({
  json: v.partial(
    v.object({
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
        v.metadata({ examples: [540609] }),
      ),
      model: v.pipe(
        v.string(),
        v.description('Name of your model.'),
        v.metadata({ examples: ['Sample-Model'] }),
      ),
      sortField: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
        ),
      ),
      sortDirection: v.pipe(
        v.picklist(['ASC', 'DESC']),
        v.description(
          'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
        ),
      ),
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximum number of positions to return.'),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: ModelPositionResponseSchema,
})

export const postV1ApiFaModelRebalanceToExistingTargetsHandler = defineHandler({
  json: v.object({
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [398899] }),
    ),
    model: v.pipe(
      v.string(),
      v.description('Name of the model to rebalance.'),
      v.metadata({ examples: ['Sample-Model'] }),
    ),
    subscriptionKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
        ),
      ),
    ),
  }),
  response: RebalanceSubscriptionResponseSchema,
})

export const postV1ApiFaModelRebalanceToNewTargetsHandler = defineHandler({
  json: v.object({
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [398896] }),
    ),
    model: v.pipe(
      v.string(),
      v.description('Name of the model to rebalance.'),
      v.metadata({ examples: ['Sample-Model'] }),
    ),
    positionTargets: v.pipe(
      v.array(
        v.partial(
          v.object({
            conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Contract identifier for the instrument to target.'),
              v.metadata({ examples: [1715006] }),
            ),
            target: v.pipe(
              v.number(),
              v.description(
                'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
              ),
              v.metadata({ examples: [0] }),
            ),
            locked: v.pipe(
              v.boolean(),
              v.description(
                'Whether the target is locked and should not be adjusted by the rebalancer.',
              ),
            ),
          }),
        ),
      ),
      v.description('Full replacement list of position targets for the model.'),
    ),
    cashTargets: v.pipe(
      v.array(
        v.partial(
          v.object({
            ccy: v.pipe(
              v.string(),
              v.description('Currency code of the cash target (ISO 4217).'),
              v.metadata({ examples: ['USD'] }),
            ),
            target: v.pipe(
              v.number(),
              v.description(
                'Target allocation for the currency, expressed as a fraction of the model.',
              ),
              v.metadata({ examples: [0] }),
            ),
            locked: v.pipe(
              v.boolean(),
              v.description(
                'Whether the cash target is locked and should not be adjusted by the rebalancer.',
              ),
            ),
          }),
        ),
      ),
      v.description('Full replacement list of currency cash targets for the model.'),
    ),
    subscriptionKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
        ),
      ),
    ),
  }),
  response: RebalanceSubscriptionResponseSchema,
})

export const postV1ApiFaModelRebalanceToSpecificTargetsHandler = defineHandler({
  json: v.object({
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [398899] }),
    ),
    model: v.pipe(
      v.string(),
      v.description('Name of the model to rebalance.'),
      v.metadata({ examples: ['MODEL-API-DEMO'] }),
    ),
    positionTargets: v.pipe(
      v.array(
        v.partial(
          v.object({
            conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Contract identifier for the instrument to target.'),
              v.metadata({ examples: [268084] }),
            ),
            target: v.pipe(
              v.number(),
              v.description(
                'Target allocation for the instrument, expressed as a fraction of the model.',
              ),
              v.metadata({ examples: [0] }),
            ),
            locked: v.pipe(
              v.boolean(),
              v.description(
                'Whether the target is locked and should not be adjusted by the rebalancer.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
      ),
    ),
    subscriptionKey: v.optional(
      v.pipe(
        v.string(),
        v.description('Subscription key. Send an empty string on the initial request.'),
      ),
    ),
  }),
  response: RebalanceAllocationPreviewSchema,
})

export const postV1ApiFaModelSaveHandler = defineHandler({
  json: v.object({
    cashTargets: v.pipe(
      v.array(
        v.partial(
          v.object({
            ccy: v.pipe(
              v.string(),
              v.description('Currency code to hold positions.'),
              v.metadata({ examples: ['USD'] }),
            ),
            target: v.pipe(
              v.number(),
              v.description('Percentage of model to distribute to the given currency.'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
      ),
      v.description('Array target cash objects'),
    ),
    desc: v.pipe(
      v.string(),
      v.description('Personal description of model to read in IBKR GUI elements.'),
    ),
    isStatic: v.pipe(
      v.boolean(),
      v.description(
        'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
      ),
    ),
    model: v.pipe(
      v.string(),
      v.description('Name of your model.'),
      v.metadata({ examples: ['Sample-Model'] }),
    ),
    positionTargets: v.pipe(
      v.array(
        v.partial(
          v.object({
            conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Contract identifier, conid, to designate which security to hold.'),
              v.metadata({ examples: [265598] }),
            ),
            target: v.pipe(
              v.number(),
              v.description('Percentage of model to distribute to the given currency.'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
      ),
      v.description('List containing all contracts to hold in the model.'),
    ),
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [540607] }),
    ),
  }),
  response: v.partial(
    v.object({
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
        v.metadata({ examples: [540607] }),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Signifies that the request was successfully submitted.'),
      ),
    }),
  ),
})

export const postV1ApiFaModelSubmitTransfersHandler = defineHandler({
  json: v.partial(
    v.object({
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
      ),
      fpOrderId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
        v.metadata({ examples: [540608] }),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Signifies that the request was successfully submitted.'),
      ),
    }),
  ),
})

export const postV1ApiFaModelSummaryHandler = defineHandler({
  json: v.partial(
    v.object({
      reqID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Request identifier to uniquely track a request.'),
        v.metadata({ examples: [540609] }),
      ),
      model: v.pipe(
        v.string(),
        v.description('Name of your model.'),
        v.metadata({ examples: ['Sample-Model'] }),
      ),
    }),
  ),
  response: ModelSummaryResponseSchema,
})

export const postV1ApiFaModelTwsInvestDivestHandler = defineHandler({
  json: v.object({
    reqID: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Request identifier to uniquely track a request.'),
      v.metadata({ examples: [398889] }),
    ),
    account: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
        ),
        v.metadata({ examples: ['DU12349'] }),
      ),
    ),
    accountList: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
        ),
        v.metadata({ examples: [['DU12349', 'DU12350', 'DU12351']] }),
      ),
    ),
    group: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
        ),
        v.metadata({ examples: ['Group1'] }),
      ),
    ),
    modelList: v.pipe(
      v.array(
        v.partial(
          v.object({
            investCurrency: v.pipe(
              v.string(),
              v.description('Currency (ISO 4217) of the invest/divest amount.'),
              v.metadata({ examples: ['USD'] }),
            ),
            amtToInvest: v.pipe(
              v.number(),
              v.description(
                'Amount of cash to invest into the model. Use a negative value to divest.',
              ),
              v.metadata({ examples: [1000] }),
            ),
            model: v.pipe(
              v.string(),
              v.description('Destination model for the invest/divest instruction.'),
              v.metadata({ examples: ['MODEL-API-DEMO'] }),
            ),
          }),
        ),
      ),
      v.description('List of invest/divest instructions, one per model destination.'),
    ),
    subscriptionKey: v.optional(
      v.pipe(
        v.string(),
        v.description('Subscription key. Send an empty string on the initial request.'),
      ),
    ),
  }),
  response: TwsInvestDivestResponseSchema,
})

export const postV1ApiFyiDeliveryoptionsDeviceHandler = defineHandler({
  json: FyiEnableDeviceOptionSchema,
  response: FyiVTSchema,
})

export const postV1ApiFyiSettingsTypecodeHandler = defineHandler({
  param: v.object({ typecode: TypecodesSchema }),
  json: v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('the notification should be enabled or disabled.'),
      ),
    }),
  ),
  response: FyiVTSchema,
})

export const postV1ApiIserverAccountHandler = defineHandler({
  json: v.partial(
    v.object({
      acctId: v.pipe(
        v.string(),
        v.description('Identifier for the unique account to retrieve information from.'),
        v.metadata({ examples: ['U1234567'] }),
      ),
    }),
  ),
  response: SetAccountResponseSchema,
})

export const getV1ApiIserverAccountAllocationGroupHandler = defineHandler({
  response: AllocationGroupsSchema,
})

export const putV1ApiIserverAccountAllocationGroupHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
      ),
      v.metadata({ examples: ['Group_1_NetLiq'] }),
    ),
    prev_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
        ),
        v.metadata({ examples: ['Group_0_NetLiq'] }),
      ),
    ),
    accounts: v.pipe(
      v.array(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The accountId of a given sub-account.'),
            v.metadata({ examples: ['U1234567'] }),
          ),
          amount: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The total distribution value for each sub-account for user-defined allocation methods.',
              ),
              v.metadata({ examples: [10] }),
            ),
          ),
        }),
      ),
      v.description(
        'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
      ),
    ),
    default_method: AllocationMethodSchema,
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postV1ApiIserverAccountAllocationGroupHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
      ),
      v.metadata({ examples: ['Group_1_NetLiq'] }),
    ),
    accounts: v.pipe(
      v.array(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The accountId of a given sub-account.'),
            v.metadata({ examples: ['U1234567'] }),
          ),
          amount: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The total distribution value for each sub-account for user-defined allocation methods.',
              ),
              v.metadata({ examples: [10] }),
            ),
          ),
        }),
      ),
      v.description(
        'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
      ),
    ),
    default_method: AllocationMethodSchema,
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postV1ApiIserverAccountAllocationGroupDeleteHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of an existing allocation group.'),
      v.metadata({ examples: ['Group_1_NetLiq'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postV1ApiIserverAccountAllocationGroupSingleHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of an existing allocation group.'),
      v.metadata({ examples: ['Group_1_NetLiq'] }),
    ),
  }),
  response: AllocationGroupSchema,
})

export const getV1ApiIserverAccountAllocationPresetsHandler = defineHandler({
  response: PresetsSchema,
})

export const postV1ApiIserverAccountAllocationPresetsHandler = defineHandler({
  json: PresetsSchema,
  response: v.partial(
    v.object({
      success: v.pipe(
        v.boolean(),
        v.description('Signifies that the request was successfully submitted.'),
      ),
    }),
  ),
})

export const postV1ApiIserverAccountAccountIdAlertHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['U1234567'] })) }),
  json: AlertCreationRequestSchema,
  response: AlertCreationResponseSchema,
})

export const postV1ApiIserverAccountAccountIdAlertActivateHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['U1234567'] })) }),
  json: AlertActivationRequestSchema,
  response: AlertActivationResponseSchema,
})

export const postV1ApiIserverAccountAccountIdOrderOrderIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })),
    orderId: v.pipe(v.string(), v.metadata({ examples: ['1799796559'] })),
  }),
  json: SingleOrderSubmissionRequestSchema,
  response: v.union([
    OrderSubmitSuccessSchema,
    OrderSubmitErrorSchema,
    OrderReplyMessageSchema,
    AdvancedOrderRejectSchema,
  ]),
})

export const deleteV1ApiIserverAccountAccountIdOrderOrderIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })),
    orderId: v.pipe(v.string(), v.metadata({ examples: ['1799796559'] })),
  }),
  query: v.partial(
    v.object({
      extOperator: v.string(),
      manualIndicator: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      manualCancelTime: v.pipe(v.string(), v.metadata({ examples: ['1799796559'] })),
    }),
  ),
  response: v.union([OrderCancelSuccessSchema, OrderSubmitErrorSchema]),
})

export const postV1ApiIserverAccountAccountIdOrdersHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })) }),
  json: OrdersSubmissionRequestSchema,
  response: v.union([
    OrderSubmitSuccessSchema,
    OrderReplyMessageSchema,
    OrderSubmitErrorSchema,
    AdvancedOrderRejectSchema,
  ]),
})

export const postV1ApiIserverAccountAccountIdOrdersWhatifHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['DU123456'] })) }),
  json: OrdersSubmissionRequestSchema,
  response: OrderPreviewSchema,
})

export const postV1ApiIserverAccountModelCodeOrdersHandler = defineHandler({
  param: v.object({ modelCode: v.pipe(v.string(), v.metadata({ examples: ['Sample-Model'] })) }),
  json: v.object({
    orders: v.pipe(
      v.array(
        v.partial(
          v.object({
            acctId: v.pipe(
              v.string(),
              v.description('Sub-account identifier the order applies to under the model.'),
              v.metadata({ examples: ['DU12345'] }),
            ),
            conid: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Contract identifier for the instrument to trade.'),
              v.metadata({ examples: [265598] }),
            ),
            conidex: v.pipe(
              v.string(),
              v.description(
                'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
              ),
              v.metadata({ examples: ['265598@SMART'] }),
            ),
            secType: v.pipe(
              v.string(),
              v.description('Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).'),
              v.metadata({ examples: ['STK'] }),
            ),
            cOID: v.pipe(
              v.string(),
              v.description(
                'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
              ),
              v.metadata({ examples: ['my-model-order-001'] }),
            ),
            parentId: v.pipe(
              v.string(),
              v.description(
                '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
              ),
            ),
            orderType: v.pipe(
              v.picklist(['MKT', 'LMT', 'STP', 'STOP_LIMIT', 'MIDPRICE', 'TRAIL', 'TRAILLMT']),
              v.description('Order type.'),
              v.metadata({ examples: ['MKT'] }),
            ),
            listingExchange: v.pipe(
              v.string(),
              v.description('Preferred listing exchange for the instrument.'),
              v.metadata({ examples: ['SMART'] }),
            ),
            isSingleGroup: v.pipe(
              v.boolean(),
              v.description('True to submit the order set as a single OCA group.'),
            ),
            outsideRTH: v.pipe(
              v.boolean(),
              v.description('True to allow the order to execute outside regular trading hours.'),
            ),
            price: v.pipe(
              v.number(),
              v.description('Limit price. Required for `LMT` and `STOP_LIMIT` order types.'),
            ),
            auxPrice: v.pipe(
              v.number(),
              v.description(
                'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
              ),
            ),
            side: v.pipe(
              v.picklist(['BUY', 'SELL']),
              v.description('Order side.'),
              v.metadata({ examples: ['BUY'] }),
            ),
            ticker: v.pipe(
              v.string(),
              v.description('Instrument ticker symbol.'),
              v.metadata({ examples: ['AAPL'] }),
            ),
            tif: v.pipe(
              v.picklist(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']),
              v.description('Time in force for the order.'),
              v.metadata({ examples: ['DAY'] }),
            ),
            trailingAmt: v.pipe(
              v.number(),
              v.description('Trailing amount for `TRAIL` / `TRAILLMT` order types.'),
            ),
            trailingType: v.pipe(v.picklist(['amt', '%']), v.description('Trailing amount type.')),
            referrer: v.pipe(
              v.string(),
              v.description('Optional referrer identifier used for internal tracking.'),
              v.metadata({ examples: ['ModelPortfolio'] }),
            ),
            quantity: v.pipe(
              v.number(),
              v.description('Share quantity to trade. Mutually exclusive with `cashQty`.'),
              v.metadata({ examples: [100] }),
            ),
            cashQty: v.pipe(
              v.number(),
              v.description(
                'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
              ),
            ),
            fxQty: v.pipe(v.number(), v.description('FX quantity for currency conversion orders.')),
            useAdaptive: v.pipe(
              v.boolean(),
              v.description('True to route the order using the IB Adaptive algorithm.'),
            ),
            isCcyConv: v.pipe(
              v.boolean(),
              v.description('True if the order is a currency conversion order.'),
            ),
            allocationMethod: v.pipe(
              v.string(),
              v.description(
                "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
              ),
              v.metadata({ examples: ['AvailableEquity'] }),
            ),
            strategy: v.pipe(
              v.string(),
              v.description('Optional algorithmic execution strategy name.'),
            ),
            strategyParameters: v.pipe(
              v.object({}),
              v.description('Parameters passed to the selected algorithmic strategy.'),
            ),
          }),
        ),
      ),
      v.description('Collection of order instructions to submit against the model portfolio.'),
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        order_id: v.pipe(
          v.string(),
          v.description('Identifier of the submitted model portfolio order.'),
        ),
        order_status: v.pipe(
          v.string(),
          v.description(
            'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
          ),
        ),
        encrypt_message: v.pipe(
          v.string(),
          v.description('Internal encrypted acknowledgement of the submission.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
          ),
        ),
        message: v.pipe(
          v.array(v.string()),
          v.description(
            'Confirmation prompts that must be acknowledged before the order is transmitted.',
          ),
        ),
        isSuspended: v.pipe(
          v.boolean(),
          v.description('True if the order is suspended pending reply confirmation.'),
        ),
      }),
    ),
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
  json: v.object({
    conid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Contract identifier for the interested contract.'),
    ),
    isBuy: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
      ),
    ),
    modifyOrder: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Used to find trading rules related to an existing order.'),
    ),
    orderId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Specify the order identifier used for tracking a given order.'),
      ),
    ),
  }),
  response: ContractRulesSchema,
})

export const postV1ApiIserverDynaccountHandler = defineHandler({
  json: v.object({
    acctId: v.pipe(
      v.string(),
      v.description('The account ID that should be set for future requests.'),
      v.metadata({ examples: ['U1234567'] }),
    ),
  }),
  response: SetAccountResponseSchema,
})

export const postV1ApiIserverMarketdataUnsubscribeHandler = defineHandler({
  json: v.partial(
    v.object({
      conid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
        ),
        v.metadata({ examples: [265598] }),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        success: v.pipe(
          v.boolean(),
          v.description("The sole key 'success' will have boolean value true."),
        ),
      }),
    ),
    v.description('Acknowledges a successful request.'),
  ),
})

export const postV1ApiIserverNotificationHandler = defineHandler({
  json: v.partial(
    v.object({
      orderId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
        ),
        v.metadata({ examples: [987654321] }),
      ),
      reqId: v.pipe(
        v.string(),
        v.description(
          'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
        ),
        v.metadata({ examples: ['Yes'] }),
      ),
    }),
  ),
  response: v.pipe(v.string(), v.description('Confirms successful reply to the server prompt.')),
})

export const postV1ApiIserverQuestionsSuppressHandler = defineHandler({
  json: v.partial(
    v.object({
      messageIds: v.pipe(
        v.array(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
            ),
          ),
        ),
        v.description('Array of order reply messageId identifier strings to be suppressed.'),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.string(),
          v.description(
            'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
          ),
        ),
      }),
    ),
    v.description('Confirms successful reply to the server prompt.'),
  ),
})

export const postV1ApiIserverQuestionsSuppressResetHandler = defineHandler({
  response: v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.string(),
          v.description(
            'Confirms the successful removal of suppression. Always returns "Submitted".',
          ),
        ),
      }),
    ),
    v.description('Confirms successful removal of suppression.'),
  ),
})

export const postV1ApiIserverReplyReplyIdHandler = defineHandler({
  param: v.object({
    replyId: v.pipe(v.string(), v.metadata({ examples: ['99097238-9824-4830-84ef-46979aa22593'] })),
  }),
  json: v.partial(
    v.object({
      confirmed: v.pipe(
        v.boolean(),
        v.description(
          'Value of true answers the question in the affirmative and proceeds with order submission.',
        ),
      ),
    }),
  ),
  response: v.union([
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
  query: v.object({
    symbol: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
        ),
        v.metadata({ examples: ['AAPL'] }),
      ),
    ),
    secType: v.optional(v.picklist(['STK', 'IND', 'BOND']), 'STK'),
    name: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
        ),
      ),
    ),
    more: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fund: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('fund search'),
      ),
    ),
    fundFamilyConidEx: v.optional(v.string()),
    pattern: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('pattern search'),
      ),
    ),
    referrer: v.optional(v.string()),
  }),
  response: SecdefSearchResponseSchema,
})

export const postV1ApiIserverSecdefSearchHandler = defineHandler({
  json: v.object({
    symbol: v.pipe(
      v.string(),
      v.description(
        'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
      ),
      v.metadata({ examples: ['AAPL'] }),
    ),
    secType: v.pipe(
      v.optional(v.picklist(['STK', 'IND', 'BOND']), 'STK'),
      v.description(
        'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
      ),
    ),
    name: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
        ),
      ),
    ),
    more: v.optional(v.boolean()),
    fund: v.optional(v.pipe(v.boolean(), v.description('fund search'))),
    fundFamilyConidEx: v.optional(v.string()),
    pattern: v.optional(v.pipe(v.boolean(), v.description('pattern search'))),
    referrer: v.optional(v.string()),
  }),
  response: SecdefSearchResponseSchema,
})

export const getV1ApiIserverWatchlistHandler = defineHandler({
  query: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1234'] })) }),
  response: SingleWatchlistSchema,
})

export const postV1ApiIserverWatchlistHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Arbitrary human-readable name to be displayed in TWS and Client Portal.'),
    ),
    rows: v.pipe(
      v.pipe(
        v.array(v.partial(v.object({ C: v.pipe(v.string(), v.description('Conid as string.')) }))),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Array of JSON objects corresponding to watchlist rows, one per instruments.'),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The submitted watchlist ID.')),
      hash: v.pipe(v.string(), v.description("IB's internal hash of the submitted watchlist.")),
      name: v.pipe(v.string(), v.description('The submitted human-readable watchlist name.')),
      readOnly: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
        ),
      ),
      instruments: v.pipe(
        v.pipe(v.array(v.any()), v.maxLength(0)),
        v.description(
          'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
        ),
      ),
    }),
  ),
})

export const deleteV1ApiIserverWatchlistHandler = defineHandler({
  query: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1234'] })) }),
  response: WatchlistDeleteSuccessSchema,
})

export const postV1ApiLogoutHandler = defineHandler({
  response: v.partial(
    v.object({
      status: v.pipe(
        v.boolean(),
        v.description('Confirms that the logout action was performed successfully.'),
      ),
    }),
  ),
})

export const postV1ApiOauthAccessTokenHandler = defineHandler({
  header: v.partial(
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'OAuth oauth_verifier="1e1dc5666e87ca5a18e0",oauth_token="e0d75b4c5c1d2c0f2af7",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489450",realm="test_realm"',
          ],
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      is_true: v.pipe(
        v.boolean(),
        v.description('Indicates whether the authorizing username is paper or not.'),
      ),
      oauth_token: v.pipe(
        v.string(),
        v.description(
          'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
        ),
      ),
      oauth_token_secret: v.pipe(
        v.string(),
        v.description('OAuth token secret value. Base64-encoded string.'),
      ),
    }),
  ),
})

export const postV1ApiOauthLiveSessionTokenHandler = defineHandler({
  header: v.partial(
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'OAuth diffie_hellman_challenge="b393...g6f3",oauth_token="56786fc07bcbabc4584",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489460",realm="test_realm"',
          ],
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      diffie_hellman_challenge: v.pipe(
        v.string(),
        v.description(
          'Diffie-Hellman challenge value used to compute live session token locally by client.',
        ),
      ),
      live_session_token_signature: v.pipe(
        v.string(),
        v.description(
          'Signature value used to validate successful client-side computation of live session token.',
        ),
      ),
      live_session_token_expiration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
        ),
      ),
    }),
  ),
})

export const postV1ApiOauthRequestTokenHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string() })),
  response: v.partial(
    v.object({
      oauth_token: v.pipe(
        v.string(),
        v.description('Temporary OAuth access token. 20 character hex value.'),
      ),
    }),
  ),
})

export const postV1ApiPaAllocationHandler = defineHandler({
  json: v.object({
    acctIds: v.array(
      v.pipe(
        v.string(),
        v.description('Include each account ID as a string to receive data for.'),
        v.metadata({ examples: ['DU123456'] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['FINANCIAL_INSTRUMENT', 'ASSET_CLASS', 'SECTOR', 'REGION', 'COUNTRY', 'ALL']),
      v.description(
        'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
      ),
    ),
    currency: v.pipe(
      v.optional(v.string(), 'USD'),
      v.description(
        'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
      ),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
        ),
      ),
    ),
    model: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional. Model portfolio name to use for the allocation calculation.'),
      ),
    ),
  }),
  response: AllocationResponseSchema,
})

export const postV1ApiPaAllperiodsHandler = defineHandler({
  query: v.partial(
    v.object({
      param: v.pipe(
        v.string(),
        v.description('only one account. If defined, accounts passed in request body ignored'),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      acctIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['["DU123456"]'] }))),
        v.description(
          'An array of strings containing each account identifier to retrieve performance details for.',
        ),
      ),
    }),
  ),
  response: DetailedContractInformationSchema,
})

export const postV1ApiPaPerformanceHandler = defineHandler({
  json: v.object({
    acctIds: v.optional(
      v.pipe(
        v.array(v.any()),
        v.description(
          'An array of strings containing each account identifier to retrieve performance details for.',
        ),
      ),
    ),
    period: v.pipe(
      v.optional(v.picklist(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD']), '12M'),
      v.description(
        'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
      ),
    ),
  }),
  response: PerformanceResponseSchema,
})

export const postV1ApiPaTransactionsHandler = defineHandler({
  json: v.object({
    acctIds: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.description('Include each account ID as a string to receive data for.'),
          v.metadata({ examples: ['DU123456'] }),
        ),
      ),
    ),
    conids: v.optional(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
          ),
          v.metadata({ examples: [265598] }),
        ),
      ),
    ),
    currency: v.pipe(
      v.optional(v.string(), 'USD'),
      v.description('Define the currency to display price amounts with.'),
    ),
    days: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        90n,
      ),
      v.description('Specify the number of days to receive transaction data for.'),
    ),
  }),
  response: TransactionsResponseSchema,
})

export const postV1ApiPortfolioAccountIdPositionsInvalidateHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Account ID whose cached portfolio positions will be discarded.'),
      v.metadata({ examples: ['DU123456'] }),
    ),
  }),
  response: v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('Indicates success or failure of request to discard cached positions.'),
      ),
    }),
  ),
})

export const postV1ApiTickleHandler = defineHandler({ response: TickleResponseSchema })

export const getV1ApiAceswsAccountIdSignaturesAndOwnersHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('The account identifier to receive information for'),
    ),
  }),
  response: SignatureAndOwnersSchema,
})

export const getV1ApiContractTradingScheduleHandler = defineHandler({
  query: v.object({
    conid: v.pipe(
      v.string(),
      v.description('Provide the contract identifier to retrieve the trading schedule for.'),
    ),
    exchange: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
        ),
      ),
    ),
  }),
  response: ScheduleResponseSchema,
})

export const getV1ApiForecastCategoryTreeHandler = defineHandler({
  response: CategoryTreeResponseSchema,
})

export const getV1ApiForecastContractDetailsHandler = defineHandler({
  query: v.object({
    conid: v.pipe(
      v.string(),
      v.description('Provide the contract identifier to retrieve the information for.'),
    ),
  }),
  response: ForecastDetailsResponseSchema,
})

export const getV1ApiForecastContractMarketHandler = defineHandler({
  query: v.object({
    underlyingConid: v.pipe(
      v.string(),
      v.description('Underlying event index contract identifier.'),
    ),
    exchange: v.optional(v.pipe(v.string(), v.description('Exchange to filter contract by.'))),
  }),
  response: ForecastMarketResponseSchema,
})

export const getV1ApiForecastContractRulesHandler = defineHandler({
  query: v.object({
    conid: v.pipe(
      v.string(),
      v.description('Provide the contract identifier to retrieve rules for.'),
    ),
  }),
  response: ForecastRulesResponseSchema,
})

export const getV1ApiForecastContractSchedulesHandler = defineHandler({
  query: v.object({
    conid: v.pipe(
      v.string(),
      v.description('Provide the contract identifier to retrieve the trading schedule for.'),
    ),
  }),
  response: ForecastSchedulesResponseSchema,
})

export const getV1ApiFyiDeliveryoptionsHandler = defineHandler({ response: DeliveryOptionsSchema })

export const getV1ApiFyiDisclaimerTypecodeHandler = defineHandler({
  param: v.object({ typecode: TypecodesSchema }),
  response: DisclaimerInfoSchema,
})

export const putV1ApiFyiDisclaimerTypecodeHandler = defineHandler({
  param: v.object({ typecode: TypecodesSchema }),
  response: FyiVTSchema,
})

export const getV1ApiFyiNotificationsHandler = defineHandler({
  query: v.object({
    max: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
      ),
      v.metadata({ examples: [10] }),
    ),
    include: v.optional(
      v.pipe(
        v.any(),
        v.description('Include only the specified typecode notifications in the request.'),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.any(),
        v.description('Include all subscribed notifications except the typecodes passed here.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'if more required, notifcationId of last notification should be used to define next batch border',
        ),
      ),
    ),
  }),
  response: NotificationsSchema,
})

export const getV1ApiFyiSettingsHandler = defineHandler({ response: FyiSettingsSchema })

export const getV1ApiFyiUnreadnumberHandler = defineHandler({
  response: v.partial(
    v.object({
      BN: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Returns the number of unread notifications.'),
      ),
    }),
  ),
})

export const getV1ApiIserverAccountAlertAlertIdHandler = defineHandler({
  param: v.object({
    alertId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('alert identifier, internally referenced as order id'),
    ),
  }),
  query: v.object({ type: v.pipe(v.literal('Q'), v.description('queryType')) }),
  response: AlertDetailsSchema,
})

export const getV1ApiIserverAccountAllocationAccountsHandler = defineHandler({
  response: SubAccountsSchema,
})

export const getV1ApiIserverAccountAllocationModelsHandler = defineHandler({
  response: v.pipe(
    v.record(
      v.string(),
      v.pipe(
        v.string(),
        v.description(
          'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
        ),
      ),
    ),
    v.description(
      'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
    ),
  ),
})

export const getV1ApiIserverAccountMtaHandler = defineHandler({ response: AlertDetailsSchema })

export const getV1ApiIserverAccountOrderStatusOrderIdHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(
      v.string(),
      v.description('The IB-assigned order ID of the desired order ticket.'),
      v.metadata({ examples: ['1799796559'] }),
    ),
  }),
  response: v.union([OrderStatusSchema]),
})

export const getV1ApiIserverAccountOrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      filters: v.pipe(
        v.picklist([
          'inactive',
          'pending_submit',
          'pre_submitted',
          'submitted',
          'filled',
          'pending_cancel',
          'cancelled',
          'warn_state',
          'sort_by_time',
        ]),
        v.metadata({ examples: ['filled'] }),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: LiveOrdersResponseSchema,
})

export const getV1ApiIserverAccountPnlPartitionedHandler = defineHandler({
  response: PnlPartitionedResponseSchema,
})

export const getV1ApiIserverAccountSearchSearchPatternHandler = defineHandler({
  param: v.object({
    searchPattern: v.pipe(
      v.string(),
      v.description(
        'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
      ),
      v.metadata({ examples: ['U123'] }),
    ),
  }),
  response: DynAccountSearchResponseSchema,
})

export const getV1ApiIserverAccountTradesHandler = defineHandler({
  query: v.partial(
    v.object({
      days: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [3] }),
      ),
    }),
  ),
  response: TradesResponseSchema,
})

export const getV1ApiIserverAccountAccountIdAlertsHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Identifier for the unique account to retrieve information from.'),
      v.metadata({ examples: ['U1234567'] }),
    ),
  }),
  response: AlertsSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Pass the account identifier to receive information for.'),
      v.metadata({ examples: ['U1234567'] }),
    ),
  }),
  response: AccountSummaryResponseSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryAvailableFundsHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Pass the account identifier to receive information for.'),
      v.metadata({ examples: ['U1234567'] }),
    ),
  }),
  response: AvailableFundsResponseSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryBalancesHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Pass the account identifier to receive information for.'),
      v.metadata({ examples: ['U1234567'] }),
    ),
  }),
  response: SummaryOfAccountBalancesResponseSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryMarginsHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Pass the account identifier to receive information for.'),
      v.metadata({ examples: ['U1234567'] }),
    ),
  }),
  response: SummaryOfAccountMarginResponseSchema,
})

export const getV1ApiIserverAccountAccountIdSummaryMarketValueHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Pass the account identifier to receive information for.'),
      v.metadata({ examples: ['U1234567'] }),
    ),
  }),
  response: SummaryMarketValueResponseSchema,
})

export const getV1ApiIserverAccountsHandler = defineHandler({
  response: UserAccountsResponseSchema,
})

export const getV1ApiIserverContractConidAlgosHandler = defineHandler({
  param: v.object({
    conid: v.pipe(
      v.string(),
      v.description('Contract identifier for the requested contract of interest.'),
    ),
  }),
  query: v.object({
    algos: v.optional(
      v.pipe(
        v.picklist(['Adaptive', 'Vwap']),
        v.description(
          'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
        ),
      ),
    ),
    addDescription: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(0n), v.literal(1n)]),
        ),
        '0',
      ),
      v.description(
        'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
      ),
    ),
    addParams: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(0n), v.literal(1n)]),
        ),
        '0',
      ),
      v.description('Whether or not to show algo parameters. Set to 1 for yes, 0 for no.'),
    ),
  }),
  response: AlgosResponseSchema,
})

export const getV1ApiIserverContractConidInfoHandler = defineHandler({
  param: v.object({
    conid: v.pipe(
      v.string(),
      v.description('Contract identifier for the requested contract of interest.'),
      v.metadata({ examples: ['265598'] }),
    ),
  }),
  response: ContractInfoSchema,
})

export const getV1ApiIserverContractConidInfoAndRulesHandler = defineHandler({
  param: v.object({
    conid: v.pipe(
      v.string(),
      v.description('Contract identifier for the requested contract of interest.'),
      v.metadata({ examples: ['265598'] }),
    ),
  }),
  response: v.intersect([ContractInfoSchema, v.partial(v.object({ rules: ContractRulesSchema }))]),
})

export const getV1ApiIserverCurrencyPairsHandler = defineHandler({
  query: v.object({
    currency: v.pipe(
      v.string(),
      v.description('Specify the target currency you would like to receive official pairs of.'),
      v.metadata({ examples: ['USD'] }),
    ),
  }),
  response: CurrencyPairsSchema,
})

export const getV1ApiIserverExchangerateHandler = defineHandler({
  query: v.object({
    target: v.pipe(
      v.string(),
      v.description('Specify the quote currency to request data for.'),
      v.metadata({ examples: ['EUR'] }),
    ),
    source: v.pipe(
      v.string(),
      v.description('Specify the base currency to request data for.'),
      v.metadata({ examples: ['USD'] }),
    ),
  }),
  response: v.partial(
    v.object({
      rate: v.pipe(v.number(), v.description('Returns the exchange rate for the currency pair.')),
    }),
  ),
})

export const getV1ApiIserverMarketdataHistoryHandler = defineHandler({
  query: v.object({
    conid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [265598] }),
    ),
    period: v.pipe(v.optional(v.string(), '1d'), v.metadata({ examples: ['6d'] })),
    bar: v.pipe(v.optional(v.string(), '1min'), v.metadata({ examples: ['5min'] })),
    exchange: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NASDAQ'] }))),
    outsideRth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    startTime: v.optional(UtcDateTimeSchema),
    direction: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(-1n), v.literal(1n)]),
      ),
      '-1',
    ),
    source: v.pipe(v.optional(v.string(), 'Last'), v.metadata({ examples: ['Midpoint'] })),
  }),
  response: v.union([
    IserverHistoryBidAskResponseSchema,
    IserverHistoryLastResponseSchema,
    IserverHistoryMidpointResponseSchema,
  ]),
})

export const getV1ApiIserverMarketdataSnapshotHandler = defineHandler({
  query: v.object({
    conids: v.pipe(
      v.string(),
      v.description(
        'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
      ),
      v.metadata({ examples: ['265598,8314'] }),
    ),
    fields: v.optional(MdFieldsSchema),
  }),
  response: IserverSnapshotSchema,
})

export const getV1ApiIserverMarketdataUnsubscribeallHandler = defineHandler({
  response: v.pipe(
    v.partial(
      v.object({
        unsubscribed: v.pipe(
          v.boolean(),
          v.description("The sole key 'unsubscribed' will have boolean value true."),
        ),
      }),
    ),
    v.description('Indicates a successful request to unsubscribe all streams.'),
  ),
})

export const getV1ApiIserverScannerParamsHandler = defineHandler({
  response: IserverScannerParamsSchema,
})

export const getV1ApiIserverSecdefBondFiltersHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(
      v.string(),
      v.description('This should always be set to "BOND"'),
      v.metadata({ examples: ['BOND'] }),
    ),
    issuerId: v.pipe(
      v.string(),
      v.description(
        'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
      ),
      v.metadata({ examples: ['e1400715'] }),
    ),
  }),
  response: BondFiltersResponseSchema,
})

export const getV1ApiIserverSecdefInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      conid: v.pipe(
        v.string(),
        v.description(
          'Contract identifier of the underlying. May also pass the final derivative conid directly.',
        ),
        v.metadata({ examples: ['265598'] }),
      ),
      sectype: v.pipe(
        v.any(),
        v.description('Security type of the requested contract of interest.'),
      ),
      month: v.pipe(v.any(), v.description('Expiration month for the given derivative.')),
      exchange: v.pipe(
        v.any(),
        v.description(
          'Designate the exchange you wish to receive information for in relation to the contract.',
        ),
      ),
      strike: v.pipe(
        v.any(),
        v.description('Set the strike price for the requested contract details'),
      ),
      right: v.pipe(
        v.picklist(['C', 'P']),
        v.description(
          'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
        ),
      ),
      issuerId: v.pipe(
        v.string(),
        v.description('Set the issuerId for the given bond issuer type.'),
        v.metadata({ examples: ['e1234567'] }),
      ),
      filters: v.pipe(
        v.any(),
        v.description('comma separted list of additional filters. Applicable when SecTyp is BOND'),
      ),
    }),
  ),
  response: SecDefInfoResponseSchema,
})

export const getV1ApiIserverSecdefStrikesHandler = defineHandler({
  query: v.object({
    conid: v.pipe(
      v.string(),
      v.description(
        'Contract identifier of the underlying. May also pass the final derivative conid directly.',
      ),
      v.metadata({ examples: ['265598'] }),
    ),
    sectype: v.pipe(
      v.picklist(['OPT', 'FOP', 'WAR']),
      v.description(
        'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
      ),
    ),
    month: v.pipe(
      v.string(),
      v.description(
        'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
      ),
      v.metadata({ examples: ['JAN24'] }),
    ),
    exchange: v.pipe(
      v.optional(v.string(), 'SMART'),
      v.description(
        'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
      ),
      v.metadata({ examples: ['CME'] }),
    ),
  }),
  response: v.partial(
    v.object({
      call: v.pipe(
        v.array(v.pipe(v.number(), v.description('strike price'))),
        v.description(
          'Array containing a series of comma separated values representing potential call strikes for the instrument.',
        ),
      ),
      put: v.pipe(
        v.array(v.pipe(v.number(), v.description('strike price'))),
        v.description(
          'Array containing a series of comma separated values representing potential put strikes for the instrument.',
        ),
      ),
    }),
  ),
})

export const getV1ApiIserverWatchlistsHandler = defineHandler({
  query: v.partial(
    v.object({
      SC: v.pipe(v.literal('USER_WATCHLIST'), v.metadata({ examples: ['USER_WATCHLIST'] })),
    }),
  ),
  response: WatchlistsResponseSchema,
})

export const getV1ApiPortfolioAccountsHandler = defineHandler({
  response: v.pipe(
    v.array(AccountAttributesSchema),
    v.description('Array of objects representing accounts in the structure.'),
  ),
})

export const getV1ApiPortfolioPositionsConidHandler = defineHandler({
  param: v.object({
    conid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Conid of the instrument for which positions are requested.'),
      v.metadata({ examples: [8314] }),
    ),
  }),
  response: v.record(v.string(), IndividualPositionSchema),
})

export const getV1ApiPortfolioSubaccountsHandler = defineHandler({
  response: v.array(AccountAttributesSchema),
})

export const getV1ApiPortfolioSubaccounts2Handler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('accountId'),
      v.metadata({ examples: ['DU123456'] }),
    ),
  }),
  query: v.object({
    nocache: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Set if request should be made without caching.'),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
        ),
        v.metadata({ examples: [2] }),
      ),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
        '20',
      ),
      v.description('Number of accounts to return per page.'),
      v.metadata({ examples: [2] }),
    ),
  }),
  response: Subaccounts2ResponseSchema,
})

export const getV1ApiPortfolioAccountIdAllocationHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(v.string(), v.description('Account ID whose allocations are requested.')),
  }),
  query: v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
        ),
        v.metadata({ examples: ['MP.Sample-Model'] }),
      ),
    }),
  ),
  response: PortfolioAllocationsSchema,
})

export const getV1ApiPortfolioAccountIdComboPositionsHandler = defineHandler({
  query: v.object({
    nocache: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Set if request should be made without caching.'),
    ),
  }),
  response: ComboPositionResponseSchema,
})

export const getV1ApiPortfolioAccountIdLedgerHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Account ID whose ledger data is requested.'),
      v.metadata({ examples: ['DU123456'] }),
    ),
  }),
  query: v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
        ),
        v.metadata({ examples: ['MP.Sample-Model'] }),
      ),
    }),
  ),
  response: LedgerSchema,
})

export const getV1ApiPortfolioAccountIdMetaHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Account ID whose attributes are requested.'),
      v.metadata({ examples: ['DU123456'] }),
    ),
  }),
  response: AccountAttributesSchema,
})

export const getV1ApiPortfolioAccountIdPositionConidHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Account ID whose position in the given instrument is requested.'),
      v.metadata({ examples: ['DU123456'] }),
    ),
    conid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Conid of the instrument whose position in the account is requested.'),
      v.metadata({ examples: [265598] }),
    ),
  }),
  query: v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
        v.metadata({ examples: ['MP.Sample-Model'] }),
      ),
    }),
  ),
  response: IndividualPositionArraySchema,
})

export const getV1ApiPortfolioAccountIdPositionsPageIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('Account ID whose positions are requested.'),
      v.metadata({ examples: ['DU123456'] }),
    ),
    pageId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  query: v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
        v.metadata({ examples: ['MP.Sample-Model'] }),
      ),
      sort: v.pipe(
        v.any(),
        v.description('sorting of result positions by specified field. Defaulted to "name" field.'),
        v.metadata({ examples: ['name'] }),
      ),
      direction: v.pipe(
        v.any(),
        v.description(
          'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
        ),
        v.metadata({ examples: ['a'] }),
      ),
      waitForSecDef: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
        ),
      ),
    }),
  ),
  response: v.pipe(
    v.array(IndividualPositionSchema),
    v.description('Array of objects reflecting all positions in the given account.'),
  ),
})

export const getV1ApiPortfolioAccountIdSummaryHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('accountId'),
      v.metadata({ examples: ['DU123456'] }),
    ),
  }),
  query: v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
        ),
        v.metadata({ examples: ['MP.Sample-Model'] }),
      ),
    }),
  ),
  response: PortfolioSummarySchema,
})

export const getV1ApiPortfolio2AccountIdPositionsHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(
      v.string(),
      v.description('accountId'),
      v.metadata({ examples: ['DU123456'] }),
    ),
  }),
  query: v.object({
    model: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
        ),
        v.metadata({ examples: ['MP.Sample-Model'] }),
      ),
    ),
    direction: v.pipe(
      v.optional(v.picklist(['a', 'd']), 'a'),
      v.description(
        'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
      ),
    ),
  }),
  response: Portfolio2PositionsSchema,
})

export const getV1ApiSsoValidateHandler = defineHandler({ response: SsoValidateResponseSchema })

export const getV1ApiTrsrvAllConidsHandler = defineHandler({
  query: v.object({
    exchange: v.pipe(
      v.string(),
      v.description('Exchange from which derivatives should be retrieved from.'),
      v.metadata({ examples: ['AMEX'] }),
    ),
    assetClass: v.pipe(v.optional(v.any(), 'STK'), v.description('asset class')),
  }),
  response: v.array(
    v.partial(
      v.object({
        ticker: v.pipe(v.string(), v.description('The ticker symbol of the contract.')),
        conid: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The contract identifier of the returned contract.'),
        ),
        exchange: v.pipe(
          v.string(),
          v.description('The primary exchange of the returned contract.'),
        ),
      }),
    ),
  ),
})

export const getV1ApiTrsrvFuturesHandler = defineHandler({
  query: v.object({
    symbols: v.pipe(
      v.string(),
      v.description(
        'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
      ),
      v.metadata({ examples: ['ES,MES'] }),
    ),
    exchange: v.optional(
      v.pipe(
        v.string(),
        v.description('Primary listing exchange for the Future.'),
        v.metadata({ examples: ['CME'] }),
      ),
    ),
  }),
  response: FeaturesSchema,
})

export const getV1ApiTrsrvSecdefHandler = defineHandler({
  query: v.object({
    conids: v.pipe(
      v.string(),
      v.description('A comma separated series of contract IDs.'),
      v.metadata({ examples: ['265598,8314'] }),
    ),
  }),
  response: TrsrvSecDefResponseSchema,
})

export const getV1ApiTrsrvSecdefScheduleHandler = defineHandler({
  query: v.object({
    assetClass: v.pipe(
      v.picklist(['STK', 'OPT', 'FUT', 'CFD', 'WAR', 'SWP', 'FND', 'BND', 'ICS']),
      v.description(
        'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
      ),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('Specify the symbol for your contract.'),
      v.metadata({ examples: ['AAPL'] }),
    ),
    exchange: v.optional(
      v.pipe(
        v.string(),
        v.description('Specify the primary exchange of your contract.'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
    ),
    exchangeFilter: v.optional(
      v.pipe(
        v.string(),
        v.description('Specify all exchanges you want to retrieve data from.'),
        v.metadata({ examples: ['AMEX,NASDAQ,NYSE'] }),
      ),
    ),
  }),
  response: TradingScheduleSchema,
})

export const getV1ApiTrsrvStocksHandler = defineHandler({
  query: v.object({
    symbols: v.pipe(
      v.string(),
      v.description(
        'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
      ),
      v.metadata({ examples: ['AAPL,IBKR'] }),
    ),
  }),
  response: StocksSchema,
})

export const getV1ApiWsHandler = defineHandler({
  query: v.partial(
    v.object({
      bearer_token: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
          ],
        }),
      ),
      oauth_token: v.pipe(v.string(), v.metadata({ examples: ['a1b2c3d4'] })),
    }),
  ),
  header: v.object({ connection: v.literal('Upgrade'), upgrade: v.literal('websocket') }),
  cookie: v.object({
    api: v.pipe(v.string(), v.metadata({ examples: ['c8fh17fnjr01hfnrh39rhfh8shd1hd93'] })),
  }),
})

export const putV1ApiFyiDeliveryoptionsEmailHandler = defineHandler({
  query: v.object({
    enabled: v.pipe(
      v.any(),
      v.description('Enable or disable your email. Value format: true: Enable; false: Disable\n'),
    ),
  }),
  response: FyiVTSchema,
})

export const putV1ApiFyiNotificationsNotificationIdHandler = defineHandler({
  param: v.object({
    notificationId: v.pipe(
      v.any(),
      v.description(
        'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
      ),
    ),
  }),
  response: NotificationReadAcknowledgeSchema,
})

export const deleteV1ApiFyiDeliveryoptionsDeviceIdHandler = defineHandler({
  param: v.object({
    deviceId: v.pipe(
      v.any(),
      v.description(
        "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
      ),
    ),
  }),
})

export const deleteV1ApiIserverAccountAccountIdAlertAlertIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(v.string(), v.metadata({ examples: ['U1234567'] })),
    alertId: v.pipe(
      v.string(),
      v.description(
        'order_id returned from the original alert creation, or from the list of available alerts.',
      ),
      v.metadata({ examples: ['9876543210'] }),
    ),
  }),
  json: v.object({}),
  response: AlertDeletionResponseSchema,
})
