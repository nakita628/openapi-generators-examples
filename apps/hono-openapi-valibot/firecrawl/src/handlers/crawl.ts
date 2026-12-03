import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(CrawlStatusResponseObjSchema) } },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
                v.partial(
                  v.object({
                    status: v.pipe(v.literal('cancelled'), v.metadata({ examples: ['cancelled'] })),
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
                v.partial(
                  v.object({
                    error: v.pipe(v.string(), v.metadata({ examples: ['Crawl job not found.'] })),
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(CrawlErrorsResponseObjSchema) } },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(CrawlResponseSchema) } },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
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
      v.object({
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The base URL to start crawling from'),
        ),
        prompt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
            ),
          ),
        ),
        excludePaths: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(2000))), v.maxLength(1000)),
            v.description(
              'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
            ),
          ),
        ),
        includePaths: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(2000))), v.maxLength(1000)),
            v.description(
              'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
            ),
          ),
        ),
        maxDiscoveryDepth: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
            ),
          ),
        ),
        sitemap: v.pipe(
          v.optional(v.picklist(['skip', 'include', 'only']), 'include'),
          v.description(
            "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
          ),
        ),
        ignoreQueryParameters: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Do not re-scrape the same path with different (or none) query parameters'),
        ),
        regexOnFullURL: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10000),
          v.description('Maximum number of pages to crawl. Default limit is 10000.'),
        ),
        crawlEntireDomain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
          ),
        ),
        allowExternalLinks: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
          ),
        ),
        allowSubdomains: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allows the crawler to follow links to subdomains of the main domain.'),
        ),
        ignoreRobotsTxt: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
          ),
        ),
        robotsUserAgent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
            ),
          ),
        ),
        delay: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
            ),
          ),
        ),
        maxConcurrency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
            ),
          ),
        ),
        webhook: v.optional(
          v.pipe(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
                ),
              ),
              headers: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Headers to send to the webhook URL.'),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'Custom metadata that will be included in all webhook payloads for this crawl',
                  ),
                ),
              ),
              events: v.optional(
                v.pipe(
                  v.array(v.picklist(['completed', 'page', 'failed', 'started'])),
                  v.description(
                    'Type of events that should be sent to the webhook URL. (default: all)',
                  ),
                ),
              ),
            }),
            v.description('A webhook specification object.'),
          ),
        ),
        scrapeOptions: v.optional(ScrapeOptionsSchema),
        zeroDataRetention: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
          ),
        ),
      }),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    data: v.partial(
                      v.object({
                        url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to crawl')),
                        includePaths: v.pipe(
                          v.array(v.string()),
                          v.description('URL patterns to include'),
                        ),
                        excludePaths: v.pipe(
                          v.array(v.string()),
                          v.description('URL patterns to exclude'),
                        ),
                        maxDepth: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Maximum crawl depth'),
                        ),
                        maxDiscoveryDepth: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Maximum discovery depth'),
                        ),
                        crawlEntireDomain: v.pipe(
                          v.boolean(),
                          v.description('Whether to crawl the entire domain'),
                        ),
                        allowExternalLinks: v.pipe(
                          v.boolean(),
                          v.description('Whether to allow external links'),
                        ),
                        allowSubdomains: v.pipe(
                          v.boolean(),
                          v.description('Whether to allow subdomains'),
                        ),
                        sitemap: v.pipe(
                          v.picklist(['skip', 'include']),
                          v.description('Sitemap handling strategy'),
                        ),
                        ignoreQueryParameters: v.pipe(
                          v.boolean(),
                          v.description('Whether to ignore query parameters'),
                        ),
                        ignoreRobotsTxt: v.pipe(
                          v.boolean(),
                          v.description('Whether robots.txt rules are ignored'),
                        ),
                        robotsUserAgent: v.pipe(
                          v.string(),
                          v.description('Custom User-Agent string used for robots.txt evaluation'),
                        ),
                        deduplicateSimilarURLs: v.pipe(
                          v.boolean(),
                          v.description('Whether to deduplicate similar URLs'),
                        ),
                        delay: v.pipe(
                          v.number(),
                          v.description('Delay between requests in milliseconds'),
                        ),
                        limit: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Maximum number of pages to crawl'),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Invalid request parameters'] }),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Failed to process natural language prompt'] }),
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
      v.object({
        url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to crawl')),
        prompt: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10000)),
          v.description('Natural language prompt describing what you want to crawl'),
        ),
      }),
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
                v.pipe(
                  v.looseObject({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    crawls: v.optional(
                      v.array(
                        v.pipe(
                          v.looseObject({
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('The unique identifier of the crawl'),
                            ),
                            teamId: v.pipe(
                              v.string(),
                              v.description('The ID of the team that owns the crawl'),
                            ),
                            url: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The origin URL of the crawl'),
                            ),
                            options: v.pipe(
                              v.partial(v.object({ scrapeOptions: ScrapeOptionsSchema })),
                              v.description('The crawler options used for this crawl'),
                            ),
                          }),
                          v.check((input) => ['status'].every((key) => key in input)),
                        ),
                      ),
                    ),
                  }),
                  v.check((input) => ['data'].every((key) => key in input)),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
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
