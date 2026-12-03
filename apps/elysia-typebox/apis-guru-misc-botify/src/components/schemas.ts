import { t } from 'elysia'

export const UserSchema = t.Object({
  company_name: t.Optional(t.String({ description: '', readOnly: false })),
  date_joined: t.Optional(t.Date({ description: '', readOnly: false })),
  email: t.Optional(t.String({ description: '', readOnly: false })),
  first_name: t.Optional(t.String({ description: '', readOnly: false })),
  is_organization: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  last_name: t.Optional(t.String({ description: '', readOnly: false })),
  login: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  status: t.Optional(t.String({ description: '', readOnly: false })),
  url: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
})

export const AnalysisSchema = t.Object({
  config: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  date_created: t.Optional(t.Date({ description: '', readOnly: false })),
  date_finished: t.Optional(t.Date({ description: '', readOnly: false })),
  date_last_modified: t.Optional(
    t.Date({ description: 'Date of last modified analysis', readOnly: false }),
  ),
  date_launched: t.Optional(t.Date({ description: '', readOnly: false })),
  features: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  id: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: '', readOnly: true }),
  ),
  name: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  slug: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  status: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  urls_done: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  urls_in_queue: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  user: UserSchema,
})

export const AnalysisDetailSchema = t.Object({
  config: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  date_finished: t.Optional(t.Date({ description: '', readOnly: false })),
  date_last_modified: t.Optional(
    t.Date({ description: 'Date of last modified analysis', readOnly: false }),
  ),
  date_launched: t.Optional(t.Date({ description: '', readOnly: false })),
  failures: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  features: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  id: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: '', readOnly: true }),
  ),
  name: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  red_button_domain: t.Optional(t.String({ description: '', readOnly: false })),
  slug: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  urls_done: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  urls_in_queue: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  user: UserSchema,
})

export const CrawlDatamodelFieldSchema = t.Object({
  group: t.String({ description: '', readOnly: false }),
  id: t.String({ description: '', readOnly: false }),
  multiple: t.Boolean({ description: '', readOnly: false }),
  name: t.String({ description: '', readOnly: false }),
  permissions: t.Array(t.String(), { description: '', readOnly: false }),
  subtype: t.String({ description: '', readOnly: false }),
  type: t.String({ description: '', readOnly: false }),
})

export const CrawlDatamodelGroupSchema = t.Object({
  id: t.String({ description: '', readOnly: false }),
  name: t.String({ description: '', readOnly: false }),
})

export const CrawlDatamodelSchema = t.Object({
  fields: t.Array(CrawlDatamodelFieldSchema, { description: '', readOnly: false }),
  groups: t.Array(CrawlDatamodelGroupSchema, { description: '', readOnly: false }),
})

export const CrawlOrphanURLsSchema = t.Object({
  url: t.String({ description: '', readOnly: false }),
  visits: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
})

export const CrawlStatisticsSchema = t.Object({
  depth_current: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  last_upd_dt: t.Date({ description: '', readOnly: false }),
  pages_dones: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  pages_dones_2xx: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  pages_dones_3xx: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  pages_dones_4xx: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  pages_dones_5xx: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  pages_dones_networkerror: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  pages_dones_xxx: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  pages_known: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
})

export const CrawlStatisticsTimePointSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  datetime: t.Date({ description: '', readOnly: false }),
})

export const CrawlStatisticsTimeSchema = t.Object({
  avg_delay: t.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  avg_size: t.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  frequency: t.String({ description: '', readOnly: false }),
  http_code_2xx: t.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  http_code_3xx: t.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  http_code_4xx: t.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  http_code_5xx: t.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  http_code_xxx: t.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
  last_update_date: t.Date({ description: '', readOnly: false }),
  new_urls: t.Array(CrawlStatisticsTimePointSchema, { description: '', readOnly: false }),
})

export const CrawlStatisticsUrlsSchema = t.Object({
  content_type: t.String({ description: '', readOnly: false }),
  date: t.String({ description: '', readOnly: false }),
  delay_first_byte: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  delay_last_byte: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  gzip: t.Boolean({ description: '', readOnly: false }),
  http: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '', readOnly: false }),
  length: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  redirects_to: t.Optional(t.String({ description: '', readOnly: false })),
  url: t.String({ description: '', readOnly: false }),
})

export const UrlsQuerySchema = t.Object({
  fields: t.Optional(t.Array(t.String(), { description: '', readOnly: false })),
  filters: t.Optional(t.Object({}, { description: '', readOnly: false })),
  sort: t.Optional(t.Array(t.Object({}), { description: '', readOnly: false })),
})

export const CsvExportStatusSchema = t.Object({
  area: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: '',
      default: 'current',
      readOnly: false,
    }),
  ),
  date_created: t.ReadonlyOptional(t.Date({ description: '', readOnly: true })),
  job_id: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  job_status: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  job_url: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  nb_results: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2147483647,
      description: '',
      readOnly: false,
    }),
  ),
  query: UrlsQuerySchema,
  results: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
})

export const DefaultSchema = t.Object({})

export const DefaultPayloadSchema = t.Object(
  {
    error: t.Optional(
      t.Object({
        error_code: t.Optional(t.String({ description: 'Error Code' })),
        error_detail: t.Optional(t.Object({}, { description: 'If available, detailed error' })),
        message: t.Optional(t.String({ description: 'Error Message' })),
      }),
    ),
  },
  {
    description: 'default payload for object for all HTTP codes that are not covered individually',
  },
)

export const FieldValuesResultSchema = t.Object({
  nb_urls: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  value: t.String({ description: '', readOnly: false }),
})

export const FieldValuesSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  results: t.Array(FieldValuesResultSchema, { description: '', readOnly: false }),
})

export const LinksPercentilesItemSchema = t.Object({
  avg: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '', readOnly: false }),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '', readOnly: false }),
  max: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '', readOnly: false }),
  metric_total: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  min: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '', readOnly: false }),
  url_total: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
})

export const LinksPercentilesSchema = t.Object({
  domain: t.String({ description: '', readOnly: false }),
  percentiles: t.Array(LinksPercentilesItemSchema, { description: '', readOnly: false }),
})

export const LinksTopDomainsSamplesSchema = t.Object({
  sources: t.Array(t.String(), { description: '', readOnly: false }),
  unique_links: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  url: t.String({ description: '', readOnly: false }),
})

export const LinksTopDomainsSchema = t.Object({
  domain: t.String({ description: '', readOnly: false }),
  follow_links: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  follow_samples: t.Array(LinksTopDomainsSamplesSchema, { description: '', readOnly: false }),
  nofollow_links: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  nofollow_samples: t.Array(LinksTopDomainsSamplesSchema, { description: '', readOnly: false }),
  unique_follow_links: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  unique_nofollow_links: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
})

export const PageRankLostSchema = t.Object({
  external: t.Number({ format: 'float', description: '', readOnly: false }),
  non_crawled: t.Number({ format: 'float', description: '', readOnly: false }),
  robots_txt: t.Number({ format: 'float', description: '', readOnly: false }),
})

export const ProjectSettingsSerializerSchema = t.Object({
  allowed_domains: t.Array(t.String(), { description: '', readOnly: false }),
  blacklisted_domains: t.Array(t.String(), { description: '', readOnly: false }),
  compare_crawl: t.Optional(t.Boolean({ description: '', readOnly: false })),
  crawl_gzip: t.Optional(t.Boolean({ description: '', readOnly: false })),
  extra_headers: t.Optional(t.String({ description: '', readOnly: false })),
  google_analytics_account_email: t.Optional(
    t.String({
      description: 'Keep email in case user delete his social auth connection',
      readOnly: false,
    }),
  ),
  google_analytics_nb_days: t.Optional(
    t.Integer({ format: 'int64', minimum: 1, maximum: 90, description: '', readOnly: false }),
  ),
  google_analytics_site_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '',
      readOnly: false,
    }),
  ),
  google_social_auth_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '',
      readOnly: false,
    }),
  ),
  has_robots_txt: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  header_settings: t.Array(t.String(), { description: '', readOnly: false }),
  max_depth: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2147483647,
      description: '',
      readOnly: false,
    }),
  ),
  max_nb_pages: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 2147483647,
    description: '',
    readOnly: false,
  }),
  max_pages_per_sec: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 2147483647,
      description: '',
      readOnly: false,
    }),
  ),
  respect_nofollow: t.Optional(t.Boolean({ description: '', readOnly: false })),
  sitemaps: t.Array(t.String(), { description: '', readOnly: false }),
  start_urls: t.Array(t.String(), { description: '', readOnly: false }),
  user_agent: t.Optional(t.String({ description: '', readOnly: false })),
})

export const ProjectSchema = t.Object({
  active: t.Optional(t.Boolean({ description: '', readOnly: false })),
  current_settings: ProjectSettingsSerializerSchema,
  date_created: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  name: t.String({ description: '', readOnly: false }),
  slug: t.String({ description: '', readOnly: false }),
  user: UserSchema,
})

export const ProjectSavedFilterSchema = t.Object({
  filters: t.Object({}, { description: '', readOnly: false }),
  identifier: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
  name: t.String({ description: '', readOnly: false }),
})

export const RewritingRuleSerializerSchema = t.Object({
  ignore_case: t.Boolean({ description: '', readOnly: false }),
  regex: t.String({ description: '', readOnly: false }),
  replace: t.String({ description: '', readOnly: false }),
})

export const SitemapsReportSitemapErrorSchema = t.Object({
  message: t.String({ description: '', readOnly: false }),
  type: t.String({ description: '', readOnly: false }),
})

export const SitemapsReportSitemapSchema = t.Object({
  error: t.Optional(SitemapsReportSitemapErrorSchema),
  file_type: t.Optional(t.String({ description: '', readOnly: false })),
  invalid_urls: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: '', readOnly: false }),
  ),
  sitemap_indexes: t.Optional(t.Array(t.String(), { description: '', readOnly: false })),
  url: t.String({ description: '', readOnly: false }),
  valid_urls: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: '', readOnly: false }),
  ),
})

export const SitemapsReportOnlySchema = t.Object({
  in_configuration: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  out_of_configuration: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
})

export const SitemapsReportSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
  errors: t.Array(SitemapsReportSitemapSchema, { description: '', readOnly: false }),
  sitemap_indexes: t.Array(SitemapsReportSitemapSchema, { description: '', readOnly: false }),
  sitemap_only: SitemapsReportOnlySchema,
  sitemaps: t.Array(SitemapsReportSitemapSchema, { description: '', readOnly: false }),
})

export const URLRewritingRulesSerializerSchema = t.Object({
  rules: t.Array(RewritingRuleSerializerSchema, { description: '', readOnly: false }),
  urls: t.Array(t.String(), { description: '', readOnly: false }),
})

export const UrlDetailSchema = t.Object({})

export const UrlsAggSchema = t.Object({
  aggs: t.Optional(t.Array(t.Object({}), { description: '', readOnly: false })),
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
})

export const UrlsErrorAggSchema = t.Object({
  error_code: t.String({ description: '', readOnly: false }),
  message: t.String({ description: '', readOnly: false }),
})

export const UrlsAggsSchema = t.Object({
  data: t.Optional(UrlsAggSchema),
  error: t.Optional(UrlsErrorAggSchema),
  status: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: '',
    readOnly: false,
  }),
})

export const UrlsAggsQuerySchema = t.Object({
  aggs: t.Optional(t.Array(t.Object({}), { description: '', readOnly: false })),
  filters: t.Optional(t.Object({}, { description: '', readOnly: false })),
})

export const UrlsAggsQueriesSchema = t.Array(UrlsAggsQuerySchema)

export const StringSchema = t.Object({})
