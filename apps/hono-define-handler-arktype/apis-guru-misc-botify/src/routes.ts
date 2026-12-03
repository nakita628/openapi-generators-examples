import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserSchema = type({
  'company_name?': type('string').describe(''),
  'date_joined?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'email?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'is_organization?': type('string').describe(''),
  'last_name?': type('string').describe(''),
  'login?': type('string').describe(''),
  'status?': type('string').describe(''),
  'url?': type('string').describe(''),
})

export type User = typeof UserSchema.infer

export const AnalysisSchema = type({
  'config?': type('string').describe(''),
  'date_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'date_finished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'date_last_modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of last modified analysis'),
  'date_launched?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'features?': type('string').describe(''),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'name?': type('string').describe(''),
  'slug?': type('string').describe(''),
  'status?': type('string').describe(''),
  'url?': type('string').describe(''),
  'urls_done?': type('string').describe(''),
  'urls_in_queue?': type('string').describe(''),
  user: UserSchema,
})

export type Analysis = typeof AnalysisSchema.infer

export const AnalysisDetailSchema = type({
  'config?': type('string').describe(''),
  'date_finished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'date_last_modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of last modified analysis'),
  'date_launched?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'failures?': type('string').describe(''),
  'features?': type('string').describe(''),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'name?': type('string').describe(''),
  'red_button_domain?': type('string').describe(''),
  'slug?': type('string').describe(''),
  'url?': type('string').describe(''),
  'urls_done?': type('string').describe(''),
  'urls_in_queue?': type('string').describe(''),
  user: UserSchema,
})

export type AnalysisDetail = typeof AnalysisDetailSchema.infer

export const CrawlDatamodelFieldSchema = type({
  group: type('string').describe(''),
  id: type('string').describe(''),
  multiple: type('boolean').describe(''),
  name: type('string').describe(''),
  permissions: type('string[]').describe(''),
  subtype: type('string').describe(''),
  type: type('string').describe(''),
})

export type CrawlDatamodelField = typeof CrawlDatamodelFieldSchema.infer

export const CrawlDatamodelGroupSchema = type({
  id: type('string').describe(''),
  name: type('string').describe(''),
})

export type CrawlDatamodelGroup = typeof CrawlDatamodelGroupSchema.infer

export const CrawlDatamodelSchema = type({
  fields: type(CrawlDatamodelFieldSchema).array().describe(''),
  groups: type(CrawlDatamodelGroupSchema).array().describe(''),
})

export type CrawlDatamodel = typeof CrawlDatamodelSchema.infer

export const CrawlOrphanURLsSchema = type({
  url: type('string').describe(''),
  visits: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
})

export type CrawlOrphanURLs = typeof CrawlOrphanURLsSchema.infer

export const CrawlStatisticsSchema = type({
  depth_current: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  last_upd_dt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  pages_dones: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  pages_dones_2xx: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  pages_dones_3xx: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  pages_dones_4xx: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  pages_dones_5xx: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  pages_dones_networkerror: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  pages_dones_xxx: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  pages_known: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
})

export type CrawlStatistics = typeof CrawlStatisticsSchema.infer

export const CrawlStatisticsTimePointSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
})

export type CrawlStatisticsTimePoint = typeof CrawlStatisticsTimePointSchema.infer

export const CrawlStatisticsTimeSchema = type({
  avg_delay: type(CrawlStatisticsTimePointSchema).array().describe(''),
  avg_size: type(CrawlStatisticsTimePointSchema).array().describe(''),
  frequency: type('string').describe(''),
  http_code_2xx: type(CrawlStatisticsTimePointSchema).array().describe(''),
  http_code_3xx: type(CrawlStatisticsTimePointSchema).array().describe(''),
  http_code_4xx: type(CrawlStatisticsTimePointSchema).array().describe(''),
  http_code_5xx: type(CrawlStatisticsTimePointSchema).array().describe(''),
  http_code_xxx: type(CrawlStatisticsTimePointSchema).array().describe(''),
  last_update_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  new_urls: type(CrawlStatisticsTimePointSchema).array().describe(''),
})

export type CrawlStatisticsTime = typeof CrawlStatisticsTimeSchema.infer

export const CrawlStatisticsUrlsSchema = type({
  content_type: type('string').describe(''),
  date: type('string').describe(''),
  delay_first_byte: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  delay_last_byte: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  gzip: type('boolean').describe(''),
  http: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'redirects_to?': type('string').describe(''),
  url: type('string').describe(''),
})

export type CrawlStatisticsUrls = typeof CrawlStatisticsUrlsSchema.infer

export const UrlsQuerySchema = type({
  'fields?': type('string[]').describe(''),
  'filters?': type({}).describe(''),
  'sort?': type(type({})).array().describe(''),
})

export type UrlsQuery = typeof UrlsQuerySchema.infer

export const CsvExportStatusSchema = type({
  'area?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'date_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(''),
  'job_id?': type('string').describe(''),
  'job_status?': type('string').describe(''),
  'job_url?': type('string').describe(''),
  'nb_results?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
    .describe(''),
  query: UrlsQuerySchema,
  'results?': type('string').describe(''),
})

export type CsvExportStatus = typeof CsvExportStatusSchema.infer

export const DefaultSchema = type({})

export type Default = typeof DefaultSchema.infer

export const DefaultPayloadSchema = type({
  'error?': type({
    'error_code?': type('string').describe('Error Code'),
    'error_detail?': type({}).describe('If available, detailed error'),
    'message?': type('string').describe('Error Message'),
  }),
}).describe('default payload for object for all HTTP codes that are not covered individually')

export type DefaultPayload = typeof DefaultPayloadSchema.infer

export const FieldValuesResultSchema = type({
  nb_urls: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  value: type('string').describe(''),
})

export type FieldValuesResult = typeof FieldValuesResultSchema.infer

export const FieldValuesSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  results: type(FieldValuesResultSchema).array().describe(''),
})

export type FieldValues = typeof FieldValuesSchema.infer

export const LinksPercentilesItemSchema = type({
  avg: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  max: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  metric_total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  min: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  url_total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
})

export type LinksPercentilesItem = typeof LinksPercentilesItemSchema.infer

export const LinksPercentilesSchema = type({
  domain: type('string').describe(''),
  percentiles: type(LinksPercentilesItemSchema).array().describe(''),
})

export type LinksPercentiles = typeof LinksPercentilesSchema.infer

export const LinksTopDomainsSamplesSchema = type({
  sources: type('string[]').describe(''),
  unique_links: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  url: type('string').describe(''),
})

export type LinksTopDomainsSamples = typeof LinksTopDomainsSamplesSchema.infer

export const LinksTopDomainsSchema = type({
  domain: type('string').describe(''),
  follow_links: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  follow_samples: type(LinksTopDomainsSamplesSchema).array().describe(''),
  nofollow_links: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  nofollow_samples: type(LinksTopDomainsSamplesSchema).array().describe(''),
  unique_follow_links: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  unique_nofollow_links: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
})

export type LinksTopDomains = typeof LinksTopDomainsSchema.infer

export const PageRankLostSchema = type({
  external: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(''),
  non_crawled: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(''),
  robots_txt: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(''),
})

export type PageRankLost = typeof PageRankLostSchema.infer

export const ProjectSettingsSerializerSchema = type({
  allowed_domains: type('string[]').describe(''),
  blacklisted_domains: type('string[]').describe(''),
  'compare_crawl?': type('boolean').describe(''),
  'crawl_gzip?': type('boolean').describe(''),
  'extra_headers?': type('string').describe(''),
  'google_analytics_account_email?': type('string').describe(
    'Keep email in case user delete his social auth connection',
  ),
  'google_analytics_nb_days?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 90n || ctx.mustBe('at most 90'))
    .describe(''),
  'google_analytics_site_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -2147483648n || ctx.mustBe('at least -2147483648'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
    .describe(''),
  'google_social_auth_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -2147483648n || ctx.mustBe('at least -2147483648'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
    .describe(''),
  'has_robots_txt?': type('string').describe(''),
  header_settings: type('string[]').describe(''),
  'max_depth?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
    .describe(''),
  max_nb_pages: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
    .describe(''),
  'max_pages_per_sec?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
    .describe(''),
  'respect_nofollow?': type('boolean').describe(''),
  sitemaps: type('string[]').describe(''),
  start_urls: type('string[]').describe(''),
  'user_agent?': type('string').describe(''),
})

export type ProjectSettingsSerializer = typeof ProjectSettingsSerializerSchema.infer

export const ProjectSchema = type({
  'active?': type('boolean').describe(''),
  current_settings: ProjectSettingsSerializerSchema,
  'date_created?': type('string').describe(''),
  name: type('string').describe(''),
  slug: type('string').describe(''),
  user: UserSchema,
})

export type Project = typeof ProjectSchema.infer

export const ProjectSavedFilterSchema = type({
  filters: type({}).describe(''),
  'identifier?': type('string').describe(''),
  name: type('string').describe(''),
})

export type ProjectSavedFilter = typeof ProjectSavedFilterSchema.infer

export const RewritingRuleSerializerSchema = type({
  ignore_case: type('boolean').describe(''),
  regex: type('string').describe(''),
  replace: type('string').describe(''),
})

export type RewritingRuleSerializer = typeof RewritingRuleSerializerSchema.infer

export const SitemapsReportSitemapErrorSchema = type({
  message: type('string').describe(''),
  type: type('string').describe(''),
})

export type SitemapsReportSitemapError = typeof SitemapsReportSitemapErrorSchema.infer

export const SitemapsReportSitemapSchema = type({
  'error?': SitemapsReportSitemapErrorSchema,
  'file_type?': type('string').describe(''),
  'invalid_urls?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'sitemap_indexes?': type('string[]').describe(''),
  url: type('string').describe(''),
  'valid_urls?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
})

export type SitemapsReportSitemap = typeof SitemapsReportSitemapSchema.infer

export const SitemapsReportOnlySchema = type({
  in_configuration: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  out_of_configuration: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
})

export type SitemapsReportOnly = typeof SitemapsReportOnlySchema.infer

export const SitemapsReportSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  errors: type(SitemapsReportSitemapSchema).array().describe(''),
  sitemap_indexes: type(SitemapsReportSitemapSchema).array().describe(''),
  sitemap_only: SitemapsReportOnlySchema,
  sitemaps: type(SitemapsReportSitemapSchema).array().describe(''),
})

export type SitemapsReport = typeof SitemapsReportSchema.infer

export const URLRewritingRulesSerializerSchema = type({
  rules: type(RewritingRuleSerializerSchema).array().describe(''),
  urls: type('string[]').describe(''),
})

export type URLRewritingRulesSerializer = typeof URLRewritingRulesSerializerSchema.infer

export const UrlDetailSchema = type({})

export type UrlDetail = typeof UrlDetailSchema.infer

export const UrlsAggSchema = type({
  'aggs?': type(type({})).array().describe(''),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
})

export type UrlsAgg = typeof UrlsAggSchema.infer

export const UrlsErrorAggSchema = type({
  error_code: type('string').describe(''),
  message: type('string').describe(''),
})

export type UrlsErrorAgg = typeof UrlsErrorAggSchema.infer

export const UrlsAggsSchema = type({
  'data?': UrlsAggSchema,
  'error?': UrlsErrorAggSchema,
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
})

export type UrlsAggs = typeof UrlsAggsSchema.infer

export const UrlsAggsQuerySchema = type({
  'aggs?': type(type({})).array().describe(''),
  'filters?': type({}).describe(''),
})

export type UrlsAggsQuery = typeof UrlsAggsQuerySchema.infer

export const UrlsAggsQueriesSchema = type(UrlsAggsQuerySchema).array()

export type UrlsAggsQueries = typeof UrlsAggsQueriesSchema.infer

export const StringSchema = type({})

export type String = typeof StringSchema.infer

export const DjangoRestTokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const UrlsAggsQueriesRequestBody = {
  content: { 'application/json': { schema: UrlsAggsQueriesSchema } },
}
export const UrlsQueryRequestBody = { content: { 'application/json': { schema: UrlsQuerySchema } } }

export const getAnalysesUsernameProjectSlugHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(AnalysisSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    })['~standard'],
  },
})

export const getAnalysesUsernameProjectSlugAnalysisSlugHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': AnalysisDetailSchema['~standard'] },
})

export const getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': CrawlStatisticsSchema['~standard'] },
})

export const getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      frequency: "'1mn' | '5mn' | '60mn'",
    })['~standard'],
  },
  response: { '~standard': CrawlStatisticsTimeSchema['~standard'] },
})

export const getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeHandler =
  defineHandler({
    param: {
      '~standard': type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        list_type: "'crawled' | 'errors'",
      })['~standard'],
    },
    response: {
      '~standard': type(type('unknown').describe('Successful operation')).array()['~standard'],
    },
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceHandler =
  defineHandler({
    param: {
      '~standard': type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        medium: "'organic' | 'social'",
        source:
          "'all' | 'aol' | 'ask' | 'baidu' | 'bing' | 'facebook' | 'google' | 'google+' | 'linkedin' | 'naver' | 'pinterest' | 'reddit' | 'tumblr' | 'twitter' | 'yahoo' | 'yandex'",
      })['~standard'],
    },
    query: {
      '~standard': type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(CrawlOrphanURLsSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      })['~standard'],
    },
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesHandler =
  defineHandler({
    param: {
      '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': LinksPercentilesSchema['~standard'] },
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PageRankLostSchema['~standard'] },
})

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportHandler =
  defineHandler({
    param: {
      '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': SitemapsReportSchema['~standard'] },
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigHandler =
  defineHandler({
    param: {
      '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type('string[]').describe(''),
        'size?': type('number.integer').describe(''),
      })['~standard'],
    },
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyHandler =
  defineHandler({
    param: {
      '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type('string[]').describe(''),
        'size?': type('number.integer').describe(''),
      })['~standard'],
    },
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsHandler =
  defineHandler({
    param: {
      '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(LinksTopDomainsSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      })['~standard'],
    },
  })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsHandler =
  defineHandler({
    param: {
      '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(LinksTopDomainsSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      })['~standard'],
    },
  })

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'",
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': UrlsQuerySchema['~standard'] },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(UrlDetailSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    })['~standard'],
  },
})

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsAggsHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({ 'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'" })[
      '~standard'
    ],
  },
  json: { '~standard': UrlsAggsQueriesSchema['~standard'] },
  response: {
    '~standard': type(type('unknown').describe('Successful operation')).array()['~standard'],
  },
})

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({ 'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'" })[
      '~standard'
    ],
  },
  response: { '~standard': CrawlDatamodelSchema['~standard'] },
})

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(CsvExportStatusSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    })['~standard'],
  },
})

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsExportHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({ 'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'" })[
      '~standard'
    ],
  },
  json: { '~standard': UrlsQuerySchema['~standard'] },
  response: { '~standard': CsvExportStatusSchema['~standard'] },
})

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        url_export_id: 'string',
      })['~standard'],
    },
    response: { '~standard': CsvExportStatusSchema['~standard'] },
  },
)

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFiltersHandler = defineHandler(
  {
    param: {
      '~standard': type({ username: 'string', project_slug: 'string', analysis_slug: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'area?': "'current' | 'new'" })['~standard'] },
    json: { '~standard': UrlsAggsQuerySchema['~standard'] },
    response: { '~standard': UrlsAggsQuerySchema['~standard'] },
  },
)

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlHandler = defineHandler({
  param: {
    '~standard': type({
      username: 'string',
      project_slug: 'string',
      analysis_slug: 'string',
      url: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': UrlDetailSchema['~standard'] },
})

export const getProjectsUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(ProjectSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    })['~standard'],
  },
})

export const postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidatorHandler =
  defineHandler({
    param: { '~standard': type({ username: 'string', project_slug: 'string' })['~standard'] },
    response: { '~standard': URLRewritingRulesSerializerSchema['~standard'] },
  })

export const getProjectsUsernameProjectSlugFiltersHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(ProjectSavedFilterSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    })['~standard'],
  },
})

export const getProjectsUsernameProjectSlugFiltersIdentifierHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project_slug: 'string', identifier: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ProjectSavedFilterSchema['~standard'] },
})

export const postProjectsUsernameProjectSlugUrlsAggsHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'area?': "'current' | 'disappeared' | 'new'",
      'last_analysis_slug?': 'string',
      'nb_analyses?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
        ),
    })['~standard'],
  },
  json: { '~standard': UrlsAggsQueriesSchema['~standard'] },
  response: { '~standard': DefaultSchema['~standard'] },
})
