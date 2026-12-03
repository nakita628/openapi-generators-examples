import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ScrapeOptionsSchema,
  CrawlStatusResponseObjSchema,
  CrawlErrorsResponseObjSchema,
  CrawlResponseSchema,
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
              schema: resolver(toStandardSchemaV1(CrawlStatusResponseObjSchema)),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
                        examples: ['Request rate limit exceeded. Please wait and try again later.'],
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.Literal('cancelled', { examples: ['cancelled'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Crawl job not found.'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
              schema: resolver(toStandardSchemaV1(CrawlErrorsResponseObjSchema)),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
                        examples: ['Request rate limit exceeded. Please wait and try again later.'],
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CrawlResponseSchema)) },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
                        examples: ['Request rate limit exceeded. Please wait and try again later.'],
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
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
      toStandardSchemaV1(
        Type.Object({
          url: Type.String({ format: 'uri', description: 'The base URL to start crawling from' }),
          prompt: Type.Optional(
            Type.String({
              description:
                'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
            }),
          ),
          excludePaths: Type.Optional(
            Type.Array(Type.String({ maxLength: 2000 }), {
              maxItems: 1000,
              description:
                'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
            }),
          ),
          includePaths: Type.Optional(
            Type.Array(Type.String({ maxLength: 2000 }), {
              maxItems: 1000,
              description:
                'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
            }),
          ),
          maxDiscoveryDepth: Type.Optional(
            Type.Integer({
              description:
                "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
            }),
          ),
          sitemap: Type.Optional(
            Type.Union([Type.Literal('skip'), Type.Literal('include'), Type.Literal('only')], {
              description:
                "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
              default: 'include',
            }),
          ),
          ignoreQueryParameters: Type.Optional(
            Type.Boolean({
              description:
                'Do not re-scrape the same path with different (or none) query parameters',
              default: false,
            }),
          ),
          regexOnFullURL: Type.Optional(
            Type.Boolean({
              description:
                'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
              default: false,
            }),
          ),
          limit: Type.Optional(
            Type.Integer({
              description: 'Maximum number of pages to crawl. Default limit is 10000.',
              default: 10000,
            }),
          ),
          crawlEntireDomain: Type.Optional(
            Type.Boolean({
              description:
                "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
              default: false,
            }),
          ),
          allowExternalLinks: Type.Optional(
            Type.Boolean({
              description:
                "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
              default: false,
            }),
          ),
          allowSubdomains: Type.Optional(
            Type.Boolean({
              description: 'Allows the crawler to follow links to subdomains of the main domain.',
              default: false,
            }),
          ),
          ignoreRobotsTxt: Type.Optional(
            Type.Boolean({
              description:
                "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
              default: false,
            }),
          ),
          robotsUserAgent: Type.Optional(
            Type.String({
              description:
                'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
            }),
          ),
          delay: Type.Optional(
            Type.Number({
              description:
                'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
            }),
          ),
          maxConcurrency: Type.Optional(
            Type.Integer({
              description:
                "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
            }),
          ),
          webhook: Type.Optional(
            Type.Object(
              {
                url: Type.String({
                  description:
                    'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
                }),
                headers: Type.Optional(
                  Type.Record(Type.String(), Type.String(), {
                    description: 'Headers to send to the webhook URL.',
                  }),
                ),
                metadata: Type.Optional(
                  Type.Any({
                    description:
                      'Custom metadata that will be included in all webhook payloads for this crawl',
                  }),
                ),
                events: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('completed'),
                      Type.Literal('page'),
                      Type.Literal('failed'),
                      Type.Literal('started'),
                    ]),
                    {
                      description:
                        'Type of events that should be sent to the webhook URL. (default: all)',
                    },
                  ),
                ),
              },
              { description: 'A webhook specification object.' },
            ),
          ),
          scrapeOptions: Type.Optional(ScrapeOptionsSchema),
          zeroDataRetention: Type.Optional(
            Type.Boolean({
              description:
                'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
              default: false,
            }),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    data: Type.Optional(
                      Type.Object({
                        url: Type.Optional(
                          Type.String({ format: 'uri', description: 'The URL to crawl' }),
                        ),
                        includePaths: Type.Optional(
                          Type.Array(Type.String(), { description: 'URL patterns to include' }),
                        ),
                        excludePaths: Type.Optional(
                          Type.Array(Type.String(), { description: 'URL patterns to exclude' }),
                        ),
                        maxDepth: Type.Optional(
                          Type.Integer({ description: 'Maximum crawl depth' }),
                        ),
                        maxDiscoveryDepth: Type.Optional(
                          Type.Integer({ description: 'Maximum discovery depth' }),
                        ),
                        crawlEntireDomain: Type.Optional(
                          Type.Boolean({ description: 'Whether to crawl the entire domain' }),
                        ),
                        allowExternalLinks: Type.Optional(
                          Type.Boolean({ description: 'Whether to allow external links' }),
                        ),
                        allowSubdomains: Type.Optional(
                          Type.Boolean({ description: 'Whether to allow subdomains' }),
                        ),
                        sitemap: Type.Optional(
                          Type.Union([Type.Literal('skip'), Type.Literal('include')], {
                            description: 'Sitemap handling strategy',
                          }),
                        ),
                        ignoreQueryParameters: Type.Optional(
                          Type.Boolean({ description: 'Whether to ignore query parameters' }),
                        ),
                        ignoreRobotsTxt: Type.Optional(
                          Type.Boolean({ description: 'Whether robots.txt rules are ignored' }),
                        ),
                        robotsUserAgent: Type.Optional(
                          Type.String({
                            description: 'Custom User-Agent string used for robots.txt evaluation',
                          }),
                        ),
                        deduplicateSimilarURLs: Type.Optional(
                          Type.Boolean({ description: 'Whether to deduplicate similar URLs' }),
                        ),
                        delay: Type.Optional(
                          Type.Number({ description: 'Delay between requests in milliseconds' }),
                        ),
                        limit: Type.Optional(
                          Type.Integer({ description: 'Maximum number of pages to crawl' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String({ examples: ['Invalid request parameters'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String({ examples: ['Unauthorized'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({ examples: ['Failed to process natural language prompt'] }),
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
      toStandardSchemaV1(
        Type.Object({
          url: Type.String({ format: 'uri', description: 'The URL to crawl' }),
          prompt: Type.String({
            maxLength: 10000,
            description: 'Natural language prompt describing what you want to crawl',
          }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Boolean({ examples: [true] }),
                    crawls: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String({
                            format: 'uuid',
                            description: 'The unique identifier of the crawl',
                          }),
                          teamId: Type.String({
                            description: 'The ID of the team that owns the crawl',
                          }),
                          url: Type.String({
                            format: 'uri',
                            description: 'The origin URL of the crawl',
                          }),
                          options: Type.Object(
                            { scrapeOptions: Type.Optional(ScrapeOptionsSchema) },
                            { description: 'The crawler options used for this crawl' },
                          ),
                          status: Type.Unknown(),
                        }),
                      ),
                    ),
                    data: Type.Unknown(),
                  }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({
                        examples: ['Request rate limit exceeded. Please wait and try again later.'],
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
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
