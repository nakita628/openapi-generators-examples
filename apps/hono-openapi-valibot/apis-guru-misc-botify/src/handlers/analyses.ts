import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AnalysisSchema,
  AnalysisDetailSchema,
  CrawlDatamodelSchema,
  CrawlOrphanURLsSchema,
  CrawlStatisticsSchema,
  CrawlStatisticsTimeSchema,
  CsvExportStatusSchema,
  DefaultPayloadSchema,
  LinksPercentilesSchema,
  LinksTopDomainsSchema,
  PageRankLostSchema,
  SitemapsReportSchema,
  UrlDetailSchema,
  UrlsAggsQueriesSchema,
  UrlsAggsQuerySchema,
  UrlsQuerySchema,
} from '../components'

export const analysesHandler = new Hono()
  .get(
    '/analyses/:username/:project_slug',
    describeRoute({
      description: 'List all analyses for a project',
      operationId: 'getProjectAnalyses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(AnalysisSchema),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'List all analyses for a project',
      tags: ['Project'],
    }),
    validator('param', v.object({ username: v.string(), project_slug: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug',
    describeRoute({
      description: 'Get an Analysis detail',
      operationId: 'getAnalysisSummary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnalysisDetailSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Get an Analysis detail',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics',
    describeRoute({
      description: 'Return global statistics for an analysis',
      operationId: 'getCrawlStatistics',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CrawlStatisticsSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Return global statistics for an analysis',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/time',
    describeRoute({
      description:
        'Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min) for an analysis',
      operationId: 'getCrawlStatisticsByFrequency',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CrawlStatisticsTimeSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min)',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        frequency: v.picklist(['1mn', '5mn', '60mn']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/crawl_statistics/urls/:list_type',
    describeRoute({
      description:
        'Return a list of 1000 latest URLs crawled (all crawled URLs or only URLS with HTTP errors)',
      operationId: 'getCrawlStatisticsUrls',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(v.pipe(v.any(), v.description('Successful operation')))),
            },
          },
          description: '',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary:
        'Return a list of 1000 latest URLs crawled (all crawled URLs or only URLS with HTTP errors)',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        list_type: v.picklist(['crawled', 'errors']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/ganalytics/orphan_urls/:medium/:source',
    describeRoute({
      description:
        'List of Orphan URLs. URLs which generated visits from the selected source according to Google Analytics data, but were not crawled with by the Botify crawler (either because no links to them were found on the website, or because the crawler was not allowed to follow these links according to the project settings).   For a search engine (medium: origanic; sources: all, aol, ask, baidu, bing, google, naver, yahoo, yandex) or a social network (medium: social; sources: all, facebook, google+, linkedin, pinterest, reddit, tumblr, twitter)',
      operationId: 'getGanalyticsOrphanURLs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(CrawlOrphanURLsSchema),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'List of Orphan URLs',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        medium: v.picklist(['organic', 'social']),
        source: v.picklist([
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
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/links/percentiles',
    describeRoute({
      description: 'Get inlinks percentiles',
      operationId: 'getLinksPercentiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinksPercentilesSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Get inlinks percentiles',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/pagerank/lost',
    describeRoute({
      description: 'Lost pagerank',
      operationId: 'getPageRankLost',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageRankLostSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Lost pagerank',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/report',
    describeRoute({
      description:
        'Get global information of the sitemaps found (sitemaps indexes, invalid sitemaps urls, etc.)',
      operationId: 'getSitemapsReport',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SitemapsReportSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary:
        'Get global information of the sitemaps found (sitemaps indexes, invalid sitemaps urls, etc',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/out_of_config',
    describeRoute({
      description:
        'Sample list of URLs which were found in your sitemaps but outside of the crawl perimeter defined for the project, for instance domain/subdomain or protocol (HTTP/HTTPS) not allowed in the crawl settings.',
      operationId: 'getSitemapsSamplesOutOfConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(v.string()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Sample list of URLs which were found in your sitemaps but outside of the',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/sitemaps/samples/sitemap_only',
    describeRoute({
      description:
        'Sample list of URLs which were found in your sitemaps, within the project allowed scope (allowed domains/subdomains/protocols), but not found by the Botify crawler.',
      operationId: 'getSitemapsSamplesSitemapsOnly',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(v.string()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Sample list of URLs which were found in your sitemaps, within the project',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/domains',
    describeRoute({
      description: 'Top domains',
      operationId: 'getLinksTopDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(LinksTopDomainsSchema),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Top domains',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/features/top_domains/subdomains',
    describeRoute({
      description: 'Top subddomains',
      operationId: 'getLinksTopSubdomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(LinksTopDomainsSchema),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Top subddomains',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls',
    describeRoute({
      description: 'Executes a query and returns a paginated response',
      operationId: 'getUrls',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(UrlDetailSchema),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Executes a query and returns a paginated response',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.object({
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    validator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/aggs',
    describeRoute({
      description: 'Query aggregator. It accepts multiple queries',
      operationId: 'getUrlsAggs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(v.pipe(v.any(), v.description('Successful operation')))),
            },
          },
          description: '',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Query aggregator',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.object({
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      }),
    ),
    validator('json', UrlsAggsQueriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/datamodel',
    describeRoute({
      description: 'Gets an Analysis datamodel',
      operationId: 'getUrlsDatamodel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CrawlDatamodelSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Gets an Analysis datamodel',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.object({
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    describeRoute({
      description: 'A list of the CSV Exports requests and their current status',
      operationId: 'getUrlsExports',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
                    results: v.pipe(
                      v.array(CsvExportStatusSchema),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                    size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(''),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'A list of the CSV Exports requests and their current status',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export',
    describeRoute({
      description:
        'Creates a new UrlExport object and starts a task that will export the results into a csv. Returns the model id that manages the task',
      operationId: 'createUrlsExport',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CsvExportStatusSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary:
        'Creates a new UrlExport object and starts a task that will export the results into a csv',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator(
      'query',
      v.object({
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      }),
    ),
    validator('json', UrlsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/export/:url_export_id',
    describeRoute({
      description:
        'Checks the status of an CSVUrlExportJob object. Returns json object with the status.',
      operationId: 'getUrlsExportStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CsvExportStatusSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Checks the status of an CSVUrlExportJob object',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        url_export_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analyses/:username/:project_slug/:analysis_slug/urls/suggested_filters',
    describeRoute({
      description:
        'Return most frequent segments (= suggested patterns in the previous version) for a Botify Query.',
      operationId: 'getUrlsSuggestedFilters',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UrlsAggsQuerySchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Return most frequent segments (= suggested patterns in the previous version)',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }),
    ),
    validator('query', v.object({ area: v.optional(v.picklist(['current', 'new']), 'current') })),
    validator('json', UrlsAggsQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/:url',
    describeRoute({
      description: 'Gets the detail of an URL for an analysis',
      operationId: 'getUrlDetail',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UrlDetailSchema) } },
          description: 'Successful operation',
        },
        default: {
          content: { 'application/json': { schema: resolver(DefaultPayloadSchema) } },
          description: 'error payload',
        },
      },
      summary: 'Gets the detail of an URL for an analysis',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        url: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
