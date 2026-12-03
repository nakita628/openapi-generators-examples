import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const NullableNumberIntervalSchema = Schema.NullOr(
  Schema.Array(Schema.NullOr(Schema.Number)).check(Schema.isBetweenLength(2, 2)),
).annotate({ description: 'At least one entry should be non-null.' })

export type NullableNumberInterval = Schema.Schema.Type<typeof NullableNumberIntervalSchema>

export const NullableDateIntervalSchema = Schema.NullOr(
  Schema.Array(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ).check(Schema.isBetweenLength(2, 2)),
).annotate({ description: 'At least one entry should be non-null.' })

export type NullableDateInterval = Schema.Schema.Type<typeof NullableDateIntervalSchema>

export const MappingJobSchema = Schema.Struct({
  contractSize: Schema.optionalKey(NullableNumberIntervalSchema),
  coupon: Schema.optionalKey(NullableNumberIntervalSchema),
  currency: Schema.optionalKey(Schema.NullOr(Schema.String)),
  exchCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expiration: Schema.optionalKey(NullableDateIntervalSchema),
  idType: Schema.Literals([
    'ID_ISIN',
    'ID_BB_UNIQUE',
    'ID_SEDOL',
    'ID_COMMON',
    'ID_WERTPAPIER',
    'ID_CUSIP',
    'ID_BB',
    'ID_ITALY',
    'ID_EXCH_SYMBOL',
    'ID_FULL_EXCHANGE_SYMBOL',
    'COMPOSITE_ID_BB_GLOBAL',
    'ID_BB_GLOBAL_SHARE_CLASS_LEVEL',
    'ID_BB_SEC_NUM_DES',
    'ID_BB_GLOBAL',
    'TICKER',
    'ID_CUSIP_8_CHR',
    'OCC_SYMBOL',
    'UNIQUE_ID_FUT_OPT',
    'OPRA_SYMBOL',
    'TRADING_SYSTEM_IDENTIFIER',
    'ID_CINS',
    'ID_SHORT_CODE',
    'BASE_TICKER',
    'VENDOR_INDEX_CODE',
  ]),
  idValue: Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]).pipe(
    Schema.withDecodingDefault(Effect.succeed('string')),
  ),
  includeUnlistedEquities: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  marketSecDes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  maturity: Schema.optionalKey(NullableDateIntervalSchema),
  micCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  optionType: Schema.optionalKey(Schema.NullOr(Schema.Literals(['Put', 'Call']))),
  securityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  securityType2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  stateCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'AB',
        'AC',
        'AC',
        'AH',
        'AK',
        'AL',
        'AM',
        'AR',
        'AS',
        'AT',
        'AZ',
        'BC',
        'BJ',
        'CA',
        'CB',
        'CO',
        'CQ',
        'CT',
        'CZ',
        'DC',
        'DE',
        'EH',
        'FH',
        'FI',
        'FJ',
        'FL',
        'FO',
        'FS',
        'GA',
        'GD',
        'GF',
        'GM',
        'GS',
        'GU',
        'GX',
        'GZ',
        'HA',
        'HB',
        'HE',
        'HG',
        'HI',
        'HI',
        'HL',
        'HN',
        'HO',
        'HS',
        'IA',
        'ID',
        'IG',
        'IK',
        'IL',
        'IN',
        'IT',
        'JL',
        'JS',
        'JX',
        'KA',
        'KC',
        'KN',
        'KO',
        'KS',
        'KT',
        'KU',
        'KY',
        'LA',
        'LN',
        'MA',
        'MB',
        'MD',
        'ME',
        'ME',
        'MG',
        'MI',
        'MN',
        'MO',
        'MS',
        'MT',
        'MZ',
        'NB',
        'NC',
        'ND',
        'NE',
        'NG',
        'NH',
        'NJ',
        'NL',
        'NM',
        'NM',
        'NN',
        'NR',
        'NS',
        'NS',
        'NS',
        'NT',
        'NU',
        'NV',
        'NW',
        'NX',
        'NY',
        'OH',
        'OK',
        'ON',
        'ON',
        'OR',
        'OS',
        'OT',
        'OT',
        'OY',
        'PA',
        'PE',
        'PR',
        'QC',
        'QH',
        'QL',
        'RI',
        'SA',
        'SA',
        'SC',
        'SC',
        'SD',
        'SD',
        'SH',
        'SI',
        'SK',
        'SN',
        'SN',
        'ST',
        'SX',
        'SZ',
        'TA',
        'TG',
        'TJ',
        'TK',
        'TN',
        'TS',
        'TT',
        'TT',
        'TX',
        'TY',
        'UT',
        'VA',
        'VI',
        'VI',
        'VT',
        'WA',
        'WA',
        'WI',
        'WK',
        'WV',
        'WY',
        'XJ',
        'XZ',
        'YA',
        'YN',
        'YN',
        'YT',
        'YU',
        'ZJ',
      ]),
    ),
  ),
  strike: Schema.optionalKey(NullableNumberIntervalSchema),
}).annotate({
  description:
    'For V3: securityType2 is required when idType is BASE_TICKER or ID_EXCH_SYMBOL.  expiration is required when securityType2 is Option or Warrant.  maturity is required when securityType2 is Pool.',
})

export type MappingJob = Schema.Schema.Type<typeof MappingJobSchema>

export const BulkMappingJobSchema = Schema.Array(MappingJobSchema)

export type BulkMappingJob = Schema.Schema.Type<typeof BulkMappingJobSchema>

export const FigiResultSchema = Schema.Struct({
  compositeFIGI: Schema.optionalKey(Schema.NullOr(Schema.String)),
  exchCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  figi: Schema.optionalKey(Schema.String),
  marketSector: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Exists when API is unable to show non-FIGI fields.',
    }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  securityDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  securityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  securityType2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  shareClassFIGI: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ticker: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type FigiResult = Schema.Schema.Type<typeof FigiResultSchema>

export const MappingJobResultFigiListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(FigiResultSchema)),
})

export type MappingJobResultFigiList = Schema.Schema.Type<typeof MappingJobResultFigiListSchema>

export const MappingJobResultFigiNotFoundSchema = Schema.Struct({
  warning: Schema.optionalKey(Schema.String),
})

export type MappingJobResultFigiNotFound = Schema.Schema.Type<
  typeof MappingJobResultFigiNotFoundSchema
>

export const MappingJobResultSchema = Schema.Union([
  MappingJobResultFigiListSchema,
  MappingJobResultFigiNotFoundSchema,
])

export type MappingJobResult = Schema.Schema.Type<typeof MappingJobResultSchema>

export const BulkMappingJobResultSchema = Schema.Array(MappingJobResultSchema)

export type BulkMappingJobResult = Schema.Schema.Type<typeof BulkMappingJobResultSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-OPENFIGI-APIKEY', type: 'apiKey' }

export const postMappingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkMappingJobSchema),
  response: Schema.toStandardSchemaV1(BulkMappingJobResultSchema),
})

export const getMappingValuesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.Literals([
        'idType',
        'exchCode',
        'micCode',
        'currency',
        'marketSecDes',
        'securityType',
        'securityType2',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ values: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})
