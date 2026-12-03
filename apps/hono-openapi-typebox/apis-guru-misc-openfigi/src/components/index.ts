import { Type, type Static } from 'typebox'

export const NullableNumberIntervalSchema = Type.Union([
  Type.Array(Type.Union([Type.Number(), Type.Null()]), {
    ref: 'NullableNumberInterval',
    minItems: 2,
    maxItems: 2,
    description: 'At least one entry should be non-null.',
  }),
  Type.Null(),
])

export type NullableNumberInterval = Static<typeof NullableNumberIntervalSchema>

export const NullableDateIntervalSchema = Type.Union([
  Type.Array(Type.Union([Type.String({ format: 'date' }), Type.Null()]), {
    ref: 'NullableDateInterval',
    minItems: 2,
    maxItems: 2,
    description: 'At least one entry should be non-null.',
  }),
  Type.Null(),
])

export type NullableDateInterval = Static<typeof NullableDateIntervalSchema>

export const MappingJobSchema = Type.Object(
  {
    contractSize: Type.Optional(NullableNumberIntervalSchema),
    coupon: Type.Optional(NullableNumberIntervalSchema),
    currency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    exchCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expiration: Type.Optional(NullableDateIntervalSchema),
    idType: Type.Union([
      Type.Literal('ID_ISIN'),
      Type.Literal('ID_BB_UNIQUE'),
      Type.Literal('ID_SEDOL'),
      Type.Literal('ID_COMMON'),
      Type.Literal('ID_WERTPAPIER'),
      Type.Literal('ID_CUSIP'),
      Type.Literal('ID_BB'),
      Type.Literal('ID_ITALY'),
      Type.Literal('ID_EXCH_SYMBOL'),
      Type.Literal('ID_FULL_EXCHANGE_SYMBOL'),
      Type.Literal('COMPOSITE_ID_BB_GLOBAL'),
      Type.Literal('ID_BB_GLOBAL_SHARE_CLASS_LEVEL'),
      Type.Literal('ID_BB_SEC_NUM_DES'),
      Type.Literal('ID_BB_GLOBAL'),
      Type.Literal('TICKER'),
      Type.Literal('ID_CUSIP_8_CHR'),
      Type.Literal('OCC_SYMBOL'),
      Type.Literal('UNIQUE_ID_FUT_OPT'),
      Type.Literal('OPRA_SYMBOL'),
      Type.Literal('TRADING_SYSTEM_IDENTIFIER'),
      Type.Literal('ID_CINS'),
      Type.Literal('ID_SHORT_CODE'),
      Type.Literal('BASE_TICKER'),
      Type.Literal('VENDOR_INDEX_CODE'),
    ]),
    idValue: Type.Optional(Type.Union([Type.String(), Type.Integer()], { default: 'string' })),
    includeUnlistedEquities: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    marketSecDes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maturity: Type.Optional(NullableDateIntervalSchema),
    micCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    optionType: Type.Optional(
      Type.Union([Type.Union([Type.Literal('Put'), Type.Literal('Call')]), Type.Null()]),
    ),
    securityType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    securityType2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stateCode: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('AB'),
          Type.Literal('AC'),
          Type.Literal('AC'),
          Type.Literal('AH'),
          Type.Literal('AK'),
          Type.Literal('AL'),
          Type.Literal('AM'),
          Type.Literal('AR'),
          Type.Literal('AS'),
          Type.Literal('AT'),
          Type.Literal('AZ'),
          Type.Literal('BC'),
          Type.Literal('BJ'),
          Type.Literal('CA'),
          Type.Literal('CB'),
          Type.Literal('CO'),
          Type.Literal('CQ'),
          Type.Literal('CT'),
          Type.Literal('CZ'),
          Type.Literal('DC'),
          Type.Literal('DE'),
          Type.Literal('EH'),
          Type.Literal('FH'),
          Type.Literal('FI'),
          Type.Literal('FJ'),
          Type.Literal('FL'),
          Type.Literal('FO'),
          Type.Literal('FS'),
          Type.Literal('GA'),
          Type.Literal('GD'),
          Type.Literal('GF'),
          Type.Literal('GM'),
          Type.Literal('GS'),
          Type.Literal('GU'),
          Type.Literal('GX'),
          Type.Literal('GZ'),
          Type.Literal('HA'),
          Type.Literal('HB'),
          Type.Literal('HE'),
          Type.Literal('HG'),
          Type.Literal('HI'),
          Type.Literal('HI'),
          Type.Literal('HL'),
          Type.Literal('HN'),
          Type.Literal('HO'),
          Type.Literal('HS'),
          Type.Literal('IA'),
          Type.Literal('ID'),
          Type.Literal('IG'),
          Type.Literal('IK'),
          Type.Literal('IL'),
          Type.Literal('IN'),
          Type.Literal('IT'),
          Type.Literal('JL'),
          Type.Literal('JS'),
          Type.Literal('JX'),
          Type.Literal('KA'),
          Type.Literal('KC'),
          Type.Literal('KN'),
          Type.Literal('KO'),
          Type.Literal('KS'),
          Type.Literal('KT'),
          Type.Literal('KU'),
          Type.Literal('KY'),
          Type.Literal('LA'),
          Type.Literal('LN'),
          Type.Literal('MA'),
          Type.Literal('MB'),
          Type.Literal('MD'),
          Type.Literal('ME'),
          Type.Literal('ME'),
          Type.Literal('MG'),
          Type.Literal('MI'),
          Type.Literal('MN'),
          Type.Literal('MO'),
          Type.Literal('MS'),
          Type.Literal('MT'),
          Type.Literal('MZ'),
          Type.Literal('NB'),
          Type.Literal('NC'),
          Type.Literal('ND'),
          Type.Literal('NE'),
          Type.Literal('NG'),
          Type.Literal('NH'),
          Type.Literal('NJ'),
          Type.Literal('NL'),
          Type.Literal('NM'),
          Type.Literal('NM'),
          Type.Literal('NN'),
          Type.Literal('NR'),
          Type.Literal('NS'),
          Type.Literal('NS'),
          Type.Literal('NS'),
          Type.Literal('NT'),
          Type.Literal('NU'),
          Type.Literal('NV'),
          Type.Literal('NW'),
          Type.Literal('NX'),
          Type.Literal('NY'),
          Type.Literal('OH'),
          Type.Literal('OK'),
          Type.Literal('ON'),
          Type.Literal('ON'),
          Type.Literal('OR'),
          Type.Literal('OS'),
          Type.Literal('OT'),
          Type.Literal('OT'),
          Type.Literal('OY'),
          Type.Literal('PA'),
          Type.Literal('PE'),
          Type.Literal('PR'),
          Type.Literal('QC'),
          Type.Literal('QH'),
          Type.Literal('QL'),
          Type.Literal('RI'),
          Type.Literal('SA'),
          Type.Literal('SA'),
          Type.Literal('SC'),
          Type.Literal('SC'),
          Type.Literal('SD'),
          Type.Literal('SD'),
          Type.Literal('SH'),
          Type.Literal('SI'),
          Type.Literal('SK'),
          Type.Literal('SN'),
          Type.Literal('SN'),
          Type.Literal('ST'),
          Type.Literal('SX'),
          Type.Literal('SZ'),
          Type.Literal('TA'),
          Type.Literal('TG'),
          Type.Literal('TJ'),
          Type.Literal('TK'),
          Type.Literal('TN'),
          Type.Literal('TS'),
          Type.Literal('TT'),
          Type.Literal('TT'),
          Type.Literal('TX'),
          Type.Literal('TY'),
          Type.Literal('UT'),
          Type.Literal('VA'),
          Type.Literal('VI'),
          Type.Literal('VI'),
          Type.Literal('VT'),
          Type.Literal('WA'),
          Type.Literal('WA'),
          Type.Literal('WI'),
          Type.Literal('WK'),
          Type.Literal('WV'),
          Type.Literal('WY'),
          Type.Literal('XJ'),
          Type.Literal('XZ'),
          Type.Literal('YA'),
          Type.Literal('YN'),
          Type.Literal('YN'),
          Type.Literal('YT'),
          Type.Literal('YU'),
          Type.Literal('ZJ'),
        ]),
        Type.Null(),
      ]),
    ),
    strike: Type.Optional(NullableNumberIntervalSchema),
  },
  {
    ref: 'MappingJob',
    description:
      'For V3: securityType2 is required when idType is BASE_TICKER or ID_EXCH_SYMBOL.  expiration is required when securityType2 is Option or Warrant.  maturity is required when securityType2 is Pool.',
  },
)

export type MappingJob = Static<typeof MappingJobSchema>

export const BulkMappingJobSchema = Type.Array(MappingJobSchema, { ref: 'BulkMappingJob' })

export type BulkMappingJob = Static<typeof BulkMappingJobSchema>

export const FigiResultSchema = Type.Object(
  {
    compositeFIGI: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    exchCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    figi: Type.Optional(Type.String()),
    marketSector: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.String({ description: 'Exists when API is unable to show non-FIGI fields.' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    securityDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    securityType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    securityType2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shareClassFIGI: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ticker: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FigiResult' },
)

export type FigiResult = Static<typeof FigiResultSchema>

export const MappingJobResultFigiListSchema = Type.Object(
  { data: Type.Optional(Type.Array(FigiResultSchema)) },
  { ref: 'MappingJobResultFigiList' },
)

export type MappingJobResultFigiList = Static<typeof MappingJobResultFigiListSchema>

export const MappingJobResultFigiNotFoundSchema = Type.Object(
  { warning: Type.Optional(Type.String()) },
  { ref: 'MappingJobResultFigiNotFound' },
)

export type MappingJobResultFigiNotFound = Static<typeof MappingJobResultFigiNotFoundSchema>

export const MappingJobResultSchema = Type.Union(
  [MappingJobResultFigiListSchema, MappingJobResultFigiNotFoundSchema],
  { ref: 'MappingJobResult' },
)

export type MappingJobResult = Static<typeof MappingJobResultSchema>

export const BulkMappingJobResultSchema = Type.Array(MappingJobResultSchema, {
  ref: 'BulkMappingJobResult',
})

export type BulkMappingJobResult = Static<typeof BulkMappingJobResultSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-OPENFIGI-APIKEY', type: 'apiKey' }
