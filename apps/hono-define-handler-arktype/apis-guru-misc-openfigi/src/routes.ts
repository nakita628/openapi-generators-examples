import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NullableNumberIntervalSchema = type(
  type(type('number | null').array()).and(type('unknown[] == 2')),
)
  .or('null')
  .describe('At least one entry should be non-null.')

export type NullableNumberInterval = typeof NullableNumberIntervalSchema.infer

export const NullableDateIntervalSchema = type(
  type(
    type(
      type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
    ).array(),
  ).and(type('unknown[] == 2')),
)
  .or('null')
  .describe('At least one entry should be non-null.')

export type NullableDateInterval = typeof NullableDateIntervalSchema.infer

export const MappingJobSchema = type({
  'contractSize?': NullableNumberIntervalSchema,
  'coupon?': NullableNumberIntervalSchema,
  'currency?': 'string | null',
  'exchCode?': 'string | null',
  'expiration?': NullableDateIntervalSchema,
  idType: type.enumerated(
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
  ),
  idValue: 'string | number.integer',
  'includeUnlistedEquities?': 'boolean | null',
  'marketSecDes?': 'string | null',
  'maturity?': NullableDateIntervalSchema,
  'micCode?': 'string | null',
  'optionType?': "'Put' | 'Call' | null",
  'securityType?': 'string | null',
  'securityType2?': 'string | null',
  'stateCode?': type(
    type.enumerated(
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
    ),
  ).or('null'),
  'strike?': NullableNumberIntervalSchema,
}).describe(
  'For V3: securityType2 is required when idType is BASE_TICKER or ID_EXCH_SYMBOL.  expiration is required when securityType2 is Option or Warrant.  maturity is required when securityType2 is Pool.',
)

export type MappingJob = typeof MappingJobSchema.infer

export const BulkMappingJobSchema = type(MappingJobSchema).array()

export type BulkMappingJob = typeof BulkMappingJobSchema.infer

export const FigiResultSchema = type({
  'compositeFIGI?': 'string | null',
  'exchCode?': 'string | null',
  'figi?': 'string',
  'marketSector?': 'string | null',
  'metadata?': type('string | null').describe('Exists when API is unable to show non-FIGI fields.'),
  'name?': 'string | null',
  'securityDescription?': 'string | null',
  'securityType?': 'string | null',
  'securityType2?': 'string | null',
  'shareClassFIGI?': 'string | null',
  'ticker?': 'string | null',
})

export type FigiResult = typeof FigiResultSchema.infer

export const MappingJobResultFigiListSchema = type({ 'data?': type(FigiResultSchema).array() })

export type MappingJobResultFigiList = typeof MappingJobResultFigiListSchema.infer

export const MappingJobResultFigiNotFoundSchema = type({ 'warning?': 'string' })

export type MappingJobResultFigiNotFound = typeof MappingJobResultFigiNotFoundSchema.infer

export const MappingJobResultSchema = type(MappingJobResultFigiListSchema).or(
  MappingJobResultFigiNotFoundSchema,
)

export type MappingJobResult = typeof MappingJobResultSchema.infer

export const BulkMappingJobResultSchema = type(MappingJobResultSchema).array()

export type BulkMappingJobResult = typeof BulkMappingJobResultSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-OPENFIGI-APIKEY', type: 'apiKey' }

export const postMappingHandler = defineHandler({
  json: { '~standard': BulkMappingJobSchema['~standard'] },
  response: { '~standard': BulkMappingJobResultSchema['~standard'] },
})

export const getMappingValuesKeyHandler = defineHandler({
  param: {
    '~standard': type({
      key: "'idType' | 'exchCode' | 'micCode' | 'currency' | 'marketSecDes' | 'securityType' | 'securityType2'",
    })['~standard'],
  },
  response: { '~standard': type({ 'values?': 'string[]' })['~standard'] },
})
