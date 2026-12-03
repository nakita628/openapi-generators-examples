import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ACHDetailsSchema = Schema.Struct({
  custInitAch: Schema.optionalKey(Schema.Boolean),
  bankName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ACHDetails' })

export type ACHDetails = Schema.Schema.Type<typeof ACHDetailsSchema>

export const AUSExposureDetailsTypeSchema = Schema.Struct({
  ausExposureRelationship: Schema.optionalKey(Schema.String),
  personName: Schema.optionalKey(Schema.String),
  licenseNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'AUSExposureDetailsType' })

export type AUSExposureDetailsType = Schema.Schema.Type<typeof AUSExposureDetailsTypeSchema>

export const AbandonAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AbandonAccount' })

export type AbandonAccount = Schema.Schema.Type<typeof AbandonAccountSchema>

export const AcatsPositionV2Schema = Schema.Union([
  Schema.Struct({ conid: Schema.Number.annotate({ jsonSchemaExamples: [459200101] }) }),
  Schema.Struct({
    tradingInstrumentDescription: Schema.StructWithRest(
      Schema.Struct({
        securityIdType: Schema.Literals(['CUSIP', 'ISIN', 'CASH']).annotate({
          jsonSchemaExamples: ['ISIN'],
        }),
        securityId: Schema.String.annotate({ jsonSchemaExamples: ['459200101'] }),
        assetType: Schema.Literals([
          'STK',
          'CASH',
          'UNKNOWN',
          'BILL',
          'BOND',
          'FUND',
          'OPT',
          'WAR',
        ]).annotate({ jsonSchemaExamples: ['STK'] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => Object.keys(input).length <= 3)),
  }),
]).annotate({ identifier: 'AcatsPositionV2' })

export type AcatsPositionV2 = Schema.Schema.Type<typeof AcatsPositionV2Schema>

export const AccountConfigurationTypeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AccountConfigurationType' })

export type AccountConfigurationType = Schema.Schema.Type<typeof AccountConfigurationTypeSchema>

export const TradingPermissionSchema = Schema.Struct({
  assetClass: Schema.optionalKey(
    Schema.Literals([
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
  ),
  exchangeGroup: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(
    Schema.Literals([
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
  ),
  product: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ identifier: 'TradingPermission' })

export type TradingPermission = Schema.Schema.Type<typeof TradingPermissionSchema>

export const CommissionConfigSchema = Schema.Struct({
  style: Schema.optionalKey(Schema.Literals(['Bundled', 'Unbundled'])),
  type: Schema.optionalKey(Schema.Literals(['Commodities', 'Securities'])),
}).annotate({ identifier: 'CommissionConfig' })

export type CommissionConfig = Schema.Schema.Type<typeof CommissionConfigSchema>

export const ExchangeAccessSchema = Schema.Struct({
  assetClass: Schema.optionalKey(
    Schema.Literals([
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
  ),
  exchange: Schema.optionalKey(
    Schema.Literals(['NYSE', 'AMEX', 'NASDAQ', 'CBOE', 'ISE', 'BOX', 'PHLX', 'PSE']),
  ),
}).annotate({ identifier: 'ExchangeAccess' })

export type ExchangeAccess = Schema.Schema.Type<typeof ExchangeAccessSchema>

export const DVPInstructionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  externalAccountID: Schema.optionalKey(Schema.String),
  accountID: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['DTCID', 'NSCC', 'CMTA', 'GUS', 'OCCSSF'])),
  role: Schema.optionalKey(Schema.Literals(['E', 'C', 'B'])),
  agentID: Schema.optionalKey(Schema.String),
  firmID: Schema.optionalKey(Schema.String),
  agentName: Schema.optionalKey(Schema.String),
  accountName: Schema.optionalKey(Schema.String),
  dayDoID: Schema.optionalKey(Schema.String),
  txGroupCode: Schema.optionalKey(Schema.Literals(['G', 'Z', 'R', 'N'])),
  brokerCode: Schema.optionalKey(Schema.String),
  assetClass: Schema.optionalKey(
    Schema.Literals([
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
  ),
  exchange: Schema.optionalKey(
    Schema.Literals(['NYSE', 'AMEX', 'NASDAQ', 'CBOE', 'ISE', 'BOX', 'PHLX', 'PSE']),
  ),
  prepayTax: Schema.optionalKey(Schema.Boolean),
  prepayCommission: Schema.optionalKey(Schema.Boolean),
  expiry: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  default: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DVPInstruction' })

export type DVPInstruction = Schema.Schema.Type<typeof DVPInstructionSchema>

export const OrderValueLimitsSchema = Schema.Struct({
  maxOrderValue: Schema.optionalKey(Schema.Number),
  maxGrossValue: Schema.optionalKey(Schema.Number),
  maxNetValue: Schema.optionalKey(Schema.Number),
  netContractLimit: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'OrderValueLimits' })

export type OrderValueLimits = Schema.Schema.Type<typeof OrderValueLimitsSchema>

export const EFPQuantityLimitsSchema = Schema.Struct({
  maxNominalEfpPerOrder: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxNetEfpTrades: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxGrossEfpTrades: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'EFPQuantityLimits' })

export type EFPQuantityLimits = Schema.Schema.Type<typeof EFPQuantityLimitsSchema>

export const OrderQuantityLimitSchema = Schema.Struct({
  asset: Schema.optionalKey(
    Schema.Literals([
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
  ),
  quantity: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'OrderQuantityLimit' })

export type OrderQuantityLimit = Schema.Schema.Type<typeof OrderQuantityLimitSchema>

export const DayQuantityLimitSchema = Schema.Struct({
  asset: Schema.optionalKey(
    Schema.Literals([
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
  ),
  quantity: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'DayQuantityLimit' })

export type DayQuantityLimit = Schema.Schema.Type<typeof DayQuantityLimitSchema>

export const TradingLimitsSchema = Schema.Struct({
  orderValueLimits: Schema.optionalKey(OrderValueLimitsSchema),
  efpQuantityLimits: Schema.optionalKey(EFPQuantityLimitsSchema),
  orderQuantityLimits: Schema.optionalKey(Schema.Array(OrderQuantityLimitSchema)),
  dayQuantityLimits: Schema.optionalKey(Schema.Array(DayQuantityLimitSchema)),
}).annotate({ identifier: 'TradingLimits' })

export type TradingLimits = Schema.Schema.Type<typeof TradingLimitsSchema>

export const MarkupStaircaseTypeSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number),
  break: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'MarkupStaircaseType' })

export type MarkupStaircaseType = Schema.Schema.Type<typeof MarkupStaircaseTypeSchema>

export const CommissionMarkupTypeSchema = Schema.Struct({
  stairs: Schema.optionalKey(Schema.Array(MarkupStaircaseTypeSchema)),
  code: Schema.optionalKey(Schema.String),
  minimum: Schema.optionalKey(Schema.Number),
  maximum: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['FA', 'FM', 'PM'])),
  amount: Schema.optionalKey(Schema.Number),
  plusCost: Schema.optionalKey(Schema.Boolean),
  ticketCharge: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'CommissionMarkupType' })

export type CommissionMarkupType = Schema.Schema.Type<typeof CommissionMarkupTypeSchema>

export const CommissionScheduleTypeSchema = Schema.Struct({
  markups: Schema.optionalKey(Schema.Array(CommissionMarkupTypeSchema)),
  pricingStructure: Schema.optionalKey(Schema.Literals(['FIXED', 'TIERED'])),
}).annotate({ identifier: 'CommissionScheduleType' })

export type CommissionScheduleType = Schema.Schema.Type<typeof CommissionScheduleTypeSchema>

export const AnnualBlendedPercentageSchema = Schema.Struct({
  blendedFrom: Schema.optionalKey(Schema.String),
  blendedTo: Schema.optionalKey(Schema.String),
  percentage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AnnualBlendedPercentage' })

export type AnnualBlendedPercentage = Schema.Schema.Type<typeof AnnualBlendedPercentageSchema>

export const NAVRangeTypeSchema = Schema.Struct({
  min: Schema.optionalKey(Schema.Number),
  max: Schema.optionalKey(Schema.Number),
  maxFee: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'NAVRangeType' })

export type NAVRangeType = Schema.Schema.Type<typeof NAVRangeTypeSchema>

export const AutomatedWrapFeeDetailsTypeSchema = Schema.Struct({
  perTradeMarkups: Schema.optionalKey(CommissionScheduleTypeSchema),
  annualBlendedPercentages: Schema.optionalKey(Schema.Array(AnnualBlendedPercentageSchema)),
  navRanges: Schema.optionalKey(Schema.Array(NAVRangeTypeSchema)),
  type: Schema.optionalKey(
    Schema.Literals([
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
  ),
  maxFee: Schema.optionalKey(Schema.Number),
  numContracts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  postFrequency: Schema.optionalKey(Schema.String),
  percentOfNLVCap: Schema.optionalKey(Schema.String),
  percentOfNLVCapQ: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AutomatedWrapFeeDetailsType' })

export type AutomatedWrapFeeDetailsType = Schema.Schema.Type<
  typeof AutomatedWrapFeeDetailsTypeSchema
>

export const HighWaterMarkConfigurationTypeSchema = Schema.Struct({
  numberOfPeriods: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  prorateForWithdrawals: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'HighWaterMarkConfigurationType' })

export type HighWaterMarkConfigurationType = Schema.Schema.Type<
  typeof HighWaterMarkConfigurationTypeSchema
>

export const PreviousLossesTypeSchema = Schema.Struct({
  loss: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  quarter: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  year: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currency: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PreviousLossesType' })

export type PreviousLossesType = Schema.Schema.Type<typeof PreviousLossesTypeSchema>

export const HighWaterMarkTypeSchema = Schema.Struct({
  hwm: Schema.optionalKey(HighWaterMarkConfigurationTypeSchema),
  previousLosses: Schema.optionalKey(Schema.Array(PreviousLossesTypeSchema)),
}).annotate({ identifier: 'HighWaterMarkType' })

export type HighWaterMarkType = Schema.Schema.Type<typeof HighWaterMarkTypeSchema>

export const AdvisorWrapFeesTypeSchema = Schema.Struct({
  automatedFeesDetails: Schema.optionalKey(Schema.Array(AutomatedWrapFeeDetailsTypeSchema)),
  highWaterMarkConfigHwma: Schema.optionalKey(HighWaterMarkTypeSchema),
  highWaterMarkConfigHwmq: Schema.optionalKey(HighWaterMarkTypeSchema),
  strategy: Schema.optionalKey(Schema.Literals(['AUTOMATED', 'DIRECTBILLING', 'NO_FEE'])),
  chargeAdvisor: Schema.optionalKey(Schema.Boolean),
  chargeOtherFeesToAdvisor: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AdvisorWrapFeesType' })

export type AdvisorWrapFeesType = Schema.Schema.Type<typeof AdvisorWrapFeesTypeSchema>

export const InterestMarkupTypeSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.Literals([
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
  ),
  debitMarkup: Schema.optionalKey(Schema.Number),
  ibDebitMarkup: Schema.optionalKey(Schema.Number),
  creditMarkdown: Schema.optionalKey(Schema.Number),
  shortCreditMarkdown: Schema.optionalKey(Schema.Number),
  shortCfdCreditMarkdown: Schema.optionalKey(Schema.Number),
  longCfdDebitMarkdown: Schema.optionalKey(Schema.Number),
  shortIndexCfdCreditMarkdown: Schema.optionalKey(Schema.Number),
  longIndexCfdDebitMarkdown: Schema.optionalKey(Schema.Number),
  shortFxCfdMarkup: Schema.optionalKey(Schema.Number),
  longFxCfdMarkdown: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'InterestMarkupType' })

export type InterestMarkupType = Schema.Schema.Type<typeof InterestMarkupTypeSchema>

export const IndividualNameSchema = Schema.Struct({
  salutation: Schema.optionalKey(Schema.Literals(['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Mx.', 'Ind.'])),
  first: Schema.optionalKey(Schema.String),
  last: Schema.optionalKey(Schema.String),
  middle: Schema.optionalKey(Schema.String),
  suffix: Schema.optionalKey(Schema.Literals(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V'])),
  title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'IndividualName' })

export type IndividualName = Schema.Schema.Type<typeof IndividualNameSchema>

export const ResidenceAddressSchema = Schema.Struct({
  street1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Street which applicant resides',
      jsonSchemaExamples: ['1 Tester Street'],
    }),
  ),
  street2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Street which applicant resides' }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'City which the applicant resides.',
      jsonSchemaExamples: ['London'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'State/Province which the applicant resides.',
      jsonSchemaExamples: ['GB-ENG'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country which the applicant resides.',
      jsonSchemaExamples: ['GBR'],
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Postal / Zip code.For countries that do not provide postal code, please enter 00000',
      jsonSchemaExamples: ['SW10 9QL'],
    }),
  ),
})
  .annotate({
    description:
      'Provide the residential address where the applicant physically resides. <br><ul><li>If the mailing address is different from the address provided in Residence element, THEN you will also include MailingAddress element.</li><li>Post Office Box is not accepted for Residential Address.</li><li>Our system validates street_1 and street_2 included within Residence attribute to ensure Post Office Box address is not provided.</li><li>An error will be thrown if the below combinations are included within street_1 OR street_2:</li><ul><li>PB</li><li>PO Box</li><li>Post Office Box</li><li>P.O. Box</li><li>In care of</li><li>General Delivery</li><li>Regular Expression to validate street_1 and street_2:</li></ul></ul>English: (?:P(?:ost(?:al)?)?[\\.\\-\\s]*(?:(?:O(?:ffice)?[\\.\\s]*)?B(?:ox|in|\\b|\\d)|o(?:ffice|\\b)(?:[-\\s]*\\d)|code)|box[-\\s]*\\d)<br>Chinese Simplified: PO Box    (?i)\\b((邮政信箱) [0-9]*)\\bChinese Traditional: PO Box   (?i)\\b((郵政信箱) [0-9]*)\\b',
  })
  .annotate({ identifier: 'ResidenceAddress' })

export type ResidenceAddress = Schema.Schema.Type<typeof ResidenceAddressSchema>

export const AddressSchema = Schema.Struct({
  street1: Schema.optionalKey(Schema.String),
  street2: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  postalCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const PhoneInfoSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'Work',
      'Home',
      'Fax',
      'Mobile',
      'Mobile (work)',
      'Mobile (other)',
      'Business',
      'Other (voice)',
    ]),
  ),
  number: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  verified: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'PhoneInfo' })

export type PhoneInfo = Schema.Schema.Type<typeof PhoneInfoSchema>

export const IdentityDocumentSchema = Schema.Struct({
  issuingCountry: Schema.String.annotate({
    description: 'ISO alpha-3 country code of the issuing country.',
    jsonSchemaExamples: ['AUS'],
  }),
  docType: Schema.Literals([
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
  ]).annotate({ description: 'Type of identity document.' }),
  docId: Schema.String.annotate({ description: 'Primary document number.' }),
  docId2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Secondary document number, required when the document type mandates a secondary number.',
    }),
  ),
  issuingState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'State or province code of issuance (ISO 3166-2). Required for DRIVERS_LICENSE issued by AUS.',
    }),
  ),
  cardColor: Schema.optionalKey(
    Schema.Literals(['BLUE', 'GREEN', 'YELLOW']).annotate({
      description:
        'Colour of the MEDICARE_CARD. Required for MEDICARE_CARD, ignored for other document types.',
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Expiration date of the identity document.' }),
  ),
})
  .annotate({ description: 'List of identity documents for MiFIR compliance.' })
  .annotate({ identifier: 'IdentityDocument' })

export type IdentityDocument = Schema.Schema.Type<typeof IdentityDocumentSchema>

export const IdentificationSchema = Schema.Struct({
  citizenship: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
      jsonSchemaExamples: ['AUS'],
    }),
  ),
  citizenship2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
    }),
  ),
  citizenship3: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
    }),
  ),
  ssn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Social security number, required for US Residents and citizens.',
    }),
  ),
  sin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Social insurance number, required for Canada Residents and citizens.',
    }),
  ),
  driversLicense: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Drivers License<br>Pattern for AUS: ^.{0,64}$<br>Pattern for NZL: ^[A-Z]{2}\\d{6}$',
      jsonSchemaExamples: ['989444798'],
    }),
  ),
  passport: Schema.optionalKey(Schema.String.annotate({ description: 'Passport' })),
  alienCard: Schema.optionalKey(Schema.String.annotate({ description: 'Alien Card' })),
  hkTravelPermit: Schema.optionalKey(
    Schema.String.annotate({ description: 'HK and Macao Travel Permit' }),
  ),
  medicareCard: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only applicable for Australia residents.' }),
  ),
  cardColor: Schema.optionalKey(
    Schema.Literals(['BLUE', 'GREEN', 'YELLOW']).annotate({
      description: 'Required if MedicareCard is provided.',
    }),
  ),
  medicareReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required if MedicareCard is provided.' }),
  ),
  nationalCard: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'National Identification Card<br>Pattern by Country-<br> ARG: ^\\d{8}$<br>AUS: ^(\\d{8}|\\d{9})$<br>BRA: ^\\d{11}$<br>CHN: ^\\d{17}(\\d|X)$<br>DNK: ^\\d{10}$<br>ESP: ^\\d{8}[A-Z]$<br>FRA: ^\\d{15}$<br>FRA: ^\\d{4}([A-Z]|\\d){3}\\d{5}$<br>ITA: ^([A-Z]{2}\\d{7}|\\d{7}[A-Z]{2}|[A-Z]{2}\\d{5}[A-Z]{2})$<br>ITA: ^[A-Z]{6}\\d{2}[A-Z]\\d{2}[A-Z]\\d{3}[A-Z]$<br>MEX: ^[A-Z]{4}\\d{6}[A-Z]{6}\\d{2}$<br>MYZ: ^\\d{12}$<br>RUS: ^\\d{10}$<br>RUS: ^\\d{9}$<br>SGP: ^[A-Z]\\d{7}[A-Z]$<br>SWE: ^(\\d{10}|\\d{12})$<br>TUR: ^\\d{11}$<br>ZAF: ^\\d{13}$',
    }),
  ),
  issuingCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Issuing country of the ID document.',
      jsonSchemaExamples: ['AUS'],
    }),
  ),
  issuingState: Schema.optionalKey(
    Schema.String.annotate({ description: 'Issuing state of the ID document.' }),
  ),
  rta: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only applicable IF ID_Type=DriversLicense AND IssuingCountry=AUS',
    }),
  ),
  legalResidenceCountry: Schema.optionalKey(Schema.String),
  legalResidenceState: Schema.optionalKey(Schema.String),
  educationalQualification: Schema.optionalKey(Schema.String),
  fathersName: Schema.optionalKey(Schema.String),
  greenCard: Schema.optionalKey(Schema.Boolean),
  panNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'India PanCard, required for India Residents and citizens.',
    }),
  ),
  taxId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Tax ID TIN within <TaxResidencies>foreign_tax_id within <W8Ben>',
    }),
  ),
  proofOfAgeCard: Schema.optionalKey(Schema.String),
  expire: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicate IF ID document has an ExpirationDate.' }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Provide expiration date of the ID document. Cannot be past date.' }),
  ),
  identityDocuments: Schema.optionalKey(
    Schema.Array(IdentityDocumentSchema).annotate({
      description: 'List of identity documents for MiFIR compliance.',
    }),
  ),
})
  .annotate({ description: 'Identification information of the associated person.' })
  .annotate({ identifier: 'Identification' })

export type Identification = Schema.Schema.Type<typeof IdentificationSchema>

export const EmploymentDetailsSchema = Schema.Struct({
  employer: Schema.optionalKey(Schema.String),
  occupation: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  employerBusiness: Schema.optionalKey(Schema.String),
  employerAddress: Schema.optionalKey(AddressSchema),
  employerPhone: Schema.optionalKey(Schema.String),
  emplCountryResCountryDetails: Schema.optionalKey(Schema.String),
  businessDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'EmploymentDetails' })

export type EmploymentDetails = Schema.Schema.Type<typeof EmploymentDetailsSchema>

export const TaxResidencySchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  tin: Schema.optionalKey(Schema.String),
  tinType: Schema.optionalKey(Schema.Literals(['SSN', 'EIN', 'NonUS_NationalId'])),
}).annotate({ identifier: 'TaxResidency' })

export type TaxResidency = Schema.Schema.Type<typeof TaxResidencySchema>

export const LocalTaxFormSchema = Schema.Struct({
  taxAuthority: Schema.optionalKey(
    Schema.Literals(['ISRAEL_TA', 'CANADA_TA', 'RUSSIA_TA', 'SWEDEN_TA', 'AUSTRALIA_TA']),
  ),
  qualified: Schema.optionalKey(Schema.Boolean),
  treatyCountry: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LocalTaxForm' })

export type LocalTaxForm = Schema.Schema.Type<typeof LocalTaxFormSchema>

export const FormW9Schema = Schema.Struct({
  localTaxForms: Schema.optionalKey(Schema.Array(LocalTaxFormSchema)),
  name: Schema.optionalKey(Schema.String),
  businessName: Schema.optionalKey(Schema.String),
  customerType: Schema.optionalKey(
    Schema.Literals(['Individual', 'Corporation', 'Partnership', 'LLC', 'Other']),
  ),
  taxClassification: Schema.optionalKey(Schema.String),
  otherCustomerType: Schema.optionalKey(Schema.String),
  tin: Schema.optionalKey(Schema.String),
  tinType: Schema.optionalKey(Schema.Literals(['SSN', 'EIN', 'NonUS_NationalId'])),
  cert1: Schema.optionalKey(Schema.Boolean),
  cert2: Schema.optionalKey(Schema.Boolean),
  cert3: Schema.optionalKey(Schema.Boolean),
  cert4: Schema.optionalKey(Schema.Boolean),
  signatureType: Schema.optionalKey(Schema.Literals(['Electronic', 'Physical'])),
  blankForm: Schema.optionalKey(Schema.Boolean),
  taxFormFile: Schema.optionalKey(Schema.String),
  proprietaryFormNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'FormW9' })

export type FormW9 = Schema.Schema.Type<typeof FormW9Schema>

export const FormW8BENSchema = Schema.Struct({
  localTaxForms: Schema.optionalKey(Schema.Array(LocalTaxFormSchema)),
  name: Schema.optionalKey(Schema.String),
  tin: Schema.optionalKey(Schema.String),
  foreignTaxId: Schema.optionalKey(Schema.String),
  tinOrExplanationRequired: Schema.optionalKey(Schema.Boolean),
  explanation: Schema.optionalKey(
    Schema.Literals(['US_TIN', 'TIN_NOT_DISCLOSED', 'TIN_NOT_REQUIRED', 'TIN_NOT_ISSUED']),
  ),
  referenceNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  part29ACountry: Schema.optionalKey(Schema.String),
  cert: Schema.optionalKey(Schema.Boolean),
  signatureType: Schema.optionalKey(Schema.Literals(['Electronic', 'Physical'])),
  blankForm: Schema.optionalKey(Schema.Boolean),
  taxFormFile: Schema.optionalKey(Schema.String),
  proprietaryFormNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  electronicFormat: Schema.optionalKey(Schema.Boolean),
  submitDate: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FormW8BEN' })

export type FormW8BEN = Schema.Schema.Type<typeof FormW8BENSchema>

export const FormCRSSchema = Schema.Struct({
  controllingPersonDesignation: Schema.optionalKey(
    Schema.Literals(['SENIOR_MGMT_OFFICER', 'BY_OWNERSHIP', 'BY_OTHER_MEANS']),
  ),
  oecdStatus: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ identifier: 'FormCRS' })

export type FormCRS = Schema.Schema.Type<typeof FormCRSSchema>

export const ProhibitedQuestionnaireDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'PASSPORT',
      'CITIZENSHIP',
      'BUSINESSDEALINGS',
      'FINANCIALACCOUNTS',
      'RESIDENT',
      'MULTI',
      'BIRTH',
    ]),
  ),
  status: Schema.optionalKey(Schema.Boolean),
  details: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ProhibitedQuestionnaireDetail' })

export type ProhibitedQuestionnaireDetail = Schema.Schema.Type<
  typeof ProhibitedQuestionnaireDetailSchema
>

export const ProhibitedCountryQuestionnaireListSchema = Schema.Struct({
  prohibitedQuestionnaireDetail: Schema.optionalKey(
    Schema.Array(ProhibitedQuestionnaireDetailSchema),
  ),
  accountId: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  entityId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ProhibitedCountryQuestionnaireList' })

export type ProhibitedCountryQuestionnaireList = Schema.Schema.Type<
  typeof ProhibitedCountryQuestionnaireListSchema
>

export const TitleSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ identifier: 'Title' })

export type Title = Schema.Schema.Type<typeof TitleSchema>

export const IRADecedentSchema = Schema.Struct({
  name: Schema.optionalKey(IndividualNameSchema),
  nativeName: Schema.optionalKey(IndividualNameSchema),
  birthName: Schema.optionalKey(IndividualNameSchema),
  motherMaidenName: Schema.optionalKey(IndividualNameSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      jsonSchemaExamples: ['1990-08-14'],
    }),
  ),
  countryOfBirth: Schema.optionalKey(Schema.String),
  cityOfBirth: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Literals(['M', 'F', 'Male', 'Female'])),
  maritalStatus: Schema.optionalKey(Schema.Literals(['S', 'M', 'W', 'D', 'C'])),
  numDependents: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  residenceAddress: Schema.optionalKey(ResidenceAddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  email: Schema.optionalKey(Schema.String),
  identification: Schema.optionalKey(IdentificationSchema),
  employmentType: Schema.optionalKey(Schema.String),
  employmentDetails: Schema.optionalKey(EmploymentDetailsSchema),
  employeeTitle: Schema.optionalKey(Schema.String),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  w9: Schema.optionalKey(FormW9Schema),
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  crs: Schema.optionalKey(FormCRSSchema),
  prohibitedCountryQuestionnaire: Schema.optionalKey(ProhibitedCountryQuestionnaireListSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
  authorizedToSignOnBehalfOfOwner: Schema.optionalKey(Schema.Boolean),
  authorizedTrader: Schema.optionalKey(Schema.Boolean),
  usTaxResident: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
  primaryTrustee: Schema.optionalKey(Schema.Boolean),
  dateOfDeath: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  title: Schema.optionalKey(TitleSchema),
  inheritorType: Schema.optionalKey(Schema.Literals(['S', 'I', 'T', 'O'])),
  relationship: Schema.optionalKey(Schema.Literals(['Other', 'Trust', 'Spouse', 'Individual'])),
}).annotate({ identifier: 'IRADecedent' })

export type IRADecedent = Schema.Schema.Type<typeof IRADecedentSchema>

export const IRAPrimaryBeneficiarySchema = Schema.Struct({
  name: Schema.optionalKey(IndividualNameSchema),
  nativeName: Schema.optionalKey(IndividualNameSchema),
  birthName: Schema.optionalKey(IndividualNameSchema),
  motherMaidenName: Schema.optionalKey(IndividualNameSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      jsonSchemaExamples: ['1990-08-14'],
    }),
  ),
  countryOfBirth: Schema.optionalKey(Schema.String),
  cityOfBirth: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Literals(['M', 'F', 'Male', 'Female'])),
  maritalStatus: Schema.optionalKey(Schema.Literals(['S', 'M', 'W', 'D', 'C'])),
  numDependents: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  residenceAddress: Schema.optionalKey(ResidenceAddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  email: Schema.optionalKey(Schema.String),
  identification: Schema.optionalKey(IdentificationSchema),
  employmentType: Schema.optionalKey(Schema.String),
  employmentDetails: Schema.optionalKey(EmploymentDetailsSchema),
  employeeTitle: Schema.optionalKey(Schema.String),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  w9: Schema.optionalKey(FormW9Schema),
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  crs: Schema.optionalKey(FormCRSSchema),
  prohibitedCountryQuestionnaire: Schema.optionalKey(ProhibitedCountryQuestionnaireListSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
  authorizedToSignOnBehalfOfOwner: Schema.optionalKey(Schema.Boolean),
  authorizedTrader: Schema.optionalKey(Schema.Boolean),
  usTaxResident: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
  primaryTrustee: Schema.optionalKey(Schema.Boolean),
  ownershipPercentage: Schema.optionalKey(Schema.Number),
  title: Schema.optionalKey(TitleSchema),
  relationship: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ identifier: 'IRAPrimaryBeneficiary' })

export type IRAPrimaryBeneficiary = Schema.Schema.Type<typeof IRAPrimaryBeneficiarySchema>

export const IndividualSchema = Schema.Struct({
  name: Schema.optionalKey(IndividualNameSchema),
  nativeName: Schema.optionalKey(IndividualNameSchema),
  birthName: Schema.optionalKey(IndividualNameSchema),
  motherMaidenName: Schema.optionalKey(IndividualNameSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      jsonSchemaExamples: ['1990-08-14'],
    }),
  ),
  countryOfBirth: Schema.optionalKey(Schema.String),
  cityOfBirth: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Literals(['M', 'F', 'Male', 'Female'])),
  maritalStatus: Schema.optionalKey(Schema.Literals(['S', 'M', 'W', 'D', 'C'])),
  numDependents: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  residenceAddress: Schema.optionalKey(ResidenceAddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  email: Schema.optionalKey(Schema.String),
  identification: Schema.optionalKey(IdentificationSchema),
  employmentType: Schema.optionalKey(Schema.String),
  employmentDetails: Schema.optionalKey(EmploymentDetailsSchema),
  employeeTitle: Schema.optionalKey(Schema.String),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  w9: Schema.optionalKey(FormW9Schema),
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  crs: Schema.optionalKey(FormCRSSchema),
  prohibitedCountryQuestionnaire: Schema.optionalKey(ProhibitedCountryQuestionnaireListSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
  authorizedToSignOnBehalfOfOwner: Schema.optionalKey(Schema.Boolean),
  authorizedTrader: Schema.optionalKey(Schema.Boolean),
  usTaxResident: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
  primaryTrustee: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Individual' })

export type Individual = Schema.Schema.Type<typeof IndividualSchema>

export const IRAPrimaryBeneficiaryEntitySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  address: Schema.optionalKey(AddressSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  ownershipPercentage: Schema.optionalKey(Schema.Number),
  title: Schema.optionalKey(TitleSchema),
  relationship: Schema.optionalKey(
    Schema.Literals([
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
  ),
  executor: Schema.optionalKey(IndividualSchema),
  executionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  articleOfWill: Schema.optionalKey(Schema.String),
  entityType: Schema.optionalKey(Schema.Literals(['Trust', 'Estate', 'Charity'])),
  charityNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'IRAPrimaryBeneficiaryEntity' })

export type IRAPrimaryBeneficiaryEntity = Schema.Schema.Type<
  typeof IRAPrimaryBeneficiaryEntitySchema
>

export const IRAContingentBeneficiarySchema = Schema.Struct({
  name: Schema.optionalKey(IndividualNameSchema),
  nativeName: Schema.optionalKey(IndividualNameSchema),
  birthName: Schema.optionalKey(IndividualNameSchema),
  motherMaidenName: Schema.optionalKey(IndividualNameSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      jsonSchemaExamples: ['1990-08-14'],
    }),
  ),
  countryOfBirth: Schema.optionalKey(Schema.String),
  cityOfBirth: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Literals(['M', 'F', 'Male', 'Female'])),
  maritalStatus: Schema.optionalKey(Schema.Literals(['S', 'M', 'W', 'D', 'C'])),
  numDependents: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  residenceAddress: Schema.optionalKey(ResidenceAddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  email: Schema.optionalKey(Schema.String),
  identification: Schema.optionalKey(IdentificationSchema),
  employmentType: Schema.optionalKey(Schema.String),
  employmentDetails: Schema.optionalKey(EmploymentDetailsSchema),
  employeeTitle: Schema.optionalKey(Schema.String),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  w9: Schema.optionalKey(FormW9Schema),
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  crs: Schema.optionalKey(FormCRSSchema),
  prohibitedCountryQuestionnaire: Schema.optionalKey(ProhibitedCountryQuestionnaireListSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
  authorizedToSignOnBehalfOfOwner: Schema.optionalKey(Schema.Boolean),
  authorizedTrader: Schema.optionalKey(Schema.Boolean),
  usTaxResident: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
  primaryTrustee: Schema.optionalKey(Schema.Boolean),
  ownershipPercentage: Schema.optionalKey(Schema.Number),
  title: Schema.optionalKey(TitleSchema),
  relationship: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ identifier: 'IRAContingentBeneficiary' })

export type IRAContingentBeneficiary = Schema.Schema.Type<typeof IRAContingentBeneficiarySchema>

export const IRAContingentBeneficiaryEntitySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  address: Schema.optionalKey(AddressSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  ownershipPercentage: Schema.optionalKey(Schema.Number),
  title: Schema.optionalKey(TitleSchema),
  relationship: Schema.optionalKey(
    Schema.Literals([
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
  ),
  executor: Schema.optionalKey(IndividualSchema),
  executionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  articleOfWill: Schema.optionalKey(Schema.String),
  entityType: Schema.optionalKey(Schema.Literals(['Trust', 'Estate', 'Charity'])),
}).annotate({ identifier: 'IRAContingentBeneficiaryEntity' })

export type IRAContingentBeneficiaryEntity = Schema.Schema.Type<
  typeof IRAContingentBeneficiaryEntitySchema
>

export const IRABeneficiariesTypeSchema = Schema.Struct({
  primaryBeneficiaries: Schema.optionalKey(Schema.Array(IRAPrimaryBeneficiarySchema)),
  primaryBeneficiaryEntities: Schema.optionalKey(Schema.Array(IRAPrimaryBeneficiaryEntitySchema)),
  contingentBeneficiaries: Schema.optionalKey(Schema.Array(IRAContingentBeneficiarySchema)),
  contingentBeneficiaryEntities: Schema.optionalKey(
    Schema.Array(IRAContingentBeneficiaryEntitySchema),
  ),
  spousePrimaryBeneficary: Schema.optionalKey(Schema.Boolean),
  successor: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'IRABeneficiariesType' })

export type IRABeneficiariesType = Schema.Schema.Type<typeof IRABeneficiariesTypeSchema>

export const PartialStockPositionSchema = Schema.Struct({
  symbol: Schema.optionalKey(Schema.String),
  numberOfShares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all: Schema.optionalKey(Schema.Boolean),
  position: Schema.optionalKey(Schema.Literals(['LONG', 'SHORT'])),
  exchange: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PartialStockPosition' })

export type PartialStockPosition = Schema.Schema.Type<typeof PartialStockPositionSchema>

export const PartialBondPositionSchema = Schema.Struct({
  cusipNumber: Schema.optionalKey(Schema.String),
  numberOfBonds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'PartialBondPosition' })

export type PartialBondPosition = Schema.Schema.Type<typeof PartialBondPositionSchema>

export const PartialOptionPositionSchema = Schema.Struct({
  symbol: Schema.optionalKey(Schema.String),
  numberOfContracts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all: Schema.optionalKey(Schema.Boolean),
  position: Schema.optionalKey(Schema.Literals(['LONG', 'SHORT'])),
  optionType: Schema.optionalKey(Schema.Literals(['CALL', 'PUT'])),
  strikePrice: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  expirationDate: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PartialOptionPosition' })

export type PartialOptionPosition = Schema.Schema.Type<typeof PartialOptionPositionSchema>

export const PartialWarrantPositionSchema = Schema.Struct({
  symbol: Schema.optionalKey(Schema.String),
  numberOfShares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all: Schema.optionalKey(Schema.Boolean),
  position: Schema.optionalKey(Schema.Literals(['LONG', 'SHORT'])),
  optionType: Schema.optionalKey(Schema.Literals(['CALL', 'PUT'])),
  strikePrice: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  expirationDate: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PartialWarrantPosition' })

export type PartialWarrantPosition = Schema.Schema.Type<typeof PartialWarrantPositionSchema>

export const PartialFundPositionSchema = Schema.Struct({
  symbol: Schema.optionalKey(Schema.String),
  numberOfShares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'PartialFundPosition' })

export type PartialFundPosition = Schema.Schema.Type<typeof PartialFundPositionSchema>

export const PartialCashPositionSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  marginLoan: Schema.optionalKey(Schema.Boolean),
  fullCash: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'PartialCashPosition' })

export type PartialCashPosition = Schema.Schema.Type<typeof PartialCashPositionSchema>

export const ExtPositionsTransferTypeSchema = Schema.Struct({
  partialStockPositions: Schema.optionalKey(Schema.Array(PartialStockPositionSchema)),
  partialBondPositions: Schema.optionalKey(Schema.Array(PartialBondPositionSchema)),
  partialOptionPositions: Schema.optionalKey(Schema.Array(PartialOptionPositionSchema)),
  partialWarrantPositions: Schema.optionalKey(Schema.Array(PartialWarrantPositionSchema)),
  partialFundPositions: Schema.optionalKey(Schema.Array(PartialFundPositionSchema)),
  partialCashPositions: Schema.optionalKey(Schema.Array(PartialCashPositionSchema)),
  type: Schema.optionalKey(Schema.Literals(['FULL', 'PARTIAL'])),
  subType: Schema.optionalKey(Schema.Literals(['ACATS', 'ATON'])),
  brokerId: Schema.optionalKey(Schema.String),
  brokerName: Schema.optionalKey(Schema.String),
  accountAtBroker: Schema.optionalKey(Schema.String),
  srcIRAType: Schema.optionalKey(
    Schema.Literals([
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
  ),
  marginLoan: Schema.optionalKey(Schema.Boolean),
  shortPos: Schema.optionalKey(Schema.Boolean),
  optionPos: Schema.optionalKey(Schema.Boolean),
  ibAccount: Schema.optionalKey(Schema.String),
  thirdPartyType: Schema.optionalKey(Schema.String),
  approximateAccountValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ssn: Schema.optionalKey(Schema.String),
  ein: Schema.optionalKey(Schema.String),
  signature: Schema.optionalKey(Schema.String),
  authorizeToRemoveFund: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ExtPositionsTransferType' })

export type ExtPositionsTransferType = Schema.Schema.Type<typeof ExtPositionsTransferTypeSchema>

export const CheckDetailsSchema = Schema.Struct({
  checkNumber: Schema.optionalKey(Schema.String),
  routingNumber: Schema.optionalKey(Schema.String),
  accountNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CheckDetails' })

export type CheckDetails = Schema.Schema.Type<typeof CheckDetailsSchema>

export const WireDetailsSchema = Schema.Struct({
  bankName: Schema.optionalKey(Schema.String),
  bankAccountNumber: Schema.optionalKey(Schema.String),
  bankCode: Schema.optionalKey(Schema.String),
  routingNumber: Schema.optionalKey(Schema.String),
  instruction: Schema.optionalKey(Schema.String),
  countryCode: Schema.optionalKey(Schema.String),
  referenceNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'WireDetails' })

export type WireDetails = Schema.Schema.Type<typeof WireDetailsSchema>

export const IRADepositDetailsSchema = Schema.Struct({
  depositType: Schema.optionalKey(Schema.Literals(['contribution', 'rollover'])),
  taxYear: Schema.optionalKey(Schema.Literals(['current', 'prior'])),
  fromIraType: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ identifier: 'IRADepositDetails' })

export type IRADepositDetails = Schema.Schema.Type<typeof IRADepositDetailsSchema>

export const DepositNotificationSchema = Schema.Struct({
  checkDetails: Schema.optionalKey(CheckDetailsSchema),
  wireDetails: Schema.optionalKey(WireDetailsSchema),
  achDetails: Schema.optionalKey(ACHDetailsSchema),
  iraDepositDetails: Schema.optionalKey(IRADepositDetailsSchema),
  type: Schema.optionalKey(Schema.Literals(['CHECK', 'WIRE', 'ACH', 'SKIP_DEPOSIT'])),
  amount: Schema.optionalKey(Schema.Number),
  currency: Schema.optionalKey(
    Schema.Literals([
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
  ),
  ibAccount: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DepositNotification' })

export type DepositNotification = Schema.Schema.Type<typeof DepositNotificationSchema>

export const LegalEntityIdentificationSchema = Schema.Struct({
  placeOfBusinessAddress: Schema.optionalKey(AddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  identification: Schema.optionalKey(Schema.String),
  identificationCountry: Schema.optionalKey(Schema.String),
  formationCountry: Schema.optionalKey(Schema.String),
  formationType: Schema.optionalKey(Schema.Literals(['PUBLIC', 'PRIVATE', 'OTHER'])),
  exchangeCode: Schema.optionalKey(Schema.String),
  exchangeSymbol: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'LegalEntityIdentification' })

export type LegalEntityIdentification = Schema.Schema.Type<typeof LegalEntityIdentificationSchema>

export const LegalEntitySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  address: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  email: Schema.optionalKey(Schema.String),
  legalEntityIdentification: Schema.optionalKey(LegalEntityIdentificationSchema),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  usTaxResident: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'LegalEntity' })

export type LegalEntity = Schema.Schema.Type<typeof LegalEntitySchema>

export const CustodianTypeSchema = Schema.Struct({
  individual: Schema.optionalKey(IndividualSchema),
  legalEntity: Schema.optionalKey(LegalEntitySchema),
  employee: Schema.optionalKey(IndividualSchema),
}).annotate({ identifier: 'CustodianType' })

export type CustodianType = Schema.Schema.Type<typeof CustodianTypeSchema>

export const RepDetailSchema = Schema.Struct({
  repId: Schema.optionalKey(Schema.String),
  percentage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'RepDetail' })

export type RepDetail = Schema.Schema.Type<typeof RepDetailSchema>

export const AccountRepSchema = Schema.Struct({
  repDetails: Schema.optionalKey(Schema.Array(RepDetailSchema)),
  included: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AccountRep' })

export type AccountRep = Schema.Schema.Type<typeof AccountRepSchema>

export const AccountSchema = Schema.Struct({
  accountConfiguration: Schema.optionalKey(AccountConfigurationTypeSchema),
  investmentObjectives: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['Trading', 'Growth', 'Speculation', 'Hedging', 'Preservation', 'Income']),
    ),
  ),
  brokerageServiceCodes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['IBClearing', 'IBExecution', 'IBPrime'])),
  ),
  capabilities: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
  ),
  optionLevel: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  tradingPermissions: Schema.optionalKey(Schema.Array(TradingPermissionSchema)),
  commissionConfigs: Schema.optionalKey(Schema.Array(CommissionConfigSchema)),
  allExchangeAccess: Schema.optionalKey(Schema.Array(ExchangeAccessSchema)),
  dvpInstructions: Schema.optionalKey(Schema.Array(DVPInstructionSchema)),
  tradingLimits: Schema.optionalKey(TradingLimitsSchema),
  advisorWrapFees: Schema.optionalKey(AdvisorWrapFeesTypeSchema),
  feesTemplateName: Schema.optionalKey(Schema.String),
  clientCommissionSchedule: Schema.optionalKey(CommissionScheduleTypeSchema),
  clientInterestMarkupSchedules: Schema.optionalKey(Schema.Array(InterestMarkupTypeSchema)),
  decendent: Schema.optionalKey(IRADecedentSchema),
  iraBeneficiaries: Schema.optionalKey(IRABeneficiariesTypeSchema),
  extPositionsTransfers: Schema.optionalKey(Schema.Array(ExtPositionsTransferTypeSchema)),
  depositNotification: Schema.optionalKey(DepositNotificationSchema),
  custodian: Schema.optionalKey(CustodianTypeSchema),
  successorCustodian: Schema.optionalKey(CustodianTypeSchema),
  accountRep: Schema.optionalKey(AccountRepSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  propertyProfile: Schema.optionalKey(Schema.String),
  baseCurrency: Schema.optionalKey(
    Schema.Literals([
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
  ),
  employeePlan: Schema.optionalKey(Schema.String),
  multiCurrency: Schema.optionalKey(Schema.Boolean),
  migration: Schema.optionalKey(Schema.Boolean),
  sourceAccountId: Schema.optionalKey(Schema.String),
  margin: Schema.optionalKey(Schema.String),
  ira: Schema.optionalKey(Schema.Boolean),
  iraType: Schema.optionalKey(
    Schema.Literals([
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
  ),
  iraOfficialTitle: Schema.optionalKey(Schema.String),
  clientActiveTrading: Schema.optionalKey(Schema.Boolean),
  duplicate: Schema.optionalKey(Schema.Boolean),
  numberOfDuplicates: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  stockYieldProgram: Schema.optionalKey(Schema.Boolean),
  alias: Schema.optionalKey(Schema.String),
  accountType: Schema.optionalKey(Schema.Literals(['Investment', 'Trading', 'SMSF'])),
  drip: Schema.optionalKey(Schema.Boolean),
  qiSubType: Schema.optionalKey(Schema.Literals(['ISA', 'JISA', 'SIPP'])),
}).annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountCloseSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  closeReason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AccountClose' })

export type AccountClose = Schema.Schema.Type<typeof AccountCloseSchema>

export const AccountConfigurationSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AccountConfiguration' })

export type AccountConfiguration = Schema.Schema.Type<typeof AccountConfigurationSchema>

export const AccountDataSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  masterAccountId: Schema.optionalKey(Schema.String),
  mainAccount: Schema.optionalKey(Schema.String),
  sourceAccountId: Schema.optionalKey(Schema.String),
  primaryUser: Schema.optionalKey(Schema.String),
  clearingStatus: Schema.optionalKey(Schema.String),
  clearingStatusDescription: Schema.optionalKey(Schema.String),
  stateCode: Schema.optionalKey(Schema.String),
  optionLevel: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  baseCurrency: Schema.optionalKey(Schema.String),
  dateBegun: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateApproved: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateOpened: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateFunded: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateClosed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateLinked: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateDelinked: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  accountTitle: Schema.optionalKey(Schema.String),
  officialTitle: Schema.optionalKey(Schema.String),
  accountAlias: Schema.optionalKey(Schema.String),
  emailAddress: Schema.optionalKey(Schema.String),
  margin: Schema.optionalKey(Schema.String),
  applicantType: Schema.optionalKey(Schema.String),
  subType: Schema.optionalKey(Schema.String),
  stockYieldProgram: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  feeTemplate: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  capabilities: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String).check(Schema.isUnique())),
  ),
  limitedOptionTrading: Schema.optionalKey(Schema.String),
  investmentObjectives: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  dividendReinvestment: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  externalId: Schema.optionalKey(Schema.String),
  mifidCategory: Schema.optionalKey(Schema.String),
  mifirStatus: Schema.optionalKey(Schema.String),
  equity: Schema.optionalKey(Schema.Number),
  household: Schema.optionalKey(Schema.String),
  propertyProfile: Schema.optionalKey(Schema.String),
  processType: Schema.optionalKey(Schema.String),
  riskScore: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  class_action_program: Schema.optionalKey(Schema.String),
  trustType: Schema.optionalKey(Schema.String),
  orgType: Schema.optionalKey(Schema.String),
  businessDescription: Schema.optionalKey(Schema.String),
  usTaxPurposeType: Schema.optionalKey(Schema.String),
  tradeIntentionType: Schema.optionalKey(Schema.String),
  registeredAddress: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  mailing: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  countryOfCorporation: Schema.optionalKey(Schema.String),
  lei: Schema.optionalKey(Schema.String),
  taxIds: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
  taxTreatyDetails: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
  signatures: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'AccountData' })

export type AccountData = Schema.Schema.Type<typeof AccountDataSchema>

export const ErrorResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  error: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const AssociatedPersonSchema = Schema.Struct({
  entityId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  externalCode: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  middleName: Schema.optionalKey(Schema.String),
  middleInitial: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  suffix: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  passwordDate: Schema.optionalKey(Schema.String),
  userStatus: Schema.optionalKey(Schema.String),
  userStatusTrading: Schema.optionalKey(Schema.String),
  lastLogin: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  maritalStatus: Schema.optionalKey(Schema.String),
  salutation: Schema.optionalKey(Schema.String),
  ownershipPercentage: Schema.optionalKey(Schema.Number),
  email: Schema.optionalKey(Schema.String),
  countryOfCitizenship: Schema.optionalKey(Schema.String),
  countryOfBirth: Schema.optionalKey(Schema.String),
  dateOfBirth: Schema.optionalKey(Schema.String),
  motersMaidenName: Schema.optionalKey(Schema.String),
  numberOfDependents: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  securityDevice: Schema.optionalKey(Schema.String),
  commercial: Schema.optionalKey(Schema.String),
  countryOfLegalResidence: Schema.optionalKey(Schema.String),
  stateOfLegalResidence: Schema.optionalKey(Schema.String),
  mdSubscriberStatus: Schema.optionalKey(Schema.String),
  phones: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  residence: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  mailing: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  associations: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  identityDocuments: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
  employmentType: Schema.optionalKey(Schema.String),
  employmentDetails: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  subscribedServices: Schema.optionalKey(
    Schema.Array(Schema.Record(Schema.String, Schema.Struct({}))),
  ),
  taxTreatyDetails: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
}).annotate({ identifier: 'AssociatedPerson' })

export type AssociatedPerson = Schema.Schema.Type<typeof AssociatedPersonSchema>

export const AssociatedEntitySchema = Schema.Struct({
  entityId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  externalCode: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  organizationCountry: Schema.optionalKey(Schema.String),
  phones: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  residence: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  mailing: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  associations: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  identityDocuments: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
  taxTreatyDetails: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
  AssociatedPersons: Schema.optionalKey(Schema.Array(AssociatedPersonSchema)),
}).annotate({ identifier: 'AssociatedEntity' })

export type AssociatedEntity = Schema.Schema.Type<typeof AssociatedEntitySchema>

export const IndividualIRABeneSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  dateOfBirth: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  identification: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  location: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  relationship: Schema.optionalKey(Schema.String),
  ownership: Schema.optionalKey(Schema.Number),
  perStripes: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'IndividualIRABene' })

export type IndividualIRABene = Schema.Schema.Type<typeof IndividualIRABeneSchema>

export const EntityIRABeneSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  entityType: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  articleOfWill: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'EntityIRABene' })

export type EntityIRABene = Schema.Schema.Type<typeof EntityIRABeneSchema>

export const RestrictionInfoSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  byIB: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RestrictionInfo' })

export type RestrictionInfo = Schema.Schema.Type<typeof RestrictionInfoSchema>

export const AccountDetailsResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorResponseSchema),
  hasError: Schema.optionalKey(Schema.Boolean),
  errorDescription: Schema.optionalKey(Schema.String),
  account: Schema.optionalKey(AccountDataSchema),
  associatedPersons: Schema.optionalKey(Schema.Array(AssociatedPersonSchema)),
  associatedEntities: Schema.optionalKey(Schema.Array(AssociatedEntitySchema)),
  withHoldingStatement: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  marketData: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
  financialInformation: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  sourcesOfWealth: Schema.optionalKey(
    Schema.Array(Schema.Record(Schema.String, Schema.Struct({}))),
  ),
  tradeBundles: Schema.optionalKey(Schema.Array(Schema.String)),
  individualIRABeneficiaries: Schema.optionalKey(Schema.Array(IndividualIRABeneSchema)),
  entityIRABeneficiaries: Schema.optionalKey(Schema.Array(EntityIRABeneSchema)),
  decedents: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
  restrictions: Schema.optionalKey(Schema.Array(RestrictionInfoSchema).check(Schema.isUnique())),
}).annotate({ identifier: 'AccountDetailsResponse' })

export type AccountDetailsResponse = Schema.Schema.Type<typeof AccountDetailsResponseSchema>

export const UpdateExternalIdSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  newExternalId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateExternalId' })

export type UpdateExternalId = Schema.Schema.Type<typeof UpdateExternalIdSchema>

export const UpdatePropertyProfileSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  propertyProfile: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdatePropertyProfile' })

export type UpdatePropertyProfile = Schema.Schema.Type<typeof UpdatePropertyProfileSchema>

export const UpdateAccountAliasSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  accountAlias: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateAccountAlias' })

export type UpdateAccountAlias = Schema.Schema.Type<typeof UpdateAccountAliasSchema>

export const ChangeBaseCurrencySchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  newBaseCurrency: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ChangeBaseCurrency' })

export type ChangeBaseCurrency = Schema.Schema.Type<typeof ChangeBaseCurrencySchema>

export const UserDetailsSchema = Schema.Struct({
  name: Schema.optionalKey(IndividualNameSchema),
  nativeName: Schema.optionalKey(IndividualNameSchema),
  birthName: Schema.optionalKey(IndividualNameSchema),
  motherMaidenName: Schema.optionalKey(IndividualNameSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      jsonSchemaExamples: ['1990-08-14'],
    }),
  ),
  countryOfBirth: Schema.optionalKey(Schema.String),
  cityOfBirth: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Literals(['M', 'F', 'Male', 'Female'])),
  maritalStatus: Schema.optionalKey(Schema.Literals(['S', 'M', 'W', 'D', 'C'])),
  numDependents: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  residenceAddress: Schema.optionalKey(ResidenceAddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  email: Schema.optionalKey(Schema.String),
  identification: Schema.optionalKey(IdentificationSchema),
  employmentType: Schema.optionalKey(Schema.String),
  employmentDetails: Schema.optionalKey(EmploymentDetailsSchema),
  employeeTitle: Schema.optionalKey(Schema.String),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  w9: Schema.optionalKey(FormW9Schema),
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  crs: Schema.optionalKey(FormCRSSchema),
  prohibitedCountryQuestionnaire: Schema.optionalKey(ProhibitedCountryQuestionnaireListSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
  authorizedToSignOnBehalfOfOwner: Schema.optionalKey(Schema.Boolean),
  authorizedTrader: Schema.optionalKey(Schema.Boolean),
  usTaxResident: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
  primaryTrustee: Schema.optionalKey(Schema.Boolean),
  ownershipPercentage: Schema.optionalKey(Schema.Number),
  title: Schema.optionalKey(Schema.Array(TitleSchema)),
  authorizedPerson: Schema.optionalKey(Schema.Boolean),
  referenceUsername: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UserDetails' })

export type UserDetails = Schema.Schema.Type<typeof UserDetailsSchema>

export const AddNewUserSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.String),
  userDetails: Schema.optionalKey(UserDetailsSchema),
  userName: Schema.optionalKey(Schema.String),
  inputLanguage: Schema.optionalKey(
    Schema.Literals([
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
  ),
  translation: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AddNewUser' })

export type AddNewUser = Schema.Schema.Type<typeof AddNewUserSchema>

export const AddLEVFXCapabilitySchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AddLEVFXCapability' })

export type AddLEVFXCapability = Schema.Schema.Type<typeof AddLEVFXCapabilitySchema>

export const AddMiFIRDataSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  identifications: Schema.optionalKey(Schema.Array(IdentificationSchema)),
}).annotate({ identifier: 'AddMiFIRData' })

export type AddMiFIRData = Schema.Schema.Type<typeof AddMiFIRDataSchema>

export const AttachedFileTypeSchema = Schema.Struct({
  fileName: Schema.String.annotate({
    description:
      'File name of the PDF document submitted to IBKR. fileName included within the documents request must match the fileName of the PDF file that is included within the signed request. <br> &bull;    Acceptable Formats: .jpeg, .jpg, .pdf, .png <br> &bull;    Max size: 10 MB',
    jsonSchemaExamples: ['Form5001.pdf'],
  }),
  fileLength: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Length of the PDF form', jsonSchemaExamples: [432177] }),
  sha1Checksum: Schema.String.annotate({
    description:
      "SHA-1 is crypto algorithm that is used to verify that a file has been unaltered. This is done by producing a checksum before the file has been transmitted, and then once it reaches it's destination. ",
    jsonSchemaExamples: ['03D899BA757F617C907A1F021D7046AC1DAC8707'],
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        fileName: 'Form5001.pdf',
        fileLength: 432177,
        sha1Checksum: '03D899BA757F617C907A1F021D7046AC1DAC8707',
      },
    ],
  })
  .annotate({ identifier: 'AttachedFileType' })

export type AttachedFileType = Schema.Schema.Type<typeof AttachedFileTypeSchema>

export const FilePayloadSchema = Schema.Struct({
  mimeType: Schema.String.annotate({
    description: 'Format of the file.',
    jsonSchemaExamples: ['application/pdf'],
  }),
  data: Schema.String.annotate({
    description: 'Includes document encoded in base64.',
    jsonSchemaExamples: ["pm.collectionVariables.get('form5001')"],
  }),
}).annotate({ identifier: 'FilePayload' })

export type FilePayload = Schema.Schema.Type<typeof FilePayloadSchema>

export const DocumentSchema = Schema.Struct({
  signedBy: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
        jsonSchemaExamples: ['Jane L Doe'],
      }),
    ).annotate({
      description:
        'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
      jsonSchemaExamples: ['Jane L Doe'],
    }),
  ),
  attachedFile: AttachedFileTypeSchema,
  formNumber: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Form number of the pendingTask OR Document submitted.' }),
  validAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Driver License is provided as proofOfIdentityType AND validAddress=true, single document can be used to satisfy Proof of Identity and Proof of Address.',
    }),
  ),
  execLoginTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Login timestamp for the session (when the client logged in and acknowledged the agreement).',
      jsonSchemaExamples: [-1186971863],
    }),
  execTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Timestamp of the execution of the agreement by the customer (i.e. the time that the client signed the agreement).',
      jsonSchemaExamples: [-1186971863],
    }),
  documentType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Acceptable documents will vary based on the formNumber.',
      jsonSchemaExamples: ['Brokerage Statement'],
    }),
  ),
  signature: Schema.optionalKey(Schema.String),
  externalAccountId: Schema.optionalKey(Schema.String),
  externalIndividualId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier at the external entity for the individual executing the agreement. Must be an individual listed on the application. Ignored for INDIVIDUAL applications as the agreements must be executed by the Account Holder. Required for JOINT accounts created via ECA for POI and POA submission. For the JOINT holder created via ECA, external id of the account holder needs to be provided for which POI/POA is being submitted.',
      jsonSchemaExamples: ['Test_22'],
    }),
  ),
  proofOfIdentityType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Description of document submitted to satisfy Proof of Identity.',
      jsonSchemaExamples: ['Driver License'],
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Expiration date of the ID Document.' }),
  ),
  proofOfAddressType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Description of document submitted to satisfy Proof of Address.',
      jsonSchemaExamples: ['Bank Statement'],
    }),
  ),
  payload: Schema.optionalKey(FilePayloadSchema),
}).annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentSubmissionSchema = Schema.Struct({
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  accountId: Schema.optionalKey(Schema.String),
  inputLanguage: Schema.optionalKey(
    Schema.Literals([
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
  ),
  translation: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DocumentSubmission' })

export type DocumentSubmission = Schema.Schema.Type<typeof DocumentSubmissionSchema>

export const AddTradingPermissionsSchema = Schema.Struct({
  tradingPermissions: Schema.optionalKey(Schema.Array(TradingPermissionSchema)),
  documentSubmission: Schema.optionalKey(DocumentSubmissionSchema),
  accountId: Schema.optionalKey(Schema.String),
  optionLevel: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'AddTradingPermissions' })

export type AddTradingPermissions = Schema.Schema.Type<typeof AddTradingPermissionsSchema>

export const RemoveTradingPermissionsSchema = Schema.Struct({
  tradingPermissions: Schema.optionalKey(Schema.Array(TradingPermissionSchema)),
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RemoveTradingPermissions' })

export type RemoveTradingPermissions = Schema.Schema.Type<typeof RemoveTradingPermissionsSchema>

export const ChangeMarginTypeSchema = Schema.Struct({
  documentSubmission: Schema.optionalKey(DocumentSubmissionSchema),
  accountId: Schema.optionalKey(Schema.String),
  operation: Schema.optionalKey(Schema.String),
  newMargin: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ChangeMarginType' })

export type ChangeMarginType = Schema.Schema.Type<typeof ChangeMarginTypeSchema>

export const AddCLPCapabilitySchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
}).annotate({ identifier: 'AddCLPCapability' })

export type AddCLPCapability = Schema.Schema.Type<typeof AddCLPCapabilitySchema>

export const AssetExperienceSchema = Schema.Struct({
  assetClass: Schema.optionalKey(
    Schema.Literals([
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
  ),
  yearsTrading: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  tradesPerYear: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  knowledgeLevel: Schema.optionalKey(Schema.Literals(['Extensive', 'Good', 'Limited', 'None'])),
}).annotate({ identifier: 'AssetExperience' })

export type AssetExperience = Schema.Schema.Type<typeof AssetExperienceSchema>

export const SourceOfIncomeTypeSchema = Schema.Struct({
  sourceType: Schema.optionalKey(
    Schema.Literals([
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
  ),
  percentage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SourceOfIncomeType' })

export type SourceOfIncomeType = Schema.Schema.Type<typeof SourceOfIncomeTypeSchema>

export const SourceOfWealthTypeSchema = Schema.Struct({
  sourceType: Schema.optionalKey(
    Schema.Literals([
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
  ),
  percentage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  usedForFunds: Schema.optionalKey(Schema.Boolean),
  description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SourceOfWealthType' })

export type SourceOfWealthType = Schema.Schema.Type<typeof SourceOfWealthTypeSchema>

export const SOIQuestionnaireSchema = Schema.Struct({
  details: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SOIQuestionnaire' })

export type SOIQuestionnaire = Schema.Schema.Type<typeof SOIQuestionnaireSchema>

export const QuestionnaireTypeSchema = Schema.Struct({
  formNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  detail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'QuestionnaireType' })

export type QuestionnaireType = Schema.Schema.Type<typeof QuestionnaireTypeSchema>

export const FinancialInformationSchema = Schema.Struct({
  investmentExperience: Schema.optionalKey(Schema.Array(AssetExperienceSchema)),
  investmentObjectives: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['Trading', 'Growth', 'Speculation', 'Hedging', 'Preservation', 'Income']),
    ),
  ),
  additionalSourcesOfIncome: Schema.optionalKey(Schema.Array(SourceOfIncomeTypeSchema)),
  sourcesOfWealth: Schema.optionalKey(Schema.Array(SourceOfWealthTypeSchema)),
  soiQuestionnaire: Schema.optionalKey(SOIQuestionnaireSchema),
  questionnaires: Schema.optionalKey(Schema.Array(QuestionnaireTypeSchema)),
  netWorth: Schema.optionalKey(Schema.Number),
  liquidNetWorth: Schema.optionalKey(Schema.Number),
  annualNetIncome: Schema.optionalKey(Schema.Number),
  totalAssets: Schema.optionalKey(Schema.Number),
  sourceOfFunds: Schema.optionalKey(Schema.String),
  translated: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'FinancialInformation' })

export type FinancialInformation = Schema.Schema.Type<typeof FinancialInformationSchema>

export const ChangeFinancialInformationSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  referenceUserName: Schema.optionalKey(Schema.String),
  newFinancialInformation: Schema.optionalKey(FinancialInformationSchema),
}).annotate({ identifier: 'ChangeFinancialInformation' })

export type ChangeFinancialInformation = Schema.Schema.Type<typeof ChangeFinancialInformationSchema>

export const ResetAbandonedAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ResetAbandonedAccount' })

export type ResetAbandonedAccount = Schema.Schema.Type<typeof ResetAbandonedAccountSchema>

export const UpdateEmailSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  access: Schema.optionalKey(Schema.Boolean),
  externalId: Schema.optionalKey(Schema.String),
  entityId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateEmail' })

export type UpdateEmail = Schema.Schema.Type<typeof UpdateEmailSchema>

export const UpdatePasswordSchema = Schema.Struct({
  encryptedPassword: Schema.optionalKey(Schema.String),
  encryptedKeyName: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdatePassword' })

export type UpdatePassword = Schema.Schema.Type<typeof UpdatePasswordSchema>

export const UpdateCredentialsSchema = Schema.Struct({
  updateEmail: Schema.optionalKey(UpdateEmailSchema),
  updatePassword: Schema.optionalKey(UpdatePasswordSchema),
  accountId: Schema.optionalKey(Schema.String),
  referenceUserName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateCredentials' })

export type UpdateCredentials = Schema.Schema.Type<typeof UpdateCredentialsSchema>

export const RepresentativeDetailSchema = Schema.Struct({
  representativeId: Schema.optionalKey(Schema.String),
  percentage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'RepresentativeDetail' })

export type RepresentativeDetail = Schema.Schema.Type<typeof RepresentativeDetailSchema>

export const UpdateAccountRepresentativesSchema = Schema.Struct({
  representativeDetails: Schema.optionalKey(Schema.Array(RepresentativeDetailSchema)),
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateAccountRepresentatives' })

export type UpdateAccountRepresentatives = Schema.Schema.Type<
  typeof UpdateAccountRepresentativesSchema
>

export const CompleteLoginMessageSchema = Schema.Struct({
  loginMessageIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CompleteLoginMessage' })

export type CompleteLoginMessage = Schema.Schema.Type<typeof CompleteLoginMessageSchema>

export const ReopenAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ReopenAccount' })

export type ReopenAccount = Schema.Schema.Type<typeof ReopenAccountSchema>

export const EnrollInSYEPSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
}).annotate({ identifier: 'EnrollInSYEP' })

export type EnrollInSYEP = Schema.Schema.Type<typeof EnrollInSYEPSchema>

export const LeaveSYEPSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LeaveSYEP' })

export type LeaveSYEP = Schema.Schema.Type<typeof LeaveSYEPSchema>

export const EnrollInDRIPSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'EnrollInDRIP' })

export type EnrollInDRIP = Schema.Schema.Type<typeof EnrollInDRIPSchema>

export const LeaveDRIPSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LeaveDRIP' })

export type LeaveDRIP = Schema.Schema.Type<typeof LeaveDRIPSchema>

export const TaxPayerDetailsSchema = Schema.Struct({
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  userName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TaxPayerDetails' })

export type TaxPayerDetails = Schema.Schema.Type<typeof TaxPayerDetailsSchema>

export const UpdateW8BENSchema = Schema.Struct({
  taxPayerDetails: Schema.optionalKey(TaxPayerDetailsSchema),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  inputLanguage: Schema.optionalKey(
    Schema.Literals([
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
  ),
  translation: Schema.optionalKey(Schema.Boolean),
  accountId: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Use UpdateTaxForm instead.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'UpdateW8BEN' })

export type UpdateW8BEN = Schema.Schema.Type<typeof UpdateW8BENSchema>

export const EnableAccountInBrokerageSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
})
  .annotate({ jsonSchemaDeprecated: true })
  .annotate({ identifier: 'EnableAccountInBrokerage' })

export type EnableAccountInBrokerage = Schema.Schema.Type<typeof EnableAccountInBrokerageSchema>

export const DisableAccountInBrokerageSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
})
  .annotate({ jsonSchemaDeprecated: true })
  .annotate({ identifier: 'DisableAccountInBrokerage' })

export type DisableAccountInBrokerage = Schema.Schema.Type<typeof DisableAccountInBrokerageSchema>

export const LinkDuplicateAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  externalAccountId: Schema.optionalKey(Schema.String),
  clientActiveTrading: Schema.optionalKey(Schema.Boolean),
})
  .annotate({ jsonSchemaDeprecated: true })
  .annotate({ identifier: 'LinkDuplicateAccount' })

export type LinkDuplicateAccount = Schema.Schema.Type<typeof LinkDuplicateAccountSchema>

export const DuplicateAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  numberOfDuplicates: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'DuplicateAccount' })

export type DuplicateAccount = Schema.Schema.Type<typeof DuplicateAccountSchema>

export const ProcessDocumentsSchema = Schema.Struct({
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  inputLanguage: Schema.optionalKey(
    Schema.Literals([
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
  ),
  translation: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ProcessDocuments' })

export type ProcessDocuments = Schema.Schema.Type<typeof ProcessDocumentsSchema>

export const UpdateBCANSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  bcan: Schema.optionalKey(Schema.String),
  ceNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateBCAN' })

export type UpdateBCAN = Schema.Schema.Type<typeof UpdateBCANSchema>

export const ProhibitedCountryQuestionnaireSchema = Schema.Struct({
  prohibitedQuestionnaireDetails: Schema.optionalKey(
    Schema.Array(ProhibitedQuestionnaireDetailSchema),
  ),
  accountId: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  entityId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ProhibitedCountryQuestionnaire' })

export type ProhibitedCountryQuestionnaire = Schema.Schema.Type<
  typeof ProhibitedCountryQuestionnaireSchema
>

export const UpdateWithholdingStatementSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  fatcaCompliantType: Schema.optionalKey(
    Schema.Literals(['FATCA_COMPLIANT', 'NON_CONSENTING_US_ACCOUNT', 'NON_COOPERATIVE_ACCOUNT']),
  ),
  usIncomeTax: Schema.optionalKey(Schema.Boolean),
  treatyCountry: Schema.optionalKey(Schema.String),
  certW8Imy: Schema.optionalKey(Schema.Boolean),
  effectiveDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'UpdateWithholdingStatement' })

export type UpdateWithholdingStatement = Schema.Schema.Type<typeof UpdateWithholdingStatementSchema>

export const QualifiedPurchaserDetailsSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Literals(['InvestmentCompanyAct', 'DiscretionaryBasis'])),
  status: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'QualifiedPurchaserDetails' })

export type QualifiedPurchaserDetails = Schema.Schema.Type<typeof QualifiedPurchaserDetailsSchema>

export const QualifiedPurchaserSchema = Schema.Struct({
  qualifiedPurchaserDetails: Schema.optionalKey(Schema.Array(QualifiedPurchaserDetailsSchema)),
  status: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'QualifiedPurchaser' })

export type QualifiedPurchaser = Schema.Schema.Type<typeof QualifiedPurchaserSchema>

export const EligibleContractParticipantDetailsSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Literals(['DiscretionaryBasis', 'HighRisk'])),
  status: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'EligibleContractParticipantDetails' })

export type EligibleContractParticipantDetails = Schema.Schema.Type<
  typeof EligibleContractParticipantDetailsSchema
>

export const EligibleContractParticipantSchema = Schema.Struct({
  eligibleContractParticipantDetails: Schema.optionalKey(
    Schema.Array(EligibleContractParticipantDetailsSchema),
  ),
  status: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'EligibleContractParticipant' })

export type EligibleContractParticipant = Schema.Schema.Type<
  typeof EligibleContractParticipantSchema
>

export const AccreditedInvestorSchema = Schema.Struct({
  qualifiedPurchaser: Schema.optionalKey(QualifiedPurchaserSchema),
  eligibleContractParticipant: Schema.optionalKey(EligibleContractParticipantSchema),
  signedBy: Schema.optionalKey(Schema.Array(Schema.String)),
  accountId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Boolean),
  signature: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AccreditedInvestor' })

export type AccreditedInvestor = Schema.Schema.Type<typeof AccreditedInvestorSchema>

export const AssociatedIndividualSchema = Schema.Struct({
  name: Schema.optionalKey(IndividualNameSchema),
  nativeName: Schema.optionalKey(IndividualNameSchema),
  birthName: Schema.optionalKey(IndividualNameSchema),
  motherMaidenName: Schema.optionalKey(IndividualNameSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      jsonSchemaExamples: ['1990-08-14'],
    }),
  ),
  countryOfBirth: Schema.optionalKey(Schema.String),
  cityOfBirth: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Literals(['M', 'F', 'Male', 'Female'])),
  maritalStatus: Schema.optionalKey(Schema.Literals(['S', 'M', 'W', 'D', 'C'])),
  numDependents: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  residenceAddress: Schema.optionalKey(ResidenceAddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  email: Schema.optionalKey(Schema.String),
  identification: Schema.optionalKey(IdentificationSchema),
  employmentType: Schema.optionalKey(Schema.String),
  employmentDetails: Schema.optionalKey(EmploymentDetailsSchema),
  employeeTitle: Schema.optionalKey(Schema.String),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  w9: Schema.optionalKey(FormW9Schema),
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  crs: Schema.optionalKey(FormCRSSchema),
  prohibitedCountryQuestionnaire: Schema.optionalKey(ProhibitedCountryQuestionnaireListSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
  authorizedToSignOnBehalfOfOwner: Schema.optionalKey(Schema.Boolean),
  authorizedTrader: Schema.optionalKey(Schema.Boolean),
  usTaxResident: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
  primaryTrustee: Schema.optionalKey(Schema.Boolean),
  ownerType: Schema.optionalKey(Schema.Literals(['INDIVIDUAL', 'LEGAL_ENTITY', 'TRUST'])),
  ownershipPercentage: Schema.optionalKey(Schema.Number),
  titles: Schema.optionalKey(Schema.Array(TitleSchema)),
  authorizedPerson: Schema.optionalKey(Schema.Boolean),
  referenceUsername: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AssociatedIndividual' })

export type AssociatedIndividual = Schema.Schema.Type<typeof AssociatedIndividualSchema>

export const ChangeAccountHolderDetailSchema = Schema.Struct({
  newAccountHolderDetails: Schema.optionalKey(Schema.Array(AssociatedIndividualSchema)),
  documents: Schema.optionalKey(DocumentSubmissionSchema),
  accountId: Schema.optionalKey(Schema.String),
  referenceUserName: Schema.optionalKey(Schema.String),
  inputLanguage: Schema.optionalKey(
    Schema.Literals([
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
  ),
  translation: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ChangeAccountHolderDetail' })

export type ChangeAccountHolderDetail = Schema.Schema.Type<typeof ChangeAccountHolderDetailSchema>

export const UpdateUserAccessRightsSchema = Schema.Struct({
  subAccounts: Schema.optionalKey(Schema.Array(Schema.String)),
  repId: Schema.optionalKey(Schema.String),
  action: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateUserAccessRights' })

export type UpdateUserAccessRights = Schema.Schema.Type<typeof UpdateUserAccessRightsSchema>

export const AddRelationshipSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Literals([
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
  ),
  ownershipPercentage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'AddRelationship' })

export type AddRelationship = Schema.Schema.Type<typeof AddRelationshipSchema>

export const OrganizationIdentificationSchema = Schema.Struct({
  placeOfBusinessAddress: Schema.optionalKey(AddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  name: Schema.optionalKey(Schema.String),
  businessDescription: Schema.optionalKey(Schema.String),
  websiteAddress: Schema.optionalKey(Schema.String),
  identification: Schema.optionalKey(Schema.String),
  identificationCountry: Schema.optionalKey(Schema.String),
  formationCountry: Schema.optionalKey(Schema.String),
  formationState: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'OrganizationIdentification' })

export type OrganizationIdentification = Schema.Schema.Type<typeof OrganizationIdentificationSchema>

export const RegulatoryDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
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
  ),
  status: Schema.optionalKey(Schema.Boolean),
  details: Schema.optionalKey(Schema.String),
  detail: Schema.optionalKey(Schema.String),
  externalIndividualId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RegulatoryDetail' })

export type RegulatoryDetail = Schema.Schema.Type<typeof RegulatoryDetailSchema>

export const SelfRegulatedMembershipTypeSchema = Schema.Struct({
  exchanges: Schema.optionalKey(Schema.String),
  organizations: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SelfRegulatedMembershipType' })

export type SelfRegulatedMembershipType = Schema.Schema.Type<
  typeof SelfRegulatedMembershipTypeSchema
>

export const AffiliationDetailsTypeSchema = Schema.Struct({
  affiliationRelationship: Schema.optionalKey(
    Schema.Literals(['Self', 'Spouse', 'Parent', 'Child', 'Other']),
  ),
  personName: Schema.optionalKey(Schema.String),
  companyId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  company: Schema.optionalKey(Schema.String),
  companyMailingAddress: Schema.optionalKey(AddressSchema),
  companyPhone: Schema.optionalKey(Schema.String),
  companyEmailAddress: Schema.optionalKey(Schema.String),
  duplicateStmtRequired: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AffiliationDetailsType' })

export type AffiliationDetailsType = Schema.Schema.Type<typeof AffiliationDetailsTypeSchema>

export const PublicCompanyInfoTypeSchema = Schema.Struct({
  exchangeTradedOn: Schema.optionalKey(Schema.String),
  quotedSymbol: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PublicCompanyInfoType' })

export type PublicCompanyInfoType = Schema.Schema.Type<typeof PublicCompanyInfoTypeSchema>

export const ORGRegulatorTypeSchema = Schema.Struct({
  regulatorName: Schema.optionalKey(Schema.String),
  regulatorCountry: Schema.optionalKey(Schema.String),
  regulatedInCapacity: Schema.optionalKey(Schema.String),
  regulatorId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ORGRegulatorType' })

export type ORGRegulatorType = Schema.Schema.Type<typeof ORGRegulatorTypeSchema>

export const ORGRegulatoryInfoTypeSchema = Schema.Struct({
  publicCompanyInfo: Schema.optionalKey(PublicCompanyInfoTypeSchema),
  orgRegulators: Schema.optionalKey(Schema.Array(ORGRegulatorTypeSchema)),
  regulated: Schema.optionalKey(Schema.Boolean),
  public: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ORGRegulatoryInfoType' })

export type ORGRegulatoryInfoType = Schema.Schema.Type<typeof ORGRegulatoryInfoTypeSchema>

export const PoliticalMilitaryDiplomaticDetailsTypeSchema = Schema.Struct({
  personName: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PoliticalMilitaryDiplomaticDetailsType' })

export type PoliticalMilitaryDiplomaticDetailsType = Schema.Schema.Type<
  typeof PoliticalMilitaryDiplomaticDetailsTypeSchema
>

export const RegulatoryInformationSchema = Schema.Struct({
  regulatoryDetails: Schema.optionalKey(Schema.Array(RegulatoryDetailSchema)),
  regulatoryDetail: Schema.optionalKey(Schema.Array(RegulatoryDetailSchema)),
  selfRegulatedMembership: Schema.optionalKey(SelfRegulatedMembershipTypeSchema),
  affiliationDetails: Schema.optionalKey(AffiliationDetailsTypeSchema),
  financialOrgTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  orgRegulatoryInfo: Schema.optionalKey(ORGRegulatoryInfoTypeSchema),
  ausExposureDetails: Schema.optionalKey(AUSExposureDetailsTypeSchema),
  controllerExchangeCode: Schema.optionalKey(Schema.String),
  politicalMilitaryDiplomaticDetails: Schema.optionalKey(
    PoliticalMilitaryDiplomaticDetailsTypeSchema,
  ),
  translated: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'RegulatoryInformation' })

export type RegulatoryInformation = Schema.Schema.Type<typeof RegulatoryInformationSchema>

export const AssociatedEntitiesSchema = Schema.Struct({
  associatedIndividuals: Schema.optionalKey(Schema.Array(AssociatedIndividualSchema)),
  associatedEntities: Schema.optionalKey(Schema.Array(AssociatedEntitySchema)),
}).annotate({ identifier: 'AssociatedEntities' })

export type AssociatedEntities = Schema.Schema.Type<typeof AssociatedEntitiesSchema>

export const OrganizationSchema = Schema.Struct({
  identification: Schema.optionalKey(OrganizationIdentificationSchema),
  regulatoryInformation: Schema.optionalKey(RegulatoryInformationSchema),
  associatedEntities: Schema.optionalKey(AssociatedEntitiesSchema),
}).annotate({ identifier: 'Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const AddEntitySchema = Schema.Struct({
  addRelationships: Schema.optionalKey(Schema.Array(AddRelationshipSchema)),
  individual: Schema.optionalKey(IndividualSchema),
  legalEntity: Schema.optionalKey(LegalEntitySchema),
  organization: Schema.optionalKey(OrganizationSchema),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
}).annotate({ identifier: 'AddEntity' })

export type AddEntity = Schema.Schema.Type<typeof AddEntitySchema>

export const DeleteRelationshipSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ identifier: 'DeleteRelationship' })

export type DeleteRelationship = Schema.Schema.Type<typeof DeleteRelationshipSchema>

export const TrustIdentificationSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  typeOfTrust: Schema.optionalKey(
    Schema.Literals([
      'IRREVOC',
      'SMSF',
      'REVOCABLE',
      'TESTAMENTARY',
      'RETIREMENT',
      'ERISA',
      'OTHER',
    ]),
  ),
  purposeOfTrust: Schema.optionalKey(Schema.String),
  dateFormed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  formationCountry: Schema.optionalKey(Schema.String),
  formationState: Schema.optionalKey(Schema.String),
  registrationNumber: Schema.optionalKey(Schema.String),
  registrationType: Schema.optionalKey(Schema.Literals(['SSN', 'EIN', 'NonUS_NationalId'])),
  registrationCountry: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'TrustIdentification' })

export type TrustIdentification = Schema.Schema.Type<typeof TrustIdentificationSchema>

export const TrustSchema = Schema.Struct({
  identification: Schema.optionalKey(TrustIdentificationSchema),
  regulatoryInformation: Schema.optionalKey(RegulatoryInformationSchema),
}).annotate({ identifier: 'Trust' })

export type Trust = Schema.Schema.Type<typeof TrustSchema>

export const UpdateEntitySchema = Schema.Struct({
  addRelationships: Schema.optionalKey(Schema.Array(AddRelationshipSchema)),
  deleteRelationships: Schema.optionalKey(Schema.Array(DeleteRelationshipSchema)),
  individual: Schema.optionalKey(IndividualSchema),
  legalEntity: Schema.optionalKey(LegalEntitySchema),
  trust: Schema.optionalKey(TrustSchema),
  organization: Schema.optionalKey(OrganizationSchema),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  ibEntityId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  externalId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateEntity' })

export type UpdateEntity = Schema.Schema.Type<typeof UpdateEntitySchema>

export const DeleteEntitySchema = Schema.Struct({
  ibEntityId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  externalId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DeleteEntity' })

export type DeleteEntity = Schema.Schema.Type<typeof DeleteEntitySchema>

export const InformationChangeSchema = Schema.Struct({
  addEntities: Schema.optionalKey(Schema.Array(AddEntitySchema)),
  updateEntities: Schema.optionalKey(Schema.Array(UpdateEntitySchema)),
  deleteEntities: Schema.optionalKey(Schema.Array(DeleteEntitySchema)),
  ibAccountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'InformationChange' })

export type InformationChange = Schema.Schema.Type<typeof InformationChangeSchema>

export const PrimaryContributorTypeSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String),
  middleInitial: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  suffix: Schema.optionalKey(Schema.Literals(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V'])),
  employer: Schema.optionalKey(Schema.String),
  occupation: Schema.optionalKey(Schema.String),
  address: Schema.optionalKey(AddressSchema),
  sourceOfFunds: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PrimaryContributorType' })

export type PrimaryContributorType = Schema.Schema.Type<typeof PrimaryContributorTypeSchema>

export const AdministratorTypeSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String),
  middleInitial: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  suffix: Schema.optionalKey(Schema.Literals(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V'])),
  address: Schema.optionalKey(AddressSchema),
}).annotate({ identifier: 'AdministratorType' })

export type AdministratorType = Schema.Schema.Type<typeof AdministratorTypeSchema>

export const AdministratorContactPersonTypeSchema = Schema.Struct({
  firstName: Schema.optionalKey(Schema.String),
  middleInitial: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  suffix: Schema.optionalKey(Schema.Literals(['Jr.', 'Sr.', 'I', 'II', 'III', 'IV', 'V'])),
  phoneNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AdministratorContactPersonType' })

export type AdministratorContactPersonType = Schema.Schema.Type<
  typeof AdministratorContactPersonTypeSchema
>

export const AccountSupportTypeSchema = Schema.Struct({
  businessDescription: Schema.optionalKey(Schema.String),
  primaryContributor: Schema.optionalKey(PrimaryContributorTypeSchema),
  administrator: Schema.optionalKey(AdministratorTypeSchema),
  administratorContactPerson: Schema.optionalKey(AdministratorContactPersonTypeSchema),
  ownersResideUS: Schema.optionalKey(Schema.Boolean),
  solicitOwnersResideUS: Schema.optionalKey(Schema.Boolean),
  acceptOwnersResideUS: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(
    Schema.Literals([
      'FINANCIALINSTITUTION',
      'PROPRIETARYTRADING',
      'FAMILYINVVEHICLE',
      'OPERATINGBUSINESS',
      'BROKERDEALER',
      'LICENSEDADVISOR',
    ]),
  ),
}).annotate({ identifier: 'AccountSupportType' })

export type AccountSupportType = Schema.Schema.Type<typeof AccountSupportTypeSchema>

export const AccreditedInvestorInformationSchema = Schema.Struct({
  q1: Schema.optionalKey(Schema.Boolean),
  q2: Schema.optionalKey(Schema.Boolean),
  q3: Schema.optionalKey(Schema.Boolean),
  q4: Schema.optionalKey(Schema.Boolean),
  q5: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AccreditedInvestorInformation' })

export type AccreditedInvestorInformation = Schema.Schema.Type<
  typeof AccreditedInvestorInformationSchema
>

export const ManagingOwnerSchema = Schema.Struct({
  externalId: Schema.optionalKey(Schema.String),
  is25PercentOwner: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ManagingOwner' })

export type ManagingOwner = Schema.Schema.Type<typeof ManagingOwnerSchema>

export const RegulatedMembershipSchema = Schema.Struct({
  organizationCode: Schema.optionalKey(Schema.String),
  membershipId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RegulatedMembership' })

export type RegulatedMembership = Schema.Schema.Type<typeof RegulatedMembershipSchema>

export const FormW8BENESchema = Schema.Struct({
  substantialUsOwnerExternalIds: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  countryOfOrganization: Schema.optionalKey(Schema.String),
  disregardedEntityName: Schema.optionalKey(Schema.String),
  entityType: Schema.optionalKey(
    Schema.Literals([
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
  ),
  fatcaStatus: Schema.optionalKey(
    Schema.Literals([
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
  ),
  usTin: Schema.optionalKey(Schema.String),
  giin: Schema.optionalKey(Schema.String),
  foreignTin: Schema.optionalKey(Schema.String),
  tinOrExplanationRequired: Schema.optionalKey(Schema.Boolean),
  explanation: Schema.optionalKey(
    Schema.Literals(['US_TIN', 'TIN_NOT_DISCLOSED', 'TIN_NOT_REQUIRED', 'TIN_NOT_ISSUED']),
  ),
  referenceNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  submitDate: Schema.optionalKey(Schema.String),
  box11Status: Schema.optionalKey(
    Schema.Literals([
      'LIMITED_BRANCH',
      'US_BRANCH',
      'PARTICIPATING_FFI',
      'REPORTING_MODEL_1_FFI',
      'REPORTING_MODEL_2_FFI',
    ]),
  ),
  part314A: Schema.optionalKey(Schema.Boolean),
  part314ACountry: Schema.optionalKey(Schema.String),
  part314B: Schema.optionalKey(
    Schema.Literals([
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
  ),
  part314C: Schema.optionalKey(Schema.Boolean),
  part416: Schema.optionalKey(Schema.String),
  part417I: Schema.optionalKey(Schema.Boolean),
  part417Ii: Schema.optionalKey(Schema.Boolean),
  part518: Schema.optionalKey(Schema.Boolean),
  part619: Schema.optionalKey(Schema.Boolean),
  part720: Schema.optionalKey(Schema.String),
  part721: Schema.optionalKey(Schema.Boolean),
  part822: Schema.optionalKey(Schema.Boolean),
  part923: Schema.optionalKey(Schema.Boolean),
  part1024A: Schema.optionalKey(Schema.Boolean),
  part1024B: Schema.optionalKey(Schema.Boolean),
  part1024C: Schema.optionalKey(Schema.Boolean),
  part1024D: Schema.optionalKey(Schema.Boolean),
  part1125A: Schema.optionalKey(Schema.Boolean),
  part1125B: Schema.optionalKey(Schema.Boolean),
  part1125C: Schema.optionalKey(Schema.Boolean),
  part1226: Schema.optionalKey(Schema.Boolean),
  part1226Desc1: Schema.optionalKey(Schema.String),
  part1226Desc2: Schema.optionalKey(Schema.String),
  part1226Desc3: Schema.optionalKey(
    Schema.Literals([
      'CollectiveInvestmentVehicle',
      'ExemptBeneficialOwner-RetirementPlan',
      'FinancialInstitutionwithlocalClientBase',
      'InvestmentAdvisorsandManagers',
      'LocalBank',
      'SponsoredCloselyHeldInvestmentVehicle',
      'SponsoredInvestmentEntity',
      'TrusteeDocumentedTrust',
    ]),
  ),
  part1226Desc4: Schema.optionalKey(Schema.String),
  part1327: Schema.optionalKey(Schema.Boolean),
  part1428A: Schema.optionalKey(Schema.Boolean),
  part1428B: Schema.optionalKey(Schema.Boolean),
  part1529A: Schema.optionalKey(Schema.Boolean),
  part1529B: Schema.optionalKey(Schema.Boolean),
  part1529C: Schema.optionalKey(Schema.Boolean),
  part1529D: Schema.optionalKey(Schema.Boolean),
  part1529E: Schema.optionalKey(Schema.Boolean),
  part1529F: Schema.optionalKey(Schema.Boolean),
  part1630: Schema.optionalKey(Schema.Boolean),
  part1731: Schema.optionalKey(Schema.Boolean),
  part1832: Schema.optionalKey(Schema.Boolean),
  part1933: Schema.optionalKey(Schema.Boolean),
  part2034: Schema.optionalKey(Schema.Boolean),
  part2135: Schema.optionalKey(Schema.Boolean),
  part2135Date: Schema.optionalKey(Schema.String),
  part2236: Schema.optionalKey(Schema.Boolean),
  part2337A: Schema.optionalKey(Schema.Boolean),
  part2337ADesc: Schema.optionalKey(Schema.String),
  part2337B: Schema.optionalKey(Schema.Boolean),
  part2337BDesc1: Schema.optionalKey(Schema.String),
  part2337BDesc2: Schema.optionalKey(Schema.String),
  part2438: Schema.optionalKey(Schema.Boolean),
  part2539: Schema.optionalKey(Schema.Boolean),
  part2640A: Schema.optionalKey(Schema.Boolean),
  part2640B: Schema.optionalKey(Schema.Boolean),
  part2640C: Schema.optionalKey(Schema.Boolean),
  part2741: Schema.optionalKey(Schema.Boolean),
  part2842: Schema.optionalKey(Schema.String),
  part2843: Schema.optionalKey(Schema.Boolean),
  cert: Schema.optionalKey(Schema.Boolean),
  signatureType: Schema.optionalKey(Schema.Literals(['Electronic', 'Physical'])),
  blankForm: Schema.optionalKey(Schema.Boolean),
  taxFormFile: Schema.optionalKey(Schema.String),
  proprietaryFormNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  electronicFormat: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'FormW8BENE' })

export type FormW8BENE = Schema.Schema.Type<typeof FormW8BENESchema>

export const FormW8IMYSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  countryOfIncorporation: Schema.optionalKey(Schema.String),
  disregardedEntityName: Schema.optionalKey(Schema.String),
  entityType: Schema.optionalKey(
    Schema.Literals([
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
  ),
  fatcaStatus: Schema.optionalKey(
    Schema.Literals([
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
  ),
  usTin: Schema.optionalKey(Schema.String),
  usTinType: Schema.optionalKey(
    Schema.Literals(['QI-EIN', 'WP-EIN', 'WT-EIN', 'EIN', 'SSN', 'ITIN']),
  ),
  giin: Schema.optionalKey(Schema.String),
  referenceNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  box11Status: Schema.optionalKey(
    Schema.Literals([
      'LIMITED_BRANCH',
      'US_BRANCH',
      'PARTICIPATING_FFI',
      'REPORTING_MODEL_1_FFI',
      'REPORTING_MODEL_2_FFI',
    ]),
  ),
  part314A: Schema.optionalKey(Schema.Boolean),
  part314B: Schema.optionalKey(Schema.Boolean),
  part314C: Schema.optionalKey(Schema.Boolean),
  part314CDesc: Schema.optionalKey(Schema.String),
  part314D: Schema.optionalKey(Schema.Boolean),
  part314DDesc: Schema.optionalKey(Schema.String),
  part314E: Schema.optionalKey(Schema.Boolean),
  part314EDesc: Schema.optionalKey(Schema.String),
  part314EI: Schema.optionalKey(Schema.Boolean),
  part314EIi: Schema.optionalKey(Schema.Boolean),
  part415A: Schema.optionalKey(Schema.Boolean),
  part415B: Schema.optionalKey(Schema.Boolean),
  part415C: Schema.optionalKey(Schema.Boolean),
  part415D: Schema.optionalKey(Schema.Boolean),
  part516A: Schema.optionalKey(Schema.Boolean),
  part516B: Schema.optionalKey(Schema.Boolean),
  part516C: Schema.optionalKey(Schema.Boolean),
  part617A: Schema.optionalKey(Schema.Boolean),
  part617B: Schema.optionalKey(Schema.Boolean),
  part617C: Schema.optionalKey(Schema.Boolean),
  part718: Schema.optionalKey(Schema.Boolean),
  part819: Schema.optionalKey(Schema.Boolean),
  part920: Schema.optionalKey(Schema.Boolean),
  part1021: Schema.optionalKey(Schema.String),
  part1021A: Schema.optionalKey(Schema.String),
  part1021B: Schema.optionalKey(Schema.Boolean),
  part1021C: Schema.optionalKey(Schema.Boolean),
  part1122A: Schema.optionalKey(Schema.Boolean),
  part1122B: Schema.optionalKey(Schema.Boolean),
  part1122C: Schema.optionalKey(Schema.Boolean),
  part1223: Schema.optionalKey(Schema.Boolean),
  part1324: Schema.optionalKey(Schema.Boolean),
  part1425A: Schema.optionalKey(Schema.String),
  part1425B: Schema.optionalKey(Schema.Boolean),
  part1526: Schema.optionalKey(Schema.Boolean),
  part1627A: Schema.optionalKey(Schema.Boolean),
  part1627B: Schema.optionalKey(Schema.Boolean),
  part1627C: Schema.optionalKey(Schema.Boolean),
  part1728: Schema.optionalKey(Schema.Boolean),
  part1829: Schema.optionalKey(Schema.Boolean),
  part1829Desc1: Schema.optionalKey(Schema.String),
  part1829Desc2: Schema.optionalKey(Schema.String),
  part1829Desc3: Schema.optionalKey(Schema.String),
  part1930A: Schema.optionalKey(Schema.Boolean),
  part1930B: Schema.optionalKey(Schema.Boolean),
  part1930C: Schema.optionalKey(Schema.Boolean),
  part1930D: Schema.optionalKey(Schema.Boolean),
  part1930E: Schema.optionalKey(Schema.Boolean),
  part1930F: Schema.optionalKey(Schema.Boolean),
  part2031: Schema.optionalKey(Schema.Boolean),
  part2132: Schema.optionalKey(Schema.Boolean),
  part2132Desc: Schema.optionalKey(Schema.String),
  part2233: Schema.optionalKey(Schema.Boolean),
  part2233Desc: Schema.optionalKey(Schema.String),
  part2334A: Schema.optionalKey(Schema.Boolean),
  part2334ADesc: Schema.optionalKey(Schema.String),
  part2334B: Schema.optionalKey(Schema.Boolean),
  part2334BDesc: Schema.optionalKey(Schema.String),
  part2435: Schema.optionalKey(Schema.Boolean),
  part2536: Schema.optionalKey(Schema.Boolean),
  part2637: Schema.optionalKey(Schema.Boolean),
  part2738: Schema.optionalKey(Schema.String),
  part2739: Schema.optionalKey(Schema.Boolean),
  cert: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'FormW8IMY' })

export type FormW8IMY = Schema.Schema.Type<typeof FormW8IMYSchema>

export const WithholdingStatementTypeSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  fatcaCompliantType: Schema.optionalKey(
    Schema.Literals(['FATCA_COMPLIANT', 'NON_CONSENTING_US_ACCOUNT', 'NON_COOPERATIVE_ACCOUNT']),
  ),
  usBackupWithholding: Schema.optionalKey(Schema.Boolean),
  treatyCountry: Schema.optionalKey(Schema.String),
  corporation: Schema.optionalKey(Schema.Boolean),
  flowThrough: Schema.optionalKey(Schema.Boolean),
  effectiveDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dividendRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  interestRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  usOtherRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  eciRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
}).annotate({ identifier: 'WithholdingStatementType' })

export type WithholdingStatementType = Schema.Schema.Type<typeof WithholdingStatementTypeSchema>

export const OrganizationApplicantSchema = Schema.Struct({
  identifications: Schema.optionalKey(Schema.Array(OrganizationIdentificationSchema)),
  accountSupport: Schema.optionalKey(AccountSupportTypeSchema),
  financialInformation: Schema.optionalKey(Schema.Array(FinancialInformationSchema)),
  accreditedInvestorInformation: Schema.optionalKey(AccreditedInvestorInformationSchema),
  regulatoryInformation: Schema.optionalKey(Schema.Array(RegulatoryInformationSchema)),
  managingOwner: Schema.optionalKey(ManagingOwnerSchema),
  associatedEntities: Schema.optionalKey(AssociatedEntitiesSchema),
  regulatedMemberships: Schema.optionalKey(Schema.Array(RegulatedMembershipSchema)),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  w8BenE: Schema.optionalKey(FormW8BENESchema),
  w8IMY: Schema.optionalKey(FormW8IMYSchema),
  withholdingStatement: Schema.optionalKey(WithholdingStatementTypeSchema),
  typeOfTrading: Schema.optionalKey(Schema.Literals(['FIRM', 'CUSTOMER'])),
  type: Schema.optionalKey(
    Schema.Literals(['LLC', 'CORPORATION', 'PARTNERSHIP', 'UNINCORPORATED BUSINESS']),
  ),
  orgUsSubsidiary: Schema.optionalKey(Schema.Boolean),
  qualifiedIntermediary: Schema.optionalKey(Schema.Boolean),
  assumedPrimaryReporting: Schema.optionalKey(Schema.Boolean),
  acceptedPrimaryWithholding: Schema.optionalKey(Schema.Boolean),
  usTaxPurposeType: Schema.optionalKey(Schema.Literals(['C', 'P', 'E'])),
  propAccount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if an org is a PAB (Prop Account) account or not.',
    }),
  ),
  lei: Schema.optionalKey(Schema.String),
  noLeiConfirmation: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'OrganizationApplicant' })

export type OrganizationApplicant = Schema.Schema.Type<typeof OrganizationApplicantSchema>

export const IndividualTaxInformationSchema = Schema.Struct({
  w9: Schema.optionalKey(FormW9Schema),
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  crs: Schema.optionalKey(FormCRSSchema),
  w8BenE: Schema.optionalKey(FormW8BENESchema),
}).annotate({ identifier: 'IndividualTaxInformation' })

export type IndividualTaxInformation = Schema.Schema.Type<typeof IndividualTaxInformationSchema>

export const IndividualApplicantSchema = Schema.Struct({
  accountHolderDetails: Schema.optionalKey(Schema.Array(AssociatedIndividualSchema)),
  associatedIndividual: Schema.optionalKey(AssociatedIndividualSchema),
  financialInformation: Schema.optionalKey(Schema.Array(FinancialInformationSchema)),
  regulatoryInformation: Schema.optionalKey(Schema.Array(RegulatoryInformationSchema)),
  regulatedMemberships: Schema.optionalKey(Schema.Array(RegulatedMembershipSchema)),
  accreditedInvestorInformation: Schema.optionalKey(AccreditedInvestorInformationSchema),
  taxInformation: Schema.optionalKey(IndividualTaxInformationSchema),
  withholdingStatement: Schema.optionalKey(WithholdingStatementTypeSchema),
}).annotate({ identifier: 'IndividualApplicant' })

export type IndividualApplicant = Schema.Schema.Type<typeof IndividualApplicantSchema>

export const JointApplicantSchema = Schema.Struct({
  firstHolderDetails: Schema.optionalKey(Schema.Array(AssociatedIndividualSchema)),
  secondHolderDetails: Schema.optionalKey(Schema.Array(AssociatedIndividualSchema)),
  financialInformation: Schema.optionalKey(Schema.Array(FinancialInformationSchema)),
  regulatoryInformation: Schema.optionalKey(Schema.Array(RegulatoryInformationSchema)),
  regulatedMemberships: Schema.optionalKey(Schema.Array(RegulatedMembershipSchema)),
  accreditedInvestorInformation: Schema.optionalKey(AccreditedInvestorInformationSchema),
  taxInformation: Schema.optionalKey(IndividualTaxInformationSchema),
  withholdingStatement: Schema.optionalKey(WithholdingStatementTypeSchema),
  type: Schema.optionalKey(
    Schema.Literals(['community', 'joint_tenants', 'tenants_common', 'tbe', 'au_joint_account']),
  ),
}).annotate({ identifier: 'JointApplicant' })

export type JointApplicant = Schema.Schema.Type<typeof JointApplicantSchema>

export const TrusteeIndividualSchema = Schema.Struct({
  name: Schema.optionalKey(IndividualNameSchema),
  nativeName: Schema.optionalKey(IndividualNameSchema),
  birthName: Schema.optionalKey(IndividualNameSchema),
  motherMaidenName: Schema.optionalKey(IndividualNameSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
      jsonSchemaExamples: ['1990-08-14'],
    }),
  ),
  countryOfBirth: Schema.optionalKey(Schema.String),
  cityOfBirth: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.Literals(['M', 'F', 'Male', 'Female'])),
  maritalStatus: Schema.optionalKey(Schema.Literals(['S', 'M', 'W', 'D', 'C'])),
  numDependents: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  residenceAddress: Schema.optionalKey(ResidenceAddressSchema),
  mailingAddress: Schema.optionalKey(AddressSchema),
  phones: Schema.optionalKey(Schema.Array(PhoneInfoSchema)),
  email: Schema.optionalKey(Schema.String),
  identification: Schema.optionalKey(IdentificationSchema),
  employmentType: Schema.optionalKey(Schema.String),
  employmentDetails: Schema.optionalKey(EmploymentDetailsSchema),
  employeeTitle: Schema.optionalKey(Schema.String),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  w9: Schema.optionalKey(FormW9Schema),
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  crs: Schema.optionalKey(FormCRSSchema),
  prohibitedCountryQuestionnaire: Schema.optionalKey(ProhibitedCountryQuestionnaireListSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  sameMailAddress: Schema.optionalKey(Schema.Boolean),
  authorizedToSignOnBehalfOfOwner: Schema.optionalKey(Schema.Boolean),
  authorizedTrader: Schema.optionalKey(Schema.Boolean),
  usTaxResident: Schema.optionalKey(Schema.Boolean),
  translated: Schema.optionalKey(Schema.Boolean),
  primaryTrustee: Schema.optionalKey(Schema.Boolean),
  nfaRegistered: Schema.optionalKey(Schema.Boolean),
  nfaRegistrationNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TrusteeIndividual' })

export type TrusteeIndividual = Schema.Schema.Type<typeof TrusteeIndividualSchema>

export const TrusteeEntityTypeSchema = Schema.Struct({
  legalEntity: Schema.optionalKey(LegalEntitySchema),
  employees: Schema.optionalKey(Schema.Array(IndividualSchema)),
}).annotate({ identifier: 'TrusteeEntityType' })

export type TrusteeEntityType = Schema.Schema.Type<typeof TrusteeEntityTypeSchema>

export const TrusteesTypeSchema = Schema.Struct({
  individuals: Schema.optionalKey(Schema.Array(TrusteeIndividualSchema)),
  entities: Schema.optionalKey(Schema.Array(TrusteeEntityTypeSchema)),
}).annotate({ identifier: 'TrusteesType' })

export type TrusteesType = Schema.Schema.Type<typeof TrusteesTypeSchema>

export const AssociationTypeEntitiesSchema = Schema.Struct({
  individual: Schema.optionalKey(Schema.Array(AssociatedIndividualSchema)),
  legalEntity: Schema.optionalKey(Schema.Array(LegalEntitySchema)),
}).annotate({ identifier: 'AssociationTypeEntities' })

export type AssociationTypeEntities = Schema.Schema.Type<typeof AssociationTypeEntitiesSchema>

export const TrustApplicantSchema = Schema.Struct({
  identification: Schema.optionalKey(Schema.Array(TrustIdentificationSchema)),
  financialInformation: Schema.optionalKey(Schema.Array(FinancialInformationSchema)),
  regulatoryInformation: Schema.optionalKey(Schema.Array(RegulatoryInformationSchema)),
  regulatedMemberships: Schema.optionalKey(Schema.Array(RegulatedMembershipSchema)),
  accreditedInvestorInformation: Schema.optionalKey(AccreditedInvestorInformationSchema),
  trustees: Schema.optionalKey(TrusteesTypeSchema),
  beneficiaries: Schema.optionalKey(AssociationTypeEntitiesSchema),
  grantors: Schema.optionalKey(AssociationTypeEntitiesSchema),
  taxResidencies: Schema.optionalKey(Schema.Array(TaxResidencySchema)),
  w8BenE: Schema.optionalKey(FormW8BENESchema),
  w8IMY: Schema.optionalKey(FormW8IMYSchema),
  withholdingStatement: Schema.optionalKey(WithholdingStatementTypeSchema),
  thirdPartyManagement: Schema.optionalKey(Schema.Boolean),
  trustType: Schema.optionalKey(
    Schema.Literals(['COMPLEX_TRUST', 'SINGLE_TRUST', 'GRANTOR_TRUST', 'US_TAXABLE_TRUST']),
  ),
}).annotate({ identifier: 'TrustApplicant' })

export type TrustApplicant = Schema.Schema.Type<typeof TrustApplicantSchema>

export const CustomerSchema = Schema.Struct({
  organization: Schema.optionalKey(OrganizationApplicantSchema),
  accountHolder: Schema.optionalKey(IndividualApplicantSchema),
  jointHolders: Schema.optionalKey(JointApplicantSchema),
  trust: Schema.optionalKey(TrustApplicantSchema),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  transferUsMicroCapStock: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(
    Schema.Literals(['INDIVIDUAL', 'JOINT', 'TRUST', 'UGMA', 'UTMA', 'ORG', 'IRA']),
  ),
  prefix: Schema.optionalKey(Schema.String),
  userName: Schema.optionalKey(Schema.String),
  userNameAlias: Schema.optionalKey(Schema.String),
  userNameSource: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  mdStatusNonPro: Schema.optionalKey(Schema.Boolean),
  preferredPrimaryLanguage: Schema.optionalKey(Schema.String),
  preferredSecondaryLanguage: Schema.optionalKey(Schema.String),
  legalResidenceCountry: Schema.optionalKey(Schema.String),
  taxTreatyCountry: Schema.optionalKey(Schema.String),
  meetAmlStandard: Schema.optionalKey(Schema.String),
  meetsAmlStandard: Schema.optionalKey(Schema.String),
  directTradingAccess: Schema.optionalKey(Schema.Boolean),
  originCountry: Schema.optionalKey(Schema.String),
  terminationAge: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  governingState: Schema.optionalKey(Schema.String),
  optForDebitCard: Schema.optionalKey(Schema.Boolean),
  roboFaClient: Schema.optionalKey(Schema.Boolean),
  independentAccount: Schema.optionalKey(Schema.Boolean),
  paperAccount: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Customer' })

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const UserPrivilegeSchema = Schema.Struct({
  externalAccountId: Schema.optionalKey(Schema.String),
  privilege: Schema.optionalKey(Schema.Literals(['OWNER', 'TRADER', 'CUSTOM', 'NONE'])),
}).annotate({ identifier: 'UserPrivilege' })

export type UserPrivilege = Schema.Schema.Type<typeof UserPrivilegeSchema>

export const UserSchema = Schema.Struct({
  userPrivileges: Schema.optionalKey(Schema.Array(UserPrivilegeSchema)),
  mdServices: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  externalUserId: Schema.optionalKey(Schema.String),
  externalIndividualId: Schema.optionalKey(Schema.String),
  encryptedPassword: Schema.optionalKey(Schema.String),
  encryptedKeyName: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const AddAdditionalAccountSchema = Schema.Struct({
  customer: Schema.optionalKey(CustomerSchema),
  account: Schema.optionalKey(AccountSchema),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  users: Schema.optionalKey(Schema.Array(UserSchema)),
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AddAdditionalAccount' })

export type AddAdditionalAccount = Schema.Schema.Type<typeof AddAdditionalAccountSchema>

export const AllocateVANSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(
    Schema.Literals([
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
  ),
  countryCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AllocateVAN' })

export type AllocateVAN = Schema.Schema.Type<typeof AllocateVANSchema>

export const CreateUserSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.String),
  userName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  authorizedTrader: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'CreateUser' })

export type CreateUser = Schema.Schema.Type<typeof CreateUserSchema>

export const UpdateTaxFormSchema = Schema.Struct({
  localTaxForms: Schema.optionalKey(Schema.Array(LocalTaxFormSchema)),
  w8Ben: Schema.optionalKey(FormW8BENSchema),
  w8BenE: Schema.optionalKey(FormW8BENESchema),
  w9: Schema.optionalKey(FormW9Schema),
  translation: Schema.optionalKey(Schema.Boolean),
  inputLanguage: Schema.optionalKey(
    Schema.Literals([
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
  ),
  accountId: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  entityId: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateTaxForm' })

export type UpdateTaxForm = Schema.Schema.Type<typeof UpdateTaxFormSchema>

export const AnswerDetailSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  detail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AnswerDetail' })

export type AnswerDetail = Schema.Schema.Type<typeof AnswerDetailSchema>

export const AnswerSchema = Schema.Struct({
  answerDetail: Schema.optionalKey(Schema.Array(AnswerDetailSchema)),
  detail: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  questionId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'Answer' })

export type Answer = Schema.Schema.Type<typeof AnswerSchema>

export const QuestionnaireSchema = Schema.Struct({
  answers: Schema.optionalKey(Schema.Array(AnswerSchema)),
  formNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'Questionnaire' })

export type Questionnaire = Schema.Schema.Type<typeof QuestionnaireSchema>

export const QuestionnairesWithAccountSchema = Schema.Struct({
  questionnaire: Schema.optionalKey(Schema.Array(QuestionnaireSchema)),
  accountId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'QuestionnairesWithAccount' })

export type QuestionnairesWithAccount = Schema.Schema.Type<typeof QuestionnairesWithAccountSchema>

export const DetailsSchema = Schema.Struct({
  question: Schema.optionalKey(Schema.String),
  answer: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Details' })

export type Details = Schema.Schema.Type<typeof DetailsSchema>

export const SecurityQuestionsSchema = Schema.Struct({
  details: Schema.optionalKey(Schema.Array(DetailsSchema)),
  referenceUserName: Schema.optionalKey(Schema.String),
  inputLanguage: Schema.optionalKey(
    Schema.Literals([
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
  ),
}).annotate({ identifier: 'SecurityQuestions' })

export type SecurityQuestions = Schema.Schema.Type<typeof SecurityQuestionsSchema>

export const ApplyFeeTemplateSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  templateName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ApplyFeeTemplate' })

export type ApplyFeeTemplate = Schema.Schema.Type<typeof ApplyFeeTemplateSchema>

export const ServiceSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  action: Schema.optionalKey(Schema.Literals(['ADD', 'REMOVE'])),
}).annotate({ identifier: 'Service' })

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const ManageMarketDataSubscriptionsSchema = Schema.Struct({
  service: Schema.optionalKey(Schema.Array(ServiceSchema)),
  referenceUserName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ManageMarketDataSubscriptions' })

export type ManageMarketDataSubscriptions = Schema.Schema.Type<
  typeof ManageMarketDataSubscriptionsSchema
>

export const TaskSchema = Schema.Struct({
  formNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Task' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const QuizQuestionnairesSchema = Schema.Struct({
  questionnaire: Schema.optionalKey(Schema.Array(QuestionnaireSchema)),
  accountId: Schema.optionalKey(Schema.String),
  task: Schema.optionalKey(Schema.Array(TaskSchema)),
}).annotate({ identifier: 'QuizQuestionnaires' })

export type QuizQuestionnaires = Schema.Schema.Type<typeof QuizQuestionnairesSchema>

export const AccountManagementRequestsSchema = Schema.Struct({
  updateExternalId: Schema.optionalKey(UpdateExternalIdSchema),
  updatePropertyProfile: Schema.optionalKey(UpdatePropertyProfileSchema),
  updateAccountAlias: Schema.optionalKey(UpdateAccountAliasSchema),
  changeBaseCurrency: Schema.optionalKey(ChangeBaseCurrencySchema),
  abandonAccount: Schema.optionalKey(AbandonAccountSchema),
  addNewUser: Schema.optionalKey(AddNewUserSchema),
  addLevFxCapability: Schema.optionalKey(AddLEVFXCapabilitySchema),
  addMiFirData: Schema.optionalKey(AddMiFIRDataSchema),
  addTradingPermissions: Schema.optionalKey(AddTradingPermissionsSchema),
  removeTradingPermissions: Schema.optionalKey(RemoveTradingPermissionsSchema),
  changeMarginType: Schema.optionalKey(ChangeMarginTypeSchema),
  addCLPCapability: Schema.optionalKey(AddCLPCapabilitySchema),
  changeFinancialInformation: Schema.optionalKey(ChangeFinancialInformationSchema),
  resetAbandonedAccount: Schema.optionalKey(ResetAbandonedAccountSchema),
  updateCredentials: Schema.optionalKey(Schema.Array(UpdateCredentialsSchema)),
  updateAccountRepresentatives: Schema.optionalKey(UpdateAccountRepresentativesSchema),
  completeLoginMessage: Schema.optionalKey(CompleteLoginMessageSchema),
  reopenAccount: Schema.optionalKey(ReopenAccountSchema),
  enrollInSyep: Schema.optionalKey(EnrollInSYEPSchema),
  leaveSyep: Schema.optionalKey(LeaveSYEPSchema),
  enrollInDrip: Schema.optionalKey(EnrollInDRIPSchema),
  leaveDrip: Schema.optionalKey(LeaveDRIPSchema),
  updateW8Ben: Schema.optionalKey(UpdateW8BENSchema),
  enableAccountInBrokerage: Schema.optionalKey(EnableAccountInBrokerageSchema),
  disableAccountInBrokerage: Schema.optionalKey(DisableAccountInBrokerageSchema),
  linkDuplicateAccount: Schema.optionalKey(LinkDuplicateAccountSchema),
  duplicateAccount: Schema.optionalKey(DuplicateAccountSchema),
  documentSubmission: Schema.optionalKey(DocumentSubmissionSchema),
  processDocuments: Schema.optionalKey(ProcessDocumentsSchema),
  updateBcan: Schema.optionalKey(UpdateBCANSchema),
  prohibitedCountryQuestionnaire: Schema.optionalKey(ProhibitedCountryQuestionnaireSchema),
  updateWithholdingStatement: Schema.optionalKey(UpdateWithholdingStatementSchema),
  accreditedInvestor: Schema.optionalKey(AccreditedInvestorSchema),
  changeAccountHolderDetail: Schema.optionalKey(ChangeAccountHolderDetailSchema),
  updateUserAccessRights: Schema.optionalKey(UpdateUserAccessRightsSchema),
  informationChange: Schema.optionalKey(InformationChangeSchema),
  addAdditionalAccount: Schema.optionalKey(AddAdditionalAccountSchema),
  accountConfiguration: Schema.optionalKey(AccountConfigurationSchema),
  allocateVan: Schema.optionalKey(AllocateVANSchema),
  createUser: Schema.optionalKey(CreateUserSchema),
  updateTaxForm: Schema.optionalKey(UpdateTaxFormSchema),
  questionnaires: Schema.optionalKey(QuestionnairesWithAccountSchema),
  securityQuestions: Schema.optionalKey(SecurityQuestionsSchema),
  applyFeeTemplate: Schema.optionalKey(ApplyFeeTemplateSchema),
  accountClose: Schema.optionalKey(AccountCloseSchema),
  manageMarketDataSubscriptions: Schema.optionalKey(
    Schema.Array(ManageMarketDataSubscriptionsSchema),
  ),
  quizQuestionnaires: Schema.optionalKey(QuizQuestionnairesSchema),
}).annotate({ identifier: 'AccountManagementRequests' })

export type AccountManagementRequests = Schema.Schema.Type<typeof AccountManagementRequestsSchema>

export const AccountManagementRequestsPayloadSchema = Schema.Struct({
  accountManagementRequests: Schema.optionalKey(AccountManagementRequestsSchema),
}).annotate({ identifier: 'AccountManagementRequestsPayload' })

export type AccountManagementRequestsPayload = Schema.Schema.Type<
  typeof AccountManagementRequestsPayloadSchema
>

export const AccountRestrictionsResponseSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Always `ok` on success.',
    jsonSchemaExamples: ['ok'],
  }),
  accountId: Schema.String.annotate({
    description: 'Echoed from the request.',
    jsonSchemaExamples: ['U1000000'],
  }),
  restrictionIds: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Restriction IDs for the account. Empty array when none.' }),
  ).annotate({ description: 'Restriction IDs for the account. Empty array when none.' }),
})
  .annotate({ description: 'Response body for GET /external/restridsforacct' })
  .annotate({ identifier: 'AccountRestrictionsResponse' })

export type AccountRestrictionsResponse = Schema.Schema.Type<
  typeof AccountRestrictionsResponseSchema
>

export const AccountStatusResponseSchema = Schema.Struct({
  dateOpened: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateStarted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dateClosed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  accountId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  masterAccountId: Schema.optionalKey(Schema.String),
  adminAccountId: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AccountStatusResponse' })

export type AccountStatusResponse = Schema.Schema.Type<typeof AccountStatusResponseSchema>

export const AccountStatusBulkResponseSchema = Schema.Struct({
  accounts: Schema.optionalKey(Schema.Array(AccountStatusResponseSchema)),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'AccountStatusBulkResponse' })

export type AccountStatusBulkResponse = Schema.Schema.Type<typeof AccountStatusBulkResponseSchema>

export const AccountStatusRequestSchema = Schema.Struct({
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
  ),
  limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
  ),
}).annotate({ identifier: 'AccountStatusRequest' })

export type AccountStatusRequest = Schema.Schema.Type<typeof AccountStatusRequestSchema>

export const AchInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    bankInstructionCode: Schema.Literals(['CAACH', 'USACH']).annotate({
      description: 'Code identifying the type of bank instruction.',
      jsonSchemaExamples: ['USACH'],
    }),
    achType: Schema.Literals(['DEBIT', 'CREDIT', 'DEBIT_CREDIT']).annotate({
      description: 'ACH authorization type (DEBIT, CREDIT, or DEBIT_CREDIT).',
      jsonSchemaExamples: ['DEBIT_CREDIT'],
    }),
    bankInstructionName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'Name identifying the saved bank instruction / destination.',
      jsonSchemaExamples: ['TestInstr'],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U223454'],
    }),
    clientAccountInfo: Schema.StructWithRest(
      Schema.Struct({
        bankRoutingNumber: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 24, {
            expected: 'a string of at most 24 characters',
          }),
        ).annotate({ description: 'Bank routing number.', jsonSchemaExamples: ['202012983'] }),
        bankAccountNumber: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ).annotate({ description: 'Bank account number.', jsonSchemaExamples: ['101267576983'] }),
        bankName: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'Name of the bank.', jsonSchemaExamples: ['JPM Chase'] }),
        bankAccountTypeCode: Schema.Literals(['0', '1', '2']).annotate({
          description:
            'Type of bank account: 1 = Checking, 2 = Savings. If unspecified, defaults to Checking.',
          jsonSchemaExamples: [1],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) => Object.keys(input).length >= 4),
        Schema.makeFilter((input) => Object.keys(input).length <= 4),
      )
      .annotate({ description: 'External bank account details for the ACH instruction.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 7),
    Schema.makeFilter((input) => Object.keys(input).length <= 7),
  )
  .annotate({
    description:
      'Request to create an ACH bank instruction linking an external US or Canada bank account.',
  })
  .annotate({ identifier: 'AchInstruction' })

export type AchInstruction = Schema.Schema.Type<typeof AchInstructionSchema>

export const AmRequestStatusResponseSchema = Schema.Struct({
  requestId: Schema.optionalKey(Schema.String),
  requestType: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  acctId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AmRequestStatusResponse' })

export type AmRequestStatusResponse = Schema.Schema.Type<typeof AmRequestStatusResponseSchema>

export const AnswerResponseSchema = Schema.Struct({
  answerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  answer: Schema.optionalKey(Schema.String),
  dependentQuestionId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dependentAnswerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  multiAnswerDetail: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'AnswerResponse' })

export type AnswerResponse = Schema.Schema.Type<typeof AnswerResponseSchema>

export const QuestionnairesSchema = Schema.Struct({
  questionnaire: Schema.optionalKey(Schema.Array(QuestionnaireSchema)),
}).annotate({ identifier: 'Questionnaires' })

export type Questionnaires = Schema.Schema.Type<typeof QuestionnairesSchema>

export const ApplicationSchema = Schema.Struct({
  customer: Schema.optionalKey(CustomerSchema),
  accounts: Schema.optionalKey(Schema.Array(AccountSchema)),
  users: Schema.optionalKey(Schema.Array(UserSchema)),
  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
  additionalAccounts: Schema.optionalKey(Schema.Array(AddAdditionalAccountSchema)),
  masterAccountId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  inputLanguage: Schema.optionalKey(
    Schema.Literals([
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
  ),
  translation: Schema.optionalKey(Schema.Boolean),
  paperAccount: Schema.optionalKey(Schema.Boolean),
  questionnaires: Schema.optionalKey(QuestionnairesSchema),
}).annotate({ identifier: 'Application' })

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const ApplicationPayloadSchema = Schema.Struct({
  application: Schema.optionalKey(ApplicationSchema),
}).annotate({ identifier: 'ApplicationPayload' })

export type ApplicationPayload = Schema.Schema.Type<typeof ApplicationPayloadSchema>

export const ArrayNodeSchema = Schema.Struct({}).annotate({ identifier: 'ArrayNode' })

export type ArrayNode = Schema.Schema.Type<typeof ArrayNodeSchema>

export const OpenBankingInstructionResultDetailsSchema = Schema.Struct({
  bankInstructionName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Starling(1111)'] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['DEBIT'] })),
  currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
  bankRoutingNumber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['MONGBFDFXXX'] }),
  ),
  bankAccountNumber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['*****1111'] }),
  ),
  serviceProvider: Schema.optionalKey(
    Schema.Literal('PLAID').annotate({ jsonSchemaExamples: ['PLAID'] }),
  ),
  providerResponse: Schema.optionalKey(
    Schema.Struct({
      hostedlinkUrl: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss'],
        }),
      ),
      linkToken: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff'],
        }),
      ),
    }).annotate({
      description:
        'Provider-specific data. For PLAID, populated with hostedlinkUrl/linkToken only while account linkage is pending; absent once the account is linked.',
    }),
  ),
}).annotate({ identifier: 'OpenBankingInstructionResultDetails' })

export type OpenBankingInstructionResultDetails = Schema.Schema.Type<
  typeof OpenBankingInstructionResultDetailsSchema
>

export const WithdrawalInstructionResultDetailsSchema = Schema.Struct({
  bankInstructionName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Starling - LVP'] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CREDIT'] })),
  currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['GBP'] })),
  bankRoutingNumber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['MONZGB2LXXX'] }),
  ),
  bankAccountNumber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['*****1111'] }),
  ),
}).annotate({ identifier: 'WithdrawalInstructionResultDetails' })

export type WithdrawalInstructionResultDetails = Schema.Schema.Type<
  typeof WithdrawalInstructionResultDetailsSchema
>

export const DepositDetailsSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
  currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
  whenAvailable: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  openBanking: Schema.optionalKey(
    Schema.Struct({
      serviceProvider: Schema.optionalKey(
        Schema.Literal('PLAID').annotate({ jsonSchemaExamples: ['PLAID'] }),
      ),
      providerResponse: Schema.optionalKey(
        Schema.Struct({
          paymentId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['payment-sandbox-3c4c4c1c-9c1a-4d4d-8c1a-9c1a4d4d8c1a'],
            }),
          ),
          hostedlinkUrl: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss',
              ],
            }),
          ),
          linkToken: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff'],
            }),
          ),
        }).annotate({
          description: 'Provider-specific data returned once the Plaid payment has been initiated.',
        }),
      ),
    }).annotate({ description: 'Present only when bankInstructionMethod is OPEN_BANKING.' }),
  ),
}).annotate({ identifier: 'DepositDetails' })

export type DepositDetails = Schema.Schema.Type<typeof DepositDetailsSchema>

export const InstructionResultSchema = Schema.Struct({
  clientInstructionId: Schema.Number.annotate({
    description:
      'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    jsonSchemaExamples: [1012983],
  }),
  instructionType: Schema.Literals([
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
  ]).annotate({
    description: 'Type of the instruction.',
    jsonSchemaExamples: ['INTERNAL_CASH_TRANSFER'],
  }),
  instructionStatus: Schema.Literals([
    'PENDING',
    'PROCESSED',
    'REJECTED',
    'PENDING_VERIFICATION',
  ]).annotate({
    description: 'Processing state of the instruction.',
    jsonSchemaExamples: ['PENDING'],
  }),
  instructionId: Schema.Number.annotate({
    description: 'Funds and Banking identifier of the instruction.',
    jsonSchemaExamples: [45123654],
  }),
  ibReferenceId: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interactive Brokers global identifier of the request.',
      jsonSchemaExamples: [23456745],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable note about the result (e.g. polling guidance).',
      jsonSchemaExamples: ['Please poll for status after 10 minutes'],
    }),
  ),
  processedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp at which the instruction was processed.' }),
  ),
  details: Schema.optionalKey(
    Schema.Union([
      OpenBankingInstructionResultDetailsSchema,
      WithdrawalInstructionResultDetailsSchema,
    ]).annotate({
      description:
        'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
    }),
  ),
  depositDetails: Schema.optionalKey(
    DepositDetailsSchema.annotate({
      description: 'Present only for the DEPOSIT instruction type.',
    }),
  ),
})
  .annotate({ description: 'Result of a submitted instruction.' })
  .annotate({ identifier: 'InstructionResult' })

export type InstructionResult = Schema.Schema.Type<typeof InstructionResultSchema>

export const InstructionResponseSchema = Schema.Struct({
  status: Schema.Number.annotate({
    description: 'HTTP status code for the request.',
    jsonSchemaExamples: [202],
  }),
  instructionSetId: Schema.Number.annotate({
    description: 'Identifier of the instruction set grouping the submitted instructions.',
    jsonSchemaExamples: [-1988905739],
  }),
  instructionResult: Schema.optionalKey(
    InstructionResultSchema.annotate({ description: 'Result of the submitted instruction.' }),
  ),
})
  .annotate({ description: 'Response acknowledging a submitted instruction.' })
  .annotate({ identifier: 'InstructionResponse' })

export type InstructionResponse = Schema.Schema.Type<typeof InstructionResponseSchema>

export const AsynchronousInstructionResponseSchema = InstructionResponseSchema.annotate({
  description: 'Response acknowledging an asynchronously processed instruction.',
}).annotate({ identifier: 'AsynchronousInstructionResponse' })

export type AsynchronousInstructionResponse = Schema.Schema.Type<
  typeof AsynchronousInstructionResponseSchema
>

export const AsynchronousInstructionSetResponseSchema = Schema.Struct({
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'HTTP status code for the request.', jsonSchemaExamples: [202] }),
  instructionSetId: Schema.Number.annotate({
    description: 'Identifier of the instruction set grouping the submitted instructions.',
    jsonSchemaExamples: [-1988905739],
  }),
  instructionResults: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        status: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Processing status.', jsonSchemaExamples: [202] }),
        instructionSetId: Schema.Number.annotate({
          description: 'Identifier of the instruction set grouping the submitted instructions.',
          jsonSchemaExamples: [9094],
        }),
        instructionResult: InstructionResultSchema.annotate({
          description: 'Result of the submitted instruction.',
        }),
      }),
    ).annotate({ description: 'Per-instruction results for the bulk request.' }),
  ),
})
  .annotate({
    description: 'Response acknowledging an asynchronously processed set of instructions.',
  })
  .annotate({ identifier: 'AsynchronousInstructionSetResponse' })

export type AsynchronousInstructionSetResponse = Schema.Schema.Type<
  typeof AsynchronousInstructionSetResponseSchema
>

export const Au10TixDetailResponseSchema = Schema.Struct({
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expiryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  error: Schema.optionalKey(ErrorResponseSchema),
  hasError: Schema.optionalKey(Schema.Boolean),
  errorDescription: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  entityId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Au10TixDetailResponse' })

export type Au10TixDetailResponse = Schema.Schema.Type<typeof Au10TixDetailResponseSchema>

export const AvailableStatementDatesDataSchema = Schema.Struct({
  dataType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['String'] })),
  value: Schema.optionalKey(
    Schema.Struct({
      daily: Schema.optionalKey(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ description: 'daily report start date' }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ description: 'daily report end date' }),
          ),
        }),
      ),
      monthly: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'monthly available reports' }),
      ),
      annual: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'annual available reports' }),
      ),
    }),
  ),
}).annotate({ identifier: 'AvailableStatementDatesData' })

export type AvailableStatementDatesData = Schema.Schema.Type<
  typeof AvailableStatementDatesDataSchema
>

export const TaxFormTypeSchema = Schema.Struct({
  isForm: Schema.optionalKey(Schema.Boolean),
  taxFormName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1099'] })),
  formats: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PDF'] })).annotate({
      description: 'available tax form formats',
    }),
  ),
}).annotate({ identifier: 'TaxFormType' })

export type TaxFormType = Schema.Schema.Type<typeof TaxFormTypeSchema>

export const AvailableTaxFormsDataSchema = Schema.Struct({
  dataType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['String'] })),
  value: Schema.optionalKey(
    Schema.Struct({
      forms: Schema.optionalKey(
        Schema.Array(TaxFormTypeSchema).annotate({ description: 'available tax forms' }),
      ),
    }),
  ),
}).annotate({ identifier: 'AvailableTaxFormsData' })

export type AvailableTaxFormsData = Schema.Schema.Type<typeof AvailableTaxFormsDataSchema>

export const BulkMultiStatusResponseSchema = Schema.Struct({
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'HTTP status code for the bulk request.', jsonSchemaExamples: [207] }),
  instructionSetId: Schema.Number.annotate({
    description: 'Identifier of the instruction set grouping the submitted instructions.',
    jsonSchemaExamples: [-1988905739],
  }),
  instructionResults: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Per-instruction results for the bulk request.',
    }),
  ),
})
  .annotate({ description: 'Multi-status response for a bulk instruction request.' })
  .annotate({ identifier: 'BulkMultiStatusResponse' })

export type BulkMultiStatusResponse = Schema.Schema.Type<typeof BulkMultiStatusResponseSchema>

export const InstructionErrorResultSchema = InstructionResultSchema.annotate({
  description: 'Instruction result carrying error details for a rejected instruction.',
}).annotate({ identifier: 'InstructionErrorResult' })

export type InstructionErrorResult = Schema.Schema.Type<typeof InstructionErrorResultSchema>

export const BusinessRejectResponseSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'URI reference identifying the problem type.',
    jsonSchemaExamples: ['/simple'],
  }),
  title: Schema.String.annotate({
    description: 'Short, human-readable summary of the problem.',
    jsonSchemaExamples: ['Business Error'],
  }),
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'HTTP status code (422).', jsonSchemaExamples: [422] }),
  instructionSetId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      jsonSchemaExamples: [8389943],
    }),
  instructionResult: Schema.optionalKey(
    InstructionErrorResultSchema.annotate({ description: 'Result of the submitted instruction.' }),
  ),
})
  .annotate({
    description:
      'Error response returned when an instruction is rejected for a business reason (HTTP 422).',
  })
  .annotate({ identifier: 'BusinessRejectResponse' })

export type BusinessRejectResponse = Schema.Schema.Type<typeof BusinessRejectResponseSchema>

export const CSVResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Indicates whether the operation succeeded.' }),
  requestId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Echoed from the request. Absent only on early apply failures (inactive body token, missing payload) where the `requestId` has not yet been parsed.',
        jsonSchemaExamples: [1],
      }),
  ),
  message: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
      Schema.Struct({}).annotate({ description: 'Structured bridge validation error detail.' }),
    ]).annotate({
      description:
        '`OK` on success. On failure, either a plain string describing the error or a JSON object for structured bridge validation errors.',
    }),
  ),
})
  .annotate({ description: 'Response body for all CSV endpoints. Always returned with HTTP 200.' })
  .annotate({ identifier: 'CSVResponse' })

export type CSVResponse = Schema.Schema.Type<typeof CSVResponseSchema>

export const CancelInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    instructionId: Schema.Number.annotate({
      description: 'Funds and Banking identifier of the instruction to cancel.',
      jsonSchemaExamples: [43085477],
    }),
    reason: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Free-text reason for the request.',
      jsonSchemaExamples: ['Testing'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 3),
    Schema.makeFilter((input) => Object.keys(input).length <= 3),
  )
  .annotate({ description: 'Request to cancel a previously submitted instruction.' })
  .annotate({ identifier: 'CancelInstruction' })

export type CancelInstruction = Schema.Schema.Type<typeof CancelInstructionSchema>

export const CashAmountV2Schema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['USD'] }),
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Send as a positive figure. A MARGIN_LOAN is recorded as a negative amount. Omit when transferAll is true, as the whole balance is transferred.',
        jsonSchemaExamples: [1500],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['BALANCE', 'MARGIN_LOAN']).annotate({
        description: 'Mandatory for ACATS and ATON, optional for other transfer methods.',
        jsonSchemaExamples: ['BALANCE'],
      }),
    ),
    transferAll: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Transfer the whole balance in this currency. Optional, defaults to false.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) => Object.keys(input).length <= 4),
  )
  .annotate({ identifier: 'CashAmountV2' })

export type CashAmountV2 = Schema.Schema.Type<typeof CashAmountV2Schema>

export const TradingInstrumentRefSchema = Schema.Union([
  Schema.Struct({
    conid: Schema.Number.annotate({
      description: 'Interactive Brokers contract identifier of the instrument.',
      jsonSchemaExamples: [459200101],
    }),
  }),
  Schema.Struct({
    tradingInstrumentDescription: Schema.StructWithRest(
      Schema.Struct({
        securityIdType: Schema.Literals(['CUSIP', 'ISIN', 'CASH']).annotate({
          description: 'Type of the security identifier (CUSIP, ISIN, or CASH).',
          jsonSchemaExamples: ['ISIN'],
        }),
        securityId: Schema.String.annotate({
          description: 'Security identifier value.',
          jsonSchemaExamples: ['459200101'],
        }),
        assetType: Schema.Literals([
          'STK',
          'CASH',
          'UNKNOWN',
          'BILL',
          'BOND',
          'FUND',
          'OPT',
          'WAR',
        ]).annotate({ description: 'Asset class of the instrument.', jsonSchemaExamples: ['STK'] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(Schema.makeFilter((input) => Object.keys(input).length <= 3))
      .annotate({
        description:
          'Instrument identified by security id and asset type (used when no contract id is supplied).',
      }),
  }),
])
  .annotate({
    description: 'Identifies a security by contract id or by security id and asset type.',
  })
  .annotate({ identifier: 'TradingInstrumentRef' })

export type TradingInstrumentRef = Schema.Schema.Type<typeof TradingInstrumentRefSchema>

export const ContraBrokerInfoRefSchema = Schema.StructWithRest(
  Schema.Struct({
    accountType: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description: 'Type of the contra broker account. One of: INDIVIDUAL, ORG, POOL, COMPANY.',
      jsonSchemaExamples: ['ORG'],
    }),
    brokerName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'Name of the external broker; must exactly match a value from the GET participating brokers API.',
      jsonSchemaExamples: ['JP MORGAN'],
    }),
    depositoryId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'Depository / DTC identifier of the contra broker.',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    brokerAccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Account identifier held at the contra broker.',
      jsonSchemaExamples: ['as3456567678578N'],
    }),
    country: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Country of the contra broker.',
      jsonSchemaExamples: ['United States'],
    }),
    contactName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({ description: 'Name of the contra broker contact.', jsonSchemaExamples: ['as'] }),
    ),
    contactEmail: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Email address of the contra broker contact.',
      jsonSchemaExamples: ['a@gmail.com'],
    }),
    contactPhone: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ).annotate({
      description: 'Phone number of the contra broker contact.',
      jsonSchemaExamples: ['2039126155'],
    }),
    accountTitle: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description: 'Title of the account.',
        jsonSchemaExamples: [
          'Equatex U.S. Inc. For the Benefit of the Plan Participants of UBS AG',
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 6),
    Schema.makeFilter((input) => Object.keys(input).length <= 9),
  )
  .annotate({ description: 'Details of the contra (external) broker for the transfer.' })
  .annotate({ identifier: 'ContraBrokerInfoRef' })

export type ContraBrokerInfoRef = Schema.Schema.Type<typeof ContraBrokerInfoRefSchema>

export const NonDisclosedDetailRefSchema = Schema.StructWithRest(
  Schema.Struct({
    tradeDate: Schema.String.annotate({
      description: 'Trade date of the transfer.',
      jsonSchemaExamples: ['2023-07-08'],
    }),
    settleDate: Schema.String.annotate({
      description: 'Settlement date of the transfer.',
      jsonSchemaExamples: ['2023-07-18'],
    }),
    psetBic: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'Place-of-settlement BIC/SWIFT code.',
        jsonSchemaExamples: ['DTCYUS33XXX'],
      }),
    ),
    reagDeagBic: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'Receiving/delivering agent BIC/SWIFT code.',
        jsonSchemaExamples: ['CH100164'],
      }),
    ),
    buyerSellBic: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({ description: 'Buyer/seller BIC/SWIFT code.', jsonSchemaExamples: ['320043'] }),
    ),
    memberAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'Member account identifier at the settlement location.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    safeKeepingAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'Safekeeping account identifier at the settlement location.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 2),
    Schema.makeFilter((input) => Object.keys(input).length <= 8),
  )
  .annotate({ description: 'Non-disclosed settlement details for the transfer.' })
  .annotate({ identifier: 'NonDisclosedDetailRef' })

export type NonDisclosedDetailRef = Schema.Schema.Type<typeof NonDisclosedDetailRefSchema>

export const ComplexAssetTransferInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    direction: Schema.Literals(['IN', 'OUT']).annotate({
      description: 'Direction of the transfer (IN or OUT).',
      jsonSchemaExamples: ['IN'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U46377'],
    }),
    accountIdAtCurrentBroker: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: "Client's account identifier at the current (contra) broker.",
        jsonSchemaExamples: ['7NXXXX0'],
      }),
    ),
    quantity: Schema.Number.annotate({
      description: 'Quantity of the instrument.',
      jsonSchemaExamples: [1000],
    }),
    tradingInstrument: TradingInstrumentRefSchema,
    contraBrokerInfo: ContraBrokerInfoRefSchema,
    nonDisclosedDetail: Schema.optionalKey(NonDisclosedDetailRefSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 6),
    Schema.makeFilter((input) => Object.keys(input).length <= 8),
  )
  .annotate({
    description:
      'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  })
  .annotate({ identifier: 'ComplexAssetTransferInstruction' })

export type ComplexAssetTransferInstruction = Schema.Schema.Type<
  typeof ComplexAssetTransferInstructionSchema
>

export const TradingInstrumentV2Schema = Schema.Union([
  Schema.Struct({
    conid: Schema.Number.annotate({
      description: 'Interactive Brokers contract identifier of the instrument.',
      jsonSchemaExamples: [459200101],
    }),
  }),
  Schema.Struct({
    tradingInstrumentDescription: Schema.StructWithRest(
      Schema.Struct({
        securityIdType: Schema.Literals(['CUSIP', 'ISIN', 'CASH']).annotate({
          description: 'Type of the security identifier (CUSIP, ISIN, or CASH).',
          jsonSchemaExamples: ['ISIN'],
        }),
        securityId: Schema.String.annotate({
          description: 'Security identifier value.',
          jsonSchemaExamples: ['459200101'],
        }),
        assetType: Schema.Literals([
          'STK',
          'CASH',
          'UNKNOWN',
          'BILL',
          'BOND',
          'FUND',
          'OPT',
          'WAR',
        ]).annotate({ description: 'Asset class of the instrument.', jsonSchemaExamples: ['STK'] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(Schema.makeFilter((input) => Object.keys(input).length <= 3))
      .annotate({
        description:
          'Instrument identified by security id and asset type (used when no contract id is supplied).',
      }),
  }),
])
  .annotate({
    description: 'Identifies a security by contract id or by security id and asset type (v2).',
  })
  .annotate({ identifier: 'TradingInstrumentV2' })

export type TradingInstrumentV2 = Schema.Schema.Type<typeof TradingInstrumentV2Schema>

export const ComplexAssetTransferInstructionV2Schema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    direction: Schema.Literals(['IN', 'OUT']).annotate({
      description: 'Direction of the transfer (IN or OUT).',
      jsonSchemaExamples: ['IN'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U46377'],
    }),
    accountIdAtCurrentBroker: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: "Client's account identifier at the current (contra) broker.",
        jsonSchemaExamples: ['7NXXXX0'],
      }),
    ),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
    positions: Schema.Array(TradingInstrumentV2Schema).annotate({
      description: 'Positions to be transferred.',
    }),
    contraBrokerInfo: ContraBrokerInfoRefSchema,
    nonDisclosedDetail: Schema.optionalKey(NonDisclosedDetailRefSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 5),
    Schema.makeFilter((input) => Object.keys(input).length <= 8),
  )
  .annotate({
    description:
      'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  })
  .annotate({ identifier: 'ComplexAssetTransferInstructionV2' })

export type ComplexAssetTransferInstructionV2 = Schema.Schema.Type<
  typeof ComplexAssetTransferInstructionV2Schema
>

export const CountrySchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  fee: Schema.optionalKey(Schema.Number),
  currency: Schema.optionalKey(Schema.String),
  countryCode: Schema.optionalKey(Schema.String),
  disabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CreateBrowserSessionRequestSchema = Schema.Struct({
  credential: Schema.String.annotate({ jsonSchemaExamples: ['ddowney2'] }),
  ip: Schema.String.annotate({ jsonSchemaExamples: ['10.10.10.10'] }),
}).annotate({ identifier: 'CreateBrowserSessionRequest' })

export type CreateBrowserSessionRequest = Schema.Schema.Type<
  typeof CreateBrowserSessionRequestSchema
>

export const CreateBrowserSessionResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(Schema.Boolean),
    url: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: ['https://www.interactivebrokers.com/sso/...'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['access_token'].every((key) => key in input)))
  .annotate({ identifier: 'CreateBrowserSessionResponse' })

export type CreateBrowserSessionResponse = Schema.Schema.Type<
  typeof CreateBrowserSessionResponseSchema
>

export const CreateSessionRequestSchema = Schema.Struct({
  credential: Schema.String.annotate({ jsonSchemaExamples: ['ddowney2'] }),
  ip: Schema.String.annotate({ jsonSchemaExamples: ['10.10.10.10'] }),
  service: Schema.optionalKey(Schema.String),
  alternativeIps: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['10.10.10.11'] })).annotate({
      jsonSchemaExamples: [['10.10.10.11', '10.10.10.12']],
    }),
  ),
}).annotate({ identifier: 'CreateSessionRequest' })

export type CreateSessionRequest = Schema.Schema.Type<typeof CreateSessionRequestSchema>

export const CreateSessionResponseSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  access_token: Schema.String.annotate({ jsonSchemaExamples: ['eyJ0eXAiOiJKV1...'] }),
  token_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] })),
}).annotate({ identifier: 'CreateSessionResponse' })

export type CreateSessionResponse = Schema.Schema.Type<typeof CreateSessionResponseSchema>

export const DeleteBankInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U399192'],
    }),
    bankInstructionName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description: 'Name identifying the saved bank instruction / destination.',
      jsonSchemaExamples: ['Test-instruction'],
    }),
    bankInstructionMethod: Schema.Literals(['WIRE', 'ACH']).annotate({
      description: 'Funding method / payment rail for the bank instruction.',
      jsonSchemaExamples: ['WIRE'],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 5),
    Schema.makeFilter((input) => Object.keys(input).length <= 5),
  )
  .annotate({ description: 'Request to delete a saved bank instruction.' })
  .annotate({ identifier: 'DeleteBankInstruction' })

export type DeleteBankInstruction = Schema.Schema.Type<typeof DeleteBankInstructionSchema>

export const RecurringInstructionDetailRefSchema = Schema.StructWithRest(
  Schema.Struct({
    instructionName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Name of the recurring instruction.',
      jsonSchemaExamples: ['Arkansas-Test'],
    }),
    frequency: Schema.Literals(['MONTHLY', 'QUARTERLY', 'YEARLY']).annotate({
      description: 'Frequency at which the recurring instruction runs.',
      jsonSchemaExamples: ['MONTHLY'],
    }),
    startDate: Schema.String.annotate({
      description: 'Start date of the recurring schedule.',
      jsonSchemaExamples: ['2023-10-16'],
    }),
    endDate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'End date of the recurring schedule.',
        jsonSchemaExamples: ['2023-10-16'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 3),
    Schema.makeFilter((input) => Object.keys(input).length <= 4),
  )
  .annotate({ description: 'Recurring schedule configuration for the instruction.' })
  .annotate({ identifier: 'RecurringInstructionDetailRef' })

export type RecurringInstructionDetailRef = Schema.Schema.Type<
  typeof RecurringInstructionDetailRefSchema
>

export const DepositFundsInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U46377'],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
    amount: Schema.Number.check(Schema.isMultipleOf(0.01)).annotate({
      description: 'Monetary amount for the transaction.',
      jsonSchemaExamples: [100],
    }),
    bankInstructionMethod: Schema.Literals(['ACH', 'WIRE', 'eDDA', 'OPEN_BANKING']).annotate({
      description: 'Funding method / payment rail for the bank instruction.',
      jsonSchemaExamples: ['WIRE'],
    }),
    openBanking: Schema.optionalKey(
      Schema.Struct({
        serviceProvider: Schema.Literal('PLAID').annotate({
          description: 'Open banking service provider.',
          jsonSchemaExamples: ['PLAID'],
        }),
        plaidOptions: Schema.optionalKey(
          Schema.Struct({
            completionRedirectUri: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
              ).annotate({
                description:
                  "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
                jsonSchemaExamples: ['wonderwallet://hosted-link-complete'],
              }),
            ),
            linkDisplayName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Client Name displayed on Plaid Link UI',
                jsonSchemaExamples: ['WonderWallet'],
              }),
            ),
            isMobileApp: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the Plaid Link session runs inside a mobile app.',
              }),
            ),
          }).annotate({ description: 'Plaid-specific options.' }),
        ),
      }).annotate({ description: 'Open banking configuration for the deposit.' }),
    ),
    sendingInstitution: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description: 'Name of the institution sending the funds.',
        jsonSchemaExamples: ['Sending Institution name'],
      }),
    ),
    identifier: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          "Represents the remitter's bank account number. This field is mandatory for WIRE deposits with following currencies: ILS, AED, AUD, and INR.",
        jsonSchemaExamples: ['AC523456'],
      }),
    ),
    specialInstruction: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description: 'Free-text special handling instruction.',
        jsonSchemaExamples: ['U46377'],
      }),
    ),
    bankInstructionName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Name identifying the saved bank instruction / destination.',
        jsonSchemaExamples: ['Instruction'],
      }),
    ),
    senderInstitutionName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description: "Name of the sender's institution.",
        jsonSchemaExamples: ['Senders Institution name'],
      }),
    ),
    iraDepositDetail: Schema.optionalKey(
      Schema.Struct({
        iraContributionType: Schema.Literals([
          'ROLLOVER',
          'LATE_ROLLOVER',
          'DIRECT_ROLLOVER',
          'CONTRIBUTION',
          'SPOUSAL_CONTRIBUTION',
          'EMPLOYER_SEP_CONTRIBUTION',
        ]).annotate({ description: 'Type of IRA contribution.', jsonSchemaExamples: ['ROLLOVER'] }),
        iraTaxYearType: Schema.Literals(['CURRENT', 'PRIOR']).annotate({
          description: 'Tax year the IRA contribution applies to (CURRENT or PRIOR).',
          jsonSchemaExamples: ['CURRENT'],
        }),
        fromIraType: Schema.Literals([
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
        ]).annotate({
          description: 'Source IRA type the funds originate from.',
          jsonSchemaExamples: ['TRADITIONAL'],
        }),
      }).annotate({ description: 'IRA (US Individual Retirement Account) deposit details.' }),
    ),
    recurringInstructionDetail: Schema.optionalKey(RecurringInstructionDetailRefSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 5),
    Schema.makeFilter((input) => Object.keys(input).length <= 13),
  )
  .annotate({
    description:
      'Request to deposit funds into an Interactive Brokers account via ACH, Wire, eDDA, or Open Banking.',
  })
  .annotate({ identifier: 'DepositFundsInstruction' })

export type DepositFundsInstruction = Schema.Schema.Type<typeof DepositFundsInstructionSchema>

export const PollingInstructionResultSchema = Schema.Struct({
  clientInstructionId: Schema.Number.annotate({
    description:
      'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    jsonSchemaExamples: [1012983],
  }),
  instructionType: Schema.Literals([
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
  ]).annotate({
    description: 'Type of the instruction.',
    jsonSchemaExamples: ['INTERNAL_CASH_TRANSFER'],
  }),
  instructionStatus: Schema.Literals(['PENDING', 'REJECTED', 'PROCESSED']).annotate({
    description: 'Processing state of the instruction.',
    jsonSchemaExamples: ['PENDING'],
  }),
  instructionId: Schema.Number.annotate({
    description: 'Funds and Banking identifier of the instruction.',
    jsonSchemaExamples: [45123654],
  }),
  ibReferenceId: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Interactive Brokers global identifier of the request.',
      jsonSchemaExamples: [23456745],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable note about the result.',
      jsonSchemaExamples: ['Please poll for status after 10 minutes'],
    }),
  ),
  details: Schema.optionalKey(
    Schema.Union([
      OpenBankingInstructionResultDetailsSchema,
      WithdrawalInstructionResultDetailsSchema,
    ]).annotate({
      description:
        'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
    }),
  ),
  depositDetails: Schema.optionalKey(
    DepositDetailsSchema.annotate({
      description: 'Present only for the DEPOSIT instruction type.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.Struct({
      errorCode: Schema.String.annotate({ description: 'Machine-readable error code.' }),
      errorMessage: Schema.String.annotate({ description: 'Human-readable error message.' }),
    }).annotate({ description: 'Error details returned when the instruction is rejected.' }),
  ),
  processedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp at which the instruction was processed.' }),
  ),
})
  .annotate({ description: 'Result of polling a submitted instruction.' })
  .annotate({ identifier: 'PollingInstructionResult' })

export type PollingInstructionResult = Schema.Schema.Type<typeof PollingInstructionResultSchema>

export const InstructionPollingResponseSchema = Schema.Struct({
  status: Schema.Number.annotate({
    description: 'HTTP status code for the request.',
    jsonSchemaExamples: [202],
  }),
  instructionSetId: Schema.Number.annotate({
    description: 'Identifier of the instruction set grouping the submitted instructions.',
    jsonSchemaExamples: [-1988905739],
  }),
  instructionResult: Schema.optionalKey(
    PollingInstructionResultSchema.annotate({
      description: 'Result of the submitted instruction.',
    }),
  ),
})
  .annotate({ description: 'Polling response for a submitted instruction.' })
  .annotate({ identifier: 'InstructionPollingResponse' })

export type InstructionPollingResponse = Schema.Schema.Type<typeof InstructionPollingResponseSchema>

export const DepositFundsPollingResultSchema = (() => {
  const M0 = PollingInstructionResultSchema
  const M1 = Schema.Struct({ depositDetails: Schema.optionalKey(DepositDetailsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Result of polling a deposit funds instruction.' })
  .annotate({ identifier: 'DepositFundsPollingResult' })

export type DepositFundsPollingResult = Schema.Schema.Type<typeof DepositFundsPollingResultSchema>

export const DepositFundsPollingResponseSchema = (() => {
  const M0 = InstructionPollingResponseSchema
  const M1 = Schema.Struct({
    instructionResult: Schema.optionalKey(DepositFundsPollingResultSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Polling response for a deposit funds instruction.' })
  .annotate({ identifier: 'DepositFundsPollingResponse' })

export type DepositFundsPollingResponse = Schema.Schema.Type<
  typeof DepositFundsPollingResponseSchema
>

export const TaxVoucherDTOSchema = Schema.Struct({
  requestId: Schema.optionalKey(Schema.String),
  custAcctId: Schema.optionalKey(Schema.String),
  corpactionId: Schema.optionalKey(Schema.String),
  requestState: Schema.optionalKey(Schema.String),
  fee: Schema.optionalKey(Schema.Number),
  divAmount: Schema.optionalKey(Schema.Number),
  withHeldAmount: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  countryCode: Schema.optionalKey(Schema.String),
  year: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  migratedCustAcctId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TaxVoucherDTO' })

export type TaxVoucherDTO = Schema.Schema.Type<typeof TaxVoucherDTOSchema>

export const DividendDTOSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  exDate: Schema.optionalKey(Schema.String),
  payDate: Schema.optionalKey(Schema.String),
  corpactionId: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  isin: Schema.optionalKey(Schema.String),
  securityDesc: Schema.optionalKey(Schema.String),
  symbol: Schema.optionalKey(Schema.String),
  voucher: Schema.optionalKey(TaxVoucherDTOSchema),
}).annotate({ identifier: 'DividendDTO' })

export type DividendDTO = Schema.Schema.Type<typeof DividendDTOSchema>

export const DwacInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    direction: Schema.Literal('IN').annotate({
      description: 'Direction of the transfer (IN or OUT).',
      jsonSchemaExamples: ['IN'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U46377'],
    }),
    contraBrokerAccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Account identifier at the contra broker.',
      jsonSchemaExamples: ['12345678A'],
    }),
    contraBrokerTaxId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ).annotate({
      description: 'Tax ID associated with the contra broker.',
      jsonSchemaExamples: ['123456789'],
    }),
    quantity: Schema.Number.annotate({
      description: 'Quantity of the instrument.',
      jsonSchemaExamples: [1000],
    }),
    tradingInstrument: TradingInstrumentRefSchema,
    accountTitle: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 140, {
          expected: 'a string of at most 140 characters',
        }),
      ).annotate({
        description: 'Account title of the receiving account at IBKR.',
        jsonSchemaExamples: ['Title'],
      }),
    ),
    referenceId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ).annotate({
        description: 'Client reference identifier for the instruction.',
        jsonSchemaExamples: ['refId'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 9))
  .annotate({
    description: 'Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian).',
  })
  .annotate({ identifier: 'DwacInstruction' })

export type DwacInstruction = Schema.Schema.Type<typeof DwacInstructionSchema>

export const DwacInstructionV2Schema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    direction: Schema.Literal('IN').annotate({
      description: 'Direction of the transfer (IN or OUT).',
      jsonSchemaExamples: ['IN'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U46377'],
    }),
    contraBrokerAccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Account identifier at the contra broker.',
      jsonSchemaExamples: ['12345678A'],
    }),
    contraBrokerTaxId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ).annotate({
      description: 'Tax ID associated with the contra broker.',
      jsonSchemaExamples: ['123456789'],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
    positions: Schema.Array(TradingInstrumentV2Schema).annotate({
      description: 'Positions to be transferred.',
    }),
    accountTitle: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 140, {
          expected: 'a string of at most 140 characters',
        }),
      ).annotate({
        description: 'Account title of the receiving account at IBKR.',
        jsonSchemaExamples: ['Title'],
      }),
    ),
    referenceId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ).annotate({
        description: 'Client reference identifier for the instruction.',
        jsonSchemaExamples: ['refId'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 9))
  .annotate({
    description: 'Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian, v2).',
  })
  .annotate({ identifier: 'DwacInstructionV2' })

export type DwacInstructionV2 = Schema.Schema.Type<typeof DwacInstructionV2Schema>

export const EchoResponseSchema = Schema.Struct({
  requestMethod: Schema.Literals(['GET', 'POST', 'PATCH', 'PUT']).annotate({
    jsonSchemaExamples: ['GET'],
  }),
  securityPolicy: Schema.Literals(['HTTPS', 'SIGNED_JWT', 'ENCRYPTED_JWE']).annotate({
    jsonSchemaExamples: ['HTTPS'],
  }),
  queryParameters: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
}).annotate({ identifier: 'EchoResponse' })

export type EchoResponse = Schema.Schema.Type<typeof EchoResponseSchema>

export const EddaInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    bankInstructionName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'Name identifying the saved bank instruction / destination.',
      jsonSchemaExamples: ['Instruction Name'],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['CNH'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U2323232'],
    }),
    bankBranchCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({ description: 'Bank branch code.', jsonSchemaExamples: ['003'] }),
    bankAccountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'Bank account number.', jsonSchemaExamples: ['132456'] }),
    bankClearingCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description:
        'Bank clearing code; can be found in the participating bank list returned by the GET API.',
      jsonSchemaExamples: ['003'],
    }),
    debtorIdentificationDocumentType: Schema.Literals([
      'hkId',
      'passport',
      'chinaId',
      'hkMacaoEntryPermit',
    ]).annotate({
      description: "Type of the debtor's identification document.",
      jsonSchemaExamples: ['hkId'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 8),
    Schema.makeFilter((input) => Object.keys(input).length <= 8),
  )
  .annotate({
    description:
      'Request to set up an electronic Direct Debit Authorization (eDDA) bank instruction.',
  })
  .annotate({ identifier: 'EddaInstruction' })

export type EddaInstruction = Schema.Schema.Type<typeof EddaInstructionSchema>

export const EnumerationResponseSchema = Schema.Struct({
  enumerationsType: Schema.optionalKey(Schema.String),
  formNumber: Schema.optionalKey(Schema.String),
  jsonData: Schema.optionalKey(ArrayNodeSchema),
}).annotate({ identifier: 'EnumerationResponse' })

export type EnumerationResponse = Schema.Schema.Type<typeof EnumerationResponseSchema>

export const EnumerationTypeSchema = Schema.Literals([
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
  .annotate({
    description:
      '<ul><li>exchange-bundles - query most up to date list of exchange-bundles for tradingPermissions</li><li>business-and-occupation - list of occupation and employerBusiness for employmentDetails</li><li>employee-track - query most up to date companyId for account. For affiliation details, if company has an existing IBKR Employee Track account</li><li>fin-info-ranges - query most up to date range IDs by currency for annualNetIncome, netWorth, liquidNetWorth</li><li>acats - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>aton - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>market-data - query most up to date values for brokerId and brokerName. Used if funding via ATON Canada extPositionsTransfers</li><li>edd-avt - query questions associated with EDD (Enhanced Due Diligence) or AVT (Additional Verification) tasks assigned to an account</li><li>prohibited-country - view list of prohibited countries. Applicants that reside in prohibited country are restricted from opening an account with IBKR. Error will be thrown IF legalResidenceCountry, OR country (included within Residence, mailingAddress and employerAddress, taxResidency node) is a prohibited country</li><li>employee-plans - view EPA that are linked to master account (applicable IF offering SEP IRA accounts)</li><li>questionnaires - obtain list of questionnaires</li><li>security-questions - obtain list of questions supported for IBKR security questions</li><li>quiz-questions - obtain list of questions associated with IBKR knowledge assessment</li><li>wire-instructions - obtain list of wire instructions</li><li>product-country-bundles - obtain list of product country bundles</li><li>countries - obtain list of countries</li><li>states - obtain list of states</li><li>identification - obtain catalog of required ID documents by country (including MiFIR rules). Pass type=mifir and one or more citizenship params to instead obtain the MiFIR-required ID document(s) for the given citizenship(s)</li></ul>',
  })
  .annotate({ identifier: 'EnumerationType' })

export type EnumerationType = Schema.Schema.Type<typeof EnumerationTypeSchema>

export const ExternalPositionTransferSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    type: Schema.Literal('FULL').annotate({
      description: 'Transfer type (FULL).',
      jsonSchemaExamples: ['FULL'],
    }),
    subType: Schema.Literals(['ACATS', 'ATON']).annotate({
      description: 'Asset transfer protocol (ACATS or ATON).',
      jsonSchemaExamples: ['ACATS'],
    }),
    brokerId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'Identifier of the external broker.', jsonSchemaExamples: ['0226'] }),
    brokerName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Name of the external broker; must exactly match a value from the GET participating brokers API.',
      jsonSchemaExamples: ['Wall Street Financial Group'],
    }),
    accountAtBroker: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description: "Client's account number at the external broker.",
      jsonSchemaExamples: ['SOL12345'],
    }),
    sourceIRAType: Schema.optionalKey(
      Schema.Literals(['RO', 'RI', 'RT', 'SP', 'ED', 'TH', 'RH', 'SH']).annotate({
        description: 'Source IRA type code.',
        jsonSchemaExamples: ['RO'],
      }),
    ),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U2323232'],
    }),
    signature: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        'Client signature authorizing the instruction. Expected to input the account title at IBKR.',
      jsonSchemaExamples: ['John Doe'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 9))
  .annotate({
    description: 'Request to transfer positions from an external broker via ACATS or ATON.',
  })
  .annotate({ identifier: 'ExternalPositionTransfer' })

export type ExternalPositionTransfer = Schema.Schema.Type<typeof ExternalPositionTransferSchema>

export const ExternalPositionTransferV2Schema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({ jsonSchemaExamples: [1012983] }),
    type: Schema.Literals(['FULL', 'PARTIAL']).annotate({ jsonSchemaExamples: ['PARTIAL'] }),
    subType: Schema.Literals(['ACATS', 'ATON']).annotate({ jsonSchemaExamples: ['ACATS'] }),
    brokerId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['0226'] }),
    brokerName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Wall Street Financial Group'] }),
    accountAtBroker: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['SOL12345'] }),
    sourceIRAType: Schema.optionalKey(
      Schema.Literals(['RO', 'RI', 'RT', 'SP', 'ED', 'TH', 'RH', 'SH']).annotate({
        jsonSchemaExamples: ['RO'],
      }),
    ),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['U2323232'] }),
    signature: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['sample signature'] }),
    positions: Schema.Array(AcatsPositionV2Schema).check(Schema.isMinLength(1)),
    cash: Schema.optionalKey(Schema.Array(CashAmountV2Schema).check(Schema.isMinLength(1))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 11))
  .annotate({ identifier: 'ExternalPositionTransferV2' })

export type ExternalPositionTransferV2 = Schema.Schema.Type<typeof ExternalPositionTransferV2Schema>

export const FileDataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FileData' })

export type FileData = Schema.Schema.Type<typeof FileDataSchema>

export const FileDetailsResponseSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  requestFileName: Schema.optionalKey(Schema.String),
  responseFileName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FileDetailsResponse' })

export type FileDetailsResponse = Schema.Schema.Type<typeof FileDetailsResponseSchema>

export const FopInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    direction: Schema.Literals(['IN', 'OUT']).annotate({
      description: 'Direction of the transfer (IN or OUT).',
      jsonSchemaExamples: ['IN'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U46377'],
    }),
    contraBrokerAccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Account identifier at the contra broker.',
      jsonSchemaExamples: ['12345678A'],
    }),
    contraBrokerDtcCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'DTC participant code of the contra broker.',
      jsonSchemaExamples: ['534'],
    }),
    quantity: Schema.Number.annotate({
      description: 'Quantity of the instrument.',
      jsonSchemaExamples: [1000],
    }),
    tradingInstrument: TradingInstrumentRefSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 7))
  .annotate({ description: 'Request to transfer a position free of payment (FOP).' })
  .annotate({ identifier: 'FopInstruction' })

export type FopInstruction = Schema.Schema.Type<typeof FopInstructionSchema>

export const FopInstructionV2Schema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    direction: Schema.Literals(['IN', 'OUT']).annotate({
      description: 'Direction of the transfer (IN or OUT).',
      jsonSchemaExamples: ['IN'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U46377'],
    }),
    contraBrokerAccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Account identifier at the contra broker.',
      jsonSchemaExamples: ['12345678A'],
    }),
    contraBrokerDtcCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'DTC participant code of the contra broker.',
      jsonSchemaExamples: ['534'],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
    positions: Schema.Array(TradingInstrumentV2Schema).annotate({
      description: 'Positions to be transferred.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 7))
  .annotate({ description: 'Request to transfer a position free of payment (FOP, v2).' })
  .annotate({ identifier: 'FopInstructionV2' })

export type FopInstructionV2 = Schema.Schema.Type<typeof FopInstructionV2Schema>

export const ForbiddenInstructionResponseSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'URI reference identifying the problem type.',
    jsonSchemaExamples: ['/invalid-argument'],
  }),
  title: Schema.String.annotate({
    description: 'Short, human-readable summary of the problem.',
    jsonSchemaExamples: ['Bad Request'],
  }),
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'HTTP status code.', jsonSchemaExamples: [400] }),
  detail: Schema.String.annotate({
    description: 'Human-readable explanation of the problem.',
    jsonSchemaExamples: ["Input is not a JSON Object or doesn't contain all expected fields"],
  }),
  instructionSetId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      jsonSchemaExamples: [8389943],
    }),
  instructionResult: InstructionErrorResultSchema.annotate({
    description: 'Result of the submitted instruction.',
  }),
})
  .annotate({ description: 'Error response returned when the instruction is not permitted.' })
  .annotate({ identifier: 'ForbiddenInstructionResponse' })

export type ForbiddenInstructionResponse = Schema.Schema.Type<
  typeof ForbiddenInstructionResponseSchema
>

export const FormPayloadSchema = Schema.Struct({
  mimeType: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FormPayload' })

export type FormPayload = Schema.Schema.Type<typeof FormPayloadSchema>

export const QuestionnaireResponseSchema = Schema.Struct({
  questionId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  question: Schema.optionalKey(Schema.String),
  isMandatoryToAnswer: Schema.optionalKey(Schema.Boolean),
  questionType: Schema.optionalKey(Schema.String),
  answers: Schema.optionalKey(Schema.Array(AnswerResponseSchema)),
}).annotate({ identifier: 'QuestionnaireResponse' })

export type QuestionnaireResponse = Schema.Schema.Type<typeof QuestionnaireResponseSchema>

export const FormDetailsSchema = Schema.Struct({
  formNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sha1Checksum: Schema.optionalKey(Schema.String),
  dateModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fileName: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  formName: Schema.optionalKey(Schema.String),
  payload: Schema.optionalKey(FormPayloadSchema),
  apiSupportedTask: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
  action: Schema.optionalKey(Schema.String),
  acceptableDocs: Schema.optionalKey(Schema.Array(Schema.String)),
  questionnaire: Schema.optionalKey(Schema.Array(QuestionnaireResponseSchema)),
  error: Schema.optionalKey(ErrorResponseSchema),
  hasError: Schema.optionalKey(Schema.Boolean),
  errorDescription: Schema.optionalKey(Schema.String),
  fileLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'FormDetails' })

export type FormDetails = Schema.Schema.Type<typeof FormDetailsSchema>

export const FormFileResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorResponseSchema),
  hasError: Schema.optionalKey(Schema.Boolean),
  errorDescription: Schema.optionalKey(Schema.String),
  fileData: Schema.optionalKey(FileDataSchema),
  formDetails: Schema.optionalKey(Schema.Array(FormDetailsSchema)),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'FormFileResponse' })

export type FormFileResponse = Schema.Schema.Type<typeof FormFileResponseSchema>

export const GetAvailableStmtDatesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AvailableStatementDatesDataSchema),
}).annotate({ identifier: 'GetAvailableStmtDatesResponse' })

export type GetAvailableStmtDatesResponse = Schema.Schema.Type<
  typeof GetAvailableStmtDatesResponseSchema
>

export const GetAvailableTaxFormsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AvailableTaxFormsDataSchema),
}).annotate({ identifier: 'GetAvailableTaxFormsResponse' })

export type GetAvailableTaxFormsResponse = Schema.Schema.Type<
  typeof GetAvailableTaxFormsResponseSchema
>

export const GetAvailableTradeConfirmationDatesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      dataType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['String'] })),
      value: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'available trade confirmation dates' }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetAvailableTradeConfirmationDatesResponse' })

export type GetAvailableTradeConfirmationDatesResponse = Schema.Schema.Type<
  typeof GetAvailableTradeConfirmationDatesResponseSchema
>

export const GetBrokerListResponseSchema = Schema.Struct({
  instructionType: Schema.String.annotate({
    description: 'Type of the instruction.',
    jsonSchemaExamples: ['COMPLEX_ASSET_TRANSFER'],
  }),
  brokers: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of supported broker names.' }),
})
  .annotate({ description: 'List of brokers supported for asset transfers.' })
  .annotate({ identifier: 'GetBrokerListResponse' })

export type GetBrokerListResponse = Schema.Schema.Type<typeof GetBrokerListResponseSchema>

export const GetParticipatingListResponseSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'Scheme/instruction type the participating bank list applies to.',
    jsonSchemaExamples: ['eDDA'],
  }),
  participatingBanks: Schema.Array(
    Schema.Struct({
      institutionName: Schema.String.annotate({
        description: 'Name of the institution.',
        jsonSchemaExamples: ['WELAB BANK LIMITED'],
      }),
      clearingCode: Schema.String.annotate({
        description: 'Clearing code of the institution.',
        jsonSchemaExamples: ['390'],
      }),
      BIC: Schema.String.annotate({
        description: 'BIC/SWIFT code of the institution.',
        jsonSchemaExamples: ['WEDIHKHHXXX'],
      }),
    }),
  ).annotate({ description: 'List of participating banks.' }),
})
  .annotate({ description: 'List of banks participating in a scheme (e.g. eDDA).' })
  .annotate({ identifier: 'GetParticipatingListResponse' })

export type GetParticipatingListResponse = Schema.Schema.Type<
  typeof GetParticipatingListResponseSchema
>

export const GetStatementsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      dataType: Schema.optionalKey(
        Schema.String.annotate({ description: 'the data type of the value after decoding' }),
      ),
      encoding: Schema.optionalKey(
        Schema.String.annotate({ description: 'encoding used for the value' }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
        }),
      ),
      mimeType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'mimeType of document after decoding and serializing the value',
        }),
      ),
      gzip: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'content encoding flag. Represents whether the response is compressed',
        }),
      ),
      accept: Schema.optionalKey(
        Schema.String.annotate({ description: 'specify response media types that are acceptable' }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetStatementsResponse' })

export type GetStatementsResponse = Schema.Schema.Type<typeof GetStatementsResponseSchema>

export const InsufficientScopeResponseSchema = Schema.Struct({
  type: Schema.String.annotate({ jsonSchemaExamples: ['/simple'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Forbidden'] }),
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [403] }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['The access token fails to have sufficient scope'],
    }),
  ),
}).annotate({ identifier: 'InsufficientScopeResponse' })

export type InsufficientScopeResponse = Schema.Schema.Type<typeof InsufficientScopeResponseSchema>

export const InternalCashTransferInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    sourceAccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description: 'Interactive Brokers account the funds are transferred from.',
      jsonSchemaExamples: ['U46377'],
    }),
    targetAccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description: 'Interactive Brokers account the funds are transferred to.',
      jsonSchemaExamples: ['U15667'],
    }),
    amount: Schema.Number.check(Schema.isMultipleOf(0.01)).annotate({
      description: 'Monetary amount for the transaction.',
      jsonSchemaExamples: [123],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['GBP'],
    }),
    clientNote: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'Optional free-text note attached to the transfer.',
        jsonSchemaExamples: ['Note'],
      }),
    ),
    dateTimeToOccur: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 5),
    Schema.makeFilter((input) => Object.keys(input).length <= 7),
  )
  .annotate({ description: 'Request to transfer cash between two Interactive Brokers accounts.' })
  .annotate({ identifier: 'InternalCashTransferInstruction' })

export type InternalCashTransferInstruction = Schema.Schema.Type<
  typeof InternalCashTransferInstructionSchema
>

export const InternalPositionTransferInstructionSchema = Schema.Struct({
  clientInstructionId: Schema.Number.annotate({
    description:
      'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    jsonSchemaExamples: [1012983],
  }),
  sourceAccountId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Interactive Brokers account the asset is transferred from.',
    jsonSchemaExamples: ['U46377'],
  }),
  targetAccountId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Interactive Brokers account the asset is transferred to.',
    jsonSchemaExamples: ['U463756'],
  }),
  transferQuantity: Schema.Number.annotate({
    description: 'Quantity of the instrument to transfer.',
    jsonSchemaExamples: [100],
  }),
  tradingInstrument: TradingInstrumentRefSchema,
  transferPrice: Schema.optionalKey(
    Schema.Number.check(Schema.isMultipleOf(1e-9)).annotate({
      description: 'If transferPrice is provided then tradeDate and settleDate are also required',
      jsonSchemaExamples: [123],
    }),
  ),
  tradeDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If tradeDate is provided then settleDate is also required',
      jsonSchemaExamples: ['2025-02-17'],
    }),
  ),
  settleDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If settleDate is provided then tradeDate is also required',
      jsonSchemaExamples: ['2025-02-25'],
    }),
  ),
})
  .annotate({
    description: 'Request to transfer a position between two Interactive Brokers accounts.',
  })
  .annotate({ identifier: 'InternalPositionTransferInstruction' })

export type InternalPositionTransferInstruction = Schema.Schema.Type<
  typeof InternalPositionTransferInstructionSchema
>

export const InternalServerErrorResponseSchema = Schema.Struct({
  type: Schema.String.annotate({ jsonSchemaExamples: ['/simple'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Internal Server Error'] }),
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [500] }),
}).annotate({ identifier: 'InternalServerErrorResponse' })

export type InternalServerErrorResponse = Schema.Schema.Type<
  typeof InternalServerErrorResponseSchema
>

export const InvalidAccessTokenResponseSchema = Schema.Struct({
  type: Schema.String.annotate({ jsonSchemaExamples: ['/simple'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [401] }),
  detail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['The access token request is invalid'] }),
  ),
}).annotate({ identifier: 'InvalidAccessTokenResponse' })

export type InvalidAccessTokenResponse = Schema.Schema.Type<typeof InvalidAccessTokenResponseSchema>

export const InvalidArgumentSchema = Schema.Struct({
  field: Schema.String.annotate({ jsonSchemaExamples: ['accountId'] }),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Missing required parameter'] }),
  ),
}).annotate({ identifier: 'InvalidArgument' })

export type InvalidArgument = Schema.Schema.Type<typeof InvalidArgumentSchema>

export const IsaTransferInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U1234567'],
    }),
    providerName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'Name of the current ISA provider; must exactly match a provider name returned by the GET ISA providers API.',
      jsonSchemaExamples: ['Hargreaves Lansdown'],
    }),
    accountAtProvider: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: "Client's account reference at the ISA provider.",
      jsonSchemaExamples: ['HL-ACC-9999'],
    }),
    totalAmountTransferredInGBP: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      jsonSchemaExamples: [5000],
    }),
    authorizationType: Schema.Union([
      Schema.Unknown.annotate({
        description: 'Authorize IB to sell all your investments and transfers as cash',
      }),
      Schema.Unknown.annotate({
        description:
          'Authorize IB to transfer eligible investments, sell ineligible investments and transfers as cash',
      }),
      Schema.Unknown.annotate({
        description:
          'Expect IB to further consult with you on ineligible investments. Note that this might add significant delays to the transfer',
      }),
      Schema.Unknown.annotate({ description: 'Current ISA contains cash only' }),
    ]).annotate({
      description: 'How the ISA transfer should be authorized/handled.',
      jsonSchemaExamples: ['SELL_INV_AND_TRANSFER_AS_CASH'],
    }),
    signature: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'Client signature authorizing the instruction.',
      jsonSchemaExamples: ['John Doe'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 7),
    Schema.makeFilter((input) => Object.keys(input).length <= 7),
  )
  .annotate({
    description: 'Request to transfer a UK ISA to Interactive Brokers from another ISA provider.',
  })
  .annotate({ identifier: 'IsaTransferInstruction' })

export type IsaTransferInstruction = Schema.Schema.Type<typeof IsaTransferInstructionSchema>

export const ListEntryParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Instrument identifier. Format depends on entry type.',
        jsonSchemaExamples: ['ISIN:US0000000000'],
      }),
    ),
    symboldesc: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Human-readable instrument description.',
        jsonSchemaExamples: [
          'Bond, Example Corp - Ultimate Issuer: Example Corp, ISIN: US0000000000',
        ],
      }),
    ),
    val: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Internal entity identifier.',
        jsonSchemaExamples: ['e0000001'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['symbol', 'symboldesc', 'val'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.String))(value),
      ),
    ),
  )
  .annotate({
    description:
      'Instrument identifier parameters. Keys depend on entry type: ISSUER/CONID entries use `symbol`, `symboldesc`, `val`; INDUSTRY entries use `indgroup`; other types may use different keys.',
  })
  .annotate({ identifier: 'ListEntryParams' })

export type ListEntryParams = Schema.Schema.Type<typeof ListEntryParamsSchema>

export const ListEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Entry ID.', jsonSchemaExamples: [300001] }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Example values: ISSUER, CONID, SYMBOL, INDUSTRY.',
      jsonSchemaExamples: ['ISSUER'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Creation timestamp in epoch milliseconds.',
        jsonSchemaExamples: [-807049216],
      }),
  ),
  params: Schema.optionalKey(ListEntryParamsSchema),
})
  .annotate({ description: 'A single instrument entry in a list.' })
  .annotate({ identifier: 'ListEntry' })

export type ListEntry = Schema.Schema.Type<typeof ListEntrySchema>

export const ListDetailsResponseSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Always `ok` on success.',
    jsonSchemaExamples: ['ok'],
  }),
  listId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(2147483647n),
    )
    .annotate({ description: 'Range 1–2147483647.', jsonSchemaExamples: [2001] }),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Example values: SYMBOL, CONID, EXCHANGE, SECTOR, ISSUERORCONID.',
      jsonSchemaExamples: ['ISSUERORCONID'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'List name.', jsonSchemaExamples: ['My Issuer List'] }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'List description.' }),
  ),
  entries: Schema.Array(ListEntrySchema).annotate({
    description: 'Instrument entries. Empty array when none.',
  }),
})
  .annotate({ description: 'Response body for GET /external/listdetails.' })
  .annotate({ identifier: 'ListDetailsResponse' })

export type ListDetailsResponse = Schema.Schema.Type<typeof ListDetailsResponseSchema>

export const LoginMessageSchema = Schema.Struct({
  recordDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  username: Schema.optionalKey(Schema.String),
  messageType: Schema.optionalKey(Schema.String),
  contentId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  tasks: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
}).annotate({ identifier: 'LoginMessage' })

export type LoginMessage = Schema.Schema.Type<typeof LoginMessageSchema>

export const LoginMessageRequestSchema = Schema.Struct({
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
  ),
  limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
  ),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LoginMessageRequest' })

export type LoginMessageRequest = Schema.Schema.Type<typeof LoginMessageRequestSchema>

export const LoginMessageResponseSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  clearingStatus: Schema.optionalKey(Schema.String),
  clearingStatusDescription: Schema.optionalKey(Schema.String),
  loginMessages: Schema.optionalKey(Schema.Array(LoginMessageSchema)),
  loginMessagePresent: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'LoginMessageResponse' })

export type LoginMessageResponse = Schema.Schema.Type<typeof LoginMessageResponseSchema>

export const MasterListEntrySchema = Schema.Struct({
  listId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'List ID.', jsonSchemaExamples: [2001] }),
  ),
  byOperator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
    }),
  ),
})
  .annotate({ description: 'A single list ID with its creator-type flag.' })
  .annotate({ identifier: 'MasterListEntry' })

export type MasterListEntry = Schema.Schema.Type<typeof MasterListEntrySchema>

export const MasterListIdsResponseSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Always `ok` on success.',
    jsonSchemaExamples: ['ok'],
  }),
  masterUserName: Schema.String.annotate({
    description: 'Echoed from the request.',
    jsonSchemaExamples: ['user1'],
  }),
  lists: Schema.Array(MasterListEntrySchema).annotate({
    description:
      "Lists created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
  }),
})
  .annotate({ description: 'Response body for GET /external/listids' })
  .annotate({ identifier: 'MasterListIdsResponse' })

export type MasterListIdsResponse = Schema.Schema.Type<typeof MasterListIdsResponseSchema>

export const MasterRestrictionEntrySchema = Schema.Struct({
  restrictionId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Restriction ID.', jsonSchemaExamples: [1001] }),
  ),
  byOperator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
    }),
  ),
})
  .annotate({ description: 'A single restriction ID with its creator-type flag.' })
  .annotate({ identifier: 'MasterRestrictionEntry' })

export type MasterRestrictionEntry = Schema.Schema.Type<typeof MasterRestrictionEntrySchema>

export const MasterRestrictionsResponseSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Always `ok` on success.',
    jsonSchemaExamples: ['ok'],
  }),
  masterUserName: Schema.String.annotate({
    description: 'Echoed from the request.',
    jsonSchemaExamples: ['user1'],
  }),
  restrictions: Schema.Array(MasterRestrictionEntrySchema).annotate({
    description:
      "Restrictions created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
  }),
})
  .annotate({ description: 'Response body for GET /external/restrids' })
  .annotate({ identifier: 'MasterRestrictionsResponse' })

export type MasterRestrictionsResponse = Schema.Schema.Type<typeof MasterRestrictionsResponseSchema>

export const MissingRequiredParameterResponseSchema = Schema.Struct({
  type: Schema.String.annotate({ jsonSchemaExamples: ['/invalid-argument'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [400] }),
  invalidArguments: Schema.optionalKey(Schema.Array(InvalidArgumentSchema)),
}).annotate({ identifier: 'MissingRequiredParameterResponse' })

export type MissingRequiredParameterResponse = Schema.Schema.Type<
  typeof MissingRequiredParameterResponseSchema
>

export const NoSuchInstructionResponseSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'URI reference identifying the problem type.',
    jsonSchemaExamples: ['/simple'],
  }),
  title: Schema.String.annotate({
    description: 'Short, human-readable summary of the problem.',
    jsonSchemaExamples: ['Not found'],
  }),
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'HTTP status code (404).', jsonSchemaExamples: [404] }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable explanation of the problem.',
      jsonSchemaExamples: ['No such instruction found'],
    }),
  ),
})
  .annotate({
    description:
      'Error response returned when the referenced instruction does not exist (HTTP 404).',
  })
  .annotate({ identifier: 'NoSuchInstructionResponse' })

export type NoSuchInstructionResponse = Schema.Schema.Type<typeof NoSuchInstructionResponseSchema>

export const NoSuchInstructionSetResponseSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'URI reference identifying the problem type.',
    jsonSchemaExamples: ['/simple'],
  }),
  title: Schema.String.annotate({
    description: 'Short, human-readable summary of the problem.',
    jsonSchemaExamples: ['Not found'],
  }),
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'HTTP status code (404).', jsonSchemaExamples: [404] }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable explanation of the problem.',
      jsonSchemaExamples: ['No such instruction set found'],
    }),
  ),
  instructionSetId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      jsonSchemaExamples: [8389943],
    }),
})
  .annotate({
    description:
      'Error response returned when the referenced instruction set does not exist (HTTP 404).',
  })
  .annotate({ identifier: 'NoSuchInstructionSetResponse' })

export type NoSuchInstructionSetResponse = Schema.Schema.Type<
  typeof NoSuchInstructionSetResponseSchema
>

export const OpenBankingInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U223454'],
    }),
    serviceProvider: Schema.Literal('PLAID').annotate({
      description: 'Open banking service provider.',
      jsonSchemaExamples: ['PLAID'],
    }),
    plaidOptions: Schema.optionalKey(
      Schema.Struct({
        completionRedirectUri: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
          ).annotate({
            description:
              "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
            jsonSchemaExamples: ['wonderwallet://hosted-link-complete'],
          }),
        ),
        linkDisplayName: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Client Name displayed on Plaid Link UI',
            jsonSchemaExamples: ['WonderWallet'],
          }),
        ),
        isMobileApp: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the Plaid Link session runs inside a mobile app.',
          }),
        ),
      }).annotate({ description: 'Plaid-specific options.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 4),
    Schema.makeFilter((input) => Object.keys(input).length <= 5),
  )
  .annotate({ description: 'Request to link a bank account via an open banking provider.' })
  .annotate({ identifier: 'OpenBankingInstruction' })

export type OpenBankingInstruction = Schema.Schema.Type<typeof OpenBankingInstructionSchema>

export const PendingTaskSchema = Schema.Struct({
  taskNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  formNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  formName: Schema.optionalKey(Schema.String),
  action: Schema.optionalKey(Schema.String),
  externalId: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  documentRejectReason: Schema.optionalKey(Schema.Array(Schema.String)),
  url: Schema.optionalKey(Schema.String),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  au10tixCreatedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  au10tixExpiryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  entityId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  onlineTask: Schema.optionalKey(Schema.Boolean),
  requiredForApproval: Schema.optionalKey(Schema.Boolean),
  requiredForTrading: Schema.optionalKey(Schema.Boolean),
  questionIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
}).annotate({ identifier: 'PendingTask' })

export type PendingTask = Schema.Schema.Type<typeof PendingTaskSchema>

export const PendingTasksResponseSchema = Schema.Struct({
  empty: Schema.optionalKey(Schema.Boolean),
  error: Schema.optionalKey(ErrorResponseSchema),
  hasError: Schema.optionalKey(Schema.Boolean),
  errorDescription: Schema.optionalKey(Schema.String),
  accountId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  pendingTasks: Schema.optionalKey(Schema.Array(PendingTaskSchema)),
  pendingTaskPresent: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'PendingTasksResponse' })

export type PendingTasksResponse = Schema.Schema.Type<typeof PendingTasksResponseSchema>

export const PredefinedDestinationInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    bankInstructionName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'Name identifying the saved bank instruction / destination.',
      jsonSchemaExamples: ['Instruction'],
    }),
    bankInstructionMethod: Schema.Literals(['LVP', 'SEPA', 'WIRE', 'ACH', 'CPA']).annotate({
      description: 'Funding method / payment rail for the bank instruction.',
      jsonSchemaExamples: ['ACH'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U2323232'],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
    financialInstitution: Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description: 'Name of the financial institution.',
          jsonSchemaExamples: ['SBI BANK'],
        }),
        branchCode: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'Branch code of the financial institution.' }),
        ),
        branchCodeType: Schema.optionalKey(
          Schema.Literals(['BSB_AUD', 'BANK_CODE_CAD', 'NONE']).annotate({
            description: 'Type of the branch code.',
            jsonSchemaExamples: ['BSB_AUD'],
          }),
        ),
        identifier: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 24, {
            expected: 'a string of at most 24 characters',
          }),
        ).annotate({
          description: 'Identifier of the financial institution (e.g. SWIFT/BIC or IFSC value).',
          jsonSchemaExamples: ['SBIN001000'],
        }),
        identifierType: Schema.Literals(['BIC', 'IFSC']).annotate({
          description: 'Type of the institution identifier (BIC or IFSC).',
          jsonSchemaExamples: ['BIC'],
        }),
        clientAccountId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ).annotate({
          description: "Client's account identifier at the financial institution.",
          jsonSchemaExamples: ['132456789'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) => Object.keys(input).length >= 4),
        Schema.makeFilter((input) => Object.keys(input).length <= 6),
      )
      .annotate({ description: 'Destination financial institution details.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 6))
  .annotate({
    description: 'Request to create a predefined withdrawal destination bank instruction.',
  })
  .annotate({ identifier: 'PredefinedDestinationInstruction' })

export type PredefinedDestinationInstruction = Schema.Schema.Type<
  typeof PredefinedDestinationInstructionSchema
>

export const ProblemDetailResponseSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  title: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  detail: Schema.optionalKey(Schema.String),
  instance: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
}).annotate({ identifier: 'ProblemDetailResponse' })

export type ProblemDetailResponse = Schema.Schema.Type<typeof ProblemDetailResponseSchema>

export const ProcessDocumentsPayloadSchema = Schema.Struct({
  processDocuments: Schema.optionalKey(ProcessDocumentsSchema),
}).annotate({ identifier: 'ProcessDocumentsPayload' })

export type ProcessDocumentsPayload = Schema.Schema.Type<typeof ProcessDocumentsPayloadSchema>

export const QueryBankInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U399192'],
    }),
    bankInstructionMethod: Schema.Literals([
      'ACH',
      'WIRE',
      'USACH',
      'CAACH',
      'SEPA',
      'eDDA',
      'eGIRO',
      'OPEN_BANKING',
    ]).annotate({
      description: 'Funding method / payment rail for the bank instruction.',
      jsonSchemaExamples: ['WIRE'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 3))
  .annotate({ description: 'Request to query saved bank instructions for an account.' })
  .annotate({ identifier: 'QueryBankInstruction' })

export type QueryBankInstruction = Schema.Schema.Type<typeof QueryBankInstructionSchema>

export const QueryBankInstructionResultSchema = InstructionResultSchema.annotate({
  description: 'Saved bank instructions for an account.',
}).annotate({ identifier: 'QueryBankInstructionResult' })

export type QueryBankInstructionResult = Schema.Schema.Type<typeof QueryBankInstructionResultSchema>

export const QueryBankInstructionResponseSchema = (() => {
  const M0 = InstructionPollingResponseSchema
  const M1 = Schema.Struct({
    instructionResult: Schema.optionalKey(QueryBankInstructionResultSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Response containing saved bank instructions for an account.' })
  .annotate({ identifier: 'QueryBankInstructionResponse' })

export type QueryBankInstructionResponse = Schema.Schema.Type<
  typeof QueryBankInstructionResponseSchema
>

export const QueryIRAContributionsSchema = Schema.Struct({
  clientInstructionId: Schema.Number.annotate({
    description:
      'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    jsonSchemaExamples: [1012983],
  }),
  accountId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    jsonSchemaExamples: ['U399192'],
  }),
  year: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 4, { expected: 'a string of 4 characters' }),
  ).annotate({ description: 'Contribution tax year.', jsonSchemaExamples: ['2003'] }),
})
  .annotate({ description: 'Request to query IRA contribution limits and usage for an account.' })
  .annotate({ identifier: 'QueryIRAContributions' })

export type QueryIRAContributions = Schema.Schema.Type<typeof QueryIRAContributionsSchema>

export const QueryIRAContributionsResultSchema = (() => {
  const M0 = PollingInstructionResultSchema
  const M1 = Schema.Struct({
    accountId: Schema.String.annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    year: Schema.String.annotate({ description: 'Contribution tax year.' }),
    iraType: Schema.String.annotate({ description: 'Type of IRA.' }),
    contributions: Schema.Array(
      Schema.Struct({
        maximumContributionLimit: Schema.Number.annotate({
          description: 'Maximum contribution allowed for the year.',
        }),
        yearToDateContribution: Schema.Number.annotate({
          description: 'Amount contributed year-to-date.',
        }),
        allowedContributionLimit: Schema.Number.annotate({
          description: 'Remaining allowed contribution.',
        }),
      }),
    ).annotate({ description: 'List of contribution limit records.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'IRA contribution limits and usage for an account.' })
  .annotate({ identifier: 'QueryIRAContributionsResult' })

export type QueryIRAContributionsResult = Schema.Schema.Type<
  typeof QueryIRAContributionsResultSchema
>

export const QueryIRAContributionsResponseSchema = (() => {
  const M0 = InstructionPollingResponseSchema
  const M1 = Schema.Struct({
    instructionResult: Schema.optionalKey(QueryIRAContributionsResultSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Response containing IRA contribution information for an account.' })
  .annotate({ identifier: 'QueryIRAContributionsResponse' })

export type QueryIRAContributionsResponse = Schema.Schema.Type<
  typeof QueryIRAContributionsResponseSchema
>

export const QueryRecentInstructionResultSchema = (() => {
  const M0 = PollingInstructionResultSchema
  const M1 = Schema.Struct({
    instructionHistory: Schema.Struct({
      historyMaxDepthNumberOfDays: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Maximum look-back window, in days.' }),
      historyMaxDepthNumberOfInstruction: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Maximum number of instructions returned.' }),
      result: Schema.Struct({
        clientInstructionId: Schema.Number.annotate({
          description:
            'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
        }),
        ibInstructionId: Schema.Number.annotate({
          description: 'Funds and Banking identifier of the instruction.',
        }),
        instructionType: Schema.String.annotate({ description: 'Type of the instruction.' }),
        requestDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Date-time when the instruction was requested.' }),
        status: Schema.String.annotate({ description: 'Processing status.' }),
        instructionSetId: Schema.Number.annotate({
          description: 'Identifier of the instruction set grouping the submitted instructions.',
        }),
      }).annotate({ description: 'List of matching records.' }),
    }).annotate({ description: 'Recent instruction history.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Recent instructions for an account.' })
  .annotate({ identifier: 'QueryRecentInstructionResult' })

export type QueryRecentInstructionResult = Schema.Schema.Type<
  typeof QueryRecentInstructionResultSchema
>

export const QueryRecentInstructionResponseSchema = (() => {
  const M0 = InstructionPollingResponseSchema
  const M1 = Schema.Struct({
    instructionResult: Schema.optionalKey(QueryRecentInstructionResultSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Response containing recent instructions for an account.' })
  .annotate({ identifier: 'QueryRecentInstructionResponse' })

export type QueryRecentInstructionResponse = Schema.Schema.Type<
  typeof QueryRecentInstructionResponseSchema
>

export const QueryRecentInstructionsSchema = Schema.Struct({
  clientInstructionId: Schema.Number.annotate({
    description:
      'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    jsonSchemaExamples: [1012983],
  }),
  accountId: Schema.String.annotate({
    description:
      'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    jsonSchemaExamples: ['U399192'],
  }),
  transactionHistory: Schema.Struct({
    daysToGoBack: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Number of days to look back for matching instructions.',
      jsonSchemaExamples: [5],
    }),
    transactionType: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description: 'Type of the transaction.',
        jsonSchemaExamples: ['INTERNAL_CASH_TRANSFER'],
      }),
    ),
  }).annotate({ description: 'Filter/summary of the transaction history.' }),
})
  .annotate({ description: 'Request to query recent instructions for an account.' })
  .annotate({ identifier: 'QueryRecentInstructions' })

export type QueryRecentInstructions = Schema.Schema.Type<typeof QueryRecentInstructionsSchema>

export const QueryRecentRecurringEventResultSchema = InstructionResultSchema.annotate({
  description: 'Recent occurrences of a recurring instruction.',
}).annotate({ identifier: 'QueryRecentRecurringEventResult' })

export type QueryRecentRecurringEventResult = Schema.Schema.Type<
  typeof QueryRecentRecurringEventResultSchema
>

export const QueryRecentRecurringEventResponseSchema = (() => {
  const M0 = InstructionPollingResponseSchema
  const M1 = Schema.Struct({
    instructionResult: Schema.optionalKey(QueryRecentRecurringEventResultSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Response containing recent occurrences of a recurring instruction.' })
  .annotate({ identifier: 'QueryRecentRecurringEventResponse' })

export type QueryRecentRecurringEventResponse = Schema.Schema.Type<
  typeof QueryRecentRecurringEventResponseSchema
>

export const QueryRecentRecurringEventsSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    ibReferenceId: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Interactive Brokers global identifier of the recurring instruction request.',
      jsonSchemaExamples: [-343872793],
    }),
    numberOfTransactions: Schema.optionalKey(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Number of recent transactions to return.',
        jsonSchemaExamples: [15],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 3))
  .annotate({ description: 'Request to query recent occurrences of a recurring instruction.' })
  .annotate({ identifier: 'QueryRecentRecurringEvents' })

export type QueryRecentRecurringEvents = Schema.Schema.Type<typeof QueryRecentRecurringEventsSchema>

export const QueryRecurringInstructionsSchema = Schema.Struct({
  clientInstructionId: Schema.Number.annotate({
    description:
      'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    jsonSchemaExamples: [1012983],
  }),
  accountId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    jsonSchemaExamples: ['U399192'],
  }),
})
  .annotate({ description: 'Request to query recurring instructions for an account.' })
  .annotate({ identifier: 'QueryRecurringInstructions' })

export type QueryRecurringInstructions = Schema.Schema.Type<typeof QueryRecurringInstructionsSchema>

export const QueryRecurringInstructionsResultSchema = InstructionResultSchema.annotate({
  description: 'Recurring instructions for an account.',
}).annotate({ identifier: 'QueryRecurringInstructionsResult' })

export type QueryRecurringInstructionsResult = Schema.Schema.Type<
  typeof QueryRecurringInstructionsResultSchema
>

export const QueryRecurringInstructionsResponseSchema = Schema.Struct({
  instructionResult: Schema.optionalKey(QueryRecurringInstructionsResultSchema),
})
  .annotate({ description: 'Response containing recurring instructions for an account.' })
  .annotate({ identifier: 'QueryRecurringInstructionsResponse' })

export type QueryRecurringInstructionsResponse = Schema.Schema.Type<
  typeof QueryRecurringInstructionsResponseSchema
>

export const QueryWithdrawableAmountsInstructionResultSchema = (() => {
  const M0 = PollingInstructionResultSchema
  const M1 = Schema.Struct({
    accountId: Schema.String.annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    currency: Schema.String.annotate({ description: 'ISO 4217 currency code (e.g. "USD").' }),
    withdrawableAmount: Schema.Number.annotate({ description: 'Amount available to withdraw.' }),
    withdrawableAmountNoBorrow: Schema.Number.annotate({
      description: 'Amount available to withdraw, excluding borrowing.',
    }),
    allowedTransferAmountToMaster: Schema.Number.annotate({
      description: 'Amount allowed to transfer to the master account.',
    }),
    allowedTransferAmountToMasterNoBorrow: Schema.Number.annotate({
      description: 'Amount allowed to transfer to the master account, excluding borrowing.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Withdrawable amounts for an account.' })
  .annotate({ identifier: 'QueryWithdrawableAmountsInstructionResult' })

export type QueryWithdrawableAmountsInstructionResult = Schema.Schema.Type<
  typeof QueryWithdrawableAmountsInstructionResultSchema
>

export const QueryWithdrawableAmountsResponseSchema = (() => {
  const M0 = InstructionPollingResponseSchema
  const M1 = Schema.Struct({
    instructionResult: Schema.optionalKey(QueryWithdrawableAmountsInstructionResultSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Response containing withdrawable amounts for an account.' })
  .annotate({ identifier: 'QueryWithdrawableAmountsResponse' })

export type QueryWithdrawableAmountsResponse = Schema.Schema.Type<
  typeof QueryWithdrawableAmountsResponseSchema
>

export const QueryWithdrawableAmountsWithoutOriginHoldResultSchema = (() => {
  const M0 = PollingInstructionResultSchema
  const M1 = Schema.Struct({
    accountId: Schema.String.annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    currency: Schema.String.annotate({ description: 'ISO 4217 currency code (e.g. "USD").' }),
    withdrawableAmountWithoutOriginationHold: Schema.Number.annotate({
      description: 'Amount available to withdraw excluding funds under origination hold.',
    }),
    withdrawableAmountWithoutOriginationHoldNoBorrow: Schema.Number.annotate({
      description: 'Amount available to withdraw excluding origination hold and borrowing.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Withdrawable amounts excluding origination hold.' })
  .annotate({ identifier: 'QueryWithdrawableAmountsWithoutOriginHoldResult' })

export type QueryWithdrawableAmountsWithoutOriginHoldResult = Schema.Schema.Type<
  typeof QueryWithdrawableAmountsWithoutOriginHoldResultSchema
>

export const QueryWithdrawableAmountsWithoutOriginHoldResponseSchema = (() => {
  const M0 = InstructionPollingResponseSchema
  const M1 = Schema.Struct({
    instructionResult: Schema.optionalKey(QueryWithdrawableAmountsWithoutOriginHoldResultSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Response containing withdrawable amounts excluding origination hold.' })
  .annotate({ identifier: 'QueryWithdrawableAmountsWithoutOriginHoldResponse' })

export type QueryWithdrawableAmountsWithoutOriginHoldResponse = Schema.Schema.Type<
  typeof QueryWithdrawableAmountsWithoutOriginHoldResponseSchema
>

export const QueryWithdrawableCashEquitySchema = Schema.Struct({
  clientInstructionId: Schema.Number.annotate({
    description:
      'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
    jsonSchemaExamples: [1012983],
  }),
  accountId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    jsonSchemaExamples: ['U399192'],
  }),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({ description: 'ISO 4217 currency code (e.g. "USD").', jsonSchemaExamples: ['USD'] }),
})
  .annotate({ description: 'Request to query withdrawable cash and equity for an account.' })
  .annotate({ identifier: 'QueryWithdrawableCashEquity' })

export type QueryWithdrawableCashEquity = Schema.Schema.Type<
  typeof QueryWithdrawableCashEquitySchema
>

export const QueryWithdrawableCashEquityResultSchema = (() => {
  const M0 = PollingInstructionResultSchema
  const M1 = Schema.Struct({
    accountId: Schema.String.annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
    }),
    currency: Schema.String.annotate({ description: 'ISO 4217 currency code (e.g. "USD").' }),
    withdrawableCashAmount: Schema.Number.annotate({
      description: 'Cash amount available to withdraw.',
    }),
    availableEquityValue: Schema.Number.annotate({
      description: 'Available equity value of the account.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Withdrawable cash and equity for an account.' })
  .annotate({ identifier: 'QueryWithdrawableCashEquityResult' })

export type QueryWithdrawableCashEquityResult = Schema.Schema.Type<
  typeof QueryWithdrawableCashEquityResultSchema
>

export const QueryWithdrawableCashEquityResponseSchema = (() => {
  const M0 = InstructionPollingResponseSchema
  const M1 = Schema.Struct({
    instructionResult: Schema.optionalKey(QueryWithdrawableCashEquityResultSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Response containing withdrawable cash and equity for an account.' })
  .annotate({ identifier: 'QueryWithdrawableCashEquityResponse' })

export type QueryWithdrawableCashEquityResponse = Schema.Schema.Type<
  typeof QueryWithdrawableCashEquityResponseSchema
>

export const QueryWithdrawableFundsSchema = Schema.Unknown.annotate({
  description: 'Request to query withdrawable funds for an account.',
}).annotate({ identifier: 'QueryWithdrawableFunds' })

export type QueryWithdrawableFunds = Schema.Schema.Type<typeof QueryWithdrawableFundsSchema>

export const RegistrationTaskSchema = Schema.Struct({
  externalId: Schema.optionalKey(Schema.String),
  formNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  formName: Schema.optionalKey(Schema.String),
  action: Schema.optionalKey(Schema.String),
  dateCompleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  state: Schema.optionalKey(Schema.String),
  questionIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  warning: Schema.optionalKey(Schema.String),
  isRequiredForApproval: Schema.optionalKey(Schema.Boolean),
  isCompleted: Schema.optionalKey(Schema.Boolean),
  isDeclined: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'RegistrationTask' })

export type RegistrationTask = Schema.Schema.Type<typeof RegistrationTaskSchema>

export const RegistrationTasksResponseSchema = Schema.Struct({
  registrationTaskPresent: Schema.optionalKey(Schema.Boolean),
  empty: Schema.optionalKey(Schema.Boolean),
  error: Schema.optionalKey(ErrorResponseSchema),
  hasError: Schema.optionalKey(Schema.Boolean),
  errorDescription: Schema.optionalKey(Schema.String),
  accountId: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  registrationTasks: Schema.optionalKey(Schema.Array(RegistrationTaskSchema)),
}).annotate({ identifier: 'RegistrationTasksResponse' })

export type RegistrationTasksResponse = Schema.Schema.Type<typeof RegistrationTasksResponseSchema>

export const RequestDetailSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dateSubmitted: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  accountID: Schema.optionalKey(Schema.String),
  requestType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RequestDetail' })

export type RequestDetail = Schema.Schema.Type<typeof RequestDetailSchema>

export const RequestDetailsRequestSchema = Schema.Struct({
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ),
  ),
  limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['N', 'O', 'P', 'C', 'A', 'E', 'F', 'I', 'J', 'L', 'M', 'R', 'W', 'Q']),
  ),
}).annotate({ identifier: 'RequestDetailsRequest' })

export type RequestDetailsRequest = Schema.Schema.Type<typeof RequestDetailsRequestSchema>

export const RequestDetailsResponseSchema = Schema.Struct({
  requestDetails: Schema.optionalKey(Schema.Array(RequestDetailSchema)),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'RequestDetailsResponse' })

export type RequestDetailsResponse = Schema.Schema.Type<typeof RequestDetailsResponseSchema>

export const RequestInfoResponseSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  executedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'RequestInfoResponse' })

export type RequestInfoResponse = Schema.Schema.Type<typeof RequestInfoResponseSchema>

export const RequiredFormsRequestSchema = Schema.Struct({
  residenceCountry: Schema.optionalKey(Schema.String),
  accountType: Schema.optionalKey(Schema.String),
  applicantType: Schema.optionalKey(Schema.String),
  processType: Schema.optionalKey(Schema.String),
  ira: Schema.optionalKey(Schema.Boolean),
  iraType: Schema.optionalKey(Schema.String),
  requestedSYEP: Schema.optionalKey(Schema.Boolean),
  requestedFCBP: Schema.optionalKey(Schema.Boolean),
  additionalAccount: Schema.optionalKey(Schema.Boolean),
  additionalApplicant: Schema.optionalKey(Schema.Boolean),
  mifidCategory: Schema.optionalKey(Schema.String),
  tradingPermissions: Schema.optionalKey(Schema.Array(Schema.String)),
  capability: Schema.optionalKey(Schema.Array(Schema.String)),
  faTradingAccount: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'RequiredFormsRequest' })

export type RequiredFormsRequest = Schema.Schema.Type<typeof RequiredFormsRequestSchema>

export const RequiredFormsResponseSchema = Schema.Struct({
  forms: Schema.optionalKey(Schema.Array(Schema.String)),
  error: Schema.optionalKey(ErrorResponseSchema),
  hasError: Schema.optionalKey(Schema.Boolean),
  errorDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RequiredFormsResponse' })

export type RequiredFormsResponse = Schema.Schema.Type<typeof RequiredFormsResponseSchema>

export const ResponseFileResponseSchema = Schema.Struct({
  isProcessed: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Struct({})),
  error: Schema.optionalKey(ErrorResponseSchema),
  hasError: Schema.optionalKey(Schema.Boolean),
  errorDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ResponseFileResponse' })

export type ResponseFileResponse = Schema.Schema.Type<typeof ResponseFileResponseSchema>

export const RuleParamSchema = Schema.Record(Schema.String, Schema.String)
  .annotate({
    description:
      'Rule parameter as a single key-value object. The key is the parameter name (e.g. `orderside`) and the value is the parameter value (e.g. `ALL`).',
    jsonSchemaExamples: [{ orderside: 'ALL' }],
  })
  .annotate({ identifier: 'RuleParam' })

export type RuleParam = Schema.Schema.Type<typeof RuleParamSchema>

export const RestrictionRuleSchema = Schema.Struct({
  ruleId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Rule ID within the restriction.', jsonSchemaExamples: [5001] }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Example values: CLOSINGONLY, RESTRICTALLORDERS, CONCENTRATIONLIMIT, RESTRICTEDASSETCLASS, ISSUER, CONID, UNDERLYING, WHITELIST.',
      jsonSchemaExamples: ['RESTRICTALLORDERS'],
    }),
  ),
  validityType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'GTC = Good Till Cancelled, GTD = Good Till Date.',
      jsonSchemaExamples: ['GTC'],
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'GTD rules only. Format: MM/dd/yyyy.',
      jsonSchemaExamples: ['01/01/2025'],
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'GTD rules only. Format: MM/dd/yyyy.',
      jsonSchemaExamples: ['12/31/2025'],
    }),
  ),
  params: Schema.optionalKey(
    Schema.Array(RuleParamSchema).annotate({
      description: 'Rule parameters. Absent when the rule has no parameters.',
    }),
  ),
})
  .annotate({
    description:
      'A single rule within a restriction. Field order: `ruleId`, `type`, `validityType`, `startDate`/`endDate` (GTD only), `params` (absent when empty).',
  })
  .annotate({ identifier: 'RestrictionRule' })

export type RestrictionRule = Schema.Schema.Type<typeof RestrictionRuleSchema>

export const RestrictionDetailsResponseSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Always `ok` on success.',
    jsonSchemaExamples: ['ok'],
  }),
  restrictionId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Echoed from the request.', jsonSchemaExamples: [1001] }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Restriction name.',
      jsonSchemaExamples: ['My Restriction'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Restriction description.' }),
  ),
  message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Shown to users when the restriction triggers.',
    }),
  ),
  applicationType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Example values: Restrict.',
      jsonSchemaExamples: ['Restrict'],
    }),
  ),
  usageType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Example values: Trading, Compliance, Monitor.',
      jsonSchemaExamples: ['Trading'],
    }),
  ),
  allowOnly: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Null when not applicable. The value `F` returned by the database is normalized to null.',
    }),
  ),
  matchAll: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Null when not applicable. The value `F` returned by the database is normalized to null.',
    }),
  ),
  isWhiteList: Schema.optionalKey(
    Schema.String.annotate({ description: 'Whitelist flag.', jsonSchemaExamples: ['F'] }),
  ),
  rules: Schema.Array(RestrictionRuleSchema).annotate({
    description: 'Rules attached to this restriction. Empty array when none.',
  }),
  tmFrequency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Trade-monitoring recurrence. Present only when configured.',
      jsonSchemaExamples: ['Daily'],
    }),
  ),
  tmFirstDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Trade-monitoring start timestamp in epoch milliseconds. Present only when configured.',
        jsonSchemaExamples: [-807049216],
      }),
  ),
})
  .annotate({ description: 'Response body for GET /external/restrdetails.' })
  .annotate({ identifier: 'RestrictionDetailsResponse' })

export type RestrictionDetailsResponse = Schema.Schema.Type<typeof RestrictionDetailsResponseSchema>

export const RestrictionScopeResponseSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Always `ok` on success.',
    jsonSchemaExamples: ['ok'],
  }),
  restrictionId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Echoed from the request.', jsonSchemaExamples: [1001] }),
  scope: Schema.String.annotate({
    description:
      "The restriction's scope. One of: `Active For Family`, `Active Except`, `Active For Some`, `Inactive`.",
    jsonSchemaExamples: ['Active For Family'],
  }),
  accountIds: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
        }),
      ),
    ).annotate({
      description:
        'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
    }),
  ),
  truncated: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Present only for `Active For Some`. `true` if the account list was capped at the configured limit and more accounts exist beyond it; `false` if the full list was returned. Never present for other scopes (`Active Except` is always returned in full, uncapped).',
    }),
  ),
})
  .annotate({ description: 'Response body for GET /external/restrictionscope' })
  .annotate({ identifier: 'RestrictionScopeResponse' })

export type RestrictionScopeResponse = Schema.Schema.Type<typeof RestrictionScopeResponseSchema>

export const SignedJwtEchoRequestSchema = Schema.Struct({
  iss: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['prodtester'] })),
}).annotate({ identifier: 'SignedJwtEchoRequest' })

export type SignedJwtEchoRequest = Schema.Schema.Type<typeof SignedJwtEchoRequestSchema>

export const StatusResponseSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  problemDetail: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({ writeOnly: true }),
  ),
  dateSubmitted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fileData: Schema.optionalKey(FileDataSchema),
}).annotate({ identifier: 'StatusResponse' })

export type StatusResponse = Schema.Schema.Type<typeof StatusResponseSchema>

export const StmtRequestSchema = Schema.Struct({
  accountId: Schema.String.annotate({ description: 'account id' }),
  accountIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "array of account id's",
      jsonSchemaExamples: [['U123', 'U456']],
    }),
  ),
  startDate: Schema.String.annotate({ description: 'from date' }),
  endDate: Schema.String.annotate({ description: 'to date' }),
  multiAccountFormat: Schema.optionalKey(
    Schema.String.annotate({
      description: 'possible values are consolidate, concatenate, or customConsolidate',
    }),
  ),
  cryptoConsolIfAvailable: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'crypto consolidate flag, If request contains any accounts with crypto segment, will turn request into Crypto Consolidated',
  }),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'output format',
      jsonSchemaExamples: ['application/pdf, text/html, or text/csv'],
    }),
  ),
  language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
    description: 'two character ISO language code',
    jsonSchemaExamples: ['en, fr defaults to en (english)'],
  }),
  gzip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'to gzip the whole response pass true',
  }),
}).annotate({ identifier: 'StmtRequest' })

export type StmtRequest = Schema.Schema.Type<typeof StmtRequestSchema>

export const SynchronousInstructionResponseSchema = InstructionResponseSchema.annotate({
  description: 'Response for a synchronously processed instruction.',
}).annotate({ identifier: 'SynchronousInstructionResponse' })

export type SynchronousInstructionResponse = Schema.Schema.Type<
  typeof SynchronousInstructionResponseSchema
>

export const TaskActionSchema = Schema.Struct({
  formNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TaskAction' })

export type TaskAction = Schema.Schema.Type<typeof TaskActionSchema>

export const TaskActionResponseSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  taskAction: Schema.optionalKey(Schema.Array(TaskActionSchema)),
}).annotate({ identifier: 'TaskActionResponse' })

export type TaskActionResponse = Schema.Schema.Type<typeof TaskActionResponseSchema>

export const TaxFormRequestSchema = Schema.Struct({
  accountId: Schema.String.annotate({ description: 'Account id', jsonSchemaExamples: ['UXXXX'] }),
  year: Schema.String.annotate({ description: 'Tax Year', jsonSchemaExamples: ['2023'] }),
  type: Schema.String.annotate({
    description:
      'Tax Form Type (can retrieve available tax documents via /api/v1/tax-documents/available)',
    jsonSchemaExamples: ['ALL,1099,1099R,1042S,8949'],
  }),
  format: Schema.String.annotate({ description: 'format', jsonSchemaExamples: ['HTML,CSV,PDF'] }),
  gzip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'to gzip the whole response pass true',
  }),
}).annotate({ identifier: 'TaxFormRequest' })

export type TaxFormRequest = Schema.Schema.Type<typeof TaxFormRequestSchema>

export const TaxFormResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      dataType: Schema.optionalKey(
        Schema.String.annotate({ description: 'the data type of the value after decoding' }),
      ),
      encoding: Schema.optionalKey(
        Schema.String.annotate({ description: 'encoding used for the value' }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
        }),
      ),
      mimeType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'mimeType of document after decoding and serializing the value',
        }),
      ),
      gzip: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'content encoding flag. Represents whether the response is compressed',
        }),
      ),
      accept: Schema.optionalKey(
        Schema.String.annotate({ description: 'specify response media types that are acceptable' }),
      ),
    }),
  ),
}).annotate({ identifier: 'TaxFormResponse' })

export type TaxFormResponse = Schema.Schema.Type<typeof TaxFormResponseSchema>

export const TaxVoucherJWTListWrapperSchema = Schema.Struct({
  taxVoucherRequests: Schema.optionalKey(Schema.Array(TaxVoucherDTOSchema)),
}).annotate({ identifier: 'TaxVoucherJWTListWrapper' })

export type TaxVoucherJWTListWrapper = Schema.Schema.Type<typeof TaxVoucherJWTListWrapperSchema>

export const TokenRequestSchema = Schema.Struct({
  scope: Schema.optionalKey(Schema.String),
  clientAuthenticationMethod: Schema.optionalKey(
    Schema.Literals(['none', 'private_key_jwt', 'client_secret_basic', 'client_secret_post']),
  ),
  clientId: Schema.optionalKey(Schema.String),
  clientSecret: Schema.optionalKey(Schema.String),
  clientAssertion: Schema.optionalKey(Schema.String),
  clientAssertionType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TokenRequest' })

export type TokenRequest = Schema.Schema.Type<typeof TokenRequestSchema>

export const TokenResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The serialized access token' }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The serialized refresh token if applicable' }),
  ),
  id_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The serialized ID token if applicable' }),
  ),
  token_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token type (e.g., Bearer)' }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({ description: 'The space-delimited list of granted scopes' }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of seconds from now until the access token expires' }),
  ),
}).annotate({ identifier: 'TokenResponse' })

export type TokenResponse = Schema.Schema.Type<typeof TokenResponseSchema>

export const TradeConfirmationRequestSchema = Schema.Struct({
  accountId: Schema.String.annotate({ description: 'accound id', jsonSchemaExamples: ['UXXXX'] }),
  startDate: Schema.String.annotate({ description: 'from date', jsonSchemaExamples: ['20230102'] }),
  endDate: Schema.String.annotate({ description: 'to date', jsonSchemaExamples: ['20230115'] }),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'output format',
      jsonSchemaExamples: ['application/pdf'],
    }),
  ),
}).annotate({ identifier: 'TradeConfirmationRequest' })

export type TradeConfirmationRequest = Schema.Schema.Type<typeof TradeConfirmationRequestSchema>

export const TradeConfirmationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      dataType: Schema.optionalKey(
        Schema.String.annotate({ description: 'the data type of the value after decoding' }),
      ),
      encoding: Schema.optionalKey(
        Schema.String.annotate({ description: 'encoding used for the value' }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
        }),
      ),
      mimeType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'mimeType of document after decoding and serializing the value',
        }),
      ),
      gzip: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'content encoding flag. Represents whether the response is compressed',
        }),
      ),
      accept: Schema.optionalKey(
        Schema.String.annotate({ description: 'specify response media types that are acceptable' }),
      ),
    }),
  ),
}).annotate({ identifier: 'TradeConfirmationResponse' })

export type TradeConfirmationResponse = Schema.Schema.Type<typeof TradeConfirmationResponseSchema>

export const TraditionalBankInstructionVerificationSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    bankInstructionCode: Schema.Literals(['USACH', 'CAACH', 'ACHUS', 'WIRE']).annotate({
      description: 'Code identifying the type of bank instruction.',
      jsonSchemaExamples: ['ACHUS'],
    }),
    bankInstructionName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'Name identifying the saved bank instruction / destination.',
      jsonSchemaExamples: ['TestInstr'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U453454'],
    }),
    pendingInstructionId: Schema.Number.annotate({
      description: 'Funds and Banking identifier of the pending instruction being verified.',
      jsonSchemaExamples: [35354345],
    }),
    creditAmount1: Schema.Number.annotate({
      description:
        'First micro-deposit amount used to verify the bank instruction; Order is not important.',
      jsonSchemaExamples: [1],
    }),
    creditAmount2: Schema.Number.annotate({
      description:
        'Second micro-deposit amount used to verify the bank instruction; Order is not important.',
      jsonSchemaExamples: [2],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 7),
    Schema.makeFilter((input) => Object.keys(input).length <= 7),
  )
  .annotate({
    description: 'Request to verify a pending bank instruction using micro-deposit amounts.',
  })
  .annotate({ identifier: 'TraditionalBankInstructionVerification' })

export type TraditionalBankInstructionVerification = Schema.Schema.Type<
  typeof TraditionalBankInstructionVerificationSchema
>

export const UnauthorizedAccessResponseSchema = Schema.Struct({
  type: Schema.String.annotate({ jsonSchemaExamples: ['/simple'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
  status: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [402] }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['The request cannot be fulfilled for the account'],
    }),
  ),
}).annotate({ identifier: 'UnauthorizedAccessResponse' })

export type UnauthorizedAccessResponse = Schema.Schema.Type<typeof UnauthorizedAccessResponseSchema>

export const UserNameAvailableResponseSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorResponseSchema),
  hasError: Schema.optionalKey(Schema.Boolean),
  errorDescription: Schema.optionalKey(Schema.String),
  isValid: Schema.optionalKey(Schema.Boolean),
  isAvailable: Schema.optionalKey(Schema.Boolean),
  suggestedUserName: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
}).annotate({ identifier: 'UserNameAvailableResponse' })

export type UserNameAvailableResponse = Schema.Schema.Type<typeof UserNameAvailableResponseSchema>

export const UserRestrictionsResponseSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'Always `ok` on success.',
    jsonSchemaExamples: ['ok'],
  }),
  userName: Schema.String.annotate({
    description:
      'Echoed from the request. If the supplied `userName` was an alias, the alias is returned as-is.',
    jsonSchemaExamples: ['user1'],
  }),
  restrictionIds: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Restriction IDs for the user. Empty array when none.' }),
  ).annotate({ description: 'Restriction IDs for the user. Empty array when none.' }),
})
  .annotate({ description: 'Response body for GET /external/restridsforuser' })
  .annotate({ identifier: 'UserRestrictionsResponse' })

export type UserRestrictionsResponse = Schema.Schema.Type<typeof UserRestrictionsResponseSchema>

export const WithdrawFundsInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U46377'],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
    amount: Schema.Number.check(Schema.isMultipleOf(0.01)).annotate({
      description: 'Monetary amount for the transaction.',
      jsonSchemaExamples: [100],
    }),
    bankInstructionName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description: 'Name identifying the saved bank instruction / destination.',
      jsonSchemaExamples: ['Instruction'],
    }),
    bankInstructionMethod: Schema.Literals(['ACH', 'WIRE', 'SEPA']).annotate({
      description: 'Funding method / payment rail for the bank instruction.',
      jsonSchemaExamples: ['WIRE'],
    }),
    dateTimeToOccur: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
      }),
    ),
    iraWithdrawalDetail: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          fedIncomeTaxPercentage: Schema.Number.annotate({
            description: 'Federal income tax withholding percentage.',
            jsonSchemaExamples: [12],
          }),
          stateIncomeTaxPercentage: Schema.Number.annotate({
            description: 'State income tax withholding percentage.',
            jsonSchemaExamples: [10],
          }),
          stateCd: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2, {
              expected: 'a string of at most 2 characters',
            }),
          ).annotate({
            description: 'Two-letter US state code for tax withholding.',
            jsonSchemaExamples: ['TE'],
          }),
          iraWithholdType: Schema.Literals([
            'DIRECT_ROLLOVER',
            'ROTH_DISTRIBUTION',
            'NORMAL',
            'EARLY',
            'DEATH',
            'EXCESS_CY',
            'EXCESS_PY',
            'EXCESS_SC',
          ]).annotate({
            description: 'IRA withholding/distribution type.',
            jsonSchemaExamples: ['NORMAL'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) => Object.keys(input).length >= 4),
          Schema.makeFilter((input) => Object.keys(input).length <= 4),
        )
        .annotate({
          description: 'IRA (US Individual Retirement Account) withdrawal tax/withholding details.',
        }),
    ),
    recurringInstructionDetail: Schema.optionalKey(RecurringInstructionDetailRefSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 6),
    Schema.makeFilter((input) => Object.keys(input).length <= 9),
  )
  .annotate({ description: 'Request to withdraw funds from an Interactive Brokers account.' })
  .annotate({ identifier: 'WithdrawFundsInstruction' })

export type WithdrawFundsInstruction = Schema.Schema.Type<typeof WithdrawFundsInstructionSchema>

export const WithdrawalBankInstructionSchema = Schema.StructWithRest(
  Schema.Struct({
    clientInstructionId: Schema.Number.annotate({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      jsonSchemaExamples: [1012983],
    }),
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code (e.g. "USD").',
      jsonSchemaExamples: ['USD'],
    }),
    accountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      jsonSchemaExamples: ['U223454'],
    }),
    sourceDepositInstruction: Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description: 'Name of the source deposit instruction.',
          jsonSchemaExamples: ['Test Instruction Name'],
        }),
      ),
      type: Schema.Literal('OPEN_BANKING').annotate({
        description:
          'Type of the source deposit instruction the withdrawal is based on (currently only OPEN_BANKING).',
        jsonSchemaExamples: ['OPEN_BANKING'],
      }),
      ibReferenceId: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Interactive Brokers global identifier of the request.',
          jsonSchemaExamples: [459200101],
        }),
      ),
    }).annotate({ description: 'Existing deposit instruction the withdrawal link is based on.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 4),
    Schema.makeFilter((input) => Object.keys(input).length <= 4),
  )
  .annotate({
    description:
      'Request to create a withdrawal bank instruction based on an existing deposit link.',
  })
  .annotate({ identifier: 'WithdrawalBankInstruction' })

export type WithdrawalBankInstruction = Schema.Schema.Type<typeof WithdrawalBankInstructionSchema>

export const AccountAttributesSchema = Schema.Struct({
  'PrepaidCrypto-P': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether account has a prepaid crypto segment (Crypto Plus) with PAXOS.',
    }),
  ),
  'PrepaidCrypto-Z': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether account has a prepaid crypto segment (Crypto Plus) with ZEROHASH.',
    }),
  ),
  accountAlias: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'User-defined alias assigned to the account for easy identification.',
    }),
  ),
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates the identifying number for the account.' }),
  ),
  accountStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix epoch timestamp of account opening.' }),
  ),
  accountTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A name assigned to the account, typically the account holder name or business entity.',
    }),
  ),
  accountVan: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The account's virtual account number, or otherwise its IB accountId if no VAN is set.",
    }),
  ),
  acctCustType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the type of client with which the account is associated, such as an individual or LLC.',
    }),
  ),
  brokerageAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether account can receive live orders (do not mix with paper trading).',
    }),
  ),
  businessType: Schema.optionalKey(
    Schema.Literals([
      'IB_SALES',
      'IB_PROSERVE',
      'FA',
      'FA_CLIENT',
      'INTR_BROK',
      'INTR_BROK_CLIENT',
      'FD_CLIENT',
      'INSTITUTIONAL',
      'IB_DEVELOPERS',
    ]).annotate({
      description:
        'A descriptor of the nature of the account, reflecting the responsible group within IB.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Designated account category. Only used in non-standard account structures.',
    }),
  ),
  clearingStatus: Schema.optionalKey(
    Schema.Literals(['A', 'N', 'O', 'C', 'P', 'R', 'E', 'Q']).annotate({
      description:
        'Status of the account with respect to clearing at IB. O is open, P pending, N new, A abandoned, C closed, R rejected.',
    }),
  ),
  covestor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates a Covestor account.' }),
  ),
  currency: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Base currency of the account.' }),
  ),
  desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal human-readable description of the account.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Displayed name of the account in UI. Will reflect either the accountId or accountAlias, if set.',
    }),
  ),
  faClient: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that the account is managed by a financial advisor.',
    }),
  ),
  ibEntity: Schema.optionalKey(
    Schema.Literals([
      'IBLLC-US',
      'IB-CAN',
      'IB-UK',
      'IB-IE',
      'IB-AU',
      'IB-HK',
      'IB-IN',
      'IB-JP',
      'IB-SG',
    ]).annotate({ description: 'IB business entity under which the account resides.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: "The account's IB accountId." })),
  noClientTrading: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that trading by the client is disabled in the account.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.Struct({
      accountId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Account ID of the parent account in a multiplex account structure.',
        }),
      ),
      isMChild: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates that the given account is a multiplex child account.',
        }),
      ),
      isMParent: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates that the given account is itself a multiplex parent account.',
        }),
      ),
      isMultiplex: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates that the account is a multiplex account.',
        }),
      ),
      mmc: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: 'Money manager client.' }),
      ),
    }).annotate({
      description:
        'Describes account relations in partitioned or multiplexed (segemented) account structures.',
    }),
  ),
  trackVirtualFXPortfolio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that virtual forex positions are tracked in the account.',
    }),
  ),
  tradingType: Schema.optionalKey(
    Schema.Literals([
      'IRAMRGN',
      'FUTNOPT',
      'GPMRGN',
      'PMRGN',
      'STKCASH',
      'STKMRGN',
      'STKNOPT',
    ]).annotate({
      description:
        'Internal identifier used by IB to reflect the trading permissions of the account.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Indicates whether the account exists in production, paper, or demo environments.',
    }),
  ),
}).annotate({ identifier: 'accountAttributes' })

export type AccountAttributes = Schema.Schema.Type<typeof AccountAttributesSchema>

export const AccountSummaryResponseSchema = Schema.Struct({
  accountType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes the unique account type. For standard individual accounts, an empty string is returned.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the account is currently non-tradeable, a status message will be dispalyed.',
    }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Returns the total account balance.' }),
  ),
  SMA: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Simple Moving Average of the account.' }),
  ),
  buyingPower: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total buying power available for the account.' }),
  ),
  availableFunds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount of equity you have available for trading. For both the Securities and Commodities segments, this is calculated as: Equity with Loan Value – Initial Margin.',
    }),
  ),
  excessLiquidity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of cash in excess of the usual requirement in your account.',
    }),
  ),
  netLiquidationValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The basis for determining the price of the assets in your account.',
    }),
  ),
  equityWithLoanValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The basis for determining whether you have the necessary assets to either initiate or maintain security assets.',
    }),
  ),
  regTLoan: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The Federal Reserve Board regulation governing the amount of credit that broker dealers may extend to clients who borrow money to buy securities on margin.',
    }),
  ),
  securitiesGVP: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Absolute value of the Long Stock Value + Short Stock Value + Long Option Value + Short Option Value + Fund Value.',
    }),
  ),
  totalCashValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Cash recognized at the time of trade + futures P&L. This value reflects real-time currency positions, including:\n *  Trades executed directly through the FX market.\n *  Trades executed as a result of automatic IB conversions, which occur when you trade a product in a non-base currency.\n *  Trades deliberately executed to close non-base currency positions using the FXCONV destination.\n',
    }),
  ),
  accruedInterest: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Accrued interest is the interest accruing on a security since the previous coupon date. If a security is sold between two payment dates, the buyer usually compensates the seller for the interest accrued, either within the price or as a separate payment.',
    }),
  ),
  regTMargin: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The initial margin requirements calculated under US Regulation T rules for both the securities and commodities segment of your account.',
    }),
  ),
  initialMargin: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The available initial margin for the account.' }),
  ),
  maintenanceMargin: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The available maintenance margin for the account.' }),
  ),
  cashBalances: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The currency the values represent. Base currency represented as "Total (in {BaseCurrency})"\n',
          }),
        ),
        balance: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The total available currency held in the account.',
          }),
        ),
        settledCash: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The available settled cash that can be withdrawn from the account.',
          }),
        ),
      }),
    ).annotate({
      description:
        'An array containing balance information for all currencies held by the account.',
    }),
  ),
})
  .annotate({
    description: 'Successful return contianing an array of at-a-glance account details.',
  })
  .annotate({ identifier: 'accountSummaryResponse' })

export type AccountSummaryResponse = Schema.Schema.Type<typeof AccountSummaryResponseSchema>

export const AdvancedOrderRejectSchema = Schema.Struct({
  orderId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The order ID assigned by IB to the rejected order ticket.' }),
  ),
  reqId: Schema.optionalKey(
    Schema.String.annotate({
      description: "IB's internal identifier assigned to the returned message.",
    }),
  ),
  dismissable: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Indicates whether this prompt is dismissable.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable text of the messages emitted by IB in response to order submission.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Choices available to the client in response to the rejection message.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The specific type of message returned.' }),
  ),
  messageId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IB internal identifier for the nature or category of the returned message.',
    }),
  ),
  prompt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the message is a prompt offering a set of decisions, one or more of which may permit the rejected order to be resubmitted.',
    }),
  ),
})
  .annotate({
    description:
      'Relates a message generated in response to the rejection of the submitted order ticket. In some cases, it may also present a mechanism to resubmit the same order following a prompted decision.',
  })
  .annotate({ identifier: 'advancedOrderReject' })

export type AdvancedOrderReject = Schema.Schema.Type<typeof AdvancedOrderRejectSchema>

export const AlertSchema = Schema.Struct({
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The order id (alert id)' }),
  ),
  account: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account the alert was attributed to.' }),
  ),
  alert_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The requested name for the alert.' }),
  ),
  alert_active: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literals([1n, 0n])))
      .annotate({ description: 'Determines if the alert is active [1] or not [0]' }),
  ),
  order_time: Schema.optionalKey(
    Schema.String.annotate({ description: "UTC-formatted time of the alert's creation." }),
  ),
  alert_triggered: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Confirms if the order is triggered or not.' }),
  ),
  alert_repeatable: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literals([1n, 0n])))
      .annotate({ description: 'Confirms if the alert is enabled to occur more than once.' }),
  ),
})
  .annotate({ description: 'An array containing all alerts as separate objects.' })
  .annotate({ identifier: 'alert' })

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AlertActivationRequestSchema = Schema.Struct({
  alertId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The alert Identifier' }),
  alertActive: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .pipe(Schema.decodeTo(Schema.Literals([1n, 0n])))
    .annotate({
      description: 'Set whether or not the alert should be active (1) or inactive (0).',
    }),
}).annotate({ identifier: 'alertActivationRequest' })

export type AlertActivationRequest = Schema.Schema.Type<typeof AlertActivationRequestSchema>

export const AlertActivationResponseSchema = Schema.Struct({
  request_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
      }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Displays result status of alert request' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Response message to clarify success status reason.' }),
  ),
  failure_list: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If "success" returns false, will list failed order Ids',
    }),
  ),
}).annotate({ identifier: 'alertActivationResponse' })

export type AlertActivationResponse = Schema.Schema.Type<typeof AlertActivationResponseSchema>

export const AlertConditionSchema = Schema.Struct({
  condition_type: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The type of condition set.' }),
  ),
  conidex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Returns conid and exchange in the format "conid@exchange"',
    }),
  ),
  contract_description_1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Includes relevant descriptions (if applicable).' }),
  ),
  condition_operator: Schema.optionalKey(
    Schema.String.annotate({ description: 'Condition operator set for alert.' }),
  ),
  condition_trigger_method: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'TriggerMethod value set.' }),
  ),
  condition_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Condition value set.' }),
  ),
  condition_logic_bind: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Condition logic_bind value set.' }),
  ),
  condition_time_zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Condition timeZone value set.' }),
  ),
}).annotate({ identifier: 'alertCondition' })

export type AlertCondition = Schema.Schema.Type<typeof AlertConditionSchema>

export const AlertCreationRequestSchema = Schema.Struct({
  orderId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'optional; used in case of modification and represent Alert Id' }),
  ),
  alertName: Schema.String.annotate({ description: 'Alert name.' }),
  alertMessage: Schema.String.annotate({ description: 'Alert message which will be sent' }),
  alertRepeatable: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
    .annotate({
      description:
        "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
    }),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address you want to send email alerts to' }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
    }),
  ),
  iTWSOrdersOnly: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'allow (0) or disallow (1) alerts to trigger alerts through the mobile app',
      }),
  ),
  outsideRth: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
    .annotate({
      description:
        'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
    }),
  sendMessage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
      .annotate({ description: 'allow (1) or disallow (0) alerts to trigger email messages' }),
  ),
  showPopup: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'allow (1) or disallow (0) alerts to trigger TWS Pop-up messages' }),
  ),
  tif: Schema.Literals(['GTC', 'GTD']).annotate({
    description: 'Time in Force duration of alert.',
  }),
  conditions: Schema.Array(
    Schema.Struct({
      conidex: Schema.String.annotate({
        description: 'Concatenation of conid and exchange. Formatted as "conid@exchange"',
        jsonSchemaExamples: ['265598@SMART'],
      }),
      logicBind: Schema.Literals(['a', 'o', 'n'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('a')))
        .annotate({
          description:
            'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
        }),
      operator: Schema.Literals(['>=', '<=', '>', '<', '==']).annotate({
        description: 'Indicates whether the trigger should be above or below the given value.',
      }),
      timeZone: Schema.optionalKey(
        Schema.String.annotate({ description: 'Only needed for some MTA alert condition.' }),
      ),
      triggerMethod: Schema.String.annotate({
        description: 'Pass the string representation of zero, "0"',
      }),
      type: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1n, 3n, 4n, 5n, 6n, 7n, 8n, 9n])))
        .annotate({
          description:
            'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
        }),
      value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))).annotate({
        description: 'Trigger value based on Type.',
      }),
    }),
  ).annotate({ description: 'Container for all conditions applied for an alert to trigger.' }),
}).annotate({ identifier: 'alertCreationRequest' })

export type AlertCreationRequest = Schema.Schema.Type<typeof AlertCreationRequestSchema>

export const AlertCreationResponseSchema = Schema.Struct({
  request_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Not applicable' }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The tracking number of the alert. Alert identifier internally referenced as order id.',
      }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Displays result status of alert request' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Response message to clarify submission status.' }),
  ),
  order_status: Schema.optionalKey(Schema.String.annotate({ description: 'Not applicable' })),
  warning_message: Schema.optionalKey(Schema.String.annotate({ description: "Returns 'null'" })),
}).annotate({ identifier: 'alertCreationResponse' })

export type AlertCreationResponse = Schema.Schema.Type<typeof AlertCreationResponseSchema>

export const AlertDeletionResponseSchema = Schema.Struct({
  request_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Not applicable' }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
      }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Displays result status of alert request' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Response message to clarify success status reason.' }),
  ),
  failure_list: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If "success" returns false, will list failed order Ids',
    }),
  ),
}).annotate({ identifier: 'alertDeletionResponse' })

export type AlertDeletionResponse = Schema.Schema.Type<typeof AlertDeletionResponseSchema>

export const AlertDetailsSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.String.annotate({ description: "Requestor's account ID" })),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: "Alert's tracking ID. Can be used for modifying or deleting alerts.",
      }),
  ),
  alertName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable name of the alert.' }),
  ),
  tif: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time in Force effective for the Alert' }),
  ),
  expire_time: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the UTC formatted date used in GTD orders.' }),
  ),
  alert_active: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literals([1n, 0n])))
      .annotate({ description: 'Returns if the alert is active [1] or disabled [0].' }),
  ),
  alert_repeatable: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns if the alert can be sent more than once.' }),
  ),
  alert_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Returns the designated email address for sendMessage functionality.',
    }),
  ),
  alert_send_message: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns whether or not the alert will send an email.' }),
  ),
  alert_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Returns the body content of what your alert will report once triggered',
    }),
  ),
  alert_show_popup: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Returns whether or not the alert will trigger TWS Pop-up messages',
      }),
  ),
  alert_play_audio: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns whether or not the alert will play audio' }),
  ),
  order_status: Schema.optionalKey(
    Schema.Literals(['Presubmitted', 'Submitted']).annotate({
      description: 'represent order statusAlways returns "Presubmitted".',
    }),
  ),
  alert_triggered: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns whether or not the alert was triggered yet.' }),
  ),
  fg_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Foreground color. Not applicable to API.' }),
  ),
  bg_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Background color. Not applicable to API.' }),
  ),
  order_not_editable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Returns if the order can be edited.' }),
  ),
  itws_orders_only: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Returns whether or not the alert will trigger mobile notifications.',
      }),
  ),
  alert_mta_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Returns currency set for MTA alerts. Only valid for alert type 8 & 9.',
    }),
  ),
  alert_mta_defaults: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns current MTA default values.' }),
  ),
  tool_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: "Tracking ID for MTA alerts only. Returns 'null' for standard alerts.",
      }),
  ),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returned for time-specific conditions.' }),
  ),
  alert_default_type: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Returns default type set for alerts. Configured in Client Portal.',
      }),
  ),
  condition_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the total number of conditions in the alert.' }),
  ),
  condition_outside_rth: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Returns whether or not the alert will trigger outside of regular trading hours.',
      }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(AlertConditionSchema).annotate({ description: 'Returns all conditions' }),
  ),
})
  .annotate({ description: 'details of the specified alert' })
  .annotate({ identifier: 'alertDetails' })

export type AlertDetails = Schema.Schema.Type<typeof AlertDetailsSchema>

export const AlertsSchema = Schema.Array(AlertSchema)
  .check(Schema.isUnique())
  .annotate({ identifier: 'alerts' })

export type Alerts = Schema.Schema.Type<typeof AlertsSchema>

export const AlgoParamSchema = Schema.Struct({
  guiRank: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Positional ranking for the algo. Used for Client Portal.' }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      Schema.Boolean,
      Schema.Number,
    ]).annotate({ description: 'Default parameter value. Type defined in valueClassName field' }),
  ),
  minValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  maxValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Parameter name.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Parameter identifier for the algo.' }),
  ),
  description: Schema.optionalKey(Schema.String),
  legalStrings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Allowed values for the parameter.' }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'States whether the parameter is required for the given algo order to place.',
    }),
  ),
  valueClassName: Schema.optionalKey(
    Schema.Literals(['String', 'Boolean', 'Time', 'Double', 'Integer']).annotate({
      description: 'Returns the variable type of the parameter.',
    }),
  ),
}).annotate({ identifier: 'algoParam' })

export type AlgoParam = Schema.Schema.Type<typeof AlgoParamSchema>

export const AlgosResponseSchema = Schema.Struct({
  algos: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'Common name of the algo' }),
        id: Schema.String.annotate({ description: 'Algo identifier used for requests.' }),
        parameters: Schema.optionalKey(Schema.Array(AlgoParamSchema)),
      }),
    ).annotate({ description: 'Contains all relevant algos for the contract.' }),
  ),
})
  .annotate({ description: 'available algos' })
  .annotate({ identifier: 'algosResponse' })

export type AlgosResponse = Schema.Schema.Type<typeof AlgosResponseSchema>

export const AllocationMethodSchema = Schema.Literals(['A', 'E', 'N', 'C', 'P', 'R', 'S'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('N')))
  .annotate({
    description:
      'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
  })
  .annotate({ identifier: 'allocationMethod' })

export type AllocationMethod = Schema.Schema.Type<typeof AllocationMethodSchema>

export const AllocationGroupSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name used to refer to your allocation group. This will be used while placing orders.',
    }),
  ),
  accounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The total distribution value for each sub-account for user-defined allocation methods.',
            }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The accountId of a given sub-account.' }),
        ),
      }),
    ).annotate({
      description:
        'Contains a series of objects depicting which accounts are involved and, for user-defined allocation methods, the distribution value for each sub-account.',
    }),
  ),
  default_method: Schema.optionalKey(AllocationMethodSchema),
}).annotate({ identifier: 'allocationGroup' })

export type AllocationGroup = Schema.Schema.Type<typeof AllocationGroupSchema>

export const AllocationGroupsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        allocation_method: Schema.optionalKey(AllocationMethodSchema),
        size: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Represents the total number of sub-accounts within the group.',
            }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name set for the given allocation group.' }),
        ),
      }),
    ).annotate({
      description: 'array, which contains all allocation groups under the advisor account',
    }),
  ),
}).annotate({ identifier: 'allocationGroups' })

export type AllocationGroups = Schema.Schema.Type<typeof AllocationGroupsSchema>

export const AllocationResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Response identifier.',
      jsonSchemaExamples: ['getAllocation'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Three character currency code. Currency of NAV values, as specified in the request.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  realtime: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'true indicates the response is for current day data.',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The as-of date for the NAV and allocations. Formatted as yyyymmdd.',
      jsonSchemaExamples: ['20240611'],
    }),
  ),
  allocations: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        long: Schema.optionalKey(
          Schema.Struct({
            total: Schema.optionalKey(
              Schema.Struct({
                nav: Schema.optionalKey(
                  Schema.Number.annotate({ description: 'Total NAV for long positions.' }),
                ),
                weight: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Total weight for long positions. Multiply by 100 to get as percentage.',
                  }),
                ),
              }),
            ),
            items: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Identifier for the category.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'English display name of the category.',
                    }),
                  ),
                  nav: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Amount held in this category. Precision 8.',
                    }),
                  ),
                  weight: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Proportion of the long portfolio held in this category. Multiply by 100 to get as percentage.',
                    }),
                  ),
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'RGB color code in hex format.',
                      jsonSchemaExamples: ['#007aa0'],
                    }),
                  ),
                }),
              ).annotate({ description: 'Long allocation entries.' }),
            ),
          }).annotate({ description: 'Long positions allocation breakdown.' }),
        ),
        short: Schema.optionalKey(
          Schema.Struct({
            total: Schema.optionalKey(
              Schema.Struct({
                nav: Schema.optionalKey(
                  Schema.Number.annotate({ description: 'Total NAV for short positions.' }),
                ),
                weight: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Total weight for short positions. Multiply by 100 to get as percentage.',
                  }),
                ),
              }),
            ),
            items: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Identifier for the category.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'English display name of the category.',
                    }),
                  ),
                  nav: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Amount held in this category. Precision 8.',
                    }),
                  ),
                  weight: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Proportion of the short portfolio held in this category. Multiply by 100 to get as percentage.',
                    }),
                  ),
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'RGB color code in hex format.',
                      jsonSchemaExamples: ['#007aa0'],
                    }),
                  ),
                }),
              ).annotate({ description: 'Short allocation entries.' }),
            ),
          }).annotate({ description: 'Short positions allocation breakdown.' }),
        ),
      }),
    ).annotate({
      description:
        'Object keyed by allocation type (FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, or COUNTRY). When type=ALL is requested, multiple keys may be present.\n',
    }),
  ),
  excluded: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Requested accounts that were not included in the result due to an error.',
    }),
  ),
  warning: Schema.optionalKey(Schema.String.annotate({ description: 'Warning message, if any.' })),
}).annotate({ identifier: 'allocationResponse' })

export type AllocationResponse = Schema.Schema.Type<typeof AllocationResponseSchema>

export const FundsSchema = Schema.Struct({
  current_available: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Describes currently avialable funds in your account for trading.',
    }),
  ),
  current_excess: Schema.optionalKey(
    Schema.String.annotate({ description: 'Describes total value of the account.' }),
  ),
  'Prdctd Pst-xpry Excss': Schema.optionalKey(
    Schema.String.annotate({ description: 'Displays predicted post-expiration account value.' }),
  ),
  'Lk Ahd Avlbl Fnds': Schema.optionalKey(
    Schema.String.annotate({
      description: 'This value reflects your available funds at the next margin change.',
    }),
  ),
  overnight_available: Schema.optionalKey(
    Schema.String.annotate({ description: 'Describes available funds for overnight trading.' }),
  ),
  overnight_excess: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
    }),
  ),
})
  .annotate({ description: 'Contains commodities specific fund values.' })
  .annotate({ identifier: 'funds' })

export type Funds = Schema.Schema.Type<typeof FundsSchema>

export const AvailableFundsResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Struct({
      current_available: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Describes currently avialable funds in your account for trading.',
        }),
      ),
      current_excess: Schema.optionalKey(
        Schema.String.annotate({ description: 'Describes total value of the account.' }),
      ),
      'Prdctd Pst-xpry Excss': Schema.optionalKey(
        Schema.String.annotate({
          description: 'Displays predicted post-expiration account value.',
        }),
      ),
      'Lk Ahd Avlbl Fnds': Schema.optionalKey(
        Schema.String.annotate({
          description: 'This value reflects your available funds at the next margin change.',
        }),
      ),
      'Lk Ahd Excss Lqdty': Schema.optionalKey(
        Schema.String.annotate({
          description:
            '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
        }),
      ),
      overnight_available: Schema.optionalKey(
        Schema.String.annotate({ description: 'Describes available funds for overnight trading.' }),
      ),
      overnight_excess: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
        }),
      ),
      buying_power: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Describes the total buying power of the account including existing balance with margin.',
        }),
      ),
      leverage: Schema.optionalKey(
        Schema.String.annotate({ description: 'Describes the total combined leverage.' }),
      ),
      'Lk Ahd Nxt Chng': Schema.optionalKey(
        Schema.String.annotate({
          description: "Describes when the next 'Look Ahead' calculation will take place.",
        }),
      ),
      day_trades_left: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Describes the number of trades remaining before flagging the Pattern Day Trader status. "Unlimited" is used for existing Pattern Day Traders.',
        }),
      ),
    }).annotate({ description: 'total values' }),
  ),
  'Crypto at Paxos': Schema.optionalKey(FundsSchema),
  commodities: Schema.optionalKey(FundsSchema),
  securities: Schema.optionalKey(
    Schema.Struct({
      current_available: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Describes currently avialable funds in your account for trading.',
        }),
      ),
      current_excess: Schema.optionalKey(
        Schema.String.annotate({ description: 'Describes total value of the account.' }),
      ),
      'Prdctd Pst-xpry Excss': Schema.optionalKey(
        Schema.String.annotate({
          description: 'Displays predicted post-expiration account value.',
        }),
      ),
      SMA: Schema.optionalKey(Schema.String),
      'Lk Ahd Avlbl Fnds': Schema.optionalKey(
        Schema.String.annotate({
          description: 'This value reflects your available funds at the next margin change.',
        }),
      ),
      'Lk Ahd Excss Lqdty': Schema.optionalKey(
        Schema.String.annotate({
          description:
            '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
        }),
      ),
      overnight_available: Schema.optionalKey(
        Schema.String.annotate({ description: 'Describes available funds for overnight trading.' }),
      ),
      overnight_excess: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
        }),
      ),
      leverage: Schema.optionalKey(
        Schema.String.annotate({ description: 'Describes the total combined leverage.' }),
      ),
    }).annotate({ description: 'Contains an overview of Security specific fund values.' }),
  ),
})
  .annotate({
    description: 'Contains a combined overview of Commidity, Security and Crypto fund values.',
  })
  .annotate({ identifier: 'availableFundsResponse' })

export type AvailableFundsResponse = Schema.Schema.Type<typeof AvailableFundsResponseSchema>

export const BondFiltersResponseSchema = Schema.Struct({
  bondFilters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        displayText: Schema.optionalKey(
          Schema.Literals(['Maturity Date', 'Issue Date', 'Coupon', 'Currency']).annotate({
            description:
              'An identifier used to document returned options/values. This can be thought of as a key value.',
          }),
        ),
        columnId: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Used for user interfaces. Internal use only.' }),
        ),
        options: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              text: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'In some instances, a text value will be returned, which indicates the standardized value format such as plaintext dates, rather than solely numerical values.',
                }),
              ),
              value: Schema.String.annotate({
                description:
                  'Returns value directly correlating to the displayText key. This may include exchange, maturity date, issue date, coupon, or currency.',
              }),
            }),
          ).annotate({
            description:
              'Contains all objects with values corresponding to the parent displayText key.',
          }),
        ),
      }),
    ).annotate({ description: 'Contains all filters pertaining to the given issuerId' }),
  ),
}).annotate({ identifier: 'bondFiltersResponse' })

export type BondFiltersResponse = Schema.Schema.Type<typeof BondFiltersResponseSchema>

export const BrokerageSessionInitRequestSchema = Schema.Struct({
  publish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'publish brokerage session token at the same time when brokerage session initialized. If set false, then session token should be published before calling init. Setting true is preferred way.',
    }),
  ),
  compete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if other brokerage sessions should be disconnected to prioritize this connection.',
    }),
  ),
}).annotate({ identifier: 'brokerageSessionInitRequest' })

export type BrokerageSessionInitRequest = Schema.Schema.Type<
  typeof BrokerageSessionInitRequestSchema
>

export const BrokerageSessionStatusSchema = Schema.Struct({
  authenticated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns whether your brokerage session is authenticated or not.',
    }),
  ),
  established: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns whether your brokerage session is fully established and ready to handle requests. Set to true when the login message is received from underlying brokerage infrastructure, indicating authentication is complete and account information is loaded.',
    }),
  ),
  competing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns whether you have a competing brokerage session in another connection.',
    }),
  ),
  connected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns whether you are connected to the gateway or not.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A message about your authenticate status if any.' }),
  ),
  MAC: Schema.optionalKey(Schema.String.annotate({ description: 'Device MAC information.' })),
  serverInfo: Schema.optionalKey(
    Schema.Struct({
      serverName: Schema.optionalKey(
        Schema.String.annotate({ description: 'IBKR server information. Internal use only.' }),
      ),
      serverVersion: Schema.optionalKey(
        Schema.String.annotate({ description: 'IBKR version information. Internal use only.' }),
      ),
    }),
  ),
  hardware_info: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client Portal use only.' }),
  ),
  fail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Returns the reason for failing to retrieve authentication status.',
    }),
  ),
}).annotate({ identifier: 'brokerageSessionStatus' })

export type BrokerageSessionStatus = Schema.Schema.Type<typeof BrokerageSessionStatusSchema>

export const TwsInvestDivestCashTransferSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account the cash transfer applies to.' }),
  ),
  amt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Amount of cash to transfer, expressed in `ccy`.' }),
  ),
  batchNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Batch grouping used to order the submitted transfers.' }),
  ),
  ccy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency of the cash transfer (ISO 4217).' }),
  ),
  destinationModel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Model receiving the cash.' }),
  ),
  sourceModel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Model supplying the cash (e.g. `Core` for the independent cash pool).',
    }),
  ),
})
  .annotate({
    description:
      'Cash transfer between a source and destination model produced by the TWS invest/divest planner.',
  })
  .annotate({ identifier: 'twsInvestDivestCashTransfer' })

export type TwsInvestDivestCashTransfer = Schema.Schema.Type<
  typeof TwsInvestDivestCashTransferSchema
>

export const CashAnalyzerResponseSchema = Schema.Struct({
  cashTransfers: Schema.optionalKey(
    Schema.Array(TwsInvestDivestCashTransferSchema).annotate({
      description: 'Cash transfers required by the current allocation plan.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Error message produced by the analyzer, or `null` if none.',
    }),
  ),
  fxconvorders: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'FX conversion orders required to fund the plan.',
    }),
  ),
  marginWarning: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the plan would trigger a margin warning.' }),
  ),
  reqID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Request identifier echoed from the originating request.' }),
  ),
  subscriptionStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Describes if the model is in polling mode.' }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Signifies that the analyzer completed successfully.' }),
  ),
  transfersInstructionId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      }),
  ),
})
  .annotate({
    description:
      'Response envelope returned by `/fa/model/cash-analyzer`, summarizing the cash transfers, FX conversion orders, and margin warnings for the currently pending model allocation plan.\n',
  })
  .annotate({ identifier: 'cashAnalyzerResponse' })

export type CashAnalyzerResponse = Schema.Schema.Type<typeof CashAnalyzerResponseSchema>

export const CategoryTreeResponseSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Struct({
      categoryId: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Category name.' })),
          parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier of parent category (if applicable).',
            }),
          ),
          markets: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: "Market contract's full name." }),
              ),
              symbol: Schema.optionalKey(
                Schema.String.annotate({ description: "Market contract's trading symbol." }),
              ),
              exchange: Schema.optionalKey(
                Schema.String.annotate({ description: "Market contract's listing exchange." }),
              ),
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Market contract identifier.' }),
              ),
            }).annotate({ description: 'List of affiliated markets (if applicable).' }),
          ),
        }).annotate({ description: 'Category identifier.' }),
      ),
    }).annotate({
      description: 'A JSON object containing all category IDs and their relevant information.',
    }),
  ),
}).annotate({ identifier: 'categoryTreeResponse' })

export type CategoryTreeResponse = Schema.Schema.Type<typeof CategoryTreeResponseSchema>

export const IndividualComboPositionSchema = Schema.Struct({
  acctId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IB accountId of an account with a position in the requested conid.',
    }),
  ),
  assetClass: Schema.optionalKey(
    Schema.String.annotate({ description: 'Asset class of the requested instrument.' }),
  ),
  avgCost: Schema.optionalKey(
    Schema.Number.annotate({ description: "The account's average cost for its position." }),
  ),
  avgPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: "The account's average price for its position." }),
  ),
  conExchMap: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  conid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'IB contract ID for the instrument.' }),
  ),
  contractDesc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable description of the instrument.' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency in which the instrument trades.' }),
  ),
  exchs: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  exerciseStyle: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Style of exercise for options.' }),
  ),
  expiry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Expiration of instrument, if applicable.' }),
  ),
  mktPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Current market price of the instrument, in the instrument's currency.",
    }),
  ),
  mktValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Current market value of the account's position in the instrument, in the instrument's currency.",
    }),
  ),
  multiplier: Schema.optionalKey(
    Schema.Number.annotate({ description: "Instrument's multiplier, if applicable." }),
  ),
  position: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Size of position in units of instrument.' }),
  ),
  putOrCall: Schema.optionalKey(
    Schema.Literals(['P', 'C', 'None']).annotate({
      description: 'The right of an options contract, if applicable.',
    }),
  ),
  realizedPnl: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Realized PnL for the instrument in the instrument's currency.",
    }),
  ),
  strike: Schema.optionalKey(
    Schema.String.annotate({ description: 'Strike price, if applicable. Returned as string.' }),
  ),
  undConid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Contract ID of underlying instrument, if applicable.' }),
  ),
  unrealizedPnl: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Unrealized PnL for the instrument in the account.' }),
  ),
}).annotate({ identifier: 'individualComboPosition' })

export type IndividualComboPosition = Schema.Schema.Type<typeof IndividualComboPositionSchema>

export const ComboPositionResponseSchema = Schema.Array(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ratio and conids included in the position.' }),
    ),
    legs: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          conid: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contract identifier of the given leg.' }),
          ),
          ratio: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Ratio of the leg compared to the quantity.' }),
          ),
        }),
      ).annotate({ description: 'List of the legs that make up a position.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Internal identifier of a combination position.' }),
    ),
    positions: Schema.optionalKey(
      Schema.Array(IndividualComboPositionSchema).annotate({
        description: 'List of the positions that make up a combination.',
      }),
    ),
  }),
)
  .annotate({ description: 'Array of objects each containing a single combo position.' })
  .annotate({ identifier: 'comboPositionResponse' })

export type ComboPositionResponse = Schema.Schema.Type<typeof ComboPositionResponseSchema>

export const ContractInfoSchema = Schema.Struct({
  cfi_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Classification of Financial Instrument codes' }),
  ),
  symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Underlying symbol' })),
  cusip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Returns the CUSIP for the given instrument. Only used in BOND trading.',
    }),
  ),
  expiry_full: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the expiration month of the contract.' }),
  ),
  con_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Indicates the contract identifier of the given contract.' }),
  ),
  maturity_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the final maturity date of the given contract.',
    }),
  ),
  industry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specific group of companies or businesses.' }),
  ),
  instrument_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Asset class of the instrument.' }),
  ),
  trading_class: Schema.optionalKey(
    Schema.String.annotate({ description: 'Designated trading class of the contract.' }),
  ),
  valid_exchanges: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma separated list of support exchanges or trading venues.',
    }),
  ),
  allow_sell_long: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allowed to sell shares you own.' }),
  ),
  is_zero_commission_security: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the contract supports zero commission trading.',
    }),
  ),
  local_symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: "Contract's symbol from primary exchange. For options it is the OCC symbol.",
    }),
  ),
  contract_clarification_type: Schema.optionalKey(Schema.String),
  classifier: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base currency contract is traded in.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the display name of the contract, as shown with Client Portal.',
    }),
  ),
  underlying_con_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Underlying contract identifier for the requested contract.' }),
  ),
  r_t_h: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the contract can be traded outside regular trading hours or not.',
    }),
  ),
  multiplier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates the multiplier of the contract.' }),
  ),
  underlying_issuer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates the issuer of the underlying.' }),
  ),
  contract_month: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates the year and month the contract expires.' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates the name of the company or index.' }),
  ),
  smart_available: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the contract can be smart routed or not.',
    }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the primary exchange for which the contract can be traded.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates the industry category of the instrument.' }),
  ),
}).annotate({ identifier: 'contractInfo' })

export type ContractInfo = Schema.Schema.Type<typeof ContractInfoSchema>

export const ContractRulesSchema = Schema.Struct({
  algoEligible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the contract can trade algos or not.' }),
  ),
  allOrNoneEligible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'indicates all or non option is eligible for given contract.',
    }),
  ),
  costReport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether or not a cost report has been requested (Client Portal only).',
    }),
  ),
  canTradeAcctIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Indicates permitted accountIDs that may trade the contract.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If rules information can not be received for any reason, it will be expressed here.',
    }),
  ),
  orderTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description: 'Indicates permitted order types for use with standard quantity trading.',
    }),
  ),
  ibAlgoTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'limit',
        'stop_limit',
        'lit',
        'trailing_stop_limit',
        'relative',
        'marketonclose',
        'limitonclose',
      ]),
    ).annotate({ description: 'Indicates permitted algo types for use with the given contract.' }),
  ),
  fraqTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'limit',
        'market',
        'stop',
        'stop_limit',
        'mit',
        'lit',
        'trailing_stop',
        'trailing_stop_limit',
      ]),
    ).annotate({ description: 'Indicates permitted order types for use with fractional trading.' }),
  ),
  forceOrderPreview: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the order preview is forced upon the user before submission.',
    }),
  ),
  cqtTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'limit',
        'market',
        'stop',
        'stop_limit',
        'mit',
        'lit',
        'trailing_stop',
        'trailing_stop_limit',
      ]),
    ).annotate({ description: 'Indicates accepted order types for use with cash quantity.' }),
  ),
  orderDefaults: Schema.optionalKey(
    Schema.Struct({
      LMT: Schema.optionalKey(
        Schema.Struct({
          LP: Schema.optionalKey(
            Schema.String.annotate({ description: 'Indicates a Limit Price default value.' }),
          ),
        }),
      ),
    }).annotate({ description: 'Indicates default order type for the given security type.' }),
  ),
  orderTypesOutside: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['limit', 'stop_limit', 'lit', 'trailing_stop_limit', 'relative']),
    ).annotate({
      description: 'Indicates permitted order types for use outside of regular trading hours.',
    }),
  ),
  defaultSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Default total quantity value for orders.' }),
  ),
  cashSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Default cash value quantity.' }),
  ),
  sizeIncrement: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Indicates quantity increase for the contract.' }),
  ),
  tifTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'Defines supported time in force values by order types.  Returned in the format of `{TIF}/{OrderType},{OrderType}`. If an `a` is displayed, the tif is supported with algos. If an `o` is displayed, the tif is supported outside of regular trading hours.\n',
      }),
    ).annotate({ description: 'Indicates allowed tif types supported for the contract.' }),
  ),
  fractionsInTif: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, fractional and cash-quantity support depends on the TIF.  Fractional size is allowed only if the selected tifTypes entry has fqt and the order type is in fraqTypes.  Cash quantity is allowed only if the entry has cqt and the order type is cqtTypes. When the field is absent, the existing behavior applies.\n',
    }),
  ),
  tifDefaults: Schema.optionalKey(
    Schema.Struct({
      TIF: Schema.optionalKey(
        Schema.Literals(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']).annotate({
          description: 'The default TIF type for orders.',
        }),
      ),
      SIZE: Schema.optionalKey(
        Schema.String.annotate({ description: 'The default size value for orders.' }),
      ),
      DEFAULT_ACCT: Schema.optionalKey(
        Schema.String.annotate({ description: 'default account (multi account only)' }),
      ),
      PMALGO: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      description:
        "Object containing details about your TIF value defaults. These defaults can be viewed and modified in TWS's within the Global Configuration.\n",
    }),
  ),
  limitPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Default limit price for the given contract.' }),
  ),
  stopPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Default stop price for the given contract.' }),
  ),
  orderOrigination: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Order origin designation for US securities options and Options Clearing Corporation',
    }),
  ),
  preview: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the order preview is required (for client portal only)',
    }),
  ),
  displaySize: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Standard display increment rule for the instrument.' }),
  ),
  fraqInt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Indicates decimal places for fractional order size.' }),
  ),
  cashCcy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates base currency for the instrument.' }),
  ),
  cashQtyIncr: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Indicates cash quantity increment rules.' }),
  ),
  priceMagnifier: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        "Signifies the magnifier of a given contract. This is separate from the price multiplier, and will typically return 'null'\n",
    }),
  ),
  negativeCapable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the value of the contract can be negative (true) or if it is always positive (false).',
    }),
  ),
  incrementType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Indicates the type of increment style.' }),
  ),
  incrementRules: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        lowerEdge: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
            }),
        ),
        increment: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The price of the instrument must be submitted as a mulitple of the increment value.',
            }),
        ),
      }),
    ).annotate({
      description: 'Indicates increment rule values including lowerEdge and increment value.',
    }),
  ),
  hasSecondary: Schema.optionalKey(Schema.Boolean),
  modTypes: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Lists the available order types supported when modifying the order.',
    }),
  ),
  increment: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Minimum increment values for prices' }),
  ),
  incrementDigits: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of decimal places to indicate the increment value.' }),
  ),
})
  .annotate({ description: 'detailed contract information' })
  .annotate({ identifier: 'contractRules' })

export type ContractRules = Schema.Schema.Type<typeof ContractRulesSchema>

export const CurrencyPairsSchema = Schema.Record(
  Schema.String,
  Schema.Array(
    Schema.Struct({
      symbol: Schema.optionalKey(
        Schema.String.annotate({ description: 'The official symbol of the given currency pair.' }),
      ),
      conid: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'The official contract identifier of the given currency pair.',
          }),
      ),
      ccyPair: Schema.optionalKey(
        Schema.String.annotate({ description: 'Returns the symbol counterpart.' }),
      ),
    }),
  ),
).annotate({ identifier: 'currencyPairs' })

export type CurrencyPairs = Schema.Schema.Type<typeof CurrencyPairsSchema>

export const DeliveryOptionsSchema = Schema.Struct({
  E: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        NM: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns the human readable device name.' }),
        ),
        I: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns the deice identifier.' }),
        ),
        UI: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns the unique device ID.' }),
        ),
        A: Schema.optionalKey(Schema.String.annotate({ description: 'Device is enabled or not.' })),
      }),
    ).annotate({ description: 'Returns an array of device information.' }),
  ),
  M: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Email option is enabled or not.' }),
  ),
}).annotate({ identifier: 'deliveryOptions' })

export type DeliveryOptions = Schema.Schema.Type<typeof DeliveryOptionsSchema>

export const DetailedContractInformationSchema = Schema.StructWithRest(
  Schema.Struct({
    currencyType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
      }),
    ),
    rc: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Returns the data identifier (Internal Use Only).' }),
    ),
    view: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Returns the accountIds being viewed and returned.',
      }),
    ),
    nd: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Returns the total data points.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Returns the request identifier, getPerformanceAllPeriods.',
      }),
    ),
    included: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Returns an array containing accounts reviewed.',
      }),
    ),
    pm: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Portfolio Measure. Used to indicate TWR or MWR values returned.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['currencyType', 'rc', 'view', 'nd', 'id', 'included', 'pm'].includes(key) ||
          Schema.is(
            Schema.toEncoded(
              Schema.StructWithRest(
                Schema.Struct({
                  lastSuccessfulUpdate: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Returns the datetime in EST of the last successful call to the /pa endpoint.',
                    }),
                  ),
                  start: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Returns the start date of the request range.',
                    }),
                  ),
                  periods: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Returns the valid period values returned by the /pa/allperiods endpoint.',
                    }),
                  ),
                  end: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Returns the end date of the request range.',
                    }),
                  ),
                  baseCurrency: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Clarifies the base currency of the primary accountId.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        [
                          'lastSuccessfulUpdate',
                          'start',
                          'periods',
                          'end',
                          'baseCurrency',
                        ].includes(key) ||
                        Schema.is(
                          Schema.toEncoded(
                            Schema.Struct({
                              cps: Schema.optionalKey(
                                Schema.Array(Schema.Number).annotate({
                                  description:
                                    'Returns the object containing the Cumulative performance data. Correlates to the same index position of data reutnred by the "nav" field.',
                                }),
                              ),
                              dates: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Returns the dates corresponding to the frequency of data.',
                                }),
                              ),
                              freq: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Returns the determining frequency of the data range.',
                                }),
                              ),
                              nav: Schema.optionalKey(
                                Schema.Array(Schema.Number).annotate({
                                  description:
                                    'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
                                }),
                              ),
                              startNav: Schema.optionalKey(
                                Schema.Struct({
                                  date: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "Returns the starting date for the current period's NAV range.",
                                    }),
                                  ),
                                  val: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.BigInt,
                                      Schema.Number.check(Schema.isInt()),
                                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                                    ])
                                      .pipe(
                                        Schema.decodeTo(
                                          Schema.BigInt,
                                          SchemaTransformation.transform({
                                            decode: (input) => BigInt(input),
                                            encode: (output) => output,
                                          }),
                                        ),
                                      )
                                      .check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      )
                                      .annotate({
                                        description:
                                          'Returns the inital NAV value of {Period Range} from the current date.',
                                      }),
                                  ),
                                }).annotate({
                                  description:
                                    'Returns the starting data for the current NAV details.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Returns the performance data for the given period value.',
                            }),
                          ),
                        )(value),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'Contains the relevant performance data for the specified accountId.',
                }),
            ),
          )(value),
      ),
    ),
  )
  .annotate({ identifier: 'detailedContractInformation' })

export type DetailedContractInformation = Schema.Schema.Type<
  typeof DetailedContractInformationSchema
>

export const DisclaimerInfoSchema = Schema.Struct({
  FC: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the Typecode for the given disclaimer.' }),
  ),
  DT: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the Disclaimer message.' }),
  ),
}).annotate({ identifier: 'disclaimerInfo' })

export type DisclaimerInfo = Schema.Schema.Type<typeof DisclaimerInfoSchema>

export const DynAccountSearchResponseSchema = Schema.Struct({
  matchedAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        accountId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Returns a matching account ID that corresponds to the matching value.',
          }),
        ),
        alias: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Returns the corresponding alias or alternative name for the specific account ID. May be a duplicate of the accountId value in most cases.',
          }),
        ),
        allocationId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Returns the allocation identifier used internally for the account.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Contains a series of objects that pertain to the account information requested.',
    }),
  ),
  pattern: Schema.optionalKey(
    Schema.String.annotate({ description: 'Displays the searchPattern used for the request.' }),
  ),
}).annotate({ identifier: 'dynAccountSearchResponse' })

export type DynAccountSearchResponse = Schema.Schema.Type<typeof DynAccountSearchResponseSchema>

export const ErrorOnlyResponseSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'error reason' })),
}).annotate({ identifier: 'errorOnlyResponse' })

export type ErrorOnlyResponse = Schema.Schema.Type<typeof ErrorOnlyResponseSchema>

export const ErrorResponse2Schema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'error reason' })),
  statusCode: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'mimic response status code' }),
  ),
}).annotate({ identifier: 'errorResponse' })

export type ErrorResponse2 = Schema.Schema.Type<typeof ErrorResponse2Schema>

export const FailedTickleResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'reason why tickle was accepted by not processed' }),
  ),
}).annotate({ identifier: 'failedTickleResponse' })

export type FailedTickleResponse = Schema.Schema.Type<typeof FailedTickleResponseSchema>

export const FeaturesSchema = Schema.Struct({
  symbol: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        symbol: Schema.optionalKey(
          Schema.String.annotate({ description: 'The requested symbol value.' }),
        ),
        conid: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Contract identifier for the specific symbol' }),
        ),
        underlyingConid: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: "Contract identifier for the future's underlying contract." }),
        ),
        expirationDate: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Expiration date of the specific future contract.' }),
        ),
        ltd: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Last trade date of the future contract.' }),
        ),
        shortFuturesCutOff: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Represents the final day for contract rollover for shorted futures.',
            }),
        ),
        longFuturesCutOff: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Represents the final day for contract rollover for long futures.',
            }),
        ),
      }),
    ).annotate({
      description:
        'Displayed as the string of your symbol Contains a series of objects for each symbol that matches the requested.\n',
    }),
  ),
}).annotate({ identifier: 'features' })

export type Features = Schema.Schema.Type<typeof FeaturesSchema>

export const ForecastDetailsResponseSchema = Schema.Struct({
  conid_yes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Contract identifier of "yes" contract' }),
  ),
  conid_no: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Contract identifier of "no" contract' }),
  ),
  question: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Contract question (i.e. "Will this happen on this date?")',
    }),
  ),
  side: Schema.optionalKey(
    Schema.String.annotate({ description: '"Y" or "N", yes or no contract.' }),
  ),
  strike_label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Strike label to display.' }),
  ),
  strike: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Contract strike.' }),
  ),
  exchange: Schema.optionalKey(Schema.String.annotate({ description: 'Contract exchange.' })),
  expiration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contract expiration date in YYYYMMDD format.' }),
  ),
  symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Contract symbol.' })),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The affiliated market category declared in /forecast/category/tree.',
    }),
  ),
  logo_category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Logo category to use in logo service to get image.' }),
  ),
  measured_period: Schema.optionalKey(Schema.String.annotate({ description: 'measured period' })),
  market_name: Schema.optionalKey(
    Schema.String.annotate({ description: "name of contract's market." }),
  ),
  underlying_conid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Immediate underlier to contract (i.e. future conid for FOPs)' }),
  ),
  payout: Schema.optionalKey(Schema.Number.annotate({ description: 'Ratio of payout scaling.' })),
}).annotate({ identifier: 'forecastDetailsResponse' })

export type ForecastDetailsResponse = Schema.Schema.Type<typeof ForecastDetailsResponseSchema>

export const ForecastMarketResponseSchema = Schema.Struct({
  market_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Market contract identifier.' }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Exchange that was passed in request or determined internally.',
    }),
  ),
  symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Market symbol.' })),
  logo_category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Logo category to use in logo service to retrieve image.',
    }),
  ),
  exclude_historical_data: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether UI should or should not display underlying chart.',
    }),
  ),
  payout: Schema.optionalKey(Schema.Number.annotate({ description: 'Ratio of payout scaling.' })),
  contracts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        conid: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Market contract identifier.' }),
        ),
        side: Schema.optionalKey(
          Schema.String.annotate({ description: '"Y" or "N" denoting a Yes or No contract.' }),
        ),
        expiration: Schema.optionalKey(
          Schema.String.annotate({ description: 'Contract expiration date in YYYYMMDD format.' }),
        ),
        strike: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Contract strike price.' }),
        ),
        strike_label: Schema.optionalKey(
          Schema.String.annotate({ description: 'Strike label to display.' }),
        ),
        expiry_label: Schema.optionalKey(
          Schema.String.annotate({ description: 'Label UI to show for the expiration tabs.' }),
        ),
        underlying_conid: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Immediate underlier to contract (i.e. future conid for FOPs).',
            }),
        ),
        time_specifier: Schema.optionalKey(
          Schema.String.annotate({ description: 'Specified date of expiration.' }),
        ),
      }),
    ).annotate({ description: 'List of contracts matching the requested market.' }),
  ),
}).annotate({ identifier: 'forecastMarketResponse' })

export type ForecastMarketResponse = Schema.Schema.Type<typeof ForecastMarketResponseSchema>

export const ForecastRulesResponseSchema = Schema.Struct({
  asset_class: Schema.optionalKey(Schema.String.annotate({ description: 'Product asset class.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Long product description.' }),
  ),
  market_name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the contract's market." }),
  ),
  measured_period: Schema.optionalKey(
    Schema.String.annotate({ description: 'Measured period of the contract.' }),
  ),
  threshold: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Either strike or strike label depending on contract type.',
    }),
  ),
  source_agency: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the contract's source agency." }),
  ),
  data_and_resolution_link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to data from source agency.' }),
  ),
  last_trade_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last trade time in epoch seconds.' }),
  ),
  product_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product code (symbol).' }),
  ),
  market_rules_link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to market rules document.' }),
  ),
  release_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Release time in epoch seconds.' }),
  ),
  payout_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Payout time in epoch seconds.' }),
  ),
  payout: Schema.optionalKey(Schema.String.annotate({ description: 'Formatted payout amount.' })),
  price_increment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Formatted price increment amount.' }),
  ),
  exchange_timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exchange timezone.' }),
  ),
}).annotate({ identifier: 'forecastRulesResponse' })

export type ForecastRulesResponse = Schema.Schema.Type<typeof ForecastRulesResponseSchema>

export const ForecastSchedulesResponseSchema = Schema.Struct({
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exchange timezone of event contract.' }),
  ),
  trading_schedules: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        day_of_week: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Provides the day of the week corresponding to the trading schedule.',
          }),
        ),
        trading_times: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              open: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The opening time for the given trading session.',
                }),
              ),
              close: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The closing time for the given trading session.',
                }),
              ),
            }),
          ).annotate({
            description:
              'List containing the opening times for the event contract. Multiple trading blocks may be returned if the contract has an intraday trading closure.',
          }),
        ),
      }),
    ).annotate({ description: 'List containing trading objects for each date.' }),
  ),
}).annotate({ identifier: 'forecastSchedulesResponse' })

export type ForecastSchedulesResponse = Schema.Schema.Type<typeof ForecastSchedulesResponseSchema>

export const FyiEnableDeviceOptionSchema = Schema.Struct({
  deviceName: Schema.optionalKey(Schema.String),
  deviceId: Schema.optionalKey(Schema.String),
  uiName: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'enable or disable device' })),
}).annotate({ identifier: 'fyiEnableDeviceOption' })

export type FyiEnableDeviceOption = Schema.Schema.Type<typeof FyiEnableDeviceOptionSchema>

export const FyiSettingsSchema = Schema.Array(
  Schema.Struct({
    A: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Returns ony if the subscription can be disabled/enabled manually. See /fyi/settings/{typecode} for how to enable/disable.\n',
        }),
    ),
    FC: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Fyi code for enabling or disabling the notification.',
      }),
    ),
    H: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Disclaimer if the notification was read.' }),
    ),
    FD: Schema.optionalKey(
      Schema.String.annotate({ description: 'Returns a detailed description of the topic.' }),
    ),
    FN: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Returns a human readable title for the notification.',
      }),
    ),
  }),
).annotate({ identifier: 'fyiSettings' })

export type FyiSettings = Schema.Schema.Type<typeof FyiSettingsSchema>

export const FyiVTSchema = Schema.Struct({
  V: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns 1 to state message was acknowledged.' }),
  ),
  T: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the time in ms to complete the edit.' }),
  ),
}).annotate({ identifier: 'fyiVT' })

export type FyiVT = Schema.Schema.Type<typeof FyiVTSchema>

export const GetInvestedAccountsSummarySchema = Schema.Struct({
  accountList: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        account: Schema.optionalKey(
          Schema.String.annotate({ description: 'Account identifier (account number)' }),
        ),
        accountModelNlv: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Net liquidation value for positions in the current model portfolio',
          }),
        ),
        accountOtherModelsNlv: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Net liquidation value for positions in other model portfolios',
          }),
        ),
        alias: Schema.optionalKey(
          Schema.String.annotate({
            description: 'User-defined alias for the account (empty string if not set)',
          }),
        ),
        baseCcyAccount: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Base currency for this account (ISO 4217 currency code)',
          }),
        ),
        baseCcyAccountPrecision: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Precision for the account base currency (decimal places)',
          }),
        ),
        exchangeRate: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Exchange rate from account base currency to master base currency',
          }),
        ),
        cashInIndependentNlv: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Individual cash net liquidation value in base currency',
          }),
        ),
        positionsInIndependentNlv: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Individual position net liquidation value in base currency',
          }),
        ),
        nlv: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Total net liquidation value (cash + positions) in base currency',
          }),
        ),
      }),
    ).annotate({
      description: 'Array of account details with net liquidation values and currency information',
    }),
  ),
  baseCcyMaster: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Base currency for the master account (ISO 4217 currency code)',
    }),
  ),
  baseCcyMasterPrecision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Precision for the master account base currency (decimal places)',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Model portfolio identifier associated with this account list',
    }),
  ),
  reqID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unique request identifier for tracking API calls' }),
  ),
  subscriptionStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
      .annotate({ description: 'Market data subscription status (1 = active, 0 = inactive)' }),
  ),
}).annotate({ identifier: 'getInvestedAccountsSummary' })

export type GetInvestedAccountsSummary = Schema.Schema.Type<typeof GetInvestedAccountsSummarySchema>

export const IndividualPositionSchema = Schema.Struct({
  acctId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IB accountId of an account with a position in the requested conid.',
    }),
  ),
  allExchanges: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma separated all exchanges on which the instrument trades.',
    }),
  ),
  assetClass: Schema.optionalKey(
    Schema.String.annotate({ description: 'Asset class of the requested instrument.' }),
  ),
  avgCost: Schema.optionalKey(
    Schema.Number.annotate({ description: "The account's average cost for its position." }),
  ),
  avgPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: "The account's average price for its position." }),
  ),
  baseAvgCost: Schema.optionalKey(
    Schema.Number.annotate({ description: "Average cost in the account's base currency." }),
  ),
  baseAvgPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: "Average price in the account's base currency." }),
  ),
  baseMktPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Market price of instrument in the account's base currency.",
    }),
  ),
  baseMktValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Market value of the position in the account's base currency.",
    }),
  ),
  baseRealizedPnl: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Realized PnL for the instrument in the account's base currency.",
    }),
  ),
  baseUnrealizedPnl: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Unrealized PnL for the instrument in the account's base currency.",
    }),
  ),
  chineseName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Chinese name of the instrument.' }),
  ),
  conExchMap: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  conid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'IB contract ID for the instrument.' }),
  ),
  contractDesc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable description of the instrument.' }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country in which the instrument is issued.' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency in which the instrument trades.' }),
  ),
  displayRule: Schema.optionalKey(
    Schema.Struct({
      displayRuleStep: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            decimalDigits: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'Number of decimal digits to display.' }),
            ),
            lowerEdge: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Lower edge from which the display rule is effective.',
              }),
            ),
            wholeDigits: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'Number of integer digits to display.' }),
            ),
          }).annotate({ description: 'A single display rule increment.' }),
        ).annotate({
          description: 'Array containing objects corresponding to display rule increments.',
        }),
      ),
      magnification: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Magnifier applied to pricing, if applicable.' }),
      ),
    }).annotate({
      description:
        'Object defining minimum increments used in displaying market data for the instrument.',
    }),
  ),
  exchs: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  exerciseStyle: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Style of exercise for options.' }),
  ),
  expiry: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Expiration of instrument, if applicable.',
    }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full display name of the instrument.' }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({ description: 'Industry sub-categorization of the instrument.' }),
  ),
  hasOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether instrument has options contracts available for trading at IB.',
    }),
  ),
  incrementRules: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        increment: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The pricing increment.' }),
        ),
        lowerEdge: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Lower edge from which the price increment rule is effective.',
          }),
        ),
      }).annotate({ description: 'Objects describing a single increment rule.' }),
    ).annotate({
      description: 'Array containing increment rules used when pricing orders for the instrument.',
    }),
  ),
  isEventContract: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the instrument is an Event Contract.',
    }),
  ),
  isUS: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the instrument is issued in the US.',
    }),
  ),
  lastTradingDay: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last day of trading in the instrument, if applicable. Formatted `YYYYMMDD`.',
    }),
  ),
  listingExchange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The exchange on which the instrument is listed, or the primary exchange recognized by IB for the instrument.',
    }),
  ),
  mktPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Current market price of the instrument, in the instrument's currency.",
    }),
  ),
  mktValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Current market value of the account's position in the instrument, in the instrument's currency.",
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the model portfolio in which the account is invested that contributes this position.',
    }),
  ),
  multiplier: Schema.optionalKey(
    Schema.Number.annotate({ description: "Instrument's multiplier, if applicable." }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Formal name of the entity or asset to which the instrument relates.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Maximum number of accounts that can be returned in a single request.',
      }),
  ),
  position: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Size of position in units of instrument.' }),
  ),
  putOrCall: Schema.optionalKey(
    Schema.Literals(['P', 'C']).annotate({
      description: 'The right of an options contract, if applicable.',
    }),
  ),
  realizedPnl: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Realized PnL for the instrument in the instrument's currency.",
    }),
  ),
  sector: Schema.optionalKey(
    Schema.String.annotate({ description: 'Industry sector categorization of the instrument.' }),
  ),
  sectorGroup: Schema.optionalKey(
    Schema.String.annotate({ description: 'Industry sub-categorization of the instrument.' }),
  ),
  strike: Schema.optionalKey(
    Schema.String.annotate({ description: 'Strike price, if applicable. Returned as string.' }),
  ),
  ticker: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol associated with the instrument.' }),
  ),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Time taken to retrieve position data in milliseconds.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of instrument, used to differentiate classes, if applicable.',
    }),
  ),
  undConid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Contract ID of underlying instrument, if applicable.' }),
  ),
  unrealizedPnl: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Unrealized PnL for the instrument in the account.' }),
  ),
})
  .annotate({ description: "A specific account's position in the requested conid." })
  .annotate({ identifier: 'individualPosition' })

export type IndividualPosition = Schema.Schema.Type<typeof IndividualPositionSchema>

export const IndividualPositionArraySchema = Schema.Array(IndividualPositionSchema).annotate({
  identifier: 'individualPositionArray',
})

export type IndividualPositionArray = Schema.Schema.Type<typeof IndividualPositionArraySchema>

export const SingleHistoricalBarBidAskSchema = Schema.Struct({
  o: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Opening value of the bar. Indicates the time average bid during the bar.',
    }),
  ),
  c: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Closing value of the bar. Indicates the time average ask during the bar.',
    }),
  ),
  h: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'High value of the bar. Indicates the highest ask price during the bar.',
    }),
  ),
  l: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Low value of the bar. Indicates the lowest bid price during the bar.',
    }),
  ),
  v: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Volume value of the bar. Always returns 0.' }),
  ),
  t: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp of the start (chronologically earlier) of the bar.',
      }),
  ),
})
  .annotate({ description: 'Object containing Bid and Ask data for a single OHLC bar.' })
  .annotate({ identifier: 'singleHistoricalBarBidAsk' })

export type SingleHistoricalBarBidAsk = Schema.Schema.Type<typeof SingleHistoricalBarBidAskSchema>

export const IserverHistoryBidAskResponseSchema = Schema.Struct({
  serverId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal use. Identifier of the request.' }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of the request instrument.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description or company name of the instrument.' }),
  ),
  priceFactor: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Used to scale Client Portal chart Y-axis.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
    }),
  ),
  timePeriod: Schema.optionalKey(
    Schema.String.annotate({ description: 'The client-specified period value.' }),
  ),
  barLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The client-specified bar width, represented in seconds.' }),
  ),
  mdAvailability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
    }),
  ),
  outsideRth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether data from outside regular trading hours is included in the response.',
    }),
  ),
  tradingDayDuration: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "Length of instrument's trading day in seconds." }),
  ),
  volumeFactor: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Used to scale volume histograms.' }),
  ),
  priceDisplayRule: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Governs application of pricing display rule.' }),
  ),
  priceDisplayValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal use. Governs rendering of displayed pricing.',
    }),
  ),
  chartPanStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
    }),
  ),
  direction: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literal(-1n)))
      .annotate({
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      }),
  ),
  negativeCapable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether instrument is capable of negative pricing.',
    }),
  ),
  messageVersion: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Reflects the version of the response schema used.' }),
  ),
  travelTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal time in flight to serve the request.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(SingleHistoricalBarBidAskSchema).annotate({
      description: 'Array containing OHLC bars for the requested period.',
    }),
  ),
  points: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Count of the number of bars returned in the data array.' }),
  ),
  mktDataDelay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      }),
  ),
})
  .annotate({
    description: 'Object containing the requested historical data and related metadata.',
  })
  .annotate({ identifier: 'iserverHistoryBidAskResponse' })

export type IserverHistoryBidAskResponse = Schema.Schema.Type<
  typeof IserverHistoryBidAskResponseSchema
>

export const SingleHistoricalBarLastSchema = Schema.Struct({
  o: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Opening value of the bar. Indicates first traded price of the bar.',
    }),
  ),
  c: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Closing value of the bar. Indicates the final traded price of the bar.',
    }),
  ),
  h: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'High value of the bar. Indicates the highest traded price of the bar.',
    }),
  ),
  l: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Low value of the bar. Indicates the lowest traded price of the bar.',
    }),
  ),
  v: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Volume value of the bar, returned only for "Last" barType.',
    }),
  ),
  t: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp of the start (chronologically earlier) of the bar.',
      }),
  ),
})
  .annotate({ description: 'Object containing Last or Trades data for a single OHLC bar.' })
  .annotate({ identifier: 'singleHistoricalBarLast' })

export type SingleHistoricalBarLast = Schema.Schema.Type<typeof SingleHistoricalBarLastSchema>

export const IserverHistoryLastResponseSchema = Schema.Struct({
  serverId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal use. Identifier of the request.' }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of the request instrument.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description or company name of the instrument.' }),
  ),
  priceFactor: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Used to scale Client Portal chart Y-axis.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
    }),
  ),
  timePeriod: Schema.optionalKey(
    Schema.String.annotate({ description: 'The client-specified period value.' }),
  ),
  barLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The client-specified bar width, represented in seconds.' }),
  ),
  mdAvailability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
    }),
  ),
  outsideRth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether data from outside regular trading hours is included in the response.',
    }),
  ),
  tradingDayDuration: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "Length of instrument's trading day in seconds." }),
  ),
  volumeFactor: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Used to scale volume histograms.' }),
  ),
  priceDisplayRule: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Governs application of pricing display rule.' }),
  ),
  priceDisplayValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal use. Governs rendering of displayed pricing.',
    }),
  ),
  chartPanStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
    }),
  ),
  direction: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literal(-1n)))
      .annotate({
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      }),
  ),
  negativeCapable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether instrument is capable of negative pricing.',
    }),
  ),
  messageVersion: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Reflects the version of the response schema used.' }),
  ),
  travelTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal time in flight to serve the request.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(SingleHistoricalBarLastSchema).annotate({
      description: 'Array containing OHLC bars for the requested period.',
    }),
  ),
  points: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Count of the number of bars returned in the data array.' }),
  ),
  mktDataDelay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      }),
  ),
})
  .annotate({
    description: 'Object containing the requested historical data and related metadata.',
  })
  .annotate({ identifier: 'iserverHistoryLastResponse' })

export type IserverHistoryLastResponse = Schema.Schema.Type<typeof IserverHistoryLastResponseSchema>

export const SingleHistoricalBarMidpointSchema = Schema.Struct({
  o: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Opening value of the bar. Indicates the starting midpoint price traded price during the bar.',
    }),
  ),
  c: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Closing value of the bar. Indicates the last midpoint price traded price during the bar.',
    }),
  ),
  h: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'High value of the bar. Indicates the highest midpoint price traded price during the bar.',
    }),
  ),
  l: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Low value of the bar. Indicates the lowest midpoint price traded price during the bar.',
    }),
  ),
  v: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Volume value of the bar. Always returns 0.' }),
  ),
  t: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp of the start (chronologically earlier) of the bar.',
      }),
  ),
})
  .annotate({ description: 'Object containing Midpoint data for a single OHLC bar.' })
  .annotate({ identifier: 'singleHistoricalBarMidpoint' })

export type SingleHistoricalBarMidpoint = Schema.Schema.Type<
  typeof SingleHistoricalBarMidpointSchema
>

export const IserverHistoryMidpointResponseSchema = Schema.Struct({
  serverId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal use. Identifier of the request.' }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of the request instrument.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description or company name of the instrument.' }),
  ),
  priceFactor: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Used to scale Client Portal chart Y-axis.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
    }),
  ),
  high: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
    }),
  ),
  low: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
    }),
  ),
  timePeriod: Schema.optionalKey(
    Schema.String.annotate({ description: 'The client-specified period value.' }),
  ),
  barLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The client-specified bar width, represented in seconds.' }),
  ),
  mdAvailability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
    }),
  ),
  outsideRth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether data from outside regular trading hours is included in the response.',
    }),
  ),
  tradingDayDuration: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "Length of instrument's trading day in seconds." }),
  ),
  volumeFactor: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Used to scale volume histograms.' }),
  ),
  priceDisplayRule: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Governs application of pricing display rule.' }),
  ),
  priceDisplayValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal use. Governs rendering of displayed pricing.',
    }),
  ),
  chartPanStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
    }),
  ),
  direction: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literal(-1n)))
      .annotate({
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      }),
  ),
  negativeCapable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether instrument is capable of negative pricing.',
    }),
  ),
  messageVersion: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal use. Reflects the version of the response schema used.' }),
  ),
  travelTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal time in flight to serve the request.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(SingleHistoricalBarMidpointSchema).annotate({
      description: 'Array containing OHLC bars for the requested period.',
    }),
  ),
  points: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Count of the number of bars returned in the data array.' }),
  ),
  mktDataDelay: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      }),
  ),
})
  .annotate({
    description: 'Object containing the requested historical data and related metadata.',
  })
  .annotate({ identifier: 'iserverHistoryMidpointResponse' })

export type IserverHistoryMidpointResponse = Schema.Schema.Type<
  typeof IserverHistoryMidpointResponseSchema
>

export const IserverScannerParamsSchema = Schema.Struct({
  scan_type_list: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        display_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Human readable name for the scanner "type"' }),
        ),
        code: Schema.optionalKey(
          Schema.String.annotate({ description: 'Value used for the market scanner request.' }),
        ),
        instruments: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description: 'Returns all instruments the scanner type can be used with.',
          }),
        ),
      }),
    ).annotate({ description: 'Contains all values used as the scanner "type" in the request.' }),
  ),
  instrument_list: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        display_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Human readable representation of the instrument type.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Value used for the market scanner request.' }),
        ),
        filters: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              'Returns an array of all filters uniquely avaliable to that instrument type.',
          }),
        ),
      }),
    ).annotate({
      description: 'Contains all values relevant to the scanner "instrument" request field.',
    }),
  ),
  filter_list: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Returns the group of filters the request is affiliated with.',
          }),
        ),
        display_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Returns the human-readable identifier for the filter.',
          }),
        ),
        code: Schema.optionalKey(
          Schema.String.annotate({ description: 'Value used for the market scanner request.' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Returns the type of value to be used in the request. This can indicate a range based value, or if it should be a single value.',
          }),
        ),
        combo_values: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              default: Schema.optionalKey(Schema.Boolean),
              vendor: Schema.optionalKey(Schema.Struct({})),
            }),
          ).annotate({ description: 'combo values when type equals to combo' }),
        ),
      }),
    ),
  ),
  location_tree: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        display_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Returns the overarching instrument type to designate the location.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Returns the code value of the market scanner instrument type value.',
          }),
        ),
        locations: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              display_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Returns the human-readable value of the market scanner's location value.",
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Returns the code value of the market scanner location value.',
                }),
              ),
              locations: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    display_name: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ).annotate({
      description:
        'Contains all values relevant to the location field of the market scanner request.',
    }),
  ),
}).annotate({ identifier: 'iserverScannerParams' })

export type IserverScannerParams = Schema.Schema.Type<typeof IserverScannerParamsSchema>

export const IserverScannerRunRequestSchema = Schema.Struct({
  instrument: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Instrument type as the target of the market scanner request. Found in the "instrument_list" section of the /iserver/scanner/params response.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Scanner value the market scanner is sorted by. Based on the "scan_type_list" section of the /iserver/scanner/params response.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location value the market scanner is searching through. Based on the "location_tree" section of the /iserver/scanner/params response.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Code value of the filter. Based on the "code" value within the "filter_list" section of the /iserver/scanner/params response.',
          }),
        ),
        value: Schema.optionalKey(
          Schema.Union([
            Schema.String,
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            Schema.Boolean,
            Schema.Number,
          ]).annotate({ description: 'Value corresponding to the input for "code".' }),
        ),
      }),
    ).annotate({ description: 'Contains any additional filters that should apply to response.' }),
  ),
}).annotate({ identifier: 'iserverScannerRunRequest' })

export type IserverScannerRunRequest = Schema.Schema.Type<typeof IserverScannerRunRequestSchema>

export const IserverScannerRunResponseSchema = Schema.Struct({
  contracts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        server_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Contract's index in relation to the market scanner type's sorting priority.",
          }),
        ),
        column_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Always returned for the first contract.' }),
        ),
        symbol: Schema.optionalKey(
          Schema.String.annotate({ description: "Returns the contract's ticker symbol." }),
        ),
        conidex: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns the contract ID of the contract.' }),
        ),
        con_id: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Returns the contract ID of the contract.' }),
        ),
        available_chart_periods: Schema.optionalKey(
          Schema.String.annotate({ description: 'Internal Use Only' }),
        ),
        company_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns the company long name.' }),
        ),
        contract_description_1: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'For derivatives like Futures, the local symbol of the contract will be returned.',
          }),
        ),
        listing_exchange: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Returns the primary listing exchange of the contract.',
          }),
        ),
        sec_type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns the security type of the contract.' }),
        ),
      }),
    ).annotate({ description: 'Contains contracts related to the market scanner request.' }),
  ),
  scan_data_column_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal Use Only' }),
  ),
}).annotate({ identifier: 'iserverScannerRunResponse' })

export type IserverScannerRunResponse = Schema.Schema.Type<typeof IserverScannerRunResponseSchema>

export const IserverSnapshotSchema = Schema.Array(Schema.Union([Schema.Unknown]))
  .annotate({ description: 'Returns an object for each conId requested.' })
  .annotate({ identifier: 'iserverSnapshot' })

export type IserverSnapshot = Schema.Schema.Type<typeof IserverSnapshotSchema>

export const LedgerSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    acctcode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The Account ID of the requested account.' }),
    ),
    cashbalance: Schema.optionalKey(
      Schema.Number.annotate({ description: "The given account's cash balance in this currency." }),
    ),
    cashbalancefxsegment: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The given account's cash balance in its dedicated forex segment in this currency, if applicable.",
      }),
    ),
    commoditymarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Market value of the given account's commodity positions in this currency.",
      }),
    ),
    corporatebondsmarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Market value of the given account's corporate bond positions in this currency.",
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter name of the currency reflected by this object, or 'BASE' for the account's base currency.",
      }),
    ),
    dividends: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The given account's receivable (not yet disbursed) dividend balance in this currency.",
      }),
    ),
    exchangerate: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: "Exchange rate of this currency relative to the account's base currency.",
        }),
    ),
    funds: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The value of the given account's mutual fund holdings in this currency.",
      }),
    ),
    futuremarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Market value of the given account's futures positions in this currency.",
      }),
    ),
    futureoptionmarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Market value of the given account's futures options positions in this currency.",
      }),
    ),
    futuresonlypnl: Schema.optionalKey(
      Schema.Number.annotate({
        description: "PnL of the given account's futures positions in this currency.",
      }),
    ),
    interest: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The given account's receivable interest balance in this currency.",
      }),
    ),
    issueroptionsmarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Market value of the given account's issuer options positions in this currency.",
      }),
    ),
    key: Schema.optionalKey(
      Schema.Literal('LedgerList').annotate({
        description: "Identifies the nature of data. Always takes values 'LedgerList'.",
      }),
    ),
    moneyfunds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The value of the given account's money market fund holdings in this currency.",
      }),
    ),
    netliquidationvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The given account's net liquidation value of positions in this currency.",
      }),
    ),
    realizedpnl: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The given account's realized PnL for positions in this currency.",
      }),
    ),
    secondkey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Additional identifier of the currency reflected in this object. Always matches 'currency' field.",
      }),
    ),
    sessionid: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    settledcash: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The given account's settled cash balance in this currency.",
      }),
    ),
    severity: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    stockmarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Market value of the given account's stock positions in this currency.",
      }),
    ),
    stockoptionmarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Market value of the given account's stock options positions in this currency.",
      }),
    ),
    tbillsmarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Market value of the given account's treasury bill positions in this currency.",
      }),
    ),
    tbondsmarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Market value of the given account's treasury bond positions in this currency.",
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Timestamp of retrievable of this account ledger data.' }),
    ),
    unrealizedpnl: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The given account's unrealied PnL for positions in this currency.",
      }),
    ),
    warrantsmarketvalue: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Market value of the given account's warrant positions in this currency.",
      }),
    ),
  }).annotate({
    description:
      "Object describing the account's balances in its base currency, by asset class and account segments. Will be duplicated by another object in response bearing the currency's name.",
  }),
)
  .annotate({
    description:
      "Contains objects reflecting all currencies in which the account's positions trade.",
  })
  .annotate({ identifier: 'ledger' })

export type Ledger = Schema.Schema.Type<typeof LedgerSchema>

export const LiveOrdersResponseSchema = Schema.Struct({
  orders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        account: Schema.optionalKey(
          Schema.String.annotate({ description: 'IB account ID to which the order was placed.' }),
        ),
        acct: Schema.optionalKey(
          Schema.String.annotate({ description: 'IB account ID to which the order was placed.' }),
        ),
        avgPrice: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Average price of fills against the order, if any.',
          }),
        ),
        bgColor: Schema.optionalKey(
          Schema.String.annotate({ description: "Internal use. IB's UI background color in hex." }),
        ),
        cashCcy: Schema.optionalKey(
          Schema.String.annotate({
            description: "Currency of the order ticket's Cash Quantity, if applicable.",
          }),
        ),
        companyName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Name of business associated with instrument, or otherwise description of instrument.',
          }),
        ),
        conid: Schema.optionalKey(
          Schema.String.annotate({ description: "Contract ID of the order's instrument." }),
        ),
        conidex: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Contract ID and routing destination in format 123456@EXCHANGE.',
          }),
        ),
        description1: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Descriptive text, or additional details that specific the instrument.',
          }),
        ),
        description2: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Only present for derivatives. Shows Expiry, Strike, Right, And Exchange information.',
          }),
        ),
        exchange: Schema.optionalKey(
          Schema.String.annotate({ description: 'Routing destination of the order ticket.' }),
        ),
        fgColor: Schema.optionalKey(
          Schema.String.annotate({ description: "Internal use. IB's UI foreground color in hex." }),
        ),
        filledQuantity: Schema.optionalKey(
          Schema.String.annotate({ description: 'Quantity filled in units of the instrument.' }),
        ),
        isEventTrading: Schema.optionalKey(
          Schema.Literals(['0', '1']).annotate({
            description: 'Indicates whether the order ticket is an Event Trading order.',
          }),
        ),
        lastExecutionTime: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Time of last execution against the order in format YYMMDDhhmmss.',
          }),
        ),
        lastExecutionTime_r: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unix timestamp of the last execution against the order.',
          }),
        ),
        listingExchange: Schema.optionalKey(
          Schema.String.annotate({ description: 'Exchange on which the instrument is listed.' }),
        ),
        orderDesc: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Human-readable shorthand rendering of the order ticket.',
          }),
        ),
        orderId: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'IB-assigned order identifier.' }),
        ),
        orderType: Schema.optionalKey(
          Schema.String.annotate({ description: 'Order type of a working order ticket.' }),
        ),
        order_cancellation_by_system_reason: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Only present for Cancelled orders. Provides the reason for order to have been cancelled or rejected by the system.\n',
          }),
        ),
        order_ccp_status: Schema.optionalKey(
          Schema.String.annotate({ description: 'IB internal order status.' }),
        ),
        origOrderType: Schema.optionalKey(
          Schema.String.annotate({ description: 'Order type of a filled order.' }),
        ),
        price: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Price of the order, if applicable to the order type.',
          }),
        ),
        remainingQuantity: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Quantity remaining to be filled in units of the instrument.',
          }),
        ),
        secType: Schema.optionalKey(
          Schema.String.annotate({ description: 'Asset class of the instrument.' }),
        ),
        side: Schema.optionalKey(Schema.String.annotate({ description: 'Side of the order.' })),
        sizeAndFills: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Human-readable shorthand rendering of the filled and total quantities of the order.',
          }),
        ),
        status: Schema.optionalKey(
          Schema.Literals([
            'Inactive',
            'PendingSubmit',
            'PreSubmitted',
            'Submitted',
            'Filled',
            'PendingCancel',
            'Cancelled',
            'WarnState',
          ]).annotate({ description: 'Status of the order ticket.' }),
        ),
        supportsTaxOpt: Schema.optionalKey(
          Schema.Literals(['0', '1']).annotate({
            description: "Indicates whether the order is supported by IB's Tax Optimization tool.",
          }),
        ),
        taxOptimizerId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Tax Optimizer id, identifies set of tax lots selected, for gains and losses management.',
          }),
        ),
        ticker: Schema.optionalKey(
          Schema.String.annotate({ description: 'Symbol or base product code of the instrument.' }),
        ),
        timeInForce: Schema.optionalKey(
          Schema.String.annotate({ description: 'Time of force of the order.' }),
        ),
        totalCashSize: Schema.optionalKey(
          Schema.String.annotate({ description: 'Total size of a cash quantity order.' }),
        ),
        totalSize: Schema.optionalKey(
          Schema.String.annotate({
            description: "Total size of an order in the instrument's units.",
          }),
        ),
      }).annotate({ description: 'Object representing one order.' }),
    ).annotate({
      description:
        'Array of orders that are currently working, or were filled/cancelled in the current brokerage session.',
    }),
  ),
  snapshot: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the response is a snapshot.' }),
  ),
}).annotate({ identifier: 'liveOrdersResponse' })

export type LiveOrdersResponse = Schema.Schema.Type<typeof LiveOrdersResponseSchema>

export const MdFieldsSchema = Schema.String.annotate({
  description:
    "Market Data fields enumerating tick ids to their respective value. May provide a comma-separated series of fields. A maximum of 50 fields may be specified at one time.\n  * `31` - Last Price. The last price at which the contract traded. May contain one of the following prefixes: C - Previous day's closing price. H - Trading has halted.\n  * `55` - Symbol. \n  * `58` - Text. \n  * `70` - High. Current day high price\n  * `71` - Low. Current day low price\n  * `73` - Market Value. The current market value of your position in the security. Market Value is calculated with real time market data (even when not subscribed to market data).\n  * `74` - Avg Price. The average price of the position.\n  * `75` - Unrealized PnL. Unrealized profit or loss. Unrealized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `76` - Formatted position. \n  * `77` - Formatted Unrealized PnL. \n  * `78` - Daily PnL. Your profit or loss of the day since prior close. Daily PnL is calculated with real time market data (even when not subscribed to market data).\n  * `79` - Realized PnL. Realized profit or loss. Realized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `80` - Unrealized PnL %. Unrealized profit or loss expressed in percentage.\n  * `82` - Change. The difference between the last price and the close on the previous trading day\n  * `83` - Change %. The difference between the last price and the close on the previous trading day in percentage.\n  * `84` - Bid Price. The highest-priced bid on the contract.\n  * `85` - Ask Size. The number of contracts or shares offered at the ask price. For US stocks\n  * `86` - Ask Price. The lowest-priced offer on the contract.\n  * `87` - Volume. Volume for the day\n  * `88` - Bid Size. The number of contracts or shares bid for at the bid price. For US stocks\n  * `201` - Right. Declares the Right of the Option, Call or Put.\n  * `6004` - Exchange. \n  * `6008` - Conid. Contract identifier from IBKR's database.\n  * `6070` - SecType. The asset class of the instrument.\n  * `6072` - Months. \n  * `6073` - Regular Expiry. \n  * `6119` - Marker for market data delivery method (similar to request id). \n  * `6457` - Underlying Conid. Use /trsrv/secdef to get more information about the security. \n  * `6508` - Service Params.. \n  * `6509` - Market Data Availability. The field may contain three chars. First char defines: R = RealTime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed, i - incomplete, v - VDR Exempt (Vendor Display Rule 603c). Second char defines: P = Snapshot, p = Consolidated. Third char defines: B = Book. RealTime Data is relayed back in real time without delay, market data subscription(s) are required. Delayed - Data is relayed back 15-20 min delayed. Frozen - Last recorded data at market close.  relayed back in real time. Frozen Delayed - Last recorded data at market close, relayed back delayed. Not Subscribed - User does not have the required market data subscription(s) to relay back either real time or delayed data. Snapshot - Snapshot request is available for contract. Consolidated - Market data is aggregated across multiple exchanges or venues. Book - Top of the book data is available for contract.\n  * `7051` - Company name. \n  * `7057` - Ask Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7058` - Last Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7059` - Last Size. The number of unites traded at the last price\n  * `7068` - Bid Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7084` - Implied Vol./Hist. Vol %. The ratio of the implied volatility over the historical volatility, expressed as a percentage.\n  * `7085` - Total Put option open interest divided by the Call option open interest for the trading day. May only be used on underlyings.\n  * `7086` - Put/Call Volume. Put option volume/call option volume for the trading day.\n  * `7087` - Hist. Vol. %. 30-day real-time historical volatility.\n  * `7088` - Hist. Vol. Close %. Shows the historical volatility based on previous close price.\n  * `7089` - Opt. Volume. Option Volume\n  * `7094` - Conid + Exchange.\n  * `7184` - canBeTraded. If contract is a trade-able instrument. Returns 1(true) or 0(false).\n  * `7219` - Contract Description.\n  * `7220` - Contract Description.\n  * `7221` - Listing Exchange.\n  * `7280` - Industry. Displays the type of industry under which the underlying company can be categorized.\n  * `7281` - Category. Displays a more detailed level of description within the industry under which the underlying company can be categorized.\n  * `7282` - Average Volume. The average daily trading volume over 90 days.\n  * `7283` - Option Implied Vol. %. A prediction of how volatile an underlying will be in the future.At the market volatility estimated for a maturity thirty calendar days forward of the current trading day, and based on option prices from two consecutive expiration months. To query the Implied Vol. % of a specific strike refer to field 7633.\n  * `7284` - Historical volatility %. Deprecated\n  * `7285` - Put/Call Ratio.\n  * `7292` - Cost Basis. Your current position in this security multiplied by the average price and multiplier.        \n  * `7293` - 52 Week High. The highest price for the past 52 weeks.\n  * `7294` - 52 Week Low. The lowest price for the past 52 weeks.\n  * `7295` - Open. Today's opening price.\n  * `7296` - Close. Today's closing price.\n  * `7308` - Delta. The ratio of the change in the price of the option to the corresponding change in the price of the underlying.\n  * `7309` - Gamma. The rate of change for the delta with respect to the underlying asset's price.\n  * `7310` - Theta. A measure of the rate of decline the value of an option due to the passage of time.\n  * `7311` - Vega. The amount that the price of an option changes compared to a 1% change in the volatility.\n  * `7607` - Opt. Volume Change %. Today's option volume as a percentage of the average option volume.\n  * `7633` - Implied Vol. %. The implied volatility for the specific strike of the option in percentage. To query the Option Implied Vol. % from the underlying refer to field 7283.\n  * `7635` - Mark. The mark price is\n  * `7636` - Shortable Shares. Number of shares available for shorting.\n  * `7637` - Fee Rate. Interest rate charged on borrowed shares.\n  * `7638` - Option Open Interest. Available for Underlyings and Derivatives.\n  * `7639` - % of Mark Value. Displays the market value of the contract as a percentage of the total market value of the account. Mark Value is calculated with real time market data (even when not subscribed to market data).\n  * `7644` - Shortable. Describes the level of difficulty with which the security can be sold short.       \n  * `7671` - Dividends. This value is the total of the expected dividend payments over the next twelve months per share.\n  * `7672` - Dividends TTM. This value is the total of the expected dividend payments over the last twelve months per share.\n  * `7674` - EMA(200). Exponential moving average (N=200).\n  * `7675` - EMA(100). Exponential moving average (N=100).\n  * `7676` - EMA(50). Exponential moving average (N=50).\n  * `7677` - EMA(20). Exponential moving average (N=20).\n  * `7678` - Price/EMA(200). Price to Exponential moving average (N=200) ratio -1\n  * `7679` - Price/EMA(100). Price to Exponential moving average (N=100) ratio -1\n  * `7724` - Price/EMA(50). Price to Exponential moving average (N=50) ratio -1\n  * `7681` - Price/EMA(20). Price to Exponential moving average (N=20) ratio -1\n  * `7682` - Change Since Open. The difference between the last price and the open price.\n  * `7683` - Upcoming Event. Shows the next major company event. Requires Wall Street Horizon subscription.\n  * `7684` - Upcoming Event Date. The date of the next major company event. Requires Wall Street Horizon subscription. \n  * `7685` - Upcoming Analyst Meeting. The date and time of the next scheduled analyst meeting. Requires Wall Street Horizon subscription.\n  * `7686` - Upcoming Earnings. The date and time of the next scheduled earnings/earnings call event. Requires Wall Street Horizon subscription.\n  * `7687` - Upcoming Misc Event. The date and time of the next shareholder meeting\n  * `7688` - Recent Analyst Meeting. The date and time of the most recent analyst meeting. Requires Wall Street Horizon subscription.\n  * `7689` - Recent Earnings. The date and time of the most recent earnings/earning call event. Requires Wall Street Horizon subscription.\n  * `7690` - Recent Misc Event. The date and time of the most recent shareholder meeting\n  * `7694` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7695` - Break Even. Break even points\n  * `7696` - SPX Delta. Beta Weighted Delta is calculated using the formula; Delta x dollar adjusted beta\n  * `7697` - Futures Open Interest. Total number of outstanding futures contracts\n  * `7698` - Last Yield. Implied yield of the bond if it is purchased at the current last price. Last yield is calculated using the Last price on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7699` - Bid Yield. Implied yield of the bond if it is purchased at the current bid price. Bid yield is calculated using the Ask on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7700` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7702` - Probability of Max Loss. Customer implied probability of maximum potential loss.\n  * `7703` - Profit Probability. Customer implied probability of any gain.\n  * `7704` - Organization Type.\n  * `7705` - Debt Class.\n  * `7706` - Ratings. Ratings issued for bond contract.\n  * `7707` - Bond State Code.\n  * `7708` - Bond Type.\n  * `7714` - Last Trading Date.\n  * `7715` - Issue Date.\n  * `7720` - Ask Yield. Implied yield of the bond if it is purchased at the current offer. Ask yield is calculated using the Bid on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7741` - Prior Close. Yesterday's closing price\n  * `7762` - Volume Long. High precision volume for the day. For formatted volume refer to field 87.\n  * `7768` - hasTradingPermissions. if user has trading permissions for specified contract. Returns 1(true) or 0(false).\n  * `7899` - Stock Type. Determines the stock type. Includes: Common, CORP, ADR, ETF, ETN, EFN, REIT, CEF, ETMF.\n  * `7920` - Daily PnL Raw. Your profit or loss of the day since prior close. Daily PnL is calculated with real-time market data (even when not subscribed to market data).\n  * `7921` - Cost Basis Raw. Your current position in this security multiplied by the average price and and multiplier.\n  * `7943` - Rebate Rate. Fed funds or other currency-relevant Benchmark rate minus the interest rate charged on borrowed shares.\n",
  jsonSchemaExamples: ['55,31,84,86'],
}).annotate({ identifier: 'mdFields' })

export type MdFields = Schema.Schema.Type<typeof MdFieldsSchema>

export const ModelListResponseSchema = Schema.Struct({
  baseCcy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base currency of the established model.' }),
  ),
  masterAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Advisor account responsible for the model.' }),
  ),
  models: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        bootstrapped: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Used internally for client portal designation. Should be ignored.',
          }),
        ),
        customIndex: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Used internally for client portal. Should be ignored.',
          }),
        ),
        desc: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Personal description of model to read in IBKR GUI elements.',
          }),
        ),
        isStatic: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          }),
        ),
        mismatch: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Notes if the Actual allocation has become misalligned with the Target.',
          }),
        ),
        model: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the model.' })),
        nlv: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Market value of the model.' }),
        ),
        numAccounts: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Lists the number of accounts held within the model.' }),
        ),
      }),
    ).annotate({ description: 'List of all models held under the masterAccount.' }),
  ),
  reqID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Request identifier to uniquely track a request.',
        jsonSchemaExamples: [540607],
      }),
  ),
  subscriptionStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Describes if the model is in polling mode.' }),
  ),
}).annotate({ identifier: 'modelListResponse' })

export type ModelListResponse = Schema.Schema.Type<typeof ModelListResponseSchema>

export const ModelPositionResponseSchema = Schema.Struct({
  cash: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        actual: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Actual percent of the model held in the postion.',
          }),
        ),
        ccy: Schema.optionalKey(Schema.String.annotate({ description: 'Currency symbol.' })),
        exchangeRate: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Exchange rate of the account base currency to the model base currency.',
          }),
        ),
        instrumentImbalance: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Describes the percentage of imbalance of the actual allocation from the model.',
          }),
        ),
        mv: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Market value of the position.' }),
        ),
        target: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Target percentage of the model to hold in the position.',
          }),
        ),
      }),
    ).annotate({ description: 'An object representing each currency held in the model.' }),
  ),
  mismatched: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Notes if the Actual allocation has become misalligned with the Target.',
    }),
  ),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the model.' })),
  nlv: Schema.optionalKey(Schema.Number.annotate({ description: 'Market value of the model.' })),
  positionList: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        actual: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Actual percent of the model held in the postion.',
          }),
        ),
        actualRangeMax: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Maximum accepted tolerance above the target.' }),
        ),
        actualRangeMin: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Minimum accepted tolerance below the target.' }),
        ),
        ccy: Schema.optionalKey(Schema.String.annotate({ description: 'Currency symbol.' })),
        conid: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Contract identifier for the instrument.' }),
        ),
        dlv: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Displayed liquidation value.' }),
        ),
        exchangeRate: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Used internally for client portal. Should be ignored.' }),
        ),
        flags: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Used internally for client portal. Should be ignored.' }),
        ),
        instrumentImbalance: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Describes the percentage of imbalance of the actual allocation from the model.',
          }),
        ),
        instrument: Schema.optionalKey(
          Schema.String.annotate({ description: 'Symbol of the position.' }),
        ),
        mismatchType: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Used internally for client portal. Should be ignored.',
          }),
        ),
        mv: Schema.optionalKey(Schema.Number.annotate({ description: 'Market Value.' })),
        position: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The total size of the position held in the model.',
          }),
        ),
        target: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The desired allocation percentage of the position in the model.',
          }),
        ),
      }),
    ).annotate({ description: 'List of object containing each equity in the model.' }),
  ),
  positionTs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Epoch timestamp when the position was retrieved.' }),
  ),
  reqID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Request identifier to uniquely track a request.' }),
  ),
  stkOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Describes if the model contains only stocks.' }),
  ),
  subscriptionStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Describes if the model is in polling mode.' }),
  ),
  totalDlv: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Diplayed total liquidation value of the model.' }),
  ),
  totalMv: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Market value of the entire position.' }),
  ),
}).annotate({ identifier: 'modelPositionResponse' })

export type ModelPositionResponse = Schema.Schema.Type<typeof ModelPositionResponseSchema>

export const ModelPresetsResponseSchema = Schema.Struct({
  avoidNegativeCashInIndependent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Avoid negative offsetting cash in Independent' }),
  ),
  closeDivestIndependentPosition: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Close out the full position while divesting.' }),
  ),
  fullyInvestExistingLongPositions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use the maximum avialble funds to increase long positions.',
    }),
  ),
  keepModelOpen: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Keep model open for fully divested accounts.' }),
  ),
  preferCrossWithIndependent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Transfer positions to Independent instead of liquidating.',
    }),
  ),
  preferTransferFromIndependent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Transfer positions from Independent structure when possible.',
    }),
  ),
  reqID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Request identifier to uniquely track a request.' }),
  ),
  roundAllocationQuantityToExchangeBoardLot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determine if allocation quantities should be handled by lot size.',
    }),
  ),
  subscriptionStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Describes if the model is in polling mode.' }),
  ),
  useNonBaseCcy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use non-base balances when available.' }),
  ),
  useToleranceRange: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Designate of tolerance ranges should be used for rebalancing.',
    }),
  ),
}).annotate({ identifier: 'modelPresetsResponse' })

export type ModelPresetsResponse = Schema.Schema.Type<typeof ModelPresetsResponseSchema>

export const ModelSummaryResponseSchema = Schema.Struct({
  bootstrapped: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Used internally for client portal designation. Should be ignored.',
    }),
  ),
  customIndex: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Used internally for client portal. Should be ignored.',
    }),
  ),
  desc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Personal description of model to read in IBKR GUI elements.',
    }),
  ),
  isStatic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
    }),
  ),
  mismatch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Notes if the Actual allocation has become misalligned with the Target.',
    }),
  ),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the model.' })),
  nlv: Schema.optionalKey(Schema.Number.annotate({ description: 'Net Liquidation of the model.' })),
  numAccounts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Lists the number of accounts held within the model.' }),
  ),
  reqID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Request identifier to uniquely track a request.',
        jsonSchemaExamples: [540609],
      }),
  ),
  subscriptionStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Describes if the model is in polling mode.' }),
  ),
}).annotate({ identifier: 'modelSummaryResponse' })

export type ModelSummaryResponse = Schema.Schema.Type<typeof ModelSummaryResponseSchema>

export const NotificationReadAcknowledgeSchema = Schema.Struct({
  V: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns 1 to state message was acknowledged.' }),
  ),
  T: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the time in ms to complete the edit.' }),
  ),
  P: Schema.optionalKey(
    Schema.Struct({
      R: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Returns if the message was read (1) or unread (0).' }),
      ),
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'Returns the ID for the notification.' }),
      ),
    }).annotate({ description: 'Returns details about the notification read status.' }),
  ),
}).annotate({ identifier: 'notificationReadAcknowledge' })

export type NotificationReadAcknowledge = Schema.Schema.Type<
  typeof NotificationReadAcknowledgeSchema
>

export const NotificationsSchema = Schema.Array(
  Schema.Struct({
    R: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Return if the notification was read or not. Value Format: 0: Disabled; 1: Enabled.\n',
      }),
    ),
    D: Schema.optionalKey(
      Schema.String.annotate({ description: 'Notification date as an epoch string.' }),
    ),
    MS: Schema.optionalKey(Schema.String.annotate({ description: 'Title of notification.' })),
    MD: Schema.optionalKey(Schema.String.annotate({ description: 'Content of notification.' })),
    ID: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique way to reference the notification.' }),
    ),
    HT: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'HT', jsonSchemaExamples: [0] }),
    ),
    FC: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'FYI code, we can use it to find whether the disclaimer is accepted or not in settings',
      }),
    ),
  }),
).annotate({ identifier: 'notifications' })

export type Notifications = Schema.Schema.Type<typeof NotificationsSchema>

export const OrderCancelSuccessSchema = Schema.Struct({
  msg: Schema.optionalKey(
    Schema.Literal('Request was submitted').annotate({
      description: "Indicates success with value 'Request was submitted'",
    }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'IB order ID of the order ticket requested for cancellation.' }),
  ),
  conid: Schema.optionalKey(
    Schema.String.annotate({ description: "IB contract ID of the order ticket's instrument." }),
  ),
  account: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'IB account to which the order was originally set to clear.',
    }),
  ),
})
  .annotate({
    description:
      "Acknowledges IB's acceptance of the request to cancel the order. Does not report whether the cancellation can or will ultimately be enacted.",
  })
  .annotate({ identifier: 'orderCancelSuccess' })

export type OrderCancelSuccess = Schema.Schema.Type<typeof OrderCancelSuccessSchema>

export const OrderPreviewSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Projected cost of the order, current reference price times total quantity.',
        }),
      ),
      commission: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Projected commissions and fees associated with the order.',
        }),
      ),
      total: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Sum of projected cost and commission values for the order.',
        }),
      ),
    }).annotate({ description: 'Describes the projected costs associated with the order ticket.' }),
  ),
  equity: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(Schema.String.annotate({ description: 'Current equity.' })),
      change: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Difference between current and projected equity values.',
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({ description: 'Projected equity after execution of the order.' }),
      ),
    }).annotate({ description: "Describes the projected change to the account's equity." }),
  ),
  initial: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(
        Schema.String.annotate({ description: 'Current initial margin.' }),
      ),
      change: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Difference between current and projected initial margin values.',
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Projected initial margin after execution of the order.',
        }),
      ),
    }).annotate({ description: 'Describes the projected change to initial margin.' }),
  ),
  maintenance: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(
        Schema.String.annotate({ description: 'Current maintenance margin.' }),
      ),
      change: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Difference between current and projected maintenance margin values.',
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Projected maintenance margin after execution of the order.',
        }),
      ),
    }).annotate({ description: 'Describes the projected change to maintenance margin.' }),
  ),
  position: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(
        Schema.String.annotate({ description: 'Current position in the instrument.' }),
      ),
      change: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Difference between current and projected position sizes.',
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Projected position size after execution of the order.',
        }),
      ),
    }).annotate({
      description: "Describes the projected change to the account's position in the instrument.",
    }),
  ),
  warn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable text of warning message, if applicable. Otherwise null.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Human-readable text of an error message, if applicable. Otherwise null.',
    }),
  ),
})
  .annotate({
    description:
      'Projected costs and changes to margin and equity values in the account, if the order ticket were executed in full.',
  })
  .annotate({ identifier: 'orderPreview' })

export type OrderPreview = Schema.Schema.Type<typeof OrderPreviewSchema>

export const OrderReplyMessageSchema = Schema.Array(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The replyId UUID of the order ticket's emitted order reply messages, used to confirm them and proceed. Use the POST /iserver/reply/{replyId} endpoint to confirm an order reply message.\n",
      }),
    ),
    isSuppressed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "Internal use. Always delivers value 'false'." }),
    ),
    message: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ description: 'A single human-readable order reply message.' }),
      ).annotate({
        description:
          'An array containing the human-readable text of all order reply messages emitted for the order ticket.',
      }),
    ),
    messageIds: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ description: 'A single messageId identifier.' }),
      ).annotate({
        description:
          "An array containing identifiers that categorize the types of order reply messages that have been emitted.  Elements of this array are ordered so that indicies match the corresponding human-readable text strings in the 'message' array. A messageId can typically be passed in the POST /iserver/questions/suppress endpoint to auto-accept a given warning message.\n",
      }),
    ),
  }).annotate({
    description: 'An object containing order reply messages emitted against a single order ticket.',
  }),
)
  .annotate({
    description:
      "An array containing objects that each deliver the order reply messages emitted against one order ticket in the submission request's array.  Indicies of the order reply message objects in this array correspond to the indicies of the order tickets in the submission request's array.\n",
  })
  .annotate({ identifier: 'orderReplyMessage' })

export type OrderReplyMessage = Schema.Schema.Type<typeof OrderReplyMessageSchema>

export const OrderReplyNotFoundSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message indicating that order reply id was not found.',
    }),
  ),
})
  .annotate({ description: 'Indicates that the order reply ID does not exist.' })
  .annotate({ identifier: 'orderReplyNotFound' })

export type OrderReplyNotFound = Schema.Schema.Type<typeof OrderReplyNotFoundSchema>

export const OrderStatusSchema = Schema.Struct({
  sub_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Internal use only.' }),
  ),
  request_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal use only. IB-assigned identifier for the status request.',
    }),
  ),
  server_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IB-assigned meta-identifier used to associate rejected and resubmitted orders following Server Prompts.',
    }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The IB-assigned order identifier of the order, as provided in the request path.',
      }),
  ),
  conidex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Contract ID and routing destination in format 123456@EXCHANGE.',
    }),
  ),
  conid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "Contract ID of the order's instrument." }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: "Symbol of the order ticket's instrument." }),
  ),
  side: Schema.optionalKey(
    Schema.Literals(['BUY', 'SELL']).annotate({ description: 'Side of the order ticket.' }),
  ),
  contract_description_1: Schema.optionalKey(
    Schema.String.annotate({
      description: "Human-readable description of the order's instrument.",
    }),
  ),
  listing_exchange: Schema.optionalKey(
    Schema.String.annotate({
      description: "Primary listing exchange of the order ticket's instrument.",
    }),
  ),
  option_acct: Schema.optionalKey(Schema.String.annotate({ description: 'Internal use only.' })),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the company or asset associated with the instrument.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Remaining unfilled size of the order ticket. Will reflect 0.0 if order is filled in full, cancelled, or otherwise resolved and no longer working.',
    }),
  ),
  total_size: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total size of the order ticket.' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency in which the instrument trades and executions are conducted.',
    }),
  ),
  account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account receiving executions against this order ticket.',
    }),
  ),
  order_type: Schema.optionalKey(
    Schema.String.annotate({ description: "The order's  IB order type." }),
  ),
  cum_fill: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cumulative filled quantity of the instrument against the order ticket.',
    }),
  ),
  order_status: Schema.optionalKey(
    Schema.Literals([
      'Inactive',
      'PendingSubmit',
      'PreSubmitted',
      'Submitted',
      'Filled',
      'PendingCancel',
      'Cancelled',
      'WarnState',
    ]).annotate({ description: 'Status of the order ticket.' }),
  ),
  order_ccp_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'IB internal order status.' }),
  ),
  order_status_description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Human-readable rendering of the order's status meant for presentation in UI.",
    }),
  ),
  tif: Schema.optionalKey(
    Schema.Literals(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']).annotate({
      description: 'Time in force of the order ticket.',
    }),
  ),
  fgColor: Schema.optionalKey(
    Schema.String.annotate({ description: "Internal use. IB's UI foreground color in hex." }),
  ),
  bgColor: Schema.optionalKey(
    Schema.String.annotate({ description: "Internal use. IB's UI background color in hex." }),
  ),
  order_not_editable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the order ticket can be modified.' }),
  ),
  editable_fields: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates which fields of the order ticket can be modified currently.',
    }),
  ),
  cannot_cancel_order: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the order ticket can be cancelled.',
    }),
  ),
  deactivate_order: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the order ticket can be deactivated.',
    }),
  ),
  sec_type: Schema.optionalKey(
    Schema.Literals(['STK', 'OPT', 'FUT', 'FOP', 'CASH', 'CRYPTO', 'BOND', 'WAR', 'FUND']).annotate(
      { description: 'IB asset class identifier.' },
    ),
  ),
  available_chart_periods: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal use. Indicates chart periods available for the instrument.',
    }),
  ),
  order_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable description of the status or current result of the order ticket, meant for UI presentation.',
    }),
  ),
  order_description_with_contract: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable description of the status or current result of the order ticket, meant for UI presentation. Includes instrument name.',
    }),
  ),
  alert_active: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
      .annotate({ description: 'Indicates that an alert is active for the order ticket.' }),
  ),
  child_order_type: Schema.optionalKey(
    Schema.Literals(['0', 'A', 'B']).annotate({
      description:
        'Indicates if the order ticket is hedged, and if so, in what way. 0 = No hedge, A = Attached child hedge order, B = Beta/portfolio hedge',
    }),
  ),
  order_clearing_account: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IB account to which the order ticket clears.' }),
  ),
  size_and_fills: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string reflecting the cumulative fills and total size of the order.',
    }),
  ),
  exit_strategy_display_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internal use. The UI-displayed price associated with a Client Portal exist strategy.',
    }),
  ),
  exit_strategy_chart_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internal use. A string describing an active Client Portal exit strategy, or the result of its execution.',
    }),
  ),
  average_price: Schema.optionalKey(
    Schema.String.annotate({ description: 'Average price of fills against the order, if any.' }),
  ),
  exit_strategy_tool_availability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internal use. Indicates the availability of Client Portal exit strategy tool for the order.',
    }),
  ),
  allowed_duplicate_opposite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether an identical order on the opposite side can be placed.',
    }),
  ),
  order_time: Schema.optionalKey(
    Schema.String.annotate({
      description: "Time of the order's submission in format YYMMDDhhmmss.",
    }),
  ),
})
  .annotate({ description: 'Object containing information about the status of an order ticket.' })
  .annotate({ identifier: 'orderStatus' })

export type OrderStatus = Schema.Schema.Type<typeof OrderStatusSchema>

export const OrderSubmitErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message indicating that order submission was not successful.',
    }),
  ),
})
  .annotate({
    description: 'Indicates that the order reply message or submission was not accepted.',
  })
  .annotate({ identifier: 'orderSubmitError' })

export type OrderSubmitError = Schema.Schema.Type<typeof OrderSubmitErrorSchema>

export const OrderSubmitSuccessSchema = Schema.Array(
  Schema.Struct({
    order_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The order ID assigned to your order ticket by IB. Contains only numerals.',
      }),
    ),
    order_status: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Status describing where the order stands in its lifecycle.',
      }),
    ),
    encrypt_message: Schema.optionalKey(
      Schema.String.annotate({ description: 'Internal use only.' }),
    ),
  }).annotate({ description: 'Result of successful submission of one order ticket.' }),
)
  .annotate({ description: 'A successful submission of one or more order tickets.' })
  .annotate({ identifier: 'orderSubmitSuccess' })

export type OrderSubmitSuccess = Schema.Schema.Type<typeof OrderSubmitSuccessSchema>

export const SingleOrderSubmissionRequestSchema = Schema.Struct({
  acctId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Receiving account of the order ticket.' }),
  ),
  conid: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'IB contract ID of the instrument.' }),
  conidex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Contract ID and routing destination together in format 123456@EXCHANGE.',
    }),
  ),
  secType: Schema.optionalKey(
    Schema.String.annotate({ description: 'IB asset class identifier.' }),
  ),
  cOID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
    }),
  ),
  parentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
    }),
  ),
  listingExchange: Schema.optionalKey(
    Schema.String.annotate({ description: 'The listing exchange of the instrument.' }),
  ),
  isSingleGroup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that all orders in the containing array are to be treated as an OCA group.',
    }),
  ),
  outsideRTH: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Instructs IB to permit the order to execute outside of regular trading hours.',
    }),
  ),
  allOrNone: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Instructs IB to execute the order  entirely or not execute at all.',
    }),
  ),
  auxPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Additional price value used in certain order types, such as stop orders.',
    }),
  ),
  ticker: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ticker symbol of the instrument.' }),
  ),
  trailingAmt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Offset used with Trailing orders.' }),
  ),
  trailingType: Schema.optionalKey(
    Schema.Literals(['amt', '%']).annotate({
      description: 'Specifies the type of trailing used with a Trailing order.',
    }),
  ),
  referrer: Schema.optionalKey(
    Schema.String.annotate({ description: 'IB internal identifier for order entry UI element.' }),
  ),
  cashQty: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity of currency used with cash quantity orders.' }),
  ),
  useAdaptive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Instructs IB to apply the Price Management Algo.' }),
  ),
  isCcyConv: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
    }),
  ),
  orderType: Schema.String.annotate({ description: 'IB order type identifier.' }),
  price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Price of the order ticket, where applicable.' }),
  ),
  side: Schema.Literals(['BUY', 'SELL']).annotate({ description: 'Side of the order ticket.' }),
  tif: Schema.Literals(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']).annotate({
    description: 'Time in force of the order ticket.',
  }),
  quantity: Schema.Number.annotate({
    description: 'Quantity of the order ticket in units of the instrument.',
  }),
  strategy: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of an execution algorithm.' }),
  ),
  strategyParameters: Schema.optionalKey(
    Schema.Struct({
      PLACEHOLDER: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
        }),
      ),
    }).annotate({ description: 'Parameters governing the selected algorithm, if applicable.' }),
  ),
  extOperator: Schema.optionalKey(
    Schema.String.annotate({ description: 'ExtOperator is used to identify external operator' }),
  ),
  manualIndicator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
    }),
  ),
  taxOptimizerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies set of tax lots selected, for gains and losses management.',
    }),
  ),
  jsonPayload: Schema.optionalKey(
    Schema.Struct({
      allocation_profile: Schema.optionalKey(
        Schema.Struct({
          alloc_type: Schema.optionalKey(
            Schema.Literals(['SHARE', 'CASH']).annotate({
              description:
                'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
            }),
          ),
          allocations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                account: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Account to allocate trades to.' }),
                ),
                amount: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Allocation to the given account based on the alloc_type.',
                  }),
                ),
              }),
            ).annotate({
              description: 'List of accounts to allocate a trade and the affiliated quantity.',
            }),
          ),
        }).annotate({
          description:
            'The assigned contents for how the order should be allocated amongst subaccount(s).',
        }),
      ),
    }),
  ),
})
  .annotate({ description: 'A single order ticket.' })
  .annotate({ identifier: 'singleOrderSubmissionRequest' })

export type SingleOrderSubmissionRequest = Schema.Schema.Type<
  typeof SingleOrderSubmissionRequestSchema
>

export const OrdersSubmissionRequestSchema = Schema.Struct({
  orders: Schema.optionalKey(
    Schema.Array(SingleOrderSubmissionRequestSchema).annotate({
      description:
        'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
    }),
  ),
}).annotate({ identifier: 'ordersSubmissionRequest' })

export type OrdersSubmissionRequest = Schema.Schema.Type<typeof OrdersSubmissionRequestSchema>

export const PerformanceResponseSchema = Schema.Struct({
  currencyType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
    }),
  ),
  rc: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the data identifier (Internal Use Only).' }),
  ),
  nav: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            idType: Schema.optionalKey(
              Schema.String.annotate({ description: 'Returns how identifiers are determined.' }),
            ),
            navs: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description:
                  'Returns sequential data points corresponding to the net asset value between the "start" and "end" days.',
              }),
            ),
            start: Schema.optionalKey(
              Schema.String.annotate({ description: 'Returns the first available date for data.' }),
            ),
            end: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Returns the end of the available frequency.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Returns the account identifier.' }),
            ),
            startNAV: Schema.optionalKey(
              Schema.Struct({
                date: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Returns the starting date for the request.',
                  }),
                ),
                val: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ description: 'Returns the Net Asset Value of the account.' }),
                ),
              }).annotate({ description: 'Returns the intiial NAV available.' }),
            ),
            baseCurrency: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Returns the base currency used in the account.',
              }),
            ),
          }),
        ).annotate({ description: "Contains the affiliated 'nav' data." }),
      ),
      freq: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Displays the values corresponding to a given frequency.',
        }),
      ),
      dates: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'Returns the array of dates formatted as strings corresponding to your frequency, the length should be same as the length of returns inside data.',
        }),
      ),
    }).annotate({
      description:
        'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
    }),
  ),
  nd: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the total data points.' }),
  ),
  cps: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            idType: Schema.optionalKey(
              Schema.String.annotate({ description: 'Returns the key value of the request.' }),
            ),
            start: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Returns the starting value of the value range.',
              }),
            ),
            end: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Returns the ending value of the value range.',
              }),
            ),
            returns: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Returns all cps values in order between the start and end times.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Returns the account identifier.' }),
            ),
            baseCurrency: Schema.optionalKey(
              Schema.String.annotate({ description: 'Returns the base curency for the account.' }),
            ),
          }),
        ).annotate({ description: 'Returns the array of cps data available.' }),
      ),
      freq: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Returns the determining frequency of the data range.',
        }),
      ),
      dates: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Returns the dates corresponding to the frequency of data.',
        }),
      ),
    }).annotate({ description: 'Returns the object containing the Cumulative performance data.' }),
  ),
  tpps: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            idType: Schema.optionalKey(
              Schema.String.annotate({ description: 'Returns the key value of the request.' }),
            ),
            start: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Returns the starting value of the value range.',
              }),
            ),
            end: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Returns the ending value of the value range.',
              }),
            ),
            returns: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Returns all cps values in order between the start and end times.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Returns the account identifier.' }),
            ),
            baseCurrency: Schema.optionalKey(
              Schema.String.annotate({ description: 'Returns the base curency for the account.' }),
            ),
          }),
        ).annotate({ description: 'Object containing all data about tpps.' }),
      ),
      freq: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Returns the determining frequency of the data range.',
        }),
      ),
      dates: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Returns the dates corresponding to the frequency of data.',
        }),
      ),
    }).annotate({ description: 'Returns the time period performance data.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the request identifier, getPerformanceData.' }),
  ),
  included: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Returns an array containing accounts reviewed.',
    }),
  ),
  pm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Portfolio Measure. Used to indicate TWR or MWR values returned.',
    }),
  ),
}).annotate({ identifier: 'performanceResponse' })

export type PerformanceResponse = Schema.Schema.Type<typeof PerformanceResponseSchema>

export const PnlPartitionedResponseSchema = Schema.Struct({
  upnl: Schema.optionalKey(
    Schema.Struct({
      'U1234567.Core': Schema.optionalKey(
        Schema.Struct({
          rowType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Returns the positional value of the returned account. Always returns 1 for individual accounts.',
              }),
          ),
          dpl: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Daily PnL for the specified account profile.' }),
          ),
          nl: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Net Liquidity for the specified account profile.' }),
          ),
          upl: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Unrealized PnL for the specified account profile.' }),
          ),
          el: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Excess Liquidity for the specified account profile.' }),
          ),
          mv: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Margin value for the specified account profile.' }),
          ),
        }).annotate({ description: "The account or model's Profit and Loss." }),
      ),
    }).annotate({
      description: 'Refers to the U accounts PnL. This does reference Realized Profit and Loss.',
    }),
  ),
}).annotate({ identifier: 'pnlPartitionedResponse' })

export type PnlPartitionedResponse = Schema.Schema.Type<typeof PnlPartitionedResponseSchema>

export const Portfolio2PositionsSchema = Schema.Array(
  Schema.Struct({
    assetClass: Schema.optionalKey(
      Schema.String.annotate({ description: 'Asset class of the requested instrument.' }),
    ),
    avgCost: Schema.optionalKey(
      Schema.Unknown.annotate({ description: "The account's average cost for its position." }),
    ),
    avgPrice: Schema.optionalKey(
      Schema.Number.annotate({ description: "The account's average price for its position." }),
    ),
    conid: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'IB contract ID for the instrument.' }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({ description: 'Currency in which the instrument trades.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: "Contract's local symbol" }),
    ),
    group: Schema.optionalKey(
      Schema.String.annotate({ description: 'Industry sub-categorization of the instrument.' }),
    ),
    isLastToLoq: Schema.optionalKey(Schema.Boolean),
    marketPrice: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Current market price of the instrument, in the instrument's currency.",
      }),
    ),
    marketValue: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Current market value of the account's position in the instrument, in the instrument's currency.",
      }),
    ),
    model: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the model portfolio in which the account is invested that contributes this position.',
      }),
    ),
    position: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Size of position in units of instrument.' }),
    ),
    realizedPnl: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Realized PnL for the instrument in the instrument's currency.",
      }),
    ),
    secType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The security type of the instrument.' }),
    ),
    sector: Schema.optionalKey(
      Schema.String.annotate({ description: 'Industry sector categorization of the instrument.' }),
    ),
    timestamp: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Time taken to retrieve position data in milliseconds.' }),
    ),
    unrealizedPnl: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Unrealized PnL for the instrument in the account.' }),
    ),
  }),
)
  .annotate({
    description: 'Array of position objects, each defining a position held in the account.',
  })
  .annotate({ identifier: 'portfolio2Positions' })

export type Portfolio2Positions = Schema.Schema.Type<typeof Portfolio2PositionsSchema>

export const PortfolioAllocationsSchema = Schema.Struct({
  assetClass: Schema.optionalKey(
    Schema.Struct({
      long: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Number.annotate({
            description: 'Value of long position in account for specific asset class.',
          }),
        ).annotate({
          description:
            'Object containing value of long positions in the account aggregated by asset class.',
        }),
      ),
      short: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Number.annotate({
            description: 'Value of short positions in account for specfic asset class.',
          }),
        ).annotate({
          description:
            'Object containing value of short positions in the account aggregated by asset class.',
        }),
      ),
    }).annotate({
      description: 'Object containing values of positions sorted by long/short and asset class.',
    }),
  ),
  group: Schema.optionalKey(
    Schema.Struct({
      long: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Number.annotate({
            description: 'Value of long positions in account for specfic Sector Group.',
          }),
        ).annotate({
          description:
            'Object containing value of long positions in the account aggregated by Sector Group.',
        }),
      ),
      short: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Number.annotate({
            description: 'Value of short positions in account for specfic Sector Group.',
          }),
        ).annotate({
          description:
            'Object containing value of short positions in the account aggregated by Sector Group.',
        }),
      ),
    }).annotate({
      description: 'Object containing values of positions sorted by long/short and Sector Group.',
    }),
  ),
  sector: Schema.optionalKey(
    Schema.Struct({
      long: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Number.annotate({
            description: 'Value of long positions in account for specfic Sector.',
          }),
        ).annotate({
          description:
            'Object containing value of long positions in the account aggregated by Sector.',
        }),
      ),
      short: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Number.annotate({
            description: 'Value of short positions in account for specfic Sector.',
          }),
        ).annotate({
          description:
            'Object containing value of short positions in the account aggregated by Sector.',
        }),
      ),
    }).annotate({
      description: 'Object containing values of positions sorted by long/short and Sector.',
    }),
  ),
}).annotate({ identifier: 'portfolioAllocations' })

export type PortfolioAllocations = Schema.Schema.Type<typeof PortfolioAllocationsSchema>

export const PortfolioSummaryValueSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Numerical data for the associated key.' }),
  ),
  currency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The currency in which the value of the 'amount' field is denominated.",
    }),
  ),
  isNull: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the associated key's value does not exist, as opposed to a value of zero.",
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'severity' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix epoch timestamp of returned data in milliseconds.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String and boolean (non-numerical) data for the associated key.',
    }),
  ),
}).annotate({ identifier: 'portfolioSummaryValue' })

export type PortfolioSummaryValue = Schema.Schema.Type<typeof PortfolioSummaryValueSchema>

export const PortfolioSummarySchema = Schema.Struct({
  accountcode: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'The Account ID of the requested account. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  accountready: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Indicates whether the account is fully open and tradable. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  accounttype: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Identifies the type of client with which the account is associated, such as an individual or LLC. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  accruedcash: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Amount of cash accrued (not yet disbursed) for all segments in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'accruedcash-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Amount of cash accrued (not yet disbursed) for the commodities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'accruedcash-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Amount of cash accrued (not yet disbursed) for the securities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  accrueddividend: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Amount of dividends accrued (not yet disbursed) for all segments in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'accrueddividend-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Amount of dividends accrued (not yet disbursed) for the commodities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'accrueddividend-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Amount of dividends accrued (not yet disbursed) for the securities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  availablefunds: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Available funds (ELV minus Initial Margin) for all segments in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'availablefunds-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Available funds (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'availablefunds-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Available funds (ELV minus Initial Margin) for the securities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  availabletotrade: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Funds available for trading (ELV minus Initial Margin) for all segments in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'availabletotrade-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Funds available for trading (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'availabletotrade-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Funds available for trading (ELV minus Initial Margin) for the securities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  availabletowithdraw: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Funds available for withdrawal for all segments in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'availabletowithdraw-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Funds available for withdrawal for the commodities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'availabletowithdraw-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Funds available for withdrawal for the securities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  billable: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Billable commissions for all segments in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'billable-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Billable commissions for the commodities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'billable-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Billable commissions for the securities segment in the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  buyingpower: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Buying power (maximum value of securities that can be bought without adding funds) for the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'columnprio-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({ description: 'columnprio-c' })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'columnprio-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({ description: 'columnprio-s' })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  cushion: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Margin cushion as a decimal ratio, (ELV-Maintenance)/ELV. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  daytradesremaining: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Number of day trades currently still available for 4-day pattern day trader period. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'daytradesremainingt+1': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Number of day trades available tomorrow for 4-day pattern day trader period. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'daytradesremainingt+2': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Number of day trades available in two days for 4-day pattern day trader period. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'daytradesremainingt+3': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Number of day trades available in three days for 4-day pattern day trader period. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'daytradesremainingt+4': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Number of day trades available in four days for 4-day pattern day trader period. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'daytradingstatus-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({ description: 'daytradingstatus-s' })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  depositoncredithold: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Indicates whether a deposit is on credit hold. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  equitywithloanvalue: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Equity with Loan Value for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'equitywithloanvalue-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Equity with Loan Value for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'equitywithloanvalue-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Equity with Loan Value for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  excessliquidity: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'excessliquidity-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'excessliquidity-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  fullavailablefunds: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Full available funds for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'fullavailablefunds-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full available funds (NLV minus Initial Margin) for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'fullavailablefunds-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full available funds (ELV minus Initial Margin) for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  fullexcessliquidity: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'fullexcessliquidity-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'fullexcessliquidity-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  fullinitmarginreq: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Full Initial Margin requirement for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'fullinitmarginreq-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full Initial Margin requirement for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'fullinitmarginreq-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full Initial Margin requirement for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  fullmaintmarginreq: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full Maintenance Margin requirement for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'fullmaintmarginreq-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full Maintenance Margin requirement for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'fullmaintmarginreq-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Full Maintenance Margin requirement for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  grosspositionvalue: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Gross Position Value (sum of Long and Short position values for stocks and options) for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'grosspositionvalue-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({ description: 'grosspositionvalue-s' })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  guarantee: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'For accounts that clear away, value of Guarantee for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'guarantee-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'For accounts that clear away, value of Guarantee for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'guarantee-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'For accounts that clear away, value of Guarantee for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  highestseverity: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({ description: 'highestseverity' })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  indianstockhaircut: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Indian Stock Haircut value for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'indianstockhaircut-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Indian Stock Haircut value for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'indianstockhaircut-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Indian Stock Haircut value for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  initmarginreq: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Initial Margin requirement for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'initmarginreq-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Initial Margin requirement for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'initmarginreq-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Initial Margin requirement for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'leverage-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Leverage ratio (GPV/NLV) of the securities segment of the account. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  lookaheadavailablefunds: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Look-ahead Available Funds for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'lookaheadavailablefunds-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Available Funds for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'lookaheadavailablefunds-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Available Funds for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  lookaheadexcessliquidity: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Look-ahead Excess Liquidity for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'lookaheadexcessliquidity-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Excess Liquidity for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'lookaheadexcessliquidity-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Excess Liquidity for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  lookaheadinitmarginreq: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Intial Margin requirement (as of next margin period) for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'lookaheadinitmarginreq-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Intial Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'lookaheadinitmarginreq-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Intial Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  lookaheadmaintmarginreq: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Maintenance Margin requirement (as of next margin period) for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'lookaheadmaintmarginreq-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Maintenance Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'lookaheadmaintmarginreq-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Look-ahead Maintenance Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  lookaheadnextchange: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Unix epoch timestamp in seconds of start of next margin period. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  maintmarginreq: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Maintenance Margin requirement for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'maintmarginreq-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Maintenance Margin requirement for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'maintmarginreq-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Maintenance Margin requirement for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  netliquidation: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Net Liquidation Value (NLV) for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'netliquidation-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Net Liquidation Value (sum of values of cash and commodities options) for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'netliquidation-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Net Liquidation Value (sum of values of cash, stocks, securities options, bonds) for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  netliquidationuncertainty: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Uncertainty of Net Liquidation Value associated with after-hours price changes. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  nlvandmargininreview: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Indicates whether the NLV and/or margin values for the account are in review. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  pasharesvalue: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Personal Account shares value for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'pasharesvalue-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Personal Account shares value for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'pasharesvalue-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Personal Account shares value for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  physicalcertificatevalue: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Physical Certificate value for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'physicalcertificatevalue-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Physical Certificate value for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'physicalcertificatevalue-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Physical Certificate value for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  postexpirationexcess: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Projected at-expiration Excess Liquidity for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'postexpirationexcess-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Projected at-expiration Excess Liquidity for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'postexpirationexcess-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Projected at-expiration Excess Liquidity for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  postexpirationmargin: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Projected at-expiration margin requirement for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'postexpirationmargin-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Projected at-expiration margin requirement for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'postexpirationmargin-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Projected at-expiration margin requirement for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  previousdayequitywithloanvalue: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for all segments of the account. (amount)",
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'previousdayequitywithloanvalue-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for the securities segment of the account. (amount)",
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  regtequity: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Value of equity computed under Reg-T rules for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'regtequity-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Value of equity computed under Reg-T rules for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  regtmargin: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Margin computed under Reg-T rules for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'regtmargin-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Margin computed under Reg-T rules for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'segmenttitle-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          "Human-readable title of the commodities account segment to which the '-c' postfix character refers. (value)",
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'segmenttitle-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          "Human-readable title of the securities account segment to which the '-s' postfix character refers. (value)",
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  sma: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          "Value of the Reg-T Special Memoradum Account for all account segments, reflecting credit extended when the market value of the account's positions increases. (amount)",
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'sma-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          "Value of the Reg-T Special Memoradum Account for the securities account segment, reflecting credit extended when the market value of the account's positions increases. (amount)",
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  totalcashvalue: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Total cash value for all segments of the account (cash balance plus Futures PnL). (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'totalcashvalue-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Cash value of Futures PnL for the commodities account segment. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'totalcashvalue-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Cash balance in the securities account segment. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  totaldebitcardpendingcharges: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description: 'Total pending debit card charges for all segments of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'totaldebitcardpendingcharges-c': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Total pending debit card charges for the commodities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'totaldebitcardpendingcharges-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Total pending debit card charges for the securities segment of the account. (amount)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  'tradingtype-s': Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          'Identifier used internally to reflect the trading capabilities of the account, with respect to asset classes. (value)',
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  whatifpmenabled: Schema.optionalKey(
    (() => {
      const M0 = Schema.Struct({}).annotate({
        description:
          "Indicates whether 'whatif' order preview functionality is enabled for a Portfolio-Margined account. (value)",
      })
      const M1 = PortfolioSummaryValueSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'portfolioSummary' })

export type PortfolioSummary = Schema.Schema.Type<typeof PortfolioSummarySchema>

export const PresetsSchema = Schema.Struct({
  group_auto_close_positions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if allocation groups should prioritize closing positions over equal distribution.',
    }),
  ),
  default_method_for_all: Schema.optionalKey(
    Schema.Literals(['AvailableEquity', 'E', 'N', 'C', 'P', 'R', 'S']).annotate({
      description:
        'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
    }),
  ),
  profiles_auto_close_positions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if allocation profiles should prioritize closing positions over equal distribution.',
    }),
  ),
  strict_credit_check: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if the system should always check user credit before beginning the order process every time, or only at the time of order placement and execution.',
    }),
  ),
  group_proportional_allocation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if the system should keep allocation groups proportional for scaling.',
    }),
  ),
}).annotate({ identifier: 'presets' })

export type Presets = Schema.Schema.Type<typeof PresetsSchema>

export const RebalanceAllocationSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account identifier the allocation applies to (may be qualified with the model name).',
    }),
  ),
  batchNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Batch grouping used to order the submitted transfers.' }),
  ),
  cashQty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cash-denominated quantity for the allocation.' }),
  ),
  closePosition: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this allocation fully closes the position.' }),
  ),
  conid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Contract identifier for the instrument being allocated.' }),
  ),
  fxHedgeConid: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Contract identifier for the FX hedge, when applicable.' }),
  ),
  fxHedgeQuantity: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Quantity of the FX hedge, when applicable.',
    }),
  ),
  isCashQty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the allocation is expressed as a cash amount rather than a share quantity.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Share quantity for the allocation.' }),
  ),
  secType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Security type (e.g. `STK`).' }),
  ),
})
  .annotate({ description: 'Individual allocation instruction produced by the rebalancer.' })
  .annotate({ identifier: 'rebalanceAllocation' })

export type RebalanceAllocation = Schema.Schema.Type<typeof RebalanceAllocationSchema>

export const RebalanceAllocationTotalSchema = Schema.Struct({
  conid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Contract identifier for the instrument.' }),
  ),
  secType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Security type (e.g. `STK`).' }),
  ),
  totalBuy: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Total shares to buy across all accounts.',
    }),
  ),
  totalCashQtyBuy: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Total cash-denominated buy quantity across all accounts.',
    }),
  ),
  totalCashQtySell: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Total cash-denominated sell quantity across all accounts.',
    }),
  ),
  totalSell: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Total shares to sell across all accounts.',
    }),
  ),
})
  .annotate({
    description: 'Aggregate buy/sell totals for a single instrument in the rebalance preview.',
  })
  .annotate({ identifier: 'rebalanceAllocationTotal' })

export type RebalanceAllocationTotal = Schema.Schema.Type<typeof RebalanceAllocationTotalSchema>

export const RebalanceAllocationPreviewSchema = Schema.Struct({
  accountsCanTradeFractions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Accounts eligible to trade fractional shares.',
    }),
  ),
  allocationTotals: Schema.optionalKey(
    Schema.Array(RebalanceAllocationTotalSchema).annotate({
      description: 'Aggregate buy/sell totals per instrument.',
    }),
  ),
  allocations: Schema.optionalKey(
    Schema.Array(RebalanceAllocationSchema).annotate({
      description: 'Individual allocation instructions produced by the rebalancer.',
    }),
  ),
  baseCcy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base currency of the model.' }),
  ),
  contractsAllocEnabled: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Contract identifiers for which allocation is enabled.' }),
  ),
  contractsCashQtyEnabled: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'Contract identifiers for which cash-quantity allocation is enabled.',
    }),
  ),
  contractsFracEligible: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Contract identifiers eligible for fractional-share allocation.' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of errors produced by the rebalancer. Empty when the preview is successful.',
    }),
  ),
  miPositionTransfers: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'Position transfers scheduled between managed-independent accounts.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the model that was rebalanced.' }),
  ),
  positionTransfers: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'Position transfers scheduled between the model and its accounts.',
    }),
  ),
  reqID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Request identifier echoed from the originating request.' }),
  ),
  subscriptionStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Describes if the model is in polling mode.' }),
  ),
  transfersInstructionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Non-fatal warnings produced by the rebalancer.',
    }),
  ),
})
  .annotate({
    description:
      'Fully computed rebalance allocation preview returned by `/fa/model/rebalance/to-specific-targets`. Includes per-account allocations, per-instrument totals, transfer plans, and any warnings/errors produced by the rebalancer.\n',
  })
  .annotate({ identifier: 'rebalanceAllocationPreview' })

export type RebalanceAllocationPreview = Schema.Schema.Type<typeof RebalanceAllocationPreviewSchema>

export const RebalanceSubscriptionResponseSchema = Schema.Struct({
  reqID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Request identifier echoed from the originating request.',
      jsonSchemaExamples: ['398899'],
    }),
  ),
  subscriptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subscription key to include on follow-up poll requests.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  subscriptionStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Polling state indicator.\n * `0` - Result is still being computed; continue polling.\n * `1` - Result is ready.\n',
        jsonSchemaExamples: [0],
      }),
  ),
})
  .annotate({
    description:
      'Envelope returned by the polling-style rebalance endpoints (`/fa/model/rebalance/to-existing-targets` and `/fa/model/rebalance/to-new-targets`). Callers should re-issue the request supplying the returned `subscriptionKey` until `subscriptionStatus` transitions out of the pending state.\n',
  })
  .annotate({ identifier: 'rebalanceSubscriptionResponse' })

export type RebalanceSubscriptionResponse = Schema.Schema.Type<
  typeof RebalanceSubscriptionResponseSchema
>

export const ScheduleResponseSchema = Schema.Struct({
  exchange_time_zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the time zone the exchange trades in.' }),
  ),
  schedules: Schema.optionalKey(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.Struct({
          extended_hours: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cancel_daily_orders: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: "Determines if DAY orders are canceled after 'closing' time.",
                  }),
                ),
                closing: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ description: "Epoch timestamp of the exchange's close." }),
                ),
                opening: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ description: "Epoch timestamp of the exchange's open." }),
                ),
              }),
            ),
          ),
          liquid_hours: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                closing: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ description: "Epoch timestamp of the exchange's close." }),
                ),
                opening: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ description: "Epoch timestamp of the exchange's open." }),
                ),
              }),
            ),
          ),
        }).annotate({
          description:
            'object containing the  of hours objects detailing extended and liquid trading.',
        }),
      ),
    }).annotate({ description: 'Returns a series of date objects of the given contract.' }),
  ),
}).annotate({ identifier: 'scheduleResponse' })

export type ScheduleResponse = Schema.Schema.Type<typeof ScheduleResponseSchema>

export const SecDefInfoResponseSchema = Schema.Struct({
  conid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Contract Identifier of the given contract.' }),
  ),
  ticker: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ticker symbol for the given contract' }),
  ),
  secType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Security type for the given contract.' }),
  ),
  listingExchange: Schema.optionalKey(
    Schema.String.annotate({ description: 'Primary listing exchange for the given contract.' }),
  ),
  exchange: Schema.optionalKey(
    Schema.String.annotate({ description: 'Exchange requesting data for.' }),
  ),
  companyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the company for the given contract.' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Traded currency allowed for the given contract.' }),
  ),
  validExchanges: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Series of all valid exchanges the contract can be traded on in a single comma-separated string.',
    }),
  ),
  priceRendering: Schema.optionalKey(Schema.NullOr(Schema.String)),
  maturityDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Date of expiration for the given contract.',
    }),
  ),
  right: Schema.optionalKey(
    Schema.Literals(['P', 'C']).annotate({
      description:
        'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
    }),
  ),
  strike: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Returns the given strike value for the given contract.',
    }),
  ),
}).annotate({ identifier: 'secDefInfoResponse' })

export type SecDefInfoResponse = Schema.Schema.Type<typeof SecDefInfoResponseSchema>

export const SecdefSearchResponseSchema = Schema.Array(
  Schema.Struct({
    bondid: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'applicable for bonds' }),
    ),
    conid: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contract identifier for the unique contract.' }),
    ),
    companyHeader: Schema.optionalKey(
      Schema.String.annotate({ description: 'Company Name - Exchange' }),
    ),
    companyName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Formal name of the company.' }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({ description: 'Underlying ticker symbol.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Primary exchange of the contract' }),
    ),
    restricted: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Returns if the contract is available for trading.',
      }),
    ),
    fop: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Returns a string of dates, separated by semicolons.',
      }),
    ),
    opt: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Returns a string of dates, separated by semicolons.',
      }),
    ),
    war: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Returns a string of dates, separated by semicolons.',
      }),
    ),
    sections: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          secType: Schema.optionalKey(Schema.String),
          months: Schema.optionalKey(
            Schema.String.annotate({ description: 'semicolon separated list of months' }),
          ),
          exchange: Schema.optionalKey(
            Schema.String.annotate({ description: 'semicolon separated list of exchanges' }),
          ),
        }),
      ),
    ),
    issuers: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
  }),
).annotate({ identifier: 'secdefSearchResponse' })

export type SecdefSearchResponse = Schema.Schema.Type<typeof SecdefSearchResponseSchema>

export const SetAccountResponseSchema = Schema.Struct({
  set: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Confirms that the account change was set' }),
  ),
  acctId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Confirms the account switched to.' }),
  ),
}).annotate({ identifier: 'setAccountResponse' })

export type SetAccountResponse = Schema.Schema.Type<typeof SetAccountResponseSchema>

export const User2Schema = Schema.Struct({
  roleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The role of the username as it relates to the account',
    }),
  ),
  hasRightCodeInd: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Internally used' })),
  userName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the username for the designated entity.' }),
  ),
  entity: Schema.optionalKey(
    Schema.Struct({
      entityName: Schema.optionalKey(
        Schema.String.annotate({
          description: "The full entity's name, concatenating the first and last name fields",
        }),
      ),
      entityType: Schema.optionalKey(
        Schema.Literals(['INDIVIDUAL', 'Joint', 'ORG']).annotate({
          description: 'The type of entity assigned to the user',
        }),
      ),
      firstName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The first name of the user' }),
      ),
      lastName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The last name of the user' }),
      ),
    }).annotate({ description: 'Provide information about the particular entity' }),
  ),
}).annotate({ identifier: 'user' })

export type User2 = Schema.Schema.Type<typeof User2Schema>

export const SignatureAndOwnersSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'Account identifier' })),
  users: Schema.optionalKey(Schema.Array(User2Schema)),
  applicant: Schema.optionalKey(
    Schema.Struct({
      signatures: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'All names attached to the account' }),
      ),
    }),
  ),
}).annotate({ identifier: 'signatureAndOwners' })

export type SignatureAndOwners = Schema.Schema.Type<typeof SignatureAndOwnersSchema>

export const SingleWatchlistEntrySchema = Schema.Struct({
  ST: Schema.optionalKey(
    Schema.Literals(['STK', 'OPT', 'FUT', 'BOND', 'FUND', 'WAR', 'CASH', 'CRYPTO']).annotate({
      description: 'All-capital, shorthand security type identifier of the instrument.',
    }),
  ),
  C: Schema.optionalKey(Schema.String.annotate({ description: 'Instrument conid as a string.' })),
  conid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'IB contract ID of the instrument.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Complete display name of the instrument.' }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full display presentation of the instrument symbol.' }),
  ),
  assetClass: Schema.optionalKey(
    Schema.Literals(['STK', 'OPT', 'FUT', 'BOND', 'FUND', 'WAR', 'CASH', 'CRYPTO']).annotate({
      description: 'All-capital, shorthand security type identifier of the instrument.',
    }),
  ),
  ticker: Schema.optionalKey(Schema.String.annotate({ description: 'Symbol of the instrument.' })),
  chineseName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rendering of the instrument name in Chinese.' }),
  ),
})
  .annotate({ description: 'Object containing watchlist entry for a single instrument.' })
  .annotate({ identifier: 'singleWatchlistEntry' })

export type SingleWatchlistEntry = Schema.Schema.Type<typeof SingleWatchlistEntrySchema>

export const SingleWatchlistSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the watchlist.' })),
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal use. Unique hash of the watchlist.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable display name of the watchlist.' }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the watchlist can be edited.' }),
  ),
  instruments: Schema.optionalKey(
    Schema.Array(SingleWatchlistEntrySchema).annotate({
      description: 'Array of instruments contained in the watchlist.',
    }),
  ),
})
  .annotate({ description: 'Object detailing a single watchlist.' })
  .annotate({ identifier: 'singleWatchlist' })

export type SingleWatchlist = Schema.Schema.Type<typeof SingleWatchlistSchema>

export const SsoValidateResponseSchema = Schema.Struct({
  USER_ID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Internal user identifier.' }),
  ),
  USER_NAME: Schema.optionalKey(
    Schema.String.annotate({ description: 'current username logged in for the session.' }),
  ),
  RESULT: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Confirms if validation was successful. True if session was validated; false if not.',
    }),
  ),
  AUTH_TIME: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the time of authentication in epoch time.' }),
  ),
  SF_ENABLED: Schema.optionalKey(Schema.Boolean.annotate({ description: '(Internal use only)' })),
  IS_FREE_TRIAL: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns if the account is a trial account or a funded account.',
    }),
  ),
  CREDENTIAL: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the underlying username of the account.' }),
  ),
  IP: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal use only. Does not reflect the IP address of the user.',
    }),
  ),
  EXPIRES: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the time until SSO session expiration in milliseconds.' }),
  ),
  QUALIFIED_FOR_MOBILE_AUTH: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns if the customer requires two factor authentication.',
    }),
  ),
  LANDING_APP: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used for Client Portal (Internal use only)' }),
  ),
  IS_MASTER: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns whether the account is a master account (true) or subaccount (false).',
    }),
  ),
  lastAccessed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the last time the user was accessed in epoch time.' }),
  ),
  loginType: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the login type. 1 for Live, 2 for Paper' }),
  ),
  PAPER_USER_NAME: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the paper username for the account.' }),
  ),
  features: Schema.optionalKey(
    Schema.Struct({
      envs: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Returns the connecting environment to distinguish production or paper.',
        }),
      ),
      wlms: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Internal Use Only' })),
      realtime: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Returns if realtime market data is available' }),
      ),
      bond: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Returns if bonds can be traded.' }),
      ),
      optionChains: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Returns if option chains can be retrieved in the account.',
        }),
      ),
      calendar: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Returns if trading calendars are enabled' }),
      ),
      newMf: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Internal Use Only' })),
    }).annotate({ description: 'Returns supported features such as bonds and option trading.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the region connected to internally.' }),
  ),
}).annotate({ identifier: 'ssoValidateResponse' })

export type SsoValidateResponse = Schema.Schema.Type<typeof SsoValidateResponseSchema>

export const StocksSchema = Schema.Record(
  Schema.String,
  Schema.Array(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Full company name for the given contract.' }),
      ),
      chineseName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Chinese name for the given company as unicode.' }),
      ),
      assetClass: Schema.optionalKey(
        Schema.String.annotate({ description: 'Asset class for the given company.' }),
      ),
      contracts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            conid: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'Contract ID for the specific contract.' }),
            ),
            exchange: Schema.optionalKey(
              Schema.String.annotate({ description: 'Primary exchange for the given contract.' }),
            ),
            isUS: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'States whether the contract is hosted in the United States or not.',
              }),
            ),
          }),
        ).annotate({
          description:
            'A series of arrays pertaining to the same company listed by "name". Typically differentiated based on currency of the primary exchange.\n',
        }),
      ),
    }).annotate({
      description: 'Contains a series of objects for each symbol that matches the requested',
    }),
  ),
).annotate({ identifier: 'stocks' })

export type Stocks = Schema.Schema.Type<typeof StocksSchema>

export const SubAccountsSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Contains the price value affiliated with the key.',
                }),
              ),
              key: Schema.optionalKey(
                Schema.Literals(['AvailableEquity', 'NetLiquidation']).annotate({
                  description:
                    'Defines the value of the object\n * `AvailableEquity` - Indicates the value relates to the Available Equity held within the account\n * `NetLiquidation` - Indicates the value relates to the Net Liquidation held within the account\n',
                }),
              ),
            }),
          ).annotate({
            description: 'Contains Net liquidation and available equity of the given account Id.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Returns the account ID affiliated with the balance data.',
          }),
        ),
      }),
    ).annotate({ description: 'An array containing all sub-accounts held by the advisor.' }),
  ),
}).annotate({ identifier: 'subAccounts' })

export type SubAccounts = Schema.Schema.Type<typeof SubAccountsSchema>

export const Subaccounts2ResponseSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({
      pageNum: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'The active page number.' }),
      ),
      pageSize: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Items contained in the returning page.' }),
      ),
      total: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'The total number of accounts returned for the page.' }),
      ),
    }).annotate({ description: 'Metadata container describing the subaccounts.' }),
  ),
  subaccounts: Schema.optionalKey(
    Schema.Array(AccountAttributesSchema).annotate({
      description: 'List containing all subaccounts of the account structure.',
    }),
  ),
}).annotate({ identifier: 'subaccounts2Response' })

export type Subaccounts2Response = Schema.Schema.Type<typeof Subaccounts2ResponseSchema>

export const SuccessfulTickleResponseSchema = Schema.Struct({
  session: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the session token of the contract.' }),
  ),
  ssoExpires: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Returns the number of milliseconds until the current sso session expires.',
      }),
  ),
  collission: Schema.optionalKey(Schema.Boolean.annotate({ description: '(Internal Use Only)' })),
  userId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '(Internal Use Only)' }),
  ),
  hmds: Schema.optionalKey(
    Schema.Struct({
      error: Schema.optionalKey(
        Schema.String.annotate({ description: 'Relays any internal connection errors.' }),
      ),
      authStatus: Schema.optionalKey(
        Schema.Struct({
          authenticated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Returns if the brokerage session is authenticated.',
            }),
          ),
          connected: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Returns if the system is connected with HMDS',
            }),
          ),
        }).annotate({ description: 'Returns authentication details.' }),
      ),
    }).annotate({
      description: 'Returns connection details for the historical market data server.',
    }),
  ),
  iserver: Schema.optionalKey(
    Schema.Struct({ authStatus: Schema.optionalKey(BrokerageSessionStatusSchema) }),
  ),
}).annotate({ identifier: 'successfulTickleResponse' })

export type SuccessfulTickleResponse = Schema.Schema.Type<typeof SuccessfulTickleResponseSchema>

export const SummaryMarketValueResponseSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.Struct({
      total_cash: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Lists the total cash held for the given currency.',
        }),
      ),
      settled_cash: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Cash recognized at the time of settlement minus the purchases at time of trade, commissions, taxes, and fees.',
        }),
      ),
      'MTD Interest': Schema.optionalKey(
        Schema.String.annotate({ description: 'Total Month-to-date interest.' }),
      ),
      stock: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of stocks held.' }),
      ),
      options: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of options held.' }),
      ),
      futures: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of futures held.' }),
      ),
      future_options: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of future options held.' }),
      ),
      funds: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of funds held.' }),
      ),
      dividends_receivable: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of receivable dividends.' }),
      ),
      mutual_funds: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of mutual funds held.' }),
      ),
      money_market: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Total cash value of money market securities held.',
        }),
      ),
      bonds: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of bonds held.' }),
      ),
      'Govt Bonds': Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of goverment bonds held.' }),
      ),
      t_bills: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of t-bill bonds held.' }),
      ),
      warrants: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of warrants held.' }),
      ),
      issuer_option: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of issuer options held.' }),
      ),
      commodity: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of commodities held.' }),
      ),
      'Notional CFD': Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of notional CFDs held.' }),
      ),
      cfd: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of CFDs held.' }),
      ),
      Cryptocurrency: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of Cryptocurrencies held.' }),
      ),
      net_liquidation: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash value of your net liquidty.' }),
      ),
      unrealized_pnl: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total daily unrealized profit and loss.' }),
      ),
      realized_pnl: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total daily realized profit and loss.' }),
      ),
      'Exchange Rate': Schema.optionalKey(
        Schema.String.annotate({
          description: 'Exchange rate of the labeled currency to the base currency.',
        }),
      ),
    }).annotate({
      description:
        'Returns an object containing market value details of the currency and positions held using that currency.',
    }),
  ),
}).annotate({ identifier: 'summaryMarketValueResponse' })

export type SummaryMarketValueResponse = Schema.Schema.Type<typeof SummaryMarketValueResponseSchema>

export const SummaryOfAccountBalancesResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Struct({
      net_liquidation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The basis for determining the price of the assets in your account.',
        }),
      ),
      'Nt Lqdtn Uncrtnty': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Displays the uncertainty of the Net Liquidating Value associated with after-hours price changes.',
        }),
      ),
      equity_with_loan: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
        }),
      ),
      'Prvs Dy Eqty Wth Ln Vl': Schema.optionalKey(
        Schema.String.annotate({
          description: 'The accounts equity balance including loan value.',
        }),
      ),
      sec_gross_pos_val: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
        }),
      ),
      cash: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash balance in the account' }),
      ),
      'MTD Interest': Schema.optionalKey(
        Schema.String.annotate({ description: 'Total Month-to-date interest.' }),
      ),
      'Pndng Dbt Crd Chrgs': Schema.optionalKey(
        Schema.String.annotate({ description: 'Any pending charges for the IBKR debit account.' }),
      ),
    }).annotate({ description: 'Contains total balance details for the account.' }),
  ),
  commodities: Schema.optionalKey(
    Schema.Struct({
      net_liquidation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The basis for determining the price of the assets in your account.',
        }),
      ),
      equity_with_loan: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
        }),
      ),
      cash: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash balance in the account' }),
      ),
      'MTD Interest': Schema.optionalKey(
        Schema.String.annotate({ description: 'Total Month-to-date interest.' }),
      ),
      'Pndng Dbt Crd Chrgs': Schema.optionalKey(
        Schema.String.annotate({ description: 'Any pending charges for the IBKR debit account.' }),
      ),
    }).annotate({ description: 'Contains Commodity-specific balance details.' }),
  ),
  securities: Schema.optionalKey(
    Schema.Struct({
      net_liquidation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The basis for determining the price of the assets in your account.',
        }),
      ),
      equity_with_loan: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
        }),
      ),
      'Prvs Dy Eqty Wth Ln Vl': Schema.optionalKey(
        Schema.String.annotate({
          description: 'The accounts equity balance including loan value.',
        }),
      ),
      sec_gross_pos_val: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
        }),
      ),
      cash: Schema.optionalKey(
        Schema.String.annotate({ description: 'Total cash balance in the account' }),
      ),
      'MTD Interest': Schema.optionalKey(
        Schema.String.annotate({ description: 'Total Month-to-date interest.' }),
      ),
      'Pndng Dbt Crd Chrgs': Schema.optionalKey(
        Schema.String.annotate({ description: 'Any pending charges for the IBKR debit account.' }),
      ),
    }).annotate({ description: 'Contains Security-specific balance details.' }),
  ),
}).annotate({ identifier: 'summaryOfAccountBalancesResponse' })

export type SummaryOfAccountBalancesResponse = Schema.Schema.Type<
  typeof SummaryOfAccountBalancesResponseSchema
>

export const SummaryOfAccountMarginResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Struct({
      current_initial: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The minimum amount required to open a new position.',
        }),
      ),
      'Prdctd Pst-xpry Mrgn @ Opn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        }),
      ),
      current_maint: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The amount of equity required to maintain your positions.',
        }),
      ),
      projected_liquidity_inital_margin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        }),
      ),
      'Prjctd Lk Ahd Mntnnc Mrgn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        }),
      ),
      projected_overnight_initial_margin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
      'Prjctd Ovrnght Mntnnc Mrgn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
    }),
  ),
  'Crypto at Paxos': Schema.optionalKey(
    Schema.Struct({
      current_initial: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The minimum amount required to open a new position.',
        }),
      ),
      'Prdctd Pst-xpry Mrgn @ Opn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        }),
      ),
      current_maint: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The amount of equity required to maintain your positions.',
        }),
      ),
      projected_liquidity_inital_margin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        }),
      ),
      'Prjctd Lk Ahd Mntnnc Mrgn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        }),
      ),
      projected_overnight_initial_margin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
      'Prjctd Ovrnght Mntnnc Mrgn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
    }),
  ),
  commodities: Schema.optionalKey(
    Schema.Struct({
      'RegT Margin': Schema.optionalKey(
        Schema.String.annotate({ description: 'The current RegT margin in use.' }),
      ),
      current_initial: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The minimum amount required to open a new position.',
        }),
      ),
      'Prdctd Pst-xpry Mrgn @ Opn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        }),
      ),
      current_maint: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The amount of equity required to maintain your positions.',
        }),
      ),
      projected_liquidity_inital_margin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        }),
      ),
      'Prjctd Lk Ahd Mntnnc Mrgn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        }),
      ),
      projected_overnight_initial_margin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
      'Prjctd Ovrnght Mntnnc Mrgn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
    }),
  ),
  securities: Schema.optionalKey(
    Schema.Struct({
      current_initial: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The minimum amount required to open a new position.',
        }),
      ),
      'Prdctd Pst-xpry Mrgn @ Opn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
        }),
      ),
      current_maint: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The amount of equity required to maintain your positions.',
        }),
      ),
      projected_liquidity_inital_margin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provides a projected "liquid" initial margin value based on account liquidation value.',
        }),
      ),
      'Prjctd Lk Ahd Mntnnc Mrgn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
        }),
      ),
      projected_overnight_initial_margin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
        }),
      ),
      'Prjctd Ovrnght Mntnnc Mrgn': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.  \n',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'summaryOfAccountMarginResponse' })

export type SummaryOfAccountMarginResponse = Schema.Schema.Type<
  typeof SummaryOfAccountMarginResponseSchema
>

export const TickleResponseSchema = Schema.Union([
  SuccessfulTickleResponseSchema,
  FailedTickleResponseSchema,
]).annotate({ identifier: 'tickleResponse' })

export type TickleResponse = Schema.Schema.Type<typeof TickleResponseSchema>

export const TradesResponseSchema = Schema.Array(
  Schema.Struct({
    execution_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'IB-assigned execution identifier.' }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Symbol of the instrument involved in the execution.',
      }),
    ),
    supports_tax_opt: Schema.optionalKey(
      Schema.Literals(['0', '1']).annotate({
        description: "Indicates whether the order is supported by IB's Tax Optimization tool.",
      }),
    ),
    side: Schema.optionalKey(
      Schema.Literals(['B', 'S', 'N', 'X', 'L', 'A', 'F', 'E', 'U']).annotate({
        description:
          'Side of the execution. \n * `"B"`: Buy\n * `"S"`: Sell\n * `"N"`: Net - Shares netted from trading Event Contracts.\n * `"X"`: Expiration - Event Contract expired.\n * `"L"` : Lapse\n * `"A"` : Assigned\n * `"F"` : Fund exchange\n * `"E"` : Exercise\n * `"U"` : Automated Exercise\n',
      }),
    ),
    order_description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Human-readable description of the outcome of the execution.',
      }),
    ),
    trade_time: Schema.optionalKey(
      Schema.String.annotate({
        description: 'UTC date and time of the execution in format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    trade_time_r: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Unix timestamp of the execution time in milliseconds.' }),
    ),
    size: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The size of the execution in units of the instrument.',
      }),
    ),
    price: Schema.optionalKey(
      Schema.String.annotate({ description: 'The price at which the execution occurred.' }),
    ),
    order_ref: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The client-provided customer order identifier. Specified via cOID during order submission in the Web API.',
      }),
    ),
    submitter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The IB username that originated the order ticket against which the execution occurred.',
      }),
    ),
    exchange: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The exchange or other venue on which the execution occurred.',
      }),
    ),
    commission: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Commissions incurred by the execution. May also include',
      }),
    ),
    net_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'net_amount' })),
    account: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The IB account ID of the account that received the execution.',
      }),
    ),
    accountCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The IB account ID of the account that received the execution.',
      }),
    ),
    account_allocation_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The IB account ID of the account that received the execution.',
      }),
    ),
    company_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of business associated with instrument, or otherwise description of instrument.',
      }),
    ),
    contract_description_1: Schema.optionalKey(
      Schema.String.annotate({
        description: "Human-readable description of the order's instrument.",
      }),
    ),
    sec_type: Schema.optionalKey(
      Schema.Literals([
        'STK',
        'OPT',
        'FUT',
        'FOP',
        'CASH',
        'CRYPTO',
        'BOND',
        'WAR',
        'FUND',
      ]).annotate({ description: 'IB asset class identifier.' }),
    ),
    listing_exchange: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The primary exchange on which the instrument is listed.',
      }),
    ),
    conid: Schema.optionalKey(
      Schema.String.annotate({ description: "Contract ID of the order's instrument." }),
    ),
    conidEx: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Contract ID and routing destination in format 123456@EXCHANGE.',
      }),
    ),
    clearing_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Identifier of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
      }),
    ),
    clearing_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
      }),
    ),
    liquidation_trade: Schema.optionalKey(
      Schema.Literals(['0', '1']).annotate({
        description: 'Indicates whether the trade is the result of a liquidiation by IB.',
      }),
    ),
    is_event_trading: Schema.optionalKey(
      Schema.Literals(['0', '1']).annotate({
        description: 'Indicates whether the order ticket is an Event Trading order.',
      }),
    ),
    order_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Order ID' }),
    ),
  }).annotate({ description: 'Object containing details of a single execution.' }),
)
  .annotate({ description: 'Array of objects representing executions.' })
  .annotate({ identifier: 'tradesResponse' })

export type TradesResponse = Schema.Schema.Type<typeof TradesResponseSchema>

export const TradingScheduleSchema = Schema.Array(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ description: 'Exchange parameter id' })),
    tradeVenueId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Reference on a trade venue of given exchange parameter',
      }),
    ),
    exchange: Schema.optionalKey(Schema.String.annotate({ description: 'short exchange name' })),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'exchange description' }),
    ),
    timezone: Schema.optionalKey(
      Schema.String.annotate({
        description: 'References the time zone corresponding to the listed dates and times.',
      }),
    ),
    schedules: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          clearingCycleEndTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'End time of clearing cycle.' }),
          ),
          tradingScheduleDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date of the clearing schedule. 20000101 stands for any Sat, 20000102 stands for any Sun, … 20000107 stands for any Fri.  Any other date stands for itself.\n',
            }),
          ),
          sessions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                openingTime: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Opening date time of the session.' }),
                ),
                closingTime: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Closing date time of the sesion.' }),
                ),
                prop: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "If the whole trading day is considered LIQUID then the value 'LIQUID' is returned.",
                    jsonSchemaExamples: ['LIQUID'],
                  }),
                ),
              }),
            ).annotate({
              description:
                "Lists the avialble trading sessions. This displays the regular trading hours. If the LIQUID hours differs from the total trading day then a separate 'session' tag is returned.",
            }),
          ),
          tradingTimes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                openingTime: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Opening time of the trading day.' }),
                ),
                closingTime: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Closing time of the trading day.' }),
                ),
                prop: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['LIQUID'] }),
                ),
                cancelDayOrders: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cancel time for day orders.',
                    jsonSchemaExamples: ['Y'],
                  }),
                ),
              }),
            ).annotate({ description: 'Object containing trading times.' }),
          ),
        }),
      ).annotate({
        description:
          "Always contains at least one 'tradingTime' and zero or more 'sessionTime' tags",
      }),
    ),
  }),
)
  .annotate({ description: "trading's schedules" })
  .annotate({ identifier: 'tradingSchedule' })

export type TradingSchedule = Schema.Schema.Type<typeof TradingScheduleSchema>

export const TransactionsResponseSchema = Schema.Struct({
  rc: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Client portal use only' }),
  ),
  nd: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Client portal use only' }),
  ),
  rpnl: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Returns an array of realized pnl objects.',
        }),
      ),
      items: Schema.optionalKey(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the date for the transaction.' }),
          ),
          cur: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specifies the currency of the realized value.',
            }),
          ),
          fxRate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Returns the foreign exchnage rate.' }),
          ),
          side: Schema.optionalKey(
            Schema.Literals(['L', 'G']).annotate({
              description: 'Determines if the day was a loss or gain * `L` - LOSS * `G` - GAIN\n',
            }),
          ),
          acctid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Returns the account ID the trade transacted on.',
            }),
          ),
          amt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Returns the amount gained or lost on the day.',
            }),
          ),
          conid: Schema.optionalKey(
            Schema.String.annotate({ description: 'Returns the contract ID of the transaction.' }),
          ),
        }),
      ),
      amt: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Provides the total amount gained or lost from all days returned',
        }),
      ),
    }).annotate({
      description: 'Returns the object containing the realized pnl for the contract on the date.',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the currency the account is traded in.' }),
  ),
  from: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the epoch time for the start of requests.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Returns the request identifier, getTransactions.' }),
  ),
  to: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Returns the epoch time for the end of requests.' }),
  ),
  includesRealTime: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Returns if the trades are up to date or not.' }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Reutrns the human-readable datetime of the transaction.',
          }),
        ),
        cur: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns the currency of the traded insturment.' }),
        ),
        fxRate: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Returns the forex conversion rate.' }),
        ),
        pr: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Returns the price per share of the transaction.' }),
        ),
        qty: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'Returns the total quantity traded. Will display a negative value for sell orders, and a positive value for buy orders.\n',
            }),
        ),
        acctid: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Returns the account which made the transaction.',
          }),
        ),
        amt: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Returns the total value of the trade.' }),
        ),
        conid: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Returns the contract identifier.' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns the order side.' }),
        ),
        desc: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns the long name for the company.' }),
        ),
      }),
    ).annotate({ description: 'Lists all supported transaction values.' }),
  ),
}).annotate({ identifier: 'transactionsResponse' })

export type TransactionsResponse = Schema.Schema.Type<typeof TransactionsResponseSchema>

export const TrsrvSecDefResponseSchema = Schema.Struct({
  secdef: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        conid: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The conID' }),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({ description: 'The traded currency for the contract.' }),
        ),
        time: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Amount of time in ms to generate the data.' }),
        ),
        chineseName: Schema.optionalKey(
          Schema.String.annotate({ description: 'The Chinese characters for the symbol.' }),
        ),
        allExchanges: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A series of exchanges the given symbol can trade on.',
          }),
        ),
        listingExchange: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The primary or listing exchange the contract is hosted on.',
          }),
        ),
        countryCode: Schema.optionalKey(
          Schema.String.annotate({ description: 'The country code the contract is traded on.' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'The company name.' })),
        assetClass: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The asset class or security type of the contract.',
          }),
        ),
        expiry: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The expiry of the contract. Returns null for non-expiry instruments.',
          }),
        ),
        lastTradingDay: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The last trading day of the contract.',
          }),
        ),
        group: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The group or industry the contract is affilated with.',
          }),
        ),
        putOrCall: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'a Put or Call option.' }),
        ),
        sector: Schema.optionalKey(
          Schema.String.annotate({ description: "The contract's sector." }),
        ),
        sectorGroup: Schema.optionalKey(
          Schema.String.annotate({ description: "The sector's group." }),
        ),
        strike: Schema.optionalKey(
          Schema.String.annotate({ description: 'The strike of the contract.' }),
        ),
        ticker: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ticker symbol of the traded contract.' }),
        ),
        undConid: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: "The contract's underlyer." }),
        ),
        multiplier: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The contract multiplier.' }),
        ),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'Stock type.' })),
        hasOptions: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'contract has tradable options contracts.' }),
        ),
        fullName: Schema.optionalKey(
          Schema.String.annotate({ description: 'Returns symbol name for requested contract.' }),
        ),
        isUS: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'The contract is US based or not.' }),
        ),
        incrementRules: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              lowerEdge: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
                  jsonSchemaExamples: [0],
                }),
              ),
              increment: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The price of the instrument must be submitted as a mulitple of the increment value.',
                  jsonSchemaExamples: [0],
                }),
              ),
            }),
          ).annotate({
            description: 'Indicates increment rule values including lowerEdge and increment value.',
          }),
        ),
        displayRule: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              magnification: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'If the displayed contract information is multiplied based on a given magnitude, the value will be reflected here.',
                  }),
              ),
              displayRuleStep: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    decimalDigits: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            'Displays the total number of digits used after the decimal value.',
                        }),
                    ),
                    lowerEdge: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The lowerEdge display value to correspond to increment rules.',
                      }),
                    ),
                    wholeDigits: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            'Displays valid display prices for before and after the decimal value.',
                        }),
                    ),
                  }),
                ),
              ),
            }),
          ).annotate({
            description:
              'Returns rules regarding incrementation for order placement. Not functional for all exchanges. Please see /iserver/contract/rules for more accurate rule details.',
          }),
        ),
        isEventContract: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'The contract is an event contract or not.' }),
        ),
        pageSize: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Returns the content size of the request.' }),
        ),
      }),
    ),
  ),
})
  .annotate({ description: "a contract's security definition" })
  .annotate({ identifier: 'trsrvSecDefResponse' })

export type TrsrvSecDefResponse = Schema.Schema.Type<typeof TrsrvSecDefResponseSchema>

export const TwsInvestDivestAllocationSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account the allocation applies to.' }),
  ),
  batchNumber: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Batch grouping used to order the submitted transfers.' }),
  ),
  cashQty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cash-denominated quantity for the allocation.' }),
  ),
  closePosition: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this allocation fully closes the position.' }),
  ),
  conid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Contract identifier for the instrument being allocated.' }),
  ),
  isCashQty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the allocation is expressed as a cash amount rather than a share quantity.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'Destination model for the allocation.' }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({ description: 'Price used to compute the allocation.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Share quantity for the allocation.' }),
  ),
  relatedRequestAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account associated with the related upstream request.',
    }),
  ),
  relatedRequestID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the related upstream request that produced this allocation.',
    }),
  ),
  secType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Security type (e.g. `STK`).' }),
  ),
})
  .annotate({ description: 'Allocation instruction produced by the TWS invest/divest planner.' })
  .annotate({ identifier: 'twsInvestDivestAllocation' })

export type TwsInvestDivestAllocation = Schema.Schema.Type<typeof TwsInvestDivestAllocationSchema>

export const TwsInvestDivestResponseSchema = Schema.Struct({
  allocations: Schema.optionalKey(
    Schema.Array(TwsInvestDivestAllocationSchema).annotate({
      description: 'Per-instrument allocation instructions produced by the invest/divest planner.',
    }),
  ),
  cashTransfers: Schema.optionalKey(
    Schema.Array(TwsInvestDivestCashTransferSchema).annotate({
      description:
        'Cash movements between source and destination models required to fund the plan.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Errors produced by the planner. `null` when the plan is successful.',
    }),
  ),
  positionTransfers: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'Position transfers scheduled between the source and destination models.',
    }),
  ),
  reqID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Request identifier echoed from the originating request.' }),
  ),
  subscriptionStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Describes if the model is in polling mode.' }),
  ),
  transfersInstructionId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      }),
  ),
})
  .annotate({
    description:
      'Response envelope returned by `/fa/model/tws-invest-divest`, containing the computed allocation plan, cash transfers between models, and any errors or pending position transfers.\n',
  })
  .annotate({ identifier: 'twsInvestDivestResponse' })

export type TwsInvestDivestResponse = Schema.Schema.Type<typeof TwsInvestDivestResponseSchema>

export const TypecodesSchema = Schema.Literals([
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
  .annotate({
    description:
      'Many FYI endpoints reference a "typecode" value. The table below lists the available codes and what they correspond to.\n  * `BA` - Borrow Availability\n  * `CA` - Comparable Algo\n  * `DA` - Dividends Advisory\n  * `EA` - Upcoming Earnings\n  * `MF` - Mutual Fund Advisory\n  * `OE` - Option Expiration\n  * `PR` - Portfolio Builder Rebalance\n  * `SE` - Suspend Order on Economic Event\n  * `SG` - Short Term Gain turning Long Term\n  * `SM` - System Messages\n  * `T2` - Assignment Realizing Long-Term Gains\n  * `TO` - Takeover\n  * `UA` - User Alert\n  * `M8` - M871 Trades\n  * `PS` - Platform Use Suggestions\n  * `DL` - Unexercised Option Loss Prevention Reminder\n  * `PT` - Position Transfer\n  * `CB` - Missing Cost Basis\n  * `MS` - Milestones\n  * `TD` - MiFID || 10% Deprecation Notice\n  * `ST` - Save Taxes\n  * `TI` - Trade Idea\n  * `CT` - Cash Transfer\n',
  })
  .annotate({ identifier: 'typecodes' })

export type Typecodes = Schema.Schema.Type<typeof TypecodesSchema>

export const UserAccountsResponseSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'An accessible accountId' })).annotate({
      description: 'Returns an array of all accessible accountIds.',
    }),
  ),
  acctProps: Schema.optionalKey(
    Schema.Struct({
      U1234567: Schema.optionalKey(
        Schema.Struct({
          hasChildAccounts: Schema.optionalKey(Schema.Boolean),
          supportsCashQty: Schema.optionalKey(Schema.Boolean),
          liteUnderPro: Schema.optionalKey(Schema.Boolean),
          noFXConv: Schema.optionalKey(Schema.Boolean),
          isProp: Schema.optionalKey(Schema.Boolean),
          supportsFractions: Schema.optionalKey(Schema.Boolean),
          allowCustomerTime: Schema.optionalKey(Schema.Boolean),
          autoFx: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }).annotate({
      description: "Returns an json object for each accessible account's properties.",
    }),
  ),
  aliases: Schema.optionalKey(Schema.Struct({ U1234567: Schema.optionalKey(Schema.String) })),
  allowFeatures: Schema.optionalKey(
    Schema.Struct({
      showGFIS: Schema.optionalKey(Schema.Boolean),
      showEUCostReport: Schema.optionalKey(Schema.Boolean),
      allowEventContract: Schema.optionalKey(Schema.Boolean),
      allowFXConv: Schema.optionalKey(Schema.Boolean),
      allowFinancialLens: Schema.optionalKey(Schema.Boolean),
      allowMTA: Schema.optionalKey(Schema.Boolean),
      allowTypeAhead: Schema.optionalKey(Schema.Boolean),
      allowEventTrading: Schema.optionalKey(Schema.Boolean),
      snapshotRefreshTimeout: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ jsonSchemaExamples: [30] }),
      ),
      liteUser: Schema.optionalKey(Schema.Boolean),
      showWebNews: Schema.optionalKey(Schema.Boolean),
      research: Schema.optionalKey(Schema.Boolean),
      debugPnl: Schema.optionalKey(Schema.Boolean),
      showTaxOpt: Schema.optionalKey(Schema.Boolean),
      showImpactDashboard: Schema.optionalKey(Schema.Boolean),
      allowDynAccount: Schema.optionalKey(Schema.Boolean),
      allowCrypto: Schema.optionalKey(Schema.Boolean),
      allowedAssetTypes: Schema.optionalKey(Schema.String),
      restrictTradeSubscription: Schema.optionalKey(Schema.Boolean),
      showUkUserLabels: Schema.optionalKey(Schema.Boolean),
      sideBySide: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  chartPeriods: Schema.optionalKey(
    Schema.Struct({
      STK: Schema.optionalKey(Schema.Array(Schema.String)),
      CFD: Schema.optionalKey(Schema.Array(Schema.String)),
      OPT: Schema.optionalKey(Schema.Array(Schema.String)),
      FOP: Schema.optionalKey(Schema.Array(Schema.String)),
      WAR: Schema.optionalKey(Schema.Array(Schema.String)),
      IOPT: Schema.optionalKey(Schema.Array(Schema.String)),
      FUT: Schema.optionalKey(Schema.Array(Schema.String)),
      CASH: Schema.optionalKey(Schema.Array(Schema.String)),
      IND: Schema.optionalKey(Schema.Array(Schema.String)),
      BOND: Schema.optionalKey(Schema.Array(Schema.String)),
      FUND: Schema.optionalKey(Schema.Array(Schema.String)),
      CMDTY: Schema.optionalKey(Schema.Array(Schema.String)),
      PHYSS: Schema.optionalKey(Schema.Array(Schema.String)),
      CRYPTO: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  groups: Schema.optionalKey(Schema.Array(Schema.String)),
  profiles: Schema.optionalKey(Schema.Array(Schema.String)),
  selectedAccount: Schema.optionalKey(Schema.String),
  serverInfo: Schema.optionalKey(
    Schema.Struct({
      serverName: Schema.optionalKey(Schema.String),
      serverVersion: Schema.optionalKey(Schema.String),
    }),
  ),
  sessionId: Schema.optionalKey(Schema.String),
  isFt: Schema.optionalKey(Schema.Boolean),
  isPaper: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'userAccountsResponse' })

export type UserAccountsResponse = Schema.Schema.Type<typeof UserAccountsResponseSchema>

export const UtcDateTimeSchema = Schema.String.annotate({
  description: 'UTC datetime string in format YYYYMMDD-hh:mm:ss.',
  jsonSchemaExamples: ['20231018-16:00:00'],
}).annotate({ identifier: 'utcDateTime' })

export type UtcDateTime = Schema.Schema.Type<typeof UtcDateTimeSchema>

export const WatchlistDeleteSuccessSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      deleted: Schema.optionalKey(
        Schema.String.annotate({ description: 'Watchlist ID of the deleted watchlist.' }),
      ),
    }),
  ),
  action: Schema.optionalKey(
    Schema.Literal('context').annotate({
      description: "Internal use. Always has value 'context'.",
    }),
  ),
  MID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal use. Number of times endpoint has been visited during session.',
    }),
  ),
})
  .annotate({ description: 'Object detailing the successful deletion of a watchlist.' })
  .annotate({ identifier: 'watchlistDeleteSuccess' })

export type WatchlistDeleteSuccess = Schema.Schema.Type<typeof WatchlistDeleteSuccessSchema>

export const WatchlistsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      scanners_only: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates if query results contain only market scanners.',
        }),
      ),
      show_scanners: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates if market scanners are included in query results.',
        }),
      ),
      bulk_delete: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Indicates if username's watchlists can be bulk-deleted.",
        }),
      ),
      user_lists: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            is_open: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Internal use. Indicates if the watchlist is currently in use.',
              }),
            ),
            read_only: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates if the watchlist can be edited.' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Display name of the watchlist.' }),
            ),
            modified: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'Unix timestamp in milliseconds of the last modification of the watchlist.',
                }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Watchlist ID of the watchlist.' }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('watchlist').annotate({
                description: "Always has value 'watchlist'.",
              }),
            ),
          }).annotate({ description: 'Details of a single watchlist.' }),
        ).annotate({
          description:
            'Array of objects detailing the watchlists saved for the username in use in the current Web API session.',
        }),
      ),
    }).annotate({ description: 'Contains the watchlist query results.' }),
  ),
  action: Schema.optionalKey(
    Schema.Literal('content').annotate({
      description: "Internal use. Always has value 'content'.",
    }),
  ),
  MID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal use. Number of times endpoint has been visited during session.',
    }),
  ),
})
  .annotate({
    description:
      'Object containing a successful query for watchlists saved for the username in use in the current Web API session.',
  })
  .annotate({ identifier: 'watchlistsResponse' })

export type WatchlistsResponse = Schema.Schema.Type<typeof WatchlistsResponseSchema>

export const AccountIdRequestParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] })),
)
export const AuthorizationHeaderParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'] }),
  ),
)
export const IsEmpTrackParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
)
export const MasterUserNameParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['user1'] }),
  ),
)
export const TaxYearRequestParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['2024'] })),
)
export const ClientIdPathParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
)
export const ClientInstructionIdPathParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ).annotate({ jsonSchemaExamples: [-1988905739] }),
  ),
)
export const InstructionIdPathParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ).annotate({ jsonSchemaExamples: [-1988905739] }),
  ),
)
export const InstructionSetIdPathParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ).annotate({ jsonSchemaExamples: [-1988905739] }),
  ),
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
  content: {
    'application/jwt': {
      schema: resolver(Schema.toStandardSchemaV1(CreateBrowserSessionRequestSchema)),
    },
  },
  required: true,
}
export const CreateSessionRequestBodyRequestBody = {
  description: 'Create session on behalf of end-user.',
  content: {
    'application/jwt': { schema: resolver(Schema.toStandardSchemaV1(CreateSessionRequestSchema)) },
  },
  required: true,
}
export const SignedJwtEchoRequestBodyRequestBody = {
  description: 'Create a Signed JWT echo request.',
  content: {
    'application/jwt': { schema: resolver(Schema.toStandardSchemaV1(SignedJwtEchoRequestSchema)) },
  },
  required: true,
}

export const BadRequestResponse = {
  description:
    'Missing, empty, non-numeric, or out-of-range parameter. The `error` field is always prefixed with `Bad Request:`.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(CSVResponseSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
      examples: { forbidden: { value: { error: 'Access denied', statusCode: 403 } } },
    },
  },
}
export const IServerAccountBadRequestResponse = {
  description: 'bad request; passed input cannot pass initial validation and detected right away',
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponse2Schema)),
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
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorOnlyResponseSchema)) },
  },
}
export const NoContentResponse = { description: 'no content' }
export const ServiceUnavailableResponse = {
  description:
    'service is unavailable. For example if request takes more than 10s due to some internal service unavailability,  request aborted and this status returned\n',
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponse2Schema)),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid, or unparseable Authorization token.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
