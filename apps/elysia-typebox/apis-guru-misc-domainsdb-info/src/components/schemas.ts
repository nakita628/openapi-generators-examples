import { t } from 'elysia'

export const APIKeyInfoSchema = t.Object({
  customer_email: t.Optional(t.String({ description: 'State' })),
  customer_name: t.Optional(t.String({ description: 'State' })),
  expires: t.Optional(t.String({ description: 'State' })),
  item_id: t.Optional(t.String({ description: 'State' })),
  item_name: t.Optional(t.String({ description: 'State' })),
  license: t.Optional(t.String({ description: 'State' })),
  license_limit: t.Optional(t.String({ description: 'State' })),
  price_id: t.Optional(t.String({ description: 'State' })),
  success: t.Optional(t.String({ description: 'State' })),
})

export const MXRecordsSchema = t.Object({
  exchange: t.Optional(t.String({ description: 'MX domain' })),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DomainsSchema = t.Object({
  A: t.Optional(t.Array(t.String({ description: 'A record' }))),
  CNAME: t.Optional(t.Array(t.String({ description: 'CNAME record' }))),
  MX: t.Optional(t.Array(MXRecordsSchema)),
  NS: t.Optional(t.Array(t.String({ description: 'NS record' }))),
  TXT: t.Optional(t.Array(t.String({ description: 'TXT record' }))),
  country: t.Optional(t.String({ description: 'Hosting Country' })),
  create_date: t.Optional(t.Date({ description: 'Domain creation date' })),
  domain: t.Optional(t.String({ description: 'Domain name' })),
  isDead: t.Optional(t.String({ description: 'If Domain is Dead' })),
  update_date: t.Optional(t.Date({ description: 'Domain last update date' })),
})

export const ResponseParametersSchema = t.Object({
  next_page: t.Optional(t.String({ description: 'Next page id' })),
  time: t.String({ description: 'Time took' }),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Total days reported' })),
})

export const SearchResultsSchema = t.Intersect([
  ResponseParametersSchema,
  t.Object({ domains: t.Optional(t.Array(DomainsSchema)) }),
])

export const UpdateModelSchema = t.Object({
  added: t.Optional(t.String({ description: 'Updates added list' })),
  added_download: t.Optional(t.String({ description: 'Download link for added' })),
  date: t.Optional(t.String({ description: 'Update date' })),
  deleted: t.Optional(t.String({ description: 'Updates deleted list' })),
  deleted_download: t.Optional(t.String({ description: 'Download link for deleted' })),
})

export const ZoneInfoSchema = t.Object({
  description: t.Optional(t.Array(t.String({ description: 'Sub TLDs included' }))),
  in_bundles: t.Optional(t.Array(t.String({ description: 'Sub TLDs included' }))),
  includes: t.Optional(t.Array(t.String({ description: 'Sub TLDs included' }))),
  type: t.String({ description: 'TLD type' }),
  zone: t.String({ description: 'TLD name' }),
})

export const ZoneStatisticsSchema = t.Object({
  date: t.Date({ description: 'Report Date' }),
  dec: t.Integer({ maximum: 9007199254740991, description: 'Increase' }),
  inc: t.Integer({ maximum: 9007199254740991, description: 'Decrease' }),
  total: t.Integer({ maximum: 9007199254740991, description: 'Total number of records' }),
  zone: t.String({ description: 'TLD name' }),
})

export const ZoneStatsSchema = t.Intersect([
  ResponseParametersSchema,
  t.Object({ statistics: t.Optional(t.Array(ZoneStatisticsSchema)) }),
])
