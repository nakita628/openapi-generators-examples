import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NullableNumberIntervalSchema = z
  .array(z.number().nullable())
  .length(2)
  .nullable()
  .meta({ description: 'At least one entry should be non-null.' })

export type NullableNumberInterval = z.infer<typeof NullableNumberIntervalSchema>

export const NullableDateIntervalSchema = z
  .array(z.iso.date().nullable())
  .length(2)
  .nullable()
  .meta({ description: 'At least one entry should be non-null.' })

export type NullableDateInterval = z.infer<typeof NullableDateIntervalSchema>

export const MappingJobSchema = z
  .object({
    contractSize: NullableNumberIntervalSchema.exactOptional(),
    coupon: NullableNumberIntervalSchema.exactOptional(),
    currency: z.string().nullable().exactOptional(),
    exchCode: z.string().nullable().exactOptional(),
    expiration: NullableDateIntervalSchema.exactOptional(),
    idType: z.enum([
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
    idValue: z.xor([z.string(), z.int()]).default('string'),
    includeUnlistedEquities: z.boolean().nullable().exactOptional(),
    marketSecDes: z.string().nullable().exactOptional(),
    maturity: NullableDateIntervalSchema.exactOptional(),
    micCode: z.string().nullable().exactOptional(),
    optionType: z.enum(['Put', 'Call']).nullable().exactOptional(),
    securityType: z.string().nullable().exactOptional(),
    securityType2: z.string().nullable().exactOptional(),
    stateCode: z
      .enum([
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
      ])
      .nullable()
      .exactOptional(),
    strike: NullableNumberIntervalSchema.exactOptional(),
  })
  .meta({
    description:
      'For V3: securityType2 is required when idType is BASE_TICKER or ID_EXCH_SYMBOL.  expiration is required when securityType2 is Option or Warrant.  maturity is required when securityType2 is Pool.',
  })

export type MappingJob = z.infer<typeof MappingJobSchema>

export const BulkMappingJobSchema = z.array(MappingJobSchema)

export type BulkMappingJob = z.infer<typeof BulkMappingJobSchema>

export const FigiResultSchema = z.object({
  compositeFIGI: z.string().nullable().exactOptional(),
  exchCode: z.string().nullable().exactOptional(),
  figi: z.string().exactOptional(),
  marketSector: z.string().nullable().exactOptional(),
  metadata: z
    .string()
    .nullable()
    .meta({ description: 'Exists when API is unable to show non-FIGI fields.' })
    .exactOptional(),
  name: z.string().nullable().exactOptional(),
  securityDescription: z.string().nullable().exactOptional(),
  securityType: z.string().nullable().exactOptional(),
  securityType2: z.string().nullable().exactOptional(),
  shareClassFIGI: z.string().nullable().exactOptional(),
  ticker: z.string().nullable().exactOptional(),
})

export type FigiResult = z.infer<typeof FigiResultSchema>

export const MappingJobResultFigiListSchema = z.object({
  data: z.array(FigiResultSchema).exactOptional(),
})

export type MappingJobResultFigiList = z.infer<typeof MappingJobResultFigiListSchema>

export const MappingJobResultFigiNotFoundSchema = z.object({ warning: z.string().exactOptional() })

export type MappingJobResultFigiNotFound = z.infer<typeof MappingJobResultFigiNotFoundSchema>

export const MappingJobResultSchema = z.xor([
  MappingJobResultFigiListSchema,
  MappingJobResultFigiNotFoundSchema,
])

export type MappingJobResult = z.infer<typeof MappingJobResultSchema>

export const BulkMappingJobResultSchema = z.array(MappingJobResultSchema)

export type BulkMappingJobResult = z.infer<typeof BulkMappingJobResultSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-OPENFIGI-APIKEY', type: 'apiKey' }

export const postMappingHandler = defineHandler({
  json: BulkMappingJobSchema,
  response: BulkMappingJobResultSchema,
})

export const getMappingValuesKeyHandler = defineHandler({
  param: z.object({
    key: z.enum([
      'idType',
      'exchCode',
      'micCode',
      'currency',
      'marketSecDes',
      'securityType',
      'securityType2',
    ]),
  }),
  response: z.object({ values: z.array(z.string()).exactOptional() }),
})
