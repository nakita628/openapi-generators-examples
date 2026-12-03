import { t, type UnwrapSchema } from 'elysia'
import {
  AnalysisSchema,
  CrawlOrphanURLsSchema,
  CsvExportStatusSchema,
  LinksTopDomainsSchema,
  UrlDetailSchema,
} from '../../components/schemas'

export const AnalysesModel = {
  getProjectAnalysesParams: t.Object({ username: t.String(), project_slug: t.String() }),
  getProjectAnalysesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getProjectAnalysesResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(t.Array(AnalysisSchema, { description: '', readOnly: true })),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  getAnalysisSummaryParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getCrawlStatisticsParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getCrawlStatisticsByFrequencyParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getCrawlStatisticsByFrequencyQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    frequency: t.UnionEnum(['1mn', '5mn', '60mn'], { default: undefined }),
  }),
  getCrawlStatisticsUrlsParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
    list_type: t.UnionEnum(['crawled', 'errors'], { default: undefined }),
  }),
  getCrawlStatisticsUrlsResponse200: t.Array(t.Unknown()),
  getGanalyticsOrphanURLsParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
    medium: t.UnionEnum(['organic', 'social'], { default: undefined }),
    source: t.UnionEnum(
      [
        'all',
        'aol',
        'ask',
        'baidu',
        'bing',
        'facebook',
        'google',
        'google+',
        'linkedin',
        'naver',
        'pinterest',
        'reddit',
        'tumblr',
        'twitter',
        'yahoo',
        'yandex',
      ],
      { default: undefined },
    ),
  }),
  getGanalyticsOrphanURLsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getGanalyticsOrphanURLsResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(
      t.Array(CrawlOrphanURLsSchema, { description: '', readOnly: true }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  getLinksPercentilesParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getPageRankLostParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getSitemapsReportParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getSitemapsSamplesOutOfConfigParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getSitemapsSamplesOutOfConfigQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSitemapsSamplesOutOfConfigResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(t.Array(t.String(), { description: '', readOnly: true })),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  getSitemapsSamplesSitemapsOnlyParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getSitemapsSamplesSitemapsOnlyQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSitemapsSamplesSitemapsOnlyResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(t.Array(t.String(), { description: '', readOnly: true })),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  getLinksTopDomainsParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getLinksTopDomainsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getLinksTopDomainsResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(
      t.Array(LinksTopDomainsSchema, { description: '', readOnly: true }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  getLinksTopSubdomainsParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getLinksTopSubdomainsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getLinksTopSubdomainsResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(
      t.Array(LinksTopDomainsSchema, { description: '', readOnly: true }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  getUrlsParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getUrlsQuery: t.Object({
    area: t.Optional(
      t.UnionEnum(['current', 'disappeared', 'new', 'search_engines_orphans'], {
        default: 'current',
      }),
    ),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getUrlsResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(t.Array(UrlDetailSchema, { description: '', readOnly: true })),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  getUrlsAggsParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getUrlsAggsQuery: t.Object({
    area: t.Optional(
      t.UnionEnum(['current', 'disappeared', 'new', 'search_engines_orphans'], {
        default: 'current',
      }),
    ),
  }),
  getUrlsAggsResponse200: t.Array(t.Unknown()),
  getUrlsDatamodelParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getUrlsDatamodelQuery: t.Object({
    area: t.Optional(
      t.UnionEnum(['current', 'disappeared', 'new', 'search_engines_orphans'], {
        default: 'current',
      }),
    ),
  }),
  getUrlsExportsParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getUrlsExportsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUrlsExportsResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(
      t.Array(CsvExportStatusSchema, { description: '', readOnly: true }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  createUrlsExportParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  createUrlsExportQuery: t.Object({
    area: t.Optional(
      t.UnionEnum(['current', 'disappeared', 'new', 'search_engines_orphans'], {
        default: 'current',
      }),
    ),
  }),
  getUrlsExportStatusParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
    url_export_id: t.String(),
  }),
  getUrlsSuggestedFiltersParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
  }),
  getUrlsSuggestedFiltersQuery: t.Object({
    area: t.Optional(t.UnionEnum(['current', 'new'], { default: 'current' })),
  }),
  getUrlDetailParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    analysis_slug: t.String(),
    url: t.String(),
  }),
  getUrlDetailQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
} as const

export type AnalysesModel = {
  [k in keyof typeof AnalysesModel]: UnwrapSchema<(typeof AnalysesModel)[k]>
}
