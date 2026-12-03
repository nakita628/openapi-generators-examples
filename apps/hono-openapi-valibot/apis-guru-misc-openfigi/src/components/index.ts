import * as v from 'valibot'

export const NullableNumberIntervalSchema = v.pipe(
  v.pipe(
    v.nullable(v.pipe(v.array(v.nullable(v.number())), v.length(2))),
    v.description('At least one entry should be non-null.'),
  ),
  v.metadata({ ref: 'NullableNumberInterval' }),
)

export type NullableNumberInterval = v.InferOutput<typeof NullableNumberIntervalSchema>

export const NullableDateIntervalSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.pipe(
        v.array(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        v.length(2),
      ),
    ),
    v.description('At least one entry should be non-null.'),
  ),
  v.metadata({ ref: 'NullableDateInterval' }),
)

export type NullableDateInterval = v.InferOutput<typeof NullableDateIntervalSchema>

export const MappingJobSchema = v.pipe(
  v.pipe(
    v.object({
      contractSize: v.optional(NullableNumberIntervalSchema),
      coupon: v.optional(NullableNumberIntervalSchema),
      currency: v.optional(v.nullable(v.string())),
      exchCode: v.optional(v.nullable(v.string())),
      expiration: v.optional(NullableDateIntervalSchema),
      idType: v.picklist([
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
      idValue: v.optional(v.union([v.string(), v.pipe(v.number(), v.integer())]), 'string'),
      includeUnlistedEquities: v.optional(v.nullable(v.boolean())),
      marketSecDes: v.optional(v.nullable(v.string())),
      maturity: v.optional(NullableDateIntervalSchema),
      micCode: v.optional(v.nullable(v.string())),
      optionType: v.optional(v.nullable(v.picklist(['Put', 'Call']))),
      securityType: v.optional(v.nullable(v.string())),
      securityType2: v.optional(v.nullable(v.string())),
      stateCode: v.optional(
        v.nullable(
          v.picklist([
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
      strike: v.optional(NullableNumberIntervalSchema),
    }),
    v.description(
      'For V3: securityType2 is required when idType is BASE_TICKER or ID_EXCH_SYMBOL.  expiration is required when securityType2 is Option or Warrant.  maturity is required when securityType2 is Pool.',
    ),
  ),
  v.metadata({ ref: 'MappingJob' }),
)

export type MappingJob = v.InferOutput<typeof MappingJobSchema>

export const BulkMappingJobSchema = v.pipe(
  v.array(MappingJobSchema),
  v.metadata({ ref: 'BulkMappingJob' }),
)

export type BulkMappingJob = v.InferOutput<typeof BulkMappingJobSchema>

export const FigiResultSchema = v.pipe(
  v.partial(
    v.object({
      compositeFIGI: v.nullable(v.string()),
      exchCode: v.nullable(v.string()),
      figi: v.string(),
      marketSector: v.nullable(v.string()),
      metadata: v.pipe(
        v.nullable(v.string()),
        v.description('Exists when API is unable to show non-FIGI fields.'),
      ),
      name: v.nullable(v.string()),
      securityDescription: v.nullable(v.string()),
      securityType: v.nullable(v.string()),
      securityType2: v.nullable(v.string()),
      shareClassFIGI: v.nullable(v.string()),
      ticker: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'FigiResult' }),
)

export type FigiResult = v.InferOutput<typeof FigiResultSchema>

export const MappingJobResultFigiListSchema = v.pipe(
  v.partial(v.object({ data: v.array(FigiResultSchema) })),
  v.metadata({ ref: 'MappingJobResultFigiList' }),
)

export type MappingJobResultFigiList = v.InferOutput<typeof MappingJobResultFigiListSchema>

export const MappingJobResultFigiNotFoundSchema = v.pipe(
  v.partial(v.object({ warning: v.string() })),
  v.metadata({ ref: 'MappingJobResultFigiNotFound' }),
)

export type MappingJobResultFigiNotFound = v.InferOutput<typeof MappingJobResultFigiNotFoundSchema>

export const MappingJobResultSchema = v.pipe(
  v.union([MappingJobResultFigiListSchema, MappingJobResultFigiNotFoundSchema]),
  v.metadata({ ref: 'MappingJobResult' }),
)

export type MappingJobResult = v.InferOutput<typeof MappingJobResultSchema>

export const BulkMappingJobResultSchema = v.pipe(
  v.array(MappingJobResultSchema),
  v.metadata({ ref: 'BulkMappingJobResult' }),
)

export type BulkMappingJobResult = v.InferOutput<typeof BulkMappingJobResultSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-OPENFIGI-APIKEY', type: 'apiKey' }
