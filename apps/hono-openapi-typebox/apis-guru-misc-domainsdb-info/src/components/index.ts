import { Type, type Static } from 'typebox'

export const APIKeyInfoSchema = Type.Object(
  {
    customer_email: Type.Optional(Type.String({ description: 'State' })),
    customer_name: Type.Optional(Type.String({ description: 'State' })),
    expires: Type.Optional(Type.String({ description: 'State' })),
    item_id: Type.Optional(Type.String({ description: 'State' })),
    item_name: Type.Optional(Type.String({ description: 'State' })),
    license: Type.Optional(Type.String({ description: 'State' })),
    license_limit: Type.Optional(Type.String({ description: 'State' })),
    price_id: Type.Optional(Type.String({ description: 'State' })),
    success: Type.Optional(Type.String({ description: 'State' })),
  },
  { ref: 'API_Key_Info' },
)

export type APIKeyInfo = Static<typeof APIKeyInfoSchema>

export const MXRecordsSchema = Type.Object(
  {
    exchange: Type.Optional(Type.String({ description: 'MX domain' })),
    priority: Type.Optional(Type.Integer()),
  },
  { ref: 'MX_records' },
)

export type MXRecords = Static<typeof MXRecordsSchema>

export const DomainsSchema = Type.Object(
  {
    A: Type.Optional(Type.Array(Type.String({ description: 'A record' }))),
    CNAME: Type.Optional(Type.Array(Type.String({ description: 'CNAME record' }))),
    MX: Type.Optional(Type.Array(MXRecordsSchema)),
    NS: Type.Optional(Type.Array(Type.String({ description: 'NS record' }))),
    TXT: Type.Optional(Type.Array(Type.String({ description: 'TXT record' }))),
    country: Type.Optional(Type.String({ description: 'Hosting Country' })),
    create_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Domain creation date' }),
    ),
    domain: Type.Optional(Type.String({ description: 'Domain name' })),
    isDead: Type.Optional(Type.String({ description: 'If Domain is Dead' })),
    update_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Domain last update date' }),
    ),
  },
  { ref: 'Domains' },
)

export type Domains = Static<typeof DomainsSchema>

export const ResponseParametersSchema = Type.Object(
  {
    next_page: Type.Optional(Type.String({ description: 'Next page id' })),
    time: Type.String({ description: 'Time took' }),
    total: Type.Optional(Type.Integer({ description: 'Total days reported' })),
  },
  { ref: 'Response_Parameters' },
)

export type ResponseParameters = Static<typeof ResponseParametersSchema>

export const SearchResultsSchema = Type.Intersect(
  [ResponseParametersSchema, Type.Object({ domains: Type.Optional(Type.Array(DomainsSchema)) })],
  { ref: 'Search_Results' },
)

export type SearchResults = Static<typeof SearchResultsSchema>

export const UpdateModelSchema = Type.Object(
  {
    added: Type.Optional(Type.String({ description: 'Updates added list' })),
    added_download: Type.Optional(Type.String({ description: 'Download link for added' })),
    date: Type.Optional(Type.String({ description: 'Update date' })),
    deleted: Type.Optional(Type.String({ description: 'Updates deleted list' })),
    deleted_download: Type.Optional(Type.String({ description: 'Download link for deleted' })),
  },
  { ref: 'Update_model' },
)

export type UpdateModel = Static<typeof UpdateModelSchema>

export const ZoneInfoSchema = Type.Object(
  {
    description: Type.Optional(Type.Array(Type.String({ description: 'Sub TLDs included' }))),
    in_bundles: Type.Optional(Type.Array(Type.String({ description: 'Sub TLDs included' }))),
    includes: Type.Optional(Type.Array(Type.String({ description: 'Sub TLDs included' }))),
    type: Type.String({ description: 'TLD type' }),
    zone: Type.String({ description: 'TLD name' }),
  },
  { ref: 'Zone_info' },
)

export type ZoneInfo = Static<typeof ZoneInfoSchema>

export const ZoneStatisticsSchema = Type.Object(
  {
    date: Type.String({ format: 'date-time', description: 'Report Date' }),
    dec: Type.Integer({ description: 'Increase' }),
    inc: Type.Integer({ description: 'Decrease' }),
    total: Type.Integer({ description: 'Total number of records' }),
    zone: Type.String({ description: 'TLD name' }),
  },
  { ref: 'Zone_statistics' },
)

export type ZoneStatistics = Static<typeof ZoneStatisticsSchema>

export const ZoneStatsSchema = Type.Intersect(
  [
    ResponseParametersSchema,
    Type.Object({ statistics: Type.Optional(Type.Array(ZoneStatisticsSchema)) }),
  ],
  { ref: 'Zone_stats' },
)

export type ZoneStats = Static<typeof ZoneStatsSchema>

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }
