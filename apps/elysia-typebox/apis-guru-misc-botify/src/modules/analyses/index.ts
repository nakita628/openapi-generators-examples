import { Elysia } from 'elysia'
import {
  AnalysisSchema,
  AnalysisDetailSchema,
  CrawlDatamodelSchema,
  CrawlDatamodelFieldSchema,
  CrawlDatamodelGroupSchema,
  CrawlOrphanURLsSchema,
  CrawlStatisticsSchema,
  CrawlStatisticsTimeSchema,
  CrawlStatisticsTimePointSchema,
  CsvExportStatusSchema,
  DefaultPayloadSchema,
  LinksPercentilesSchema,
  LinksPercentilesItemSchema,
  LinksTopDomainsSchema,
  LinksTopDomainsSamplesSchema,
  PageRankLostSchema,
  SitemapsReportSchema,
  SitemapsReportOnlySchema,
  SitemapsReportSitemapSchema,
  SitemapsReportSitemapErrorSchema,
  UrlDetailSchema,
  UrlsAggsQueriesSchema,
  UrlsAggsQuerySchema,
  UrlsQuerySchema,
  UserSchema,
} from '../../components/schemas'
import { AnalysesModel } from './model'

export const analyses = new Elysia()
  .model({
    Analysis: AnalysisSchema,
    AnalysisDetail: AnalysisDetailSchema,
    CrawlDatamodel: CrawlDatamodelSchema,
    CrawlDatamodelField: CrawlDatamodelFieldSchema,
    CrawlDatamodelGroup: CrawlDatamodelGroupSchema,
    CrawlOrphanURLs: CrawlOrphanURLsSchema,
    CrawlStatistics: CrawlStatisticsSchema,
    CrawlStatisticsTime: CrawlStatisticsTimeSchema,
    CrawlStatisticsTimePoint: CrawlStatisticsTimePointSchema,
    CsvExportStatus: CsvExportStatusSchema,
    DefaultPayload: DefaultPayloadSchema,
    LinksPercentiles: LinksPercentilesSchema,
    LinksPercentilesItem: LinksPercentilesItemSchema,
    LinksTopDomains: LinksTopDomainsSchema,
    LinksTopDomainsSamples: LinksTopDomainsSamplesSchema,
    PageRankLost: PageRankLostSchema,
    SitemapsReport: SitemapsReportSchema,
    SitemapsReportOnly: SitemapsReportOnlySchema,
    SitemapsReportSitemap: SitemapsReportSitemapSchema,
    SitemapsReportSitemapError: SitemapsReportSitemapErrorSchema,
    UrlDetail: UrlDetailSchema,
    UrlsAggsQueries: UrlsAggsQueriesSchema,
    UrlsAggsQuery: UrlsAggsQuerySchema,
    UrlsQuery: UrlsQuerySchema,
    User: UserSchema,
  })
  .get('/analyses/:username/:project_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.getProjectAnalysesParams,
    query: AnalysesModel.getProjectAnalysesQuery,
    response: { 200: AnalysesModel.getProjectAnalysesResponse200, default: 'DefaultPayload' },
    detail: {
      tags: ['Project'],
      summary: 'List all analyses for a project',
      description: 'List all analyses for a project',
      operationId: 'getProjectAnalyses',
    },
  })
  .get('/analyses/:username/:project_slug/:analysis_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.getAnalysisSummaryParams,
    response: { 200: 'AnalysisDetail', default: 'DefaultPayload' },
    detail: {
      tags: ['Analysis'],
      summary: 'Get an Analysis detail',
      description: 'Get an Analysis detail',
      operationId: 'getAnalysisSummary',
    },
  })
  .get('/analyses/:username/:project_slug/:analysis_slug/crawl_statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.getCrawlStatisticsParams,
    response: { 200: 'CrawlStatistics', default: 'DefaultPayload' },
    detail: {
      tags: ['Analysis'],
      summary: 'Return global statistics for an analysis',
      description: 'Return global statistics for an analysis',
      operationId: 'getCrawlStatistics',
    },
  })
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/time',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getCrawlStatisticsByFrequencyParams,
      query: AnalysesModel.getCrawlStatisticsByFrequencyQuery,
      response: { 200: 'CrawlStatisticsTime', default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary: 'Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min)',
        description:
          'Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min) for an analysis',
        operationId: 'getCrawlStatisticsByFrequency',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/urls/:list_type',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getCrawlStatisticsUrlsParams,
      response: { 200: AnalysesModel.getCrawlStatisticsUrlsResponse200, default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary:
          'Return a list of 1000 latest URLs crawled (all crawled URLs or only URLS with HTTP errors)',
        description:
          'Return a list of 1000 latest URLs crawled (all crawled URLs or only URLS with HTTP errors)',
        operationId: 'getCrawlStatisticsUrls',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/ganalytics/orphan_urls/:medium/:source',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getGanalyticsOrphanURLsParams,
      query: AnalysesModel.getGanalyticsOrphanURLsQuery,
      response: {
        200: AnalysesModel.getGanalyticsOrphanURLsResponse200,
        default: 'DefaultPayload',
      },
      detail: {
        tags: ['Analysis'],
        summary: 'List of Orphan URLs',
        description:
          'List of Orphan URLs. URLs which generated visits from the selected source according to Google Analytics data, but were not crawled with by the Botify crawler (either because no links to them were found on the website, or because the crawler was not allowed to follow these links according to the project settings).   For a search engine (medium: origanic; sources: all, aol, ask, baidu, bing, google, naver, yahoo, yandex) or a social network (medium: social; sources: all, facebook, google+, linkedin, pinterest, reddit, tumblr, twitter)',
        operationId: 'getGanalyticsOrphanURLs',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/links/percentiles',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getLinksPercentilesParams,
      response: { 200: 'LinksPercentiles', default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary: 'Get inlinks percentiles',
        description: 'Get inlinks percentiles',
        operationId: 'getLinksPercentiles',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/pagerank/lost',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getPageRankLostParams,
      response: { 200: 'PageRankLost', default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary: 'Lost pagerank',
        description: 'Lost pagerank',
        operationId: 'getPageRankLost',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/report',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getSitemapsReportParams,
      response: { 200: 'SitemapsReport', default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary:
          'Get global information of the sitemaps found (sitemaps indexes, invalid sitemaps urls, etc',
        description:
          'Get global information of the sitemaps found (sitemaps indexes, invalid sitemaps urls, etc.)',
        operationId: 'getSitemapsReport',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/out_of_config',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getSitemapsSamplesOutOfConfigParams,
      query: AnalysesModel.getSitemapsSamplesOutOfConfigQuery,
      response: {
        200: AnalysesModel.getSitemapsSamplesOutOfConfigResponse200,
        default: 'DefaultPayload',
      },
      detail: {
        tags: ['Analysis'],
        summary: 'Sample list of URLs which were found in your sitemaps but outside of the',
        description:
          'Sample list of URLs which were found in your sitemaps but outside of the crawl perimeter defined for the project, for instance domain/subdomain or protocol (HTTP/HTTPS) not allowed in the crawl settings.',
        operationId: 'getSitemapsSamplesOutOfConfig',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/sitemap_only',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getSitemapsSamplesSitemapsOnlyParams,
      query: AnalysesModel.getSitemapsSamplesSitemapsOnlyQuery,
      response: {
        200: AnalysesModel.getSitemapsSamplesSitemapsOnlyResponse200,
        default: 'DefaultPayload',
      },
      detail: {
        tags: ['Analysis'],
        summary: 'Sample list of URLs which were found in your sitemaps, within the project',
        description:
          'Sample list of URLs which were found in your sitemaps, within the project allowed scope (allowed domains/subdomains/protocols), but not found by the Botify crawler.',
        operationId: 'getSitemapsSamplesSitemapsOnly',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/domains',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getLinksTopDomainsParams,
      query: AnalysesModel.getLinksTopDomainsQuery,
      response: { 200: AnalysesModel.getLinksTopDomainsResponse200, default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary: 'Top domains',
        description: 'Top domains',
        operationId: 'getLinksTopDomains',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/subdomains',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getLinksTopSubdomainsParams,
      query: AnalysesModel.getLinksTopSubdomainsQuery,
      response: { 200: AnalysesModel.getLinksTopSubdomainsResponse200, default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary: 'Top subddomains',
        description: 'Top subddomains',
        operationId: 'getLinksTopSubdomains',
      },
    },
  )
  .post('/analyses/:username/:project_slug/:analysis_slug/urls', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.getUrlsParams,
    query: AnalysesModel.getUrlsQuery,
    body: 'UrlsQuery',
    response: { 200: AnalysesModel.getUrlsResponse200, default: 'DefaultPayload' },
    detail: {
      tags: ['Analysis'],
      summary: 'Executes a query and returns a paginated response',
      description: 'Executes a query and returns a paginated response',
      operationId: 'getUrls',
    },
  })
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/aggs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getUrlsAggsParams,
      query: AnalysesModel.getUrlsAggsQuery,
      body: 'UrlsAggsQueries',
      response: { 200: AnalysesModel.getUrlsAggsResponse200, default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary: 'Query aggregator',
        description: 'Query aggregator. It accepts multiple queries',
        operationId: 'getUrlsAggs',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/datamodel',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getUrlsDatamodelParams,
      query: AnalysesModel.getUrlsDatamodelQuery,
      response: { 200: 'CrawlDatamodel', default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary: 'Gets an Analysis datamodel',
        description: 'Gets an Analysis datamodel',
        operationId: 'getUrlsDatamodel',
      },
    },
  )
  .get('/analyses/:username/:project_slug/:analysis_slug/urls/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.getUrlsExportsParams,
    query: AnalysesModel.getUrlsExportsQuery,
    response: { 200: AnalysesModel.getUrlsExportsResponse200, default: 'DefaultPayload' },
    detail: {
      tags: ['Analysis'],
      summary: 'A list of the CSV Exports requests and their current status',
      description: 'A list of the CSV Exports requests and their current status',
      operationId: 'getUrlsExports',
    },
  })
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.createUrlsExportParams,
      query: AnalysesModel.createUrlsExportQuery,
      body: 'UrlsQuery',
      response: { 201: 'CsvExportStatus', default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary:
          'Creates a new UrlExport object and starts a task that will export the results into a csv',
        description:
          'Creates a new UrlExport object and starts a task that will export the results into a csv. Returns the model id that manages the task',
        operationId: 'createUrlsExport',
      },
    },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export/:url_export_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getUrlsExportStatusParams,
      response: { 200: 'CsvExportStatus', default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary: 'Checks the status of an CSVUrlExportJob object',
        description:
          'Checks the status of an CSVUrlExportJob object. Returns json object with the status.',
        operationId: 'getUrlsExportStatus',
      },
    },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/suggested_filters',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AnalysesModel.getUrlsSuggestedFiltersParams,
      query: AnalysesModel.getUrlsSuggestedFiltersQuery,
      body: 'UrlsAggsQuery',
      response: { 201: 'UrlsAggsQuery', default: 'DefaultPayload' },
      detail: {
        tags: ['Analysis'],
        summary: 'Return most frequent segments (= suggested patterns in the previous version)',
        description:
          'Return most frequent segments (= suggested patterns in the previous version) for a Botify Query.',
        operationId: 'getUrlsSuggestedFilters',
      },
    },
  )
  .get('/analyses/:username/:project_slug/:analysis_slug/urls/:url', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.getUrlDetailParams,
    query: AnalysesModel.getUrlDetailQuery,
    response: { 200: 'UrlDetail', default: 'DefaultPayload' },
    detail: {
      tags: ['Analysis'],
      summary: 'Gets the detail of an URL for an analysis',
      description: 'Gets the detail of an URL for an analysis',
      operationId: 'getUrlDetail',
    },
  })
