import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(AnalysisSchema).annotate({ description: '', readOnly: true }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'List all analyses for a project',
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalysisDetailSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Get an Analysis detail',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CrawlStatisticsSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Return global statistics for an analysis',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CrawlStatisticsTimeSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min)',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          frequency: Schema.Literals(['1mn', '5mn', '60mn']),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Unknown.annotate({ description: 'Successful operation' })),
                ),
              ),
            },
          },
          description: '',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          list_type: Schema.Literals(['crawled', 'errors']),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(CrawlOrphanURLsSchema).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'List of Orphan URLs',
      tags: ['Analysis'],
    }),
    validator(
      'param',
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LinksPercentilesSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Get inlinks percentiles',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PageRankLostSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Lost pagerank',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SitemapsReportSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: '', readOnly: true }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Sample list of URLs which were found in your sitemaps but outside of the',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: '', readOnly: true }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Sample list of URLs which were found in your sitemaps, within the project',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(LinksTopDomainsSchema).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Top domains',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(LinksTopDomainsSchema).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Top subddomains',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(UrlDetailSchema).annotate({ description: '', readOnly: true }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Executes a query and returns a paginated response',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UrlsQuerySchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Unknown.annotate({ description: 'Successful operation' })),
                ),
              ),
            },
          },
          description: '',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Query aggregator',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UrlsAggsQueriesSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CrawlDatamodelSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Gets an Analysis datamodel',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    next: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    previous: Schema.optionalKey(
                      Schema.String.annotate({ description: '', readOnly: true }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(CsvExportStatusSchema).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: '',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'A list of the CSV Exports requests and their current status',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CsvExportStatusSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'disappeared', 'new', 'search_engines_orphans']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UrlsQuerySchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CsvExportStatusSchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Checks the status of an CSVUrlExportJob object',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          url_export_id: Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UrlsAggsQuerySchema)),
            },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Return most frequent segments (= suggested patterns in the previous version)',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          area: Schema.Literals(['current', 'new']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('current')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UrlsAggsQuerySchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UrlDetailSchema)) },
          },
          description: 'Successful operation',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultPayloadSchema)),
            },
          },
          description: 'error payload',
        },
      },
      summary: 'Gets the detail of an URL for an analysis',
      tags: ['Analysis'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          analysis_slug: Schema.String,
          url: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
