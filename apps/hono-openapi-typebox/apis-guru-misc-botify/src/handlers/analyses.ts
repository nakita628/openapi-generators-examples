import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(AnalysisSchema, { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'List all analyses for a project',
      tags: ['Project'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), project_slug: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AnalysisDetailSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Get an Analysis detail',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CrawlStatisticsSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Return global statistics for an analysis',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CrawlStatisticsTimeSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min)',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          frequency: Type.Union([Type.Literal('1mn'), Type.Literal('5mn'), Type.Literal('60mn')]),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Array(Type.Any({ description: 'Successful operation' }))),
              ),
            },
          },
          description: '',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary:
        'Return a list of 1000 latest URLs crawled (all crawled URLs or only URLS with HTTP errors)',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
          list_type: Type.Union([Type.Literal('crawled'), Type.Literal('errors')]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(CrawlOrphanURLsSchema, { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'List of Orphan URLs',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
          medium: Type.Union([Type.Literal('organic'), Type.Literal('social')]),
          source: Type.Union([
            Type.Literal('all'),
            Type.Literal('aol'),
            Type.Literal('ask'),
            Type.Literal('baidu'),
            Type.Literal('bing'),
            Type.Literal('facebook'),
            Type.Literal('google'),
            Type.Literal('google+'),
            Type.Literal('linkedin'),
            Type.Literal('naver'),
            Type.Literal('pinterest'),
            Type.Literal('reddit'),
            Type.Literal('tumblr'),
            Type.Literal('twitter'),
            Type.Literal('yahoo'),
            Type.Literal('yandex'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LinksPercentilesSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Get inlinks percentiles',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PageRankLostSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Lost pagerank',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SitemapsReportSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary:
        'Get global information of the sitemaps found (sitemaps indexes, invalid sitemaps urls, etc',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(Type.String(), { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Sample list of URLs which were found in your sitemaps but outside of the',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(Type.String(), { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Sample list of URLs which were found in your sitemaps, within the project',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(LinksTopDomainsSchema, { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Top domains',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(LinksTopDomainsSchema, { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Top subddomains',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(UrlDetailSchema, { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Executes a query and returns a paginated response',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          area: Type.Optional(
            Type.Union(
              [
                Type.Literal('current'),
                Type.Literal('disappeared'),
                Type.Literal('new'),
                Type.Literal('search_engines_orphans'),
              ],
              { default: 'current' },
            ),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UrlsQuerySchema)),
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
              schema: resolver(
                toStandardSchemaV1(Type.Array(Type.Any({ description: 'Successful operation' }))),
              ),
            },
          },
          description: '',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Query aggregator',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          area: Type.Optional(
            Type.Union(
              [
                Type.Literal('current'),
                Type.Literal('disappeared'),
                Type.Literal('new'),
                Type.Literal('search_engines_orphans'),
              ],
              { default: 'current' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UrlsAggsQueriesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/datamodel',
    describeRoute({
      description: 'Gets an Analysis datamodel',
      operationId: 'getUrlsDatamodel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CrawlDatamodelSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Gets an Analysis datamodel',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          area: Type.Optional(
            Type.Union(
              [
                Type.Literal('current'),
                Type.Literal('disappeared'),
                Type.Literal('new'),
                Type.Literal('search_engines_orphans'),
              ],
              { default: 'current' },
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    next: Type.Optional(Type.String({ description: '', readOnly: true })),
                    page: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                    previous: Type.Optional(Type.String({ description: '', readOnly: true })),
                    results: Type.Optional(
                      Type.Array(CsvExportStatusSchema, { description: '', readOnly: true }),
                    ),
                    size: Type.Optional(Type.Integer({ description: '', readOnly: true })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'A list of the CSV Exports requests and their current status',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CsvExportStatusSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary:
        'Creates a new UrlExport object and starts a task that will export the results into a csv',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          area: Type.Optional(
            Type.Union(
              [
                Type.Literal('current'),
                Type.Literal('disappeared'),
                Type.Literal('new'),
                Type.Literal('search_engines_orphans'),
              ],
              { default: 'current' },
            ),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UrlsQuerySchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CsvExportStatusSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Checks the status of an CSVUrlExportJob object',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
          url_export_id: Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UrlsAggsQuerySchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Return most frequent segments (= suggested patterns in the previous version)',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          area: Type.Optional(
            Type.Union([Type.Literal('current'), Type.Literal('new')], { default: 'current' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UrlsAggsQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analyses/:username/:project_slug/:analysis_slug/urls/:url',
    describeRoute({
      description: 'Gets the detail of an URL for an analysis',
      operationId: 'getUrlDetail',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UrlDetailSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DefaultPayloadSchema)) },
          },
          description: 'error payload',
        },
      },
      summary: 'Gets the detail of an URL for an analysis',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          project_slug: Type.String(),
          analysis_slug: Type.String(),
          url: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
