import { Type, type Static } from 'typebox'

export const UserSchema = Type.Object({
  company_name: Type.Optional(Type.String({ description: '', readOnly: false })),
  date_joined: Type.Optional(
    Type.String({ format: 'date-time', description: '', readOnly: false }),
  ),
  email: Type.Optional(Type.String({ description: '', readOnly: false })),
  first_name: Type.Optional(Type.String({ description: '', readOnly: false })),
  is_organization: Type.Optional(Type.String({ description: '', readOnly: true })),
  last_name: Type.Optional(Type.String({ description: '', readOnly: false })),
  login: Type.Optional(Type.String({ description: '', readOnly: true })),
  status: Type.Optional(Type.String({ description: '', readOnly: false })),
  url: Type.Optional(Type.String({ description: '', readOnly: true })),
})

export type User = Static<typeof UserSchema>

export const AnalysisSchema = Type.Object({
  config: Type.Optional(Type.String({ description: '', readOnly: true })),
  date_created: Type.Optional(
    Type.String({ format: 'date-time', description: '', readOnly: false }),
  ),
  date_finished: Type.Optional(
    Type.String({ format: 'date-time', description: '', readOnly: false }),
  ),
  date_last_modified: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'Date of last modified analysis',
      readOnly: false,
    }),
  ),
  date_launched: Type.Optional(
    Type.String({ format: 'date-time', description: '', readOnly: false }),
  ),
  features: Type.Optional(Type.String({ description: '', readOnly: true })),
  id: Type.Optional(Type.Integer({ description: '', readOnly: true })),
  name: Type.Optional(Type.String({ description: '', readOnly: true })),
  slug: Type.Optional(Type.String({ description: '', readOnly: true })),
  status: Type.Optional(Type.String({ description: '', readOnly: true })),
  url: Type.Optional(Type.String({ description: '', readOnly: true })),
  urls_done: Type.Optional(Type.String({ description: '', readOnly: true })),
  urls_in_queue: Type.Optional(Type.String({ description: '', readOnly: true })),
  user: UserSchema,
})

export type Analysis = Static<typeof AnalysisSchema>

export const AnalysisDetailSchema = Type.Object({
  config: Type.Optional(Type.String({ description: '', readOnly: true })),
  date_finished: Type.Optional(
    Type.String({ format: 'date-time', description: '', readOnly: false }),
  ),
  date_last_modified: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'Date of last modified analysis',
      readOnly: false,
    }),
  ),
  date_launched: Type.Optional(
    Type.String({ format: 'date-time', description: '', readOnly: false }),
  ),
  failures: Type.Optional(Type.String({ description: '', readOnly: true })),
  features: Type.Optional(Type.String({ description: '', readOnly: true })),
  id: Type.Optional(Type.Integer({ description: '', readOnly: true })),
  name: Type.Optional(Type.String({ description: '', readOnly: true })),
  red_button_domain: Type.Optional(Type.String({ description: '', readOnly: false })),
  slug: Type.Optional(Type.String({ description: '', readOnly: true })),
  url: Type.Optional(Type.String({ description: '', readOnly: true })),
  urls_done: Type.Optional(Type.String({ description: '', readOnly: true })),
  urls_in_queue: Type.Optional(Type.String({ description: '', readOnly: true })),
  user: UserSchema,
})

export type AnalysisDetail = Static<typeof AnalysisDetailSchema>

export const CrawlDatamodelFieldSchema = Type.Object({
  group: Type.String({ description: '', readOnly: false }),
  id: Type.String({ description: '', readOnly: false }),
  multiple: Type.Boolean({ description: '', readOnly: false }),
  name: Type.String({ description: '', readOnly: false }),
  permissions: Type.Array(Type.String(), { description: '', readOnly: false }),
  subtype: Type.String({ description: '', readOnly: false }),
  type: Type.String({ description: '', readOnly: false }),
})

export type CrawlDatamodelField = Static<typeof CrawlDatamodelFieldSchema>

export const CrawlDatamodelGroupSchema = Type.Object({
  id: Type.String({ description: '', readOnly: false }),
  name: Type.String({ description: '', readOnly: false }),
})

export type CrawlDatamodelGroup = Static<typeof CrawlDatamodelGroupSchema>

export const CrawlDatamodelSchema = Type.Object({
  fields: Type.Array(CrawlDatamodelFieldSchema, { description: '', readOnly: false }),
  groups: Type.Array(CrawlDatamodelGroupSchema, { description: '', readOnly: false }),
})

export type CrawlDatamodel = Static<typeof CrawlDatamodelSchema>

export const CrawlOrphanURLsSchema = Type.Object({
  url: Type.String({ description: '', readOnly: false }),
  visits: Type.Integer({ description: '', readOnly: false }),
})

export type CrawlOrphanURLs = Static<typeof CrawlOrphanURLsSchema>

export const CrawlStatisticsSchema = Type.Object({
  depth_current: Type.Integer({ description: '', readOnly: false }),
  last_upd_dt: Type.String({ format: 'date-time', description: '', readOnly: false }),
  pages_dones: Type.Integer({ description: '', readOnly: false }),
  pages_dones_2xx: Type.Integer({ description: '', readOnly: false }),
  pages_dones_3xx: Type.Integer({ description: '', readOnly: false }),
  pages_dones_4xx: Type.Integer({ description: '', readOnly: false }),
  pages_dones_5xx: Type.Integer({ description: '', readOnly: false }),
  pages_dones_networkerror: Type.Integer({ description: '', readOnly: false }),
  pages_dones_xxx: Type.Integer({ description: '', readOnly: false }),
  pages_known: Type.Integer({ description: '', readOnly: false }),
})

export type CrawlStatistics = Static<typeof CrawlStatisticsSchema>

export const CrawlStatisticsTimePointSchema = Type.Object({
  count: Type.Integer({ description: '', readOnly: false }),
  datetime: Type.String({ format: 'date-time', description: '', readOnly: false }),
})

export type CrawlStatisticsTimePoint = Static<typeof CrawlStatisticsTimePointSchema>

export const CrawlStatisticsTimeSchema = Type.Object({
  avg_delay: Type.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  avg_size: Type.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  frequency: Type.String({ description: '', readOnly: false }),
  http_code_2xx: Type.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  http_code_3xx: Type.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  http_code_4xx: Type.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  http_code_5xx: Type.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  http_code_xxx: Type.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  last_update_date: Type.String({ format: 'date-time', description: '', readOnly: false }),
  new_urls: Type.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
})

export type CrawlStatisticsTime = Static<typeof CrawlStatisticsTimeSchema>

export const CrawlStatisticsUrlsSchema = Type.Object({
  content_type: Type.String({ description: '', readOnly: false }),
  date: Type.String({ description: '', readOnly: false }),
  delay_first_byte: Type.Integer({ description: '', readOnly: false }),
  delay_last_byte: Type.Integer({ description: '', readOnly: false }),
  gzip: Type.Boolean({ description: '', readOnly: false }),
  http: Type.Integer({ description: '', readOnly: false }),
  length: Type.Integer({ description: '', readOnly: false }),
  redirects_to: Type.Optional(Type.String({ description: '', readOnly: false })),
  url: Type.String({ description: '', readOnly: false }),
})

export type CrawlStatisticsUrls = Static<typeof CrawlStatisticsUrlsSchema>

export const UrlsQuerySchema = Type.Object({
  fields: Type.Optional(Type.Array(Type.String(), { description: '', readOnly: false })),
  filters: Type.Optional(Type.Object({}, { description: '', readOnly: false })),
  sort: Type.Optional(Type.Array(Type.Object({}), { description: '', readOnly: false })),
})

export type UrlsQuery = Static<typeof UrlsQuerySchema>

export const CsvExportStatusSchema = Type.Object({
  area: Type.Optional(Type.Integer({ description: '', readOnly: false })),
  date_created: Type.Optional(
    Type.String({ format: 'date-time', description: '', readOnly: true }),
  ),
  job_id: Type.Optional(Type.String({ description: '', readOnly: true })),
  job_status: Type.Optional(Type.String({ description: '', readOnly: true })),
  job_url: Type.Optional(Type.String({ description: '', readOnly: true })),
  nb_results: Type.Optional(
    Type.Integer({ minimum: 0, maximum: 2147483647, description: '', readOnly: false }),
  ),
  query: UrlsQuerySchema,
  results: Type.Optional(Type.String({ description: '', readOnly: true })),
})

export type CsvExportStatus = Static<typeof CsvExportStatusSchema>

export const DefaultSchema = Type.Object({})

export type Default = Static<typeof DefaultSchema>

export const DefaultPayloadSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({
        error_code: Type.Optional(Type.String({ description: 'Error Code' })),
        error_detail: Type.Optional(
          Type.Object({}, { description: 'If available, detailed error' }),
        ),
        message: Type.Optional(Type.String({ description: 'Error Message' })),
      }),
    ),
  },
  {
    description: 'default payload for object for all HTTP codes that are not covered individually',
  },
)

export type DefaultPayload = Static<typeof DefaultPayloadSchema>

export const FieldValuesResultSchema = Type.Object({
  nb_urls: Type.Integer({ description: '', readOnly: false }),
  value: Type.String({ description: '', readOnly: false }),
})

export type FieldValuesResult = Static<typeof FieldValuesResultSchema>

export const FieldValuesSchema = Type.Object({
  count: Type.Integer({ description: '', readOnly: false }),
  results: Type.Array(FieldValuesResultSchema, { description: '', readOnly: false }),
})

export type FieldValues = Static<typeof FieldValuesSchema>

export const LinksPercentilesItemSchema = Type.Object({
  avg: Type.Integer({ description: '', readOnly: false }),
  id: Type.Integer({ description: '', readOnly: false }),
  max: Type.Integer({ description: '', readOnly: false }),
  metric_total: Type.Integer({ description: '', readOnly: false }),
  min: Type.Integer({ description: '', readOnly: false }),
  url_total: Type.Integer({ description: '', readOnly: false }),
})

export type LinksPercentilesItem = Static<typeof LinksPercentilesItemSchema>

export const LinksPercentilesSchema = Type.Object({
  domain: Type.String({ description: '', readOnly: false }),
  percentiles: Type.Array(LinksPercentilesItemSchema, { description: '', readOnly: false }),
})

export type LinksPercentiles = Static<typeof LinksPercentilesSchema>

export const LinksTopDomainsSamplesSchema = Type.Object({
  sources: Type.Array(Type.String(), { description: '', readOnly: false }),
  unique_links: Type.Integer({ description: '', readOnly: false }),
  url: Type.String({ description: '', readOnly: false }),
})

export type LinksTopDomainsSamples = Static<typeof LinksTopDomainsSamplesSchema>

export const LinksTopDomainsSchema = Type.Object({
  domain: Type.String({ description: '', readOnly: false }),
  follow_links: Type.Integer({ description: '', readOnly: false }),
  follow_samples: Type.Array(LinksTopDomainsSamplesSchema, { description: '', readOnly: false }),
  nofollow_links: Type.Integer({ description: '', readOnly: false }),
  nofollow_samples: Type.Array(LinksTopDomainsSamplesSchema, { description: '', readOnly: false }),
  unique_follow_links: Type.Integer({ description: '', readOnly: false }),
  unique_nofollow_links: Type.Integer({ description: '', readOnly: false }),
})

export type LinksTopDomains = Static<typeof LinksTopDomainsSchema>

export const PageRankLostSchema = Type.Object({
  external: Type.Number({ description: '', readOnly: false }),
  non_crawled: Type.Number({ description: '', readOnly: false }),
  robots_txt: Type.Number({ description: '', readOnly: false }),
})

export type PageRankLost = Static<typeof PageRankLostSchema>

export const ProjectSettingsSerializerSchema = Type.Object({
  allowed_domains: Type.Array(Type.String(), { description: '', readOnly: false }),
  blacklisted_domains: Type.Array(Type.String(), { description: '', readOnly: false }),
  compare_crawl: Type.Optional(Type.Boolean({ description: '', readOnly: false })),
  crawl_gzip: Type.Optional(Type.Boolean({ description: '', readOnly: false })),
  extra_headers: Type.Optional(Type.String({ description: '', readOnly: false })),
  google_analytics_account_email: Type.Optional(
    Type.String({
      description: 'Keep email in case user delete his social auth connection',
      readOnly: false,
    }),
  ),
  google_analytics_nb_days: Type.Optional(
    Type.Integer({ minimum: 1, maximum: 90, description: '', readOnly: false }),
  ),
  google_analytics_site_id: Type.Optional(
    Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '', readOnly: false }),
  ),
  google_social_auth_id: Type.Optional(
    Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '', readOnly: false }),
  ),
  has_robots_txt: Type.Optional(Type.String({ description: '', readOnly: true })),
  header_settings: Type.Array(Type.String(), { description: '', readOnly: false }),
  max_depth: Type.Optional(
    Type.Integer({ minimum: 0, maximum: 2147483647, description: '', readOnly: false }),
  ),
  max_nb_pages: Type.Integer({ minimum: 1, maximum: 2147483647, description: '', readOnly: false }),
  max_pages_per_sec: Type.Optional(
    Type.Integer({ minimum: 1, maximum: 2147483647, description: '', readOnly: false }),
  ),
  respect_nofollow: Type.Optional(Type.Boolean({ description: '', readOnly: false })),
  sitemaps: Type.Array(Type.String(), { description: '', readOnly: false }),
  start_urls: Type.Array(Type.String(), { description: '', readOnly: false }),
  user_agent: Type.Optional(Type.String({ description: '', readOnly: false })),
})

export type ProjectSettingsSerializer = Static<typeof ProjectSettingsSerializerSchema>

export const ProjectSchema = Type.Object({
  active: Type.Optional(Type.Boolean({ description: '', readOnly: false })),
  current_settings: ProjectSettingsSerializerSchema,
  date_created: Type.Optional(Type.String({ description: '', readOnly: true })),
  name: Type.String({ description: '', readOnly: false }),
  slug: Type.String({ description: '', readOnly: false }),
  user: UserSchema,
})

export type Project = Static<typeof ProjectSchema>

export const ProjectSavedFilterSchema = Type.Object({
  filters: Type.Object({}, { description: '', readOnly: false }),
  identifier: Type.Optional(Type.String({ description: '', readOnly: true })),
  name: Type.String({ description: '', readOnly: false }),
})

export type ProjectSavedFilter = Static<typeof ProjectSavedFilterSchema>

export const RewritingRuleSerializerSchema = Type.Object({
  ignore_case: Type.Boolean({ description: '', readOnly: false }),
  regex: Type.String({ description: '', readOnly: false }),
  replace: Type.String({ description: '', readOnly: false }),
})

export type RewritingRuleSerializer = Static<typeof RewritingRuleSerializerSchema>

export const SitemapsReportSitemapErrorSchema = Type.Object({
  message: Type.String({ description: '', readOnly: false }),
  type: Type.String({ description: '', readOnly: false }),
})

export type SitemapsReportSitemapError = Static<typeof SitemapsReportSitemapErrorSchema>

export const SitemapsReportSitemapSchema = Type.Object({
  error: Type.Optional(SitemapsReportSitemapErrorSchema),
  file_type: Type.Optional(Type.String({ description: '', readOnly: false })),
  invalid_urls: Type.Optional(Type.Integer({ description: '', readOnly: false })),
  sitemap_indexes: Type.Optional(Type.Array(Type.String(), { description: '', readOnly: false })),
  url: Type.String({ description: '', readOnly: false }),
  valid_urls: Type.Optional(Type.Integer({ description: '', readOnly: false })),
})

export type SitemapsReportSitemap = Static<typeof SitemapsReportSitemapSchema>

export const SitemapsReportOnlySchema = Type.Object({
  in_configuration: Type.Integer({ description: '', readOnly: false }),
  out_of_configuration: Type.Integer({ description: '', readOnly: false }),
})

export type SitemapsReportOnly = Static<typeof SitemapsReportOnlySchema>

export const SitemapsReportSchema = Type.Object({
  count: Type.Integer({ description: '', readOnly: false }),
  errors: Type.Array(SitemapsReportSitemapSchema, { description: '', readOnly: false }),
  sitemap_indexes: Type.Array(SitemapsReportSitemapSchema, { description: '', readOnly: false }),
  sitemap_only: SitemapsReportOnlySchema,
  sitemaps: Type.Array(SitemapsReportSitemapSchema, { description: '', readOnly: false }),
})

export type SitemapsReport = Static<typeof SitemapsReportSchema>

export const URLRewritingRulesSerializerSchema = Type.Object({
  rules: Type.Array(RewritingRuleSerializerSchema, { description: '', readOnly: false }),
  urls: Type.Array(Type.String(), { description: '', readOnly: false }),
})

export type URLRewritingRulesSerializer = Static<typeof URLRewritingRulesSerializerSchema>

export const UrlDetailSchema = Type.Object({})

export type UrlDetail = Static<typeof UrlDetailSchema>

export const UrlsAggSchema = Type.Object({
  aggs: Type.Optional(Type.Array(Type.Object({}), { description: '', readOnly: false })),
  count: Type.Integer({ description: '', readOnly: false }),
})

export type UrlsAgg = Static<typeof UrlsAggSchema>

export const UrlsErrorAggSchema = Type.Object({
  error_code: Type.String({ description: '', readOnly: false }),
  message: Type.String({ description: '', readOnly: false }),
})

export type UrlsErrorAgg = Static<typeof UrlsErrorAggSchema>

export const UrlsAggsSchema = Type.Object({
  data: Type.Optional(UrlsAggSchema),
  error: Type.Optional(UrlsErrorAggSchema),
  status: Type.Integer({ description: '', readOnly: false }),
})

export type UrlsAggs = Static<typeof UrlsAggsSchema>

export const UrlsAggsQuerySchema = Type.Object({
  aggs: Type.Optional(Type.Array(Type.Object({}), { description: '', readOnly: false })),
  filters: Type.Optional(Type.Object({}, { description: '', readOnly: false })),
})

export type UrlsAggsQuery = Static<typeof UrlsAggsQuerySchema>

export const UrlsAggsQueriesSchema = Type.Array(UrlsAggsQuerySchema)

export type UrlsAggsQueries = Static<typeof UrlsAggsQueriesSchema>

export const StringSchema = Type.Object({})

export type String = Static<typeof StringSchema>

export const DjangoRestTokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const UrlsAggsQueriesRequestBody = {
  content: { 'application/json': { schema: UrlsAggsQueriesSchema } },
}
export const UrlsQueryRequestBody = { content: { 'application/json': { schema: UrlsQuerySchema } } }
