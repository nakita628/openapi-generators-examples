import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIKeyInfoSchema = v.partial(
  v.object({
    customer_email: v.pipe(v.string(), v.description('State')),
    customer_name: v.pipe(v.string(), v.description('State')),
    expires: v.pipe(v.string(), v.description('State')),
    item_id: v.pipe(v.string(), v.description('State')),
    item_name: v.pipe(v.string(), v.description('State')),
    license: v.pipe(v.string(), v.description('State')),
    license_limit: v.pipe(v.string(), v.description('State')),
    price_id: v.pipe(v.string(), v.description('State')),
    success: v.pipe(v.string(), v.description('State')),
  }),
)

export type APIKeyInfo = v.InferOutput<typeof APIKeyInfoSchema>

export const MXRecordsSchema = v.partial(
  v.object({
    exchange: v.pipe(v.string(), v.description('MX domain')),
    priority: v.pipe(v.number(), v.integer()),
  }),
)

export type MXRecords = v.InferOutput<typeof MXRecordsSchema>

export const DomainsSchema = v.partial(
  v.object({
    A: v.array(v.pipe(v.string(), v.description('A record'))),
    CNAME: v.array(v.pipe(v.string(), v.description('CNAME record'))),
    MX: v.array(MXRecordsSchema),
    NS: v.array(v.pipe(v.string(), v.description('NS record'))),
    TXT: v.array(v.pipe(v.string(), v.description('TXT record'))),
    country: v.pipe(v.string(), v.description('Hosting Country')),
    create_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Domain creation date'),
    ),
    domain: v.pipe(v.string(), v.description('Domain name')),
    isDead: v.pipe(v.string(), v.description('If Domain is Dead')),
    update_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Domain last update date'),
    ),
  }),
)

export type Domains = v.InferOutput<typeof DomainsSchema>

export const ResponseParametersSchema = v.object({
  next_page: v.optional(v.pipe(v.string(), v.description('Next page id'))),
  time: v.pipe(v.string(), v.description('Time took')),
  total: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Total days reported'))),
})

export type ResponseParameters = v.InferOutput<typeof ResponseParametersSchema>

export const SearchResultsSchema = v.intersect([
  ResponseParametersSchema,
  v.partial(v.object({ domains: v.array(DomainsSchema) })),
])

export type SearchResults = v.InferOutput<typeof SearchResultsSchema>

export const UpdateModelSchema = v.partial(
  v.object({
    added: v.pipe(v.string(), v.description('Updates added list')),
    added_download: v.pipe(v.string(), v.description('Download link for added')),
    date: v.pipe(v.string(), v.description('Update date')),
    deleted: v.pipe(v.string(), v.description('Updates deleted list')),
    deleted_download: v.pipe(v.string(), v.description('Download link for deleted')),
  }),
)

export type UpdateModel = v.InferOutput<typeof UpdateModelSchema>

export const ZoneInfoSchema = v.object({
  description: v.optional(v.array(v.pipe(v.string(), v.description('Sub TLDs included')))),
  in_bundles: v.optional(v.array(v.pipe(v.string(), v.description('Sub TLDs included')))),
  includes: v.optional(v.array(v.pipe(v.string(), v.description('Sub TLDs included')))),
  type: v.pipe(v.string(), v.description('TLD type')),
  zone: v.pipe(v.string(), v.description('TLD name')),
})

export type ZoneInfo = v.InferOutput<typeof ZoneInfoSchema>

export const ZoneStatisticsSchema = v.object({
  date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Report Date'),
  ),
  dec: v.pipe(v.pipe(v.number(), v.integer()), v.description('Increase')),
  inc: v.pipe(v.pipe(v.number(), v.integer()), v.description('Decrease')),
  total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of records')),
  zone: v.pipe(v.string(), v.description('TLD name')),
})

export type ZoneStatistics = v.InferOutput<typeof ZoneStatisticsSchema>

export const ZoneStatsSchema = v.intersect([
  ResponseParametersSchema,
  v.partial(v.object({ statistics: v.array(ZoneStatisticsSchema) })),
])

export type ZoneStats = v.InferOutput<typeof ZoneStatsSchema>

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }

export const getDomainsSearchHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    date: v.optional(v.string()),
    page: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    domain: v.optional(v.string()),
    zone: v.optional(v.string()),
    country: v.optional(v.string()),
    isDead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    A: v.optional(v.string()),
    NS: v.optional(v.string()),
    CNAME: v.optional(v.string()),
    MX: v.optional(v.string()),
    TXT: v.optional(v.string()),
  }),
  response: SearchResultsSchema,
})

export const getDomainsTldZoneIdHandler = defineHandler({
  param: v.object({ zone_id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    date: v.optional(v.string()),
    page: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    domain: v.optional(v.string()),
    country: v.optional(v.string()),
    isDead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    A: v.optional(v.string()),
    NS: v.optional(v.string()),
    CNAME: v.optional(v.string()),
    MX: v.optional(v.string()),
    TXT: v.optional(v.string()),
  }),
  response: SearchResultsSchema,
})

export const getDomainsTldZoneIdDownloadHandler = defineHandler({
  param: v.object({ zone_id: v.string() }),
  query: v.partial(v.object({ api_key: v.string(), date: v.string() })),
})

export const getDomainsTldZoneIdSearchHandler = defineHandler({
  param: v.object({ zone_id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string()),
    date: v.optional(v.string()),
    page: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    domain: v.optional(v.string()),
    country: v.optional(v.string()),
    isDead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    A: v.optional(v.string()),
    NS: v.optional(v.string()),
    CNAME: v.optional(v.string()),
    MX: v.optional(v.string()),
    TXT: v.optional(v.string()),
  }),
  response: SearchResultsSchema,
})

export const getDomainsUpdatesAddedHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    date: v.optional(v.string()),
    page: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: SearchResultsSchema,
})

export const getDomainsUpdatesAddedDownloadHandler = defineHandler({
  query: v.partial(v.object({ api_key: v.string(), date: v.string() })),
})

export const getDomainsUpdatesDeletedHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string()),
    date: v.optional(v.string()),
    page: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: SearchResultsSchema,
})

export const getDomainsUpdatesDeletedDownloadHandler = defineHandler({
  query: v.partial(v.object({ api_key: v.string(), date: v.string() })),
})

export const getDomainsUpdatesListHandler = defineHandler({
  query: v.partial(v.object({ api_key: v.string() })),
  response: UpdateModelSchema,
})

export const getInfoApiHandler = defineHandler({
  query: v.partial(v.object({ api_key: v.string() })),
  response: APIKeyInfoSchema,
})

export const getInfoStatIndexHandler = defineHandler({
  query: v.object({
    page: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.array(ZoneStatsSchema),
})

export const getInfoStatZoneHandler = defineHandler({
  param: v.object({ zone: v.string() }),
  query: v.object({
    page: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: ZoneStatsSchema,
})

export const getInfoTldIndexHandler = defineHandler({ response: v.array(ZoneInfoSchema) })

export const getInfoTldZoneHandler = defineHandler({
  param: v.object({ zone: v.string() }),
  query: v.object({
    page: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: ZoneInfoSchema,
})
