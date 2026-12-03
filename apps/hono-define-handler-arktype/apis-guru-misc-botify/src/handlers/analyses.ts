import { Hono } from 'hono'
import {
  getAnalysesUsernameProjectSlugHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsHandler,
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsHandler,
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsAggsHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportHandler,
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsExportHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdHandler,
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFiltersHandler,
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlHandler,
} from '../routes'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:username/:project_slug',
    getAnalysesUsernameProjectSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug',
    getAnalysesUsernameProjectSlugAnalysisSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics',
    getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/time',
    getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTimeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/urls/:list_type',
    getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListTypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/ganalytics/orphan_urls/:medium/:source',
    getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSourceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/links/percentiles',
    getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentilesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/pagerank/lost',
    getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLostHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/report',
    getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReportHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/out_of_config',
    getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfigHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/sitemap_only',
    getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnlyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/domains',
    getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomainsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/subdomains',
    getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomainsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls',
    postAnalysesUsernameProjectSlugAnalysisSlugUrlsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/aggs',
    postAnalysesUsernameProjectSlugAnalysisSlugUrlsAggsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/datamodel',
    getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodelHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    postAnalysesUsernameProjectSlugAnalysisSlugUrlsExportHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export/:url_export_id',
    getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/suggested_filters',
    postAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFiltersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/:url',
    getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
