import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      company_name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
      date_joined: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
      email: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
      first_name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
      is_organization: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
      last_name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
      login: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
      status: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
      url: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AnalysisSchema = v.pipe(
  v.object({
    config: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    date_created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    date_finished: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    date_last_modified: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date of last modified analysis'),
        v.metadata({ readOnly: false }),
      ),
    ),
    date_launched: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    features: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    slug: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    status: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    url: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    urls_done: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    urls_in_queue: v.optional(
      v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    ),
    user: UserSchema,
  }),
  v.metadata({ ref: 'Analysis' }),
)

export type Analysis = v.InferOutput<typeof AnalysisSchema>

export const AnalysisDetailSchema = v.pipe(
  v.object({
    config: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    date_finished: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    date_last_modified: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date of last modified analysis'),
        v.metadata({ readOnly: false }),
      ),
    ),
    date_launched: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    failures: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    features: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    red_button_domain: v.optional(
      v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    ),
    slug: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    url: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    urls_done: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    urls_in_queue: v.optional(
      v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    ),
    user: UserSchema,
  }),
  v.metadata({ ref: 'AnalysisDetail' }),
)

export type AnalysisDetail = v.InferOutput<typeof AnalysisDetailSchema>

export const CrawlDatamodelFieldSchema = v.pipe(
  v.object({
    group: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    id: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    multiple: v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: false })),
    name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    permissions: v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
    subtype: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    type: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'CrawlDatamodelField' }),
)

export type CrawlDatamodelField = v.InferOutput<typeof CrawlDatamodelFieldSchema>

export const CrawlDatamodelGroupSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'CrawlDatamodelGroup' }),
)

export type CrawlDatamodelGroup = v.InferOutput<typeof CrawlDatamodelGroupSchema>

export const CrawlDatamodelSchema = v.pipe(
  v.object({
    fields: v.pipe(
      v.array(CrawlDatamodelFieldSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    groups: v.pipe(
      v.array(CrawlDatamodelGroupSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'CrawlDatamodel' }),
)

export type CrawlDatamodel = v.InferOutput<typeof CrawlDatamodelSchema>

export const CrawlOrphanURLsSchema = v.pipe(
  v.object({
    url: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    visits: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'CrawlOrphanURLs' }),
)

export type CrawlOrphanURLs = v.InferOutput<typeof CrawlOrphanURLsSchema>

export const CrawlStatisticsSchema = v.pipe(
  v.object({
    depth_current: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    last_upd_dt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    pages_dones: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    pages_dones_2xx: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    pages_dones_3xx: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    pages_dones_4xx: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    pages_dones_5xx: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    pages_dones_networkerror: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    pages_dones_xxx: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    pages_known: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'CrawlStatistics' }),
)

export type CrawlStatistics = v.InferOutput<typeof CrawlStatisticsSchema>

export const CrawlStatisticsTimePointSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    datetime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'CrawlStatisticsTimePoint' }),
)

export type CrawlStatisticsTimePoint = v.InferOutput<typeof CrawlStatisticsTimePointSchema>

export const CrawlStatisticsTimeSchema = v.pipe(
  v.object({
    avg_delay: v.pipe(
      v.array(CrawlStatisticsTimePointSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    avg_size: v.pipe(
      v.array(CrawlStatisticsTimePointSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    frequency: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    http_code_2xx: v.pipe(
      v.array(CrawlStatisticsTimePointSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    http_code_3xx: v.pipe(
      v.array(CrawlStatisticsTimePointSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    http_code_4xx: v.pipe(
      v.array(CrawlStatisticsTimePointSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    http_code_5xx: v.pipe(
      v.array(CrawlStatisticsTimePointSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    http_code_xxx: v.pipe(
      v.array(CrawlStatisticsTimePointSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    last_update_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    new_urls: v.pipe(
      v.array(CrawlStatisticsTimePointSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'CrawlStatisticsTime' }),
)

export type CrawlStatisticsTime = v.InferOutput<typeof CrawlStatisticsTimeSchema>

export const CrawlStatisticsUrlsSchema = v.pipe(
  v.object({
    content_type: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    date: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    delay_first_byte: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    delay_last_byte: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    gzip: v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: false })),
    http: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    length: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    redirects_to: v.optional(
      v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    ),
    url: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'CrawlStatisticsUrls' }),
)

export type CrawlStatisticsUrls = v.InferOutput<typeof CrawlStatisticsUrlsSchema>

export const UrlsQuerySchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
      filters: v.pipe(v.object({}), v.description(''), v.metadata({ readOnly: false })),
      sort: v.pipe(v.array(v.object({})), v.description(''), v.metadata({ readOnly: false })),
    }),
  ),
  v.metadata({ ref: 'UrlsQuery' }),
)

export type UrlsQuery = v.InferOutput<typeof UrlsQuerySchema>

export const CsvExportStatusSchema = v.pipe(
  v.object({
    area: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    date_created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(''),
        v.metadata({ readOnly: true }),
      ),
    ),
    job_id: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    job_status: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    job_url: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    nb_results: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(2147483647n),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    query: UrlsQuerySchema,
    results: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'CsvExportStatus' }),
)

export type CsvExportStatus = v.InferOutput<typeof CsvExportStatusSchema>

export const DefaultSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'Default' }))

export type Default = v.InferOutput<typeof DefaultSchema>

export const DefaultPayloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.partial(
          v.object({
            error_code: v.pipe(v.string(), v.description('Error Code')),
            error_detail: v.pipe(v.object({}), v.description('If available, detailed error')),
            message: v.pipe(v.string(), v.description('Error Message')),
          }),
        ),
      }),
    ),
    v.description(
      'default payload for object for all HTTP codes that are not covered individually',
    ),
  ),
  v.metadata({ ref: 'DefaultPayload' }),
)

export type DefaultPayload = v.InferOutput<typeof DefaultPayloadSchema>

export const FieldValuesResultSchema = v.pipe(
  v.object({
    nb_urls: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    value: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'FieldValuesResult' }),
)

export type FieldValuesResult = v.InferOutput<typeof FieldValuesResultSchema>

export const FieldValuesSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    results: v.pipe(
      v.array(FieldValuesResultSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'FieldValues' }),
)

export type FieldValues = v.InferOutput<typeof FieldValuesSchema>

export const LinksPercentilesItemSchema = v.pipe(
  v.object({
    avg: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    max: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    metric_total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    min: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    url_total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'LinksPercentilesItem' }),
)

export type LinksPercentilesItem = v.InferOutput<typeof LinksPercentilesItemSchema>

export const LinksPercentilesSchema = v.pipe(
  v.object({
    domain: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    percentiles: v.pipe(
      v.array(LinksPercentilesItemSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'LinksPercentiles' }),
)

export type LinksPercentiles = v.InferOutput<typeof LinksPercentilesSchema>

export const LinksTopDomainsSamplesSchema = v.pipe(
  v.object({
    sources: v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
    unique_links: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    url: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'LinksTopDomainsSamples' }),
)

export type LinksTopDomainsSamples = v.InferOutput<typeof LinksTopDomainsSamplesSchema>

export const LinksTopDomainsSchema = v.pipe(
  v.object({
    domain: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    follow_links: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    follow_samples: v.pipe(
      v.array(LinksTopDomainsSamplesSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    nofollow_links: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    nofollow_samples: v.pipe(
      v.array(LinksTopDomainsSamplesSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    unique_follow_links: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    unique_nofollow_links: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'LinksTopDomains' }),
)

export type LinksTopDomains = v.InferOutput<typeof LinksTopDomainsSchema>

export const PageRankLostSchema = v.pipe(
  v.object({
    external: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    non_crawled: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    robots_txt: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'PageRankLost' }),
)

export type PageRankLost = v.InferOutput<typeof PageRankLostSchema>

export const ProjectSettingsSerializerSchema = v.pipe(
  v.object({
    allowed_domains: v.pipe(
      v.array(v.string()),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    blacklisted_domains: v.pipe(
      v.array(v.string()),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    compare_crawl: v.optional(
      v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: false })),
    ),
    crawl_gzip: v.optional(v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: false }))),
    extra_headers: v.optional(
      v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    ),
    google_analytics_account_email: v.optional(
      v.pipe(
        v.string(),
        v.description('Keep email in case user delete his social auth connection'),
        v.metadata({ readOnly: false }),
      ),
    ),
    google_analytics_nb_days: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(90n),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    google_analytics_site_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(-2147483648n),
          v.maxValue(2147483647n),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    google_social_auth_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(-2147483648n),
          v.maxValue(2147483647n),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    has_robots_txt: v.optional(
      v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
    ),
    header_settings: v.pipe(
      v.array(v.string()),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    max_depth: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(2147483647n),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    max_nb_pages: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(2147483647n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    max_pages_per_sec: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(2147483647n),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    respect_nofollow: v.optional(
      v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: false })),
    ),
    sitemaps: v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
    start_urls: v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
    user_agent: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false }))),
  }),
  v.metadata({ ref: 'ProjectSettingsSerializer' }),
)

export type ProjectSettingsSerializer = v.InferOutput<typeof ProjectSettingsSerializerSchema>

export const ProjectSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: false }))),
    current_settings: ProjectSettingsSerializerSchema,
    date_created: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    slug: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    user: UserSchema,
  }),
  v.metadata({ ref: 'Project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectSavedFilterSchema = v.pipe(
  v.object({
    filters: v.pipe(v.object({}), v.description(''), v.metadata({ readOnly: false })),
    identifier: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'ProjectSavedFilter' }),
)

export type ProjectSavedFilter = v.InferOutput<typeof ProjectSavedFilterSchema>

export const RewritingRuleSerializerSchema = v.pipe(
  v.object({
    ignore_case: v.pipe(v.boolean(), v.description(''), v.metadata({ readOnly: false })),
    regex: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    replace: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'RewritingRuleSerializer' }),
)

export type RewritingRuleSerializer = v.InferOutput<typeof RewritingRuleSerializerSchema>

export const SitemapsReportSitemapErrorSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    type: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'SitemapsReportSitemapError' }),
)

export type SitemapsReportSitemapError = v.InferOutput<typeof SitemapsReportSitemapErrorSchema>

export const SitemapsReportSitemapSchema = v.pipe(
  v.object({
    error: v.optional(SitemapsReportSitemapErrorSchema),
    file_type: v.optional(v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false }))),
    invalid_urls: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
    sitemap_indexes: v.optional(
      v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
    ),
    url: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    valid_urls: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
        v.metadata({ readOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'SitemapsReportSitemap' }),
)

export type SitemapsReportSitemap = v.InferOutput<typeof SitemapsReportSitemapSchema>

export const SitemapsReportOnlySchema = v.pipe(
  v.object({
    in_configuration: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    out_of_configuration: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'SitemapsReportOnly' }),
)

export type SitemapsReportOnly = v.InferOutput<typeof SitemapsReportOnlySchema>

export const SitemapsReportSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    errors: v.pipe(
      v.array(SitemapsReportSitemapSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    sitemap_indexes: v.pipe(
      v.array(SitemapsReportSitemapSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    sitemap_only: SitemapsReportOnlySchema,
    sitemaps: v.pipe(
      v.array(SitemapsReportSitemapSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'SitemapsReport' }),
)

export type SitemapsReport = v.InferOutput<typeof SitemapsReportSchema>

export const URLRewritingRulesSerializerSchema = v.pipe(
  v.object({
    rules: v.pipe(
      v.array(RewritingRuleSerializerSchema),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
    urls: v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'URLRewritingRulesSerializer' }),
)

export type URLRewritingRulesSerializer = v.InferOutput<typeof URLRewritingRulesSerializerSchema>

export const UrlDetailSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'UrlDetail' }))

export type UrlDetail = v.InferOutput<typeof UrlDetailSchema>

export const UrlsAggSchema = v.pipe(
  v.object({
    aggs: v.optional(
      v.pipe(v.array(v.object({})), v.description(''), v.metadata({ readOnly: false })),
    ),
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'UrlsAgg' }),
)

export type UrlsAgg = v.InferOutput<typeof UrlsAggSchema>

export const UrlsErrorAggSchema = v.pipe(
  v.object({
    error_code: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
    message: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: false })),
  }),
  v.metadata({ ref: 'UrlsErrorAgg' }),
)

export type UrlsErrorAgg = v.InferOutput<typeof UrlsErrorAggSchema>

export const UrlsAggsSchema = v.pipe(
  v.object({
    data: v.optional(UrlsAggSchema),
    error: v.optional(UrlsErrorAggSchema),
    status: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
      v.metadata({ readOnly: false }),
    ),
  }),
  v.metadata({ ref: 'UrlsAggs' }),
)

export type UrlsAggs = v.InferOutput<typeof UrlsAggsSchema>

export const UrlsAggsQuerySchema = v.pipe(
  v.partial(
    v.object({
      aggs: v.pipe(v.array(v.object({})), v.description(''), v.metadata({ readOnly: false })),
      filters: v.pipe(v.object({}), v.description(''), v.metadata({ readOnly: false })),
    }),
  ),
  v.metadata({ ref: 'UrlsAggsQuery' }),
)

export type UrlsAggsQuery = v.InferOutput<typeof UrlsAggsQuerySchema>

export const UrlsAggsQueriesSchema = v.pipe(
  v.array(UrlsAggsQuerySchema),
  v.metadata({ ref: 'UrlsAggsQueries' }),
)

export type UrlsAggsQueries = v.InferOutput<typeof UrlsAggsQueriesSchema>

export const StringSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'string' }))

export type String = v.InferOutput<typeof StringSchema>

export const DjangoRestTokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const UrlsAggsQueriesRequestBody = {
  content: { 'application/json': { schema: resolver(UrlsAggsQueriesSchema) } },
}
export const UrlsQueryRequestBody = {
  content: { 'application/json': { schema: resolver(UrlsQuerySchema) } },
}
