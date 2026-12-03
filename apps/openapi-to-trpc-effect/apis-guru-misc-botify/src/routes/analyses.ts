import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(AnalysisSchema).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrawlStatisticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          frequency: Schema.Literals(['1mn', '5mn', '60mn']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrawlStatisticsTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          list_type: Schema.Literals(['crawled', 'errors']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Unknown.annotate({ description: 'Successful operation' })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          medium: Schema.Literals(['organic', 'social']),
          source: Schema.Literals([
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
          ]),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(CrawlOrphanURLsSchema).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinksPercentilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageRankLostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SitemapsReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnly: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(LinksTopDomainsSchema).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(LinksTopDomainsSchema).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: '', readOnly: false }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({ description: '', readOnly: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(UrlDetailSchema).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsAggs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
          body: UrlsAggsQueriesSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Unknown.annotate({ description: 'Successful operation' })),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrawlDatamodelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(CsvExportStatusSchema).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
          fields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: '', readOnly: false }),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: '', readOnly: false }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({ description: '', readOnly: false }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CsvExportStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          url_export_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CsvExportStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          area: Schema.Literals(['current', 'new']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
          aggs: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({ description: '', readOnly: false }),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: '', readOnly: false }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UrlsAggsQuerySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          url: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UrlDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
