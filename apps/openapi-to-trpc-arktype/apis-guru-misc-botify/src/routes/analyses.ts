import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalysisDetailSchema,
  AnalysisSchema,
  CrawlDatamodelSchema,
  CrawlOrphanURLsSchema,
  CrawlStatisticsSchema,
  CrawlStatisticsTimeSchema,
  CsvExportStatusSchema,
  LinksPercentilesSchema,
  LinksTopDomainsSchema,
  PageRankLostSchema,
  SitemapsReportSchema,
  UrlDetailSchema,
  UrlsAggsQueriesSchema,
  UrlsAggsQuerySchema,
} from '../components'

const t = initTRPC.create()

export const analysesRouter = t.router({
  getAnalysesUsernameProjectSlug: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(AnalysisSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlug: t.procedure
    .input(type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }))
    .output(AnalysisDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatistics: t.procedure
    .input(type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }))
    .output(CrawlStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTime: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        frequency: "'1mn' | '5mn' | '60mn'",
      }),
    )
    .output(CrawlStatisticsTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListType: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        list_type: "'crawled' | 'errors'",
      }),
    )
    .output(type(type('unknown').describe('Successful operation')).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSource: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        medium: "'organic' | 'social'",
        source:
          "'all' | 'aol' | 'ask' | 'baidu' | 'bing' | 'facebook' | 'google' | 'google+' | 'linkedin' | 'naver' | 'pinterest' | 'reddit' | 'tumblr' | 'twitter' | 'yahoo' | 'yandex'",
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(CrawlOrphanURLsSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentiles: t.procedure
    .input(type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }))
    .output(LinksPercentilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLost: t.procedure
    .input(type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }))
    .output(PageRankLostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReport: t.procedure
    .input(type({ username: 'string', project_slug: 'string', analysis_slug: 'string' }))
    .output(SitemapsReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfig: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type('string[]').describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnly: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type('string[]').describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomains: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(LinksTopDomainsSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomains: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(LinksTopDomainsSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrls: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type('string[]').describe(''),
        'filters?': type({}).describe(''),
        'sort?': type(type({})).array().describe(''),
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(UrlDetailSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsAggs: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'",
        body: UrlsAggsQueriesSchema,
      }),
    )
    .output(type(type('unknown').describe('Successful operation')).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodel: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'",
      }),
    )
    .output(CrawlDatamodelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExport: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(CsvExportStatusSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsExport: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'area?': "'current' | 'disappeared' | 'new' | 'search_engines_orphans'",
        'fields?': type('string[]').describe(''),
        'filters?': type({}).describe(''),
        'sort?': type(type({})).array().describe(''),
      }),
    )
    .output(CsvExportStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportId: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        url_export_id: 'string',
      }),
    )
    .output(CsvExportStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFilters: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        'area?': "'current' | 'new'",
        'aggs?': type(type({})).array().describe(''),
        'filters?': type({}).describe(''),
      }),
    )
    .output(UrlsAggsQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrl: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        analysis_slug: 'string',
        url: 'string',
        'fields?': 'string[]',
      }),
    )
    .output(UrlDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
