import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIKeyInfoSchema = z.object({
  customer_email: z.string().meta({ description: 'State' }).exactOptional(),
  customer_name: z.string().meta({ description: 'State' }).exactOptional(),
  expires: z.string().meta({ description: 'State' }).exactOptional(),
  item_id: z.string().meta({ description: 'State' }).exactOptional(),
  item_name: z.string().meta({ description: 'State' }).exactOptional(),
  license: z.string().meta({ description: 'State' }).exactOptional(),
  license_limit: z.string().meta({ description: 'State' }).exactOptional(),
  price_id: z.string().meta({ description: 'State' }).exactOptional(),
  success: z.string().meta({ description: 'State' }).exactOptional(),
})

export type APIKeyInfo = z.infer<typeof APIKeyInfoSchema>

export const MXRecordsSchema = z.object({
  exchange: z.string().meta({ description: 'MX domain' }).exactOptional(),
  priority: z.int().exactOptional(),
})

export type MXRecords = z.infer<typeof MXRecordsSchema>

export const DomainsSchema = z.object({
  A: z.array(z.string().meta({ description: 'A record' })).exactOptional(),
  CNAME: z.array(z.string().meta({ description: 'CNAME record' })).exactOptional(),
  MX: z.array(MXRecordsSchema).exactOptional(),
  NS: z.array(z.string().meta({ description: 'NS record' })).exactOptional(),
  TXT: z.array(z.string().meta({ description: 'TXT record' })).exactOptional(),
  country: z.string().meta({ description: 'Hosting Country' }).exactOptional(),
  create_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Domain creation date' })
    .exactOptional(),
  domain: z.string().meta({ description: 'Domain name' }).exactOptional(),
  isDead: z.string().meta({ description: 'If Domain is Dead' }).exactOptional(),
  update_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Domain last update date' })
    .exactOptional(),
})

export type Domains = z.infer<typeof DomainsSchema>

export const ResponseParametersSchema = z.object({
  next_page: z.string().meta({ description: 'Next page id' }).exactOptional(),
  time: z.string().meta({ description: 'Time took' }),
  total: z.int().meta({ description: 'Total days reported' }).exactOptional(),
})

export type ResponseParameters = z.infer<typeof ResponseParametersSchema>

export const SearchResultsSchema = z.intersection(
  ResponseParametersSchema,
  z.object({ domains: z.array(DomainsSchema).exactOptional() }),
)

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const UpdateModelSchema = z.object({
  added: z.string().meta({ description: 'Updates added list' }).exactOptional(),
  added_download: z.string().meta({ description: 'Download link for added' }).exactOptional(),
  date: z.string().meta({ description: 'Update date' }).exactOptional(),
  deleted: z.string().meta({ description: 'Updates deleted list' }).exactOptional(),
  deleted_download: z.string().meta({ description: 'Download link for deleted' }).exactOptional(),
})

export type UpdateModel = z.infer<typeof UpdateModelSchema>

export const ZoneInfoSchema = z.object({
  description: z.array(z.string().meta({ description: 'Sub TLDs included' })).exactOptional(),
  in_bundles: z.array(z.string().meta({ description: 'Sub TLDs included' })).exactOptional(),
  includes: z.array(z.string().meta({ description: 'Sub TLDs included' })).exactOptional(),
  type: z.string().meta({ description: 'TLD type' }),
  zone: z.string().meta({ description: 'TLD name' }),
})

export type ZoneInfo = z.infer<typeof ZoneInfoSchema>

export const ZoneStatisticsSchema = z.object({
  date: z.iso.datetime({ offset: true }).meta({ description: 'Report Date' }),
  dec: z.int().meta({ description: 'Increase' }),
  inc: z.int().meta({ description: 'Decrease' }),
  total: z.int().meta({ description: 'Total number of records' }),
  zone: z.string().meta({ description: 'TLD name' }),
})

export type ZoneStatistics = z.infer<typeof ZoneStatisticsSchema>

export const ZoneStatsSchema = z.intersection(
  ResponseParametersSchema,
  z.object({ statistics: z.array(ZoneStatisticsSchema).exactOptional() }),
)

export type ZoneStats = z.infer<typeof ZoneStatsSchema>

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }

export const getDomainsSearchHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    date: z.string().exactOptional(),
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    domain: z.string().exactOptional(),
    zone: z.string().exactOptional(),
    country: z.string().exactOptional(),
    isDead: z.stringbool().exactOptional(),
    A: z.string().exactOptional(),
    NS: z.string().exactOptional(),
    CNAME: z.string().exactOptional(),
    MX: z.string().exactOptional(),
    TXT: z.string().exactOptional(),
  }),
  response: SearchResultsSchema,
})

export const getDomainsTldZoneIdHandler = defineHandler({
  param: z.object({ zone_id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    date: z.string().exactOptional(),
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    domain: z.string().exactOptional(),
    country: z.string().exactOptional(),
    isDead: z.stringbool().exactOptional(),
    A: z.string().exactOptional(),
    NS: z.string().exactOptional(),
    CNAME: z.string().exactOptional(),
    MX: z.string().exactOptional(),
    TXT: z.string().exactOptional(),
  }),
  response: SearchResultsSchema,
})

export const getDomainsTldZoneIdDownloadHandler = defineHandler({
  param: z.object({ zone_id: z.string() }),
  query: z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }),
})

export const getDomainsTldZoneIdSearchHandler = defineHandler({
  param: z.object({ zone_id: z.string() }),
  query: z.object({
    api_key: z.string().exactOptional(),
    date: z.string().exactOptional(),
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
    domain: z.string().exactOptional(),
    country: z.string().exactOptional(),
    isDead: z.stringbool().exactOptional(),
    A: z.string().exactOptional(),
    NS: z.string().exactOptional(),
    CNAME: z.string().exactOptional(),
    MX: z.string().exactOptional(),
    TXT: z.string().exactOptional(),
  }),
  response: SearchResultsSchema,
})

export const getDomainsUpdatesAddedHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    date: z.string().exactOptional(),
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: SearchResultsSchema,
})

export const getDomainsUpdatesAddedDownloadHandler = defineHandler({
  query: z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }),
})

export const getDomainsUpdatesDeletedHandler = defineHandler({
  query: z.object({
    api_key: z.string().exactOptional(),
    date: z.string().exactOptional(),
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: SearchResultsSchema,
})

export const getDomainsUpdatesDeletedDownloadHandler = defineHandler({
  query: z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }),
})

export const getDomainsUpdatesListHandler = defineHandler({
  query: z.object({ api_key: z.string().exactOptional() }),
  response: UpdateModelSchema,
})

export const getInfoApiHandler = defineHandler({
  query: z.object({ api_key: z.string().exactOptional() }),
  response: APIKeyInfoSchema,
})

export const getInfoStatIndexHandler = defineHandler({
  query: z.object({
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.array(ZoneStatsSchema),
})

export const getInfoStatZoneHandler = defineHandler({
  param: z.object({ zone: z.string() }),
  query: z.object({
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: ZoneStatsSchema,
})

export const getInfoTldIndexHandler = defineHandler({ response: z.array(ZoneInfoSchema) })

export const getInfoTldZoneHandler = defineHandler({
  param: z.object({ zone: z.string() }),
  query: z.object({
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: ZoneInfoSchema,
})
