import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z.object({
                  status: z
                    .literal('cancelled')
                    .meta({ examples: ['cancelled'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Crawl job not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Crawl job not found.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        url: z.url().meta({ description: 'The base URL to start crawling from' }),
        prompt: z
          .string()
          .meta({
            description:
              'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
          })
          .exactOptional(),
        excludePaths: z
          .array(z.string().max(2000))
          .max(1000)
          .meta({
            description:
              'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          })
          .exactOptional(),
        includePaths: z
          .array(z.string().max(2000))
          .max(1000)
          .meta({
            description:
              'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          })
          .exactOptional(),
        maxDiscoveryDepth: z
          .int()
          .meta({
            description:
              "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
          })
          .exactOptional(),
        sitemap: z
          .enum(['skip', 'include', 'only'])
          .default('include')
          .meta({
            description:
              "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
          })
          .exactOptional(),
        ignoreQueryParameters: z
          .boolean()
          .default(false)
          .meta({
            description: 'Do not re-scrape the same path with different (or none) query parameters',
          })
          .exactOptional(),
        regexOnFullURL: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
          })
          .exactOptional(),
        limit: z
          .int()
          .default(10000)
          .meta({ description: 'Maximum number of pages to crawl. Default limit is 10000.' })
          .exactOptional(),
        crawlEntireDomain: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
          })
          .exactOptional(),
        allowExternalLinks: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
          })
          .exactOptional(),
        allowSubdomains: z
          .boolean()
          .default(false)
          .meta({
            description: 'Allows the crawler to follow links to subdomains of the main domain.',
          })
          .exactOptional(),
        ignoreRobotsTxt: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
          })
          .exactOptional(),
        robotsUserAgent: z
          .string()
          .meta({
            description:
              'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
          })
          .exactOptional(),
        delay: z
          .number()
          .meta({
            description:
              'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
          })
          .exactOptional(),
        maxConcurrency: z
          .int()
          .meta({
            description:
              "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
          })
          .exactOptional(),
        webhook: z
          .object({
            url: z
              .string()
              .meta({
                description:
                  'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
              }),
            headers: z
              .record(z.string(), z.string())
              .meta({ description: 'Headers to send to the webhook URL.' })
              .exactOptional(),
            metadata: z
              .any()
              .meta({
                description:
                  'Custom metadata that will be included in all webhook payloads for this crawl',
              })
              .exactOptional(),
            events: z
              .array(z.enum(['completed', 'page', 'failed', 'started']))
              .meta({
                description:
                  'Type of events that should be sent to the webhook URL. (default: all)',
              })
              .exactOptional(),
          })
          .meta({ description: 'A webhook specification object.' })
          .exactOptional(),
        scrapeOptions: ScrapeOptionsSchema.exactOptional(),
        zeroDataRetention: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
          })
          .exactOptional(),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  data: z
                    .object({
                      url: z.url().meta({ description: 'The URL to crawl' }).exactOptional(),
                      includePaths: z
                        .array(z.string())
                        .meta({ description: 'URL patterns to include' })
                        .exactOptional(),
                      excludePaths: z
                        .array(z.string())
                        .meta({ description: 'URL patterns to exclude' })
                        .exactOptional(),
                      maxDepth: z
                        .int()
                        .meta({ description: 'Maximum crawl depth' })
                        .exactOptional(),
                      maxDiscoveryDepth: z
                        .int()
                        .meta({ description: 'Maximum discovery depth' })
                        .exactOptional(),
                      crawlEntireDomain: z
                        .boolean()
                        .meta({ description: 'Whether to crawl the entire domain' })
                        .exactOptional(),
                      allowExternalLinks: z
                        .boolean()
                        .meta({ description: 'Whether to allow external links' })
                        .exactOptional(),
                      allowSubdomains: z
                        .boolean()
                        .meta({ description: 'Whether to allow subdomains' })
                        .exactOptional(),
                      sitemap: z
                        .enum(['skip', 'include'])
                        .meta({ description: 'Sitemap handling strategy' })
                        .exactOptional(),
                      ignoreQueryParameters: z
                        .boolean()
                        .meta({ description: 'Whether to ignore query parameters' })
                        .exactOptional(),
                      ignoreRobotsTxt: z
                        .boolean()
                        .meta({ description: 'Whether robots.txt rules are ignored' })
                        .exactOptional(),
                      robotsUserAgent: z
                        .string()
                        .meta({
                          description: 'Custom User-Agent string used for robots.txt evaluation',
                        })
                        .exactOptional(),
                      deduplicateSimilarURLs: z
                        .boolean()
                        .meta({ description: 'Whether to deduplicate similar URLs' })
                        .exactOptional(),
                      delay: z
                        .number()
                        .meta({ description: 'Delay between requests in milliseconds' })
                        .exactOptional(),
                      limit: z
                        .int()
                        .meta({ description: 'Maximum number of pages to crawl' })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Invalid request parameters'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Unauthorized'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Failed to process natural language prompt'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        url: z.url().meta({ description: 'The URL to crawl' }),
        prompt: z
          .string()
          .max(10000)
          .meta({ description: 'Natural language prompt describing what you want to crawl' }),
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
                z
                  .looseObject({
                    success: z.boolean().meta({ examples: [true] }),
                    crawls: z
                      .array(
                        z
                          .looseObject({
                            id: z
                              .uuid()
                              .meta({ description: 'The unique identifier of the crawl' }),
                            teamId: z
                              .string()
                              .meta({ description: 'The ID of the team that owns the crawl' }),
                            url: z.url().meta({ description: 'The origin URL of the crawl' }),
                            options: z
                              .object({ scrapeOptions: ScrapeOptionsSchema.exactOptional() })
                              .meta({ description: 'The crawler options used for this crawl' }),
                          })
                          .refine((val) => ['status'].every((key) => key in val)),
                      )
                      .exactOptional(),
                  })
                  .refine((val) => ['data'].every((key) => key in val)),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
