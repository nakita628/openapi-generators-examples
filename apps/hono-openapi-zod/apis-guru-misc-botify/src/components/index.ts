import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const UserSchema = z
  .object({
    company_name: z.string().meta({ description: '', readOnly: false }).exactOptional(),
    date_joined: z.iso
      .datetime({ offset: true })
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    email: z.string().meta({ description: '', readOnly: false }).exactOptional(),
    first_name: z.string().meta({ description: '', readOnly: false }).exactOptional(),
    is_organization: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    last_name: z.string().meta({ description: '', readOnly: false }).exactOptional(),
    login: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    status: z.string().meta({ description: '', readOnly: false }).exactOptional(),
    url: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const AnalysisSchema = z
  .object({
    config: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    date_created: z.iso
      .datetime({ offset: true })
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    date_finished: z.iso
      .datetime({ offset: true })
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    date_last_modified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of last modified analysis', readOnly: false })
      .exactOptional(),
    date_launched: z.iso
      .datetime({ offset: true })
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    features: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    slug: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    status: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    url: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    urls_done: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    urls_in_queue: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    user: UserSchema,
  })
  .meta({ ref: 'Analysis' })

export type Analysis = z.infer<typeof AnalysisSchema>

export const AnalysisDetailSchema = z
  .object({
    config: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    date_finished: z.iso
      .datetime({ offset: true })
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    date_last_modified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date of last modified analysis', readOnly: false })
      .exactOptional(),
    date_launched: z.iso
      .datetime({ offset: true })
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    failures: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    features: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    red_button_domain: z.string().meta({ description: '', readOnly: false }).exactOptional(),
    slug: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    url: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    urls_done: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    urls_in_queue: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    user: UserSchema,
  })
  .meta({ ref: 'AnalysisDetail' })

export type AnalysisDetail = z.infer<typeof AnalysisDetailSchema>

export const CrawlDatamodelFieldSchema = z
  .object({
    group: z.string().meta({ description: '', readOnly: false }),
    id: z.string().meta({ description: '', readOnly: false }),
    multiple: z.boolean().meta({ description: '', readOnly: false }),
    name: z.string().meta({ description: '', readOnly: false }),
    permissions: z.array(z.string()).meta({ description: '', readOnly: false }),
    subtype: z.string().meta({ description: '', readOnly: false }),
    type: z.string().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'CrawlDatamodelField' })

export type CrawlDatamodelField = z.infer<typeof CrawlDatamodelFieldSchema>

export const CrawlDatamodelGroupSchema = z
  .object({
    id: z.string().meta({ description: '', readOnly: false }),
    name: z.string().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'CrawlDatamodelGroup' })

export type CrawlDatamodelGroup = z.infer<typeof CrawlDatamodelGroupSchema>

export const CrawlDatamodelSchema = z
  .object({
    fields: z.array(CrawlDatamodelFieldSchema).meta({ description: '', readOnly: false }),
    groups: z.array(CrawlDatamodelGroupSchema).meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'CrawlDatamodel' })

export type CrawlDatamodel = z.infer<typeof CrawlDatamodelSchema>

export const CrawlOrphanURLsSchema = z
  .object({
    url: z.string().meta({ description: '', readOnly: false }),
    visits: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'CrawlOrphanURLs' })

export type CrawlOrphanURLs = z.infer<typeof CrawlOrphanURLsSchema>

export const CrawlStatisticsSchema = z
  .object({
    depth_current: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    last_upd_dt: z.iso.datetime({ offset: true }).meta({ description: '', readOnly: false }),
    pages_dones: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    pages_dones_2xx: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    pages_dones_3xx: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    pages_dones_4xx: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    pages_dones_5xx: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    pages_dones_networkerror: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    pages_dones_xxx: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    pages_known: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'CrawlStatistics' })

export type CrawlStatistics = z.infer<typeof CrawlStatisticsSchema>

export const CrawlStatisticsTimePointSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    datetime: z.iso.datetime({ offset: true }).meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'CrawlStatisticsTimePoint' })

export type CrawlStatisticsTimePoint = z.infer<typeof CrawlStatisticsTimePointSchema>

export const CrawlStatisticsTimeSchema = z
  .object({
    avg_delay: z.array(CrawlStatisticsTimePointSchema).meta({ description: '', readOnly: false }),
    avg_size: z.array(CrawlStatisticsTimePointSchema).meta({ description: '', readOnly: false }),
    frequency: z.string().meta({ description: '', readOnly: false }),
    http_code_2xx: z
      .array(CrawlStatisticsTimePointSchema)
      .meta({ description: '', readOnly: false }),
    http_code_3xx: z
      .array(CrawlStatisticsTimePointSchema)
      .meta({ description: '', readOnly: false }),
    http_code_4xx: z
      .array(CrawlStatisticsTimePointSchema)
      .meta({ description: '', readOnly: false }),
    http_code_5xx: z
      .array(CrawlStatisticsTimePointSchema)
      .meta({ description: '', readOnly: false }),
    http_code_xxx: z
      .array(CrawlStatisticsTimePointSchema)
      .meta({ description: '', readOnly: false }),
    last_update_date: z.iso.datetime({ offset: true }).meta({ description: '', readOnly: false }),
    new_urls: z.array(CrawlStatisticsTimePointSchema).meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'CrawlStatisticsTime' })

export type CrawlStatisticsTime = z.infer<typeof CrawlStatisticsTimeSchema>

export const CrawlStatisticsUrlsSchema = z
  .object({
    content_type: z.string().meta({ description: '', readOnly: false }),
    date: z.string().meta({ description: '', readOnly: false }),
    delay_first_byte: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    delay_last_byte: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    gzip: z.boolean().meta({ description: '', readOnly: false }),
    http: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    redirects_to: z.string().meta({ description: '', readOnly: false }).exactOptional(),
    url: z.string().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'CrawlStatisticsUrls' })

export type CrawlStatisticsUrls = z.infer<typeof CrawlStatisticsUrlsSchema>

export const UrlsQuerySchema = z
  .object({
    fields: z.array(z.string()).meta({ description: '', readOnly: false }).exactOptional(),
    filters: z.object({}).meta({ description: '', readOnly: false }).exactOptional(),
    sort: z.array(z.object({})).meta({ description: '', readOnly: false }).exactOptional(),
  })
  .meta({ ref: 'UrlsQuery' })

export type UrlsQuery = z.infer<typeof UrlsQuerySchema>

export const CsvExportStatusSchema = z
  .object({
    area: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    date_created: z.iso
      .datetime({ offset: true })
      .meta({ description: '', readOnly: true })
      .exactOptional(),
    job_id: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    job_status: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    job_url: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    nb_results: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(2147483647n))
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    query: UrlsQuerySchema,
    results: z.string().meta({ description: '', readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'CsvExportStatus' })

export type CsvExportStatus = z.infer<typeof CsvExportStatusSchema>

export const DefaultSchema = z.object({}).meta({ ref: 'Default' })

export type Default = z.infer<typeof DefaultSchema>

export const DefaultPayloadSchema = z
  .object({
    error: z
      .object({
        error_code: z.string().meta({ description: 'Error Code' }).exactOptional(),
        error_detail: z
          .object({})
          .meta({ description: 'If available, detailed error' })
          .exactOptional(),
        message: z.string().meta({ description: 'Error Message' }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description: 'default payload for object for all HTTP codes that are not covered individually',
  })
  .meta({ ref: 'DefaultPayload' })

export type DefaultPayload = z.infer<typeof DefaultPayloadSchema>

export const FieldValuesResultSchema = z
  .object({
    nb_urls: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    value: z.string().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'FieldValuesResult' })

export type FieldValuesResult = z.infer<typeof FieldValuesResultSchema>

export const FieldValuesSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    results: z.array(FieldValuesResultSchema).meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'FieldValues' })

export type FieldValues = z.infer<typeof FieldValuesSchema>

export const LinksPercentilesItemSchema = z
  .object({
    avg: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    max: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    metric_total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    min: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    url_total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'LinksPercentilesItem' })

export type LinksPercentilesItem = z.infer<typeof LinksPercentilesItemSchema>

export const LinksPercentilesSchema = z
  .object({
    domain: z.string().meta({ description: '', readOnly: false }),
    percentiles: z.array(LinksPercentilesItemSchema).meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'LinksPercentiles' })

export type LinksPercentiles = z.infer<typeof LinksPercentilesSchema>

export const LinksTopDomainsSamplesSchema = z
  .object({
    sources: z.array(z.string()).meta({ description: '', readOnly: false }),
    unique_links: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    url: z.string().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'LinksTopDomainsSamples' })

export type LinksTopDomainsSamples = z.infer<typeof LinksTopDomainsSamplesSchema>

export const LinksTopDomainsSchema = z
  .object({
    domain: z.string().meta({ description: '', readOnly: false }),
    follow_links: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    follow_samples: z
      .array(LinksTopDomainsSamplesSchema)
      .meta({ description: '', readOnly: false }),
    nofollow_links: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    nofollow_samples: z
      .array(LinksTopDomainsSamplesSchema)
      .meta({ description: '', readOnly: false }),
    unique_follow_links: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    unique_nofollow_links: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'LinksTopDomains' })

export type LinksTopDomains = z.infer<typeof LinksTopDomainsSchema>

export const PageRankLostSchema = z
  .object({
    external: z.float32().meta({ description: '', readOnly: false }),
    non_crawled: z.float32().meta({ description: '', readOnly: false }),
    robots_txt: z.float32().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'PageRankLost' })

export type PageRankLost = z.infer<typeof PageRankLostSchema>

export const ProjectSettingsSerializerSchema = z
  .object({
    allowed_domains: z.array(z.string()).meta({ description: '', readOnly: false }),
    blacklisted_domains: z.array(z.string()).meta({ description: '', readOnly: false }),
    compare_crawl: z.boolean().meta({ description: '', readOnly: false }).exactOptional(),
    crawl_gzip: z.boolean().meta({ description: '', readOnly: false }).exactOptional(),
    extra_headers: z.string().meta({ description: '', readOnly: false }).exactOptional(),
    google_analytics_account_email: z
      .string()
      .meta({
        description: 'Keep email in case user delete his social auth connection',
        readOnly: false,
      })
      .exactOptional(),
    google_analytics_nb_days: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(90n))
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    google_analytics_site_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-2147483648n).max(2147483647n))
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    google_social_auth_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-2147483648n).max(2147483647n))
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    has_robots_txt: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    header_settings: z.array(z.string()).meta({ description: '', readOnly: false }),
    max_depth: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(2147483647n))
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    max_nb_pages: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(2147483647n))
      .meta({ description: '', readOnly: false }),
    max_pages_per_sec: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(2147483647n))
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    respect_nofollow: z.boolean().meta({ description: '', readOnly: false }).exactOptional(),
    sitemaps: z.array(z.string()).meta({ description: '', readOnly: false }),
    start_urls: z.array(z.string()).meta({ description: '', readOnly: false }),
    user_agent: z.string().meta({ description: '', readOnly: false }).exactOptional(),
  })
  .meta({ ref: 'ProjectSettingsSerializer' })

export type ProjectSettingsSerializer = z.infer<typeof ProjectSettingsSerializerSchema>

export const ProjectSchema = z
  .object({
    active: z.boolean().meta({ description: '', readOnly: false }).exactOptional(),
    current_settings: ProjectSettingsSerializerSchema,
    date_created: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    name: z.string().meta({ description: '', readOnly: false }),
    slug: z.string().meta({ description: '', readOnly: false }),
    user: UserSchema,
  })
  .meta({ ref: 'Project' })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectSavedFilterSchema = z
  .object({
    filters: z.object({}).meta({ description: '', readOnly: false }),
    identifier: z.string().meta({ description: '', readOnly: true }).exactOptional(),
    name: z.string().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'ProjectSavedFilter' })

export type ProjectSavedFilter = z.infer<typeof ProjectSavedFilterSchema>

export const RewritingRuleSerializerSchema = z
  .object({
    ignore_case: z.boolean().meta({ description: '', readOnly: false }),
    regex: z.string().meta({ description: '', readOnly: false }),
    replace: z.string().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'RewritingRuleSerializer' })

export type RewritingRuleSerializer = z.infer<typeof RewritingRuleSerializerSchema>

export const SitemapsReportSitemapErrorSchema = z
  .object({
    message: z.string().meta({ description: '', readOnly: false }),
    type: z.string().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'SitemapsReportSitemapError' })

export type SitemapsReportSitemapError = z.infer<typeof SitemapsReportSitemapErrorSchema>

export const SitemapsReportSitemapSchema = z
  .object({
    error: SitemapsReportSitemapErrorSchema.exactOptional(),
    file_type: z.string().meta({ description: '', readOnly: false }).exactOptional(),
    invalid_urls: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false })
      .exactOptional(),
    sitemap_indexes: z.array(z.string()).meta({ description: '', readOnly: false }).exactOptional(),
    url: z.string().meta({ description: '', readOnly: false }),
    valid_urls: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'SitemapsReportSitemap' })

export type SitemapsReportSitemap = z.infer<typeof SitemapsReportSitemapSchema>

export const SitemapsReportOnlySchema = z
  .object({
    in_configuration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    out_of_configuration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'SitemapsReportOnly' })

export type SitemapsReportOnly = z.infer<typeof SitemapsReportOnlySchema>

export const SitemapsReportSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
    errors: z.array(SitemapsReportSitemapSchema).meta({ description: '', readOnly: false }),
    sitemap_indexes: z
      .array(SitemapsReportSitemapSchema)
      .meta({ description: '', readOnly: false }),
    sitemap_only: SitemapsReportOnlySchema,
    sitemaps: z.array(SitemapsReportSitemapSchema).meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'SitemapsReport' })

export type SitemapsReport = z.infer<typeof SitemapsReportSchema>

export const URLRewritingRulesSerializerSchema = z
  .object({
    rules: z.array(RewritingRuleSerializerSchema).meta({ description: '', readOnly: false }),
    urls: z.array(z.string()).meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'URLRewritingRulesSerializer' })

export type URLRewritingRulesSerializer = z.infer<typeof URLRewritingRulesSerializerSchema>

export const UrlDetailSchema = z.object({}).meta({ ref: 'UrlDetail' })

export type UrlDetail = z.infer<typeof UrlDetailSchema>

export const UrlsAggSchema = z
  .object({
    aggs: z.array(z.object({})).meta({ description: '', readOnly: false }).exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'UrlsAgg' })

export type UrlsAgg = z.infer<typeof UrlsAggSchema>

export const UrlsErrorAggSchema = z
  .object({
    error_code: z.string().meta({ description: '', readOnly: false }),
    message: z.string().meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'UrlsErrorAgg' })

export type UrlsErrorAgg = z.infer<typeof UrlsErrorAggSchema>

export const UrlsAggsSchema = z
  .object({
    data: UrlsAggSchema.exactOptional(),
    error: UrlsErrorAggSchema.exactOptional(),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', readOnly: false }),
  })
  .meta({ ref: 'UrlsAggs' })

export type UrlsAggs = z.infer<typeof UrlsAggsSchema>

export const UrlsAggsQuerySchema = z
  .object({
    aggs: z.array(z.object({})).meta({ description: '', readOnly: false }).exactOptional(),
    filters: z.object({}).meta({ description: '', readOnly: false }).exactOptional(),
  })
  .meta({ ref: 'UrlsAggsQuery' })

export type UrlsAggsQuery = z.infer<typeof UrlsAggsQuerySchema>

export const UrlsAggsQueriesSchema = z.array(UrlsAggsQuerySchema).meta({ ref: 'UrlsAggsQueries' })

export type UrlsAggsQueries = z.infer<typeof UrlsAggsQueriesSchema>

export const StringSchema = z.object({}).meta({ ref: 'string' })

export type String = z.infer<typeof StringSchema>

export const DjangoRestTokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const UrlsAggsQueriesRequestBody = {
  content: { 'application/json': { schema: resolver(UrlsAggsQueriesSchema) } },
}
export const UrlsQueryRequestBody = {
  content: { 'application/json': { schema: resolver(UrlsQuerySchema) } },
}
