import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ScrapeOptionsSchema,
  CrawlStatusResponseObjSchema,
  CrawlErrorsResponseObjSchema,
  CrawlResponseSchema,
} from '../components'

export const crawlHandler = new Hono()
  .get(
    '/crawl/:id',
    describeRoute({
      summary: 'Get the status of a crawl job',
      operationId: 'getCrawlStatus',
      tags: ['Crawling'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CrawlStatusResponseObjSchema)),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Request rate limit exceeded. Please wait and try again later.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['An unexpected error occurred on the server.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crawl/:id',
    describeRoute({
      summary: 'Cancel a crawl job',
      operationId: 'cancelCrawl',
      tags: ['Crawling'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful cancellation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Literal('cancelled').annotate({ jsonSchemaExamples: ['cancelled'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Crawl job not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Crawl job not found.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['An unexpected error occurred on the server.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crawl/:id/errors',
    describeRoute({
      summary: 'Get the errors of a crawl job',
      operationId: 'getCrawlErrors',
      tags: ['Crawling'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CrawlErrorsResponseObjSchema)),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Request rate limit exceeded. Please wait and try again later.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['An unexpected error occurred on the server.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crawl',
    describeRoute({
      summary: 'Crawl multiple URLs based on options',
      operationId: 'crawlUrls',
      tags: ['Crawling'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CrawlResponseSchema)),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Request rate limit exceeded. Please wait and try again later.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['An unexpected error occurred on the server.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The base URL to start crawling from',
          }),
          prompt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
            }),
          ),
          excludePaths: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
            )
              .check(Schema.isMaxLength(1000))
              .annotate({
                description:
                  'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
              }),
          ),
          includePaths: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
            )
              .check(Schema.isMaxLength(1000))
              .annotate({
                description:
                  'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
              }),
          ),
          maxDiscoveryDepth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
            }),
          ),
          sitemap: Schema.Literals(['skip', 'include', 'only'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('include')))
            .annotate({
              description:
                "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
            }),
          ignoreQueryParameters: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Do not re-scrape the same path with different (or none) query parameters',
          }),
          regexOnFullURL: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
          }),
          limit: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10000)))
            .annotate({ description: 'Maximum number of pages to crawl. Default limit is 10000.' }),
          crawlEntireDomain: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
          }),
          allowExternalLinks: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
          }),
          allowSubdomains: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Allows the crawler to follow links to subdomains of the main domain.',
          }),
          ignoreRobotsTxt: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
          }),
          robotsUserAgent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
            }),
          ),
          delay: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
            }),
          ),
          maxConcurrency: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
            }),
          ),
          webhook: Schema.optionalKey(
            Schema.Struct({
              url: Schema.String.annotate({
                description:
                  'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
              }),
              headers: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.String).annotate({
                  description: 'Headers to send to the webhook URL.',
                }),
              ),
              metadata: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'Custom metadata that will be included in all webhook payloads for this crawl',
                }),
              ),
              events: Schema.optionalKey(
                Schema.Array(Schema.Literals(['completed', 'page', 'failed', 'started'])).annotate({
                  description:
                    'Type of events that should be sent to the webhook URL. (default: all)',
                }),
              ),
            }).annotate({ description: 'A webhook specification object.' }),
          ),
          scrapeOptions: Schema.optionalKey(ScrapeOptionsSchema),
          zeroDataRetention: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crawl/params-preview',
    describeRoute({
      summary: 'Preview crawl parameters generated from natural language prompt',
      operationId: 'crawlParamsPreview',
      tags: ['Crawling'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response with generated crawl parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        url: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({ description: 'The URL to crawl' }),
                        ),
                        includePaths: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'URL patterns to include',
                          }),
                        ),
                        excludePaths: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'URL patterns to exclude',
                          }),
                        ),
                        maxDepth: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Maximum crawl depth',
                          }),
                        ),
                        maxDiscoveryDepth: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Maximum discovery depth',
                          }),
                        ),
                        crawlEntireDomain: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether to crawl the entire domain',
                          }),
                        ),
                        allowExternalLinks: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether to allow external links',
                          }),
                        ),
                        allowSubdomains: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether to allow subdomains' }),
                        ),
                        sitemap: Schema.optionalKey(
                          Schema.Literals(['skip', 'include']).annotate({
                            description: 'Sitemap handling strategy',
                          }),
                        ),
                        ignoreQueryParameters: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether to ignore query parameters',
                          }),
                        ),
                        ignoreRobotsTxt: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether robots.txt rules are ignored',
                          }),
                        ),
                        robotsUserAgent: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Custom User-Agent string used for robots.txt evaluation',
                          }),
                        ),
                        deduplicateSimilarURLs: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether to deduplicate similar URLs',
                          }),
                        ),
                        delay: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Delay between requests in milliseconds',
                          }),
                        ),
                        limit: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Maximum number of pages to crawl',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Invalid request parameters'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Failed to process natural language prompt'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The URL to crawl',
          }),
          prompt: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ).annotate({ description: 'Natural language prompt describing what you want to crawl' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crawl/active',
    describeRoute({
      summary: 'Get all active crawls for the authenticated team',
      operationId: 'getActiveCrawls',
      tags: ['Crawling'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      crawls: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String.check(Schema.isUUID()).annotate({
                                description: 'The unique identifier of the crawl',
                              }),
                              teamId: Schema.String.annotate({
                                description: 'The ID of the team that owns the crawl',
                              }),
                              url: Schema.String.check(
                                Schema.makeFilter((input) => URL.canParse(input)),
                              ).annotate({ description: 'The origin URL of the crawl' }),
                              options: Schema.Struct({
                                scrapeOptions: Schema.optionalKey(ScrapeOptionsSchema),
                              }).annotate({
                                description: 'The crawler options used for this crawl',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) => ['status'].every((key) => key in input)),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(Schema.makeFilter((input) => ['data'].every((key) => key in input))),
                ),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Request rate limit exceeded. Please wait and try again later.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['An unexpected error occurred on the server.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
