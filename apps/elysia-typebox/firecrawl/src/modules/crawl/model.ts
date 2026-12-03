import { t, type UnwrapSchema } from 'elysia'
import { ScrapeOptionsSchema } from '../../components/schemas'

export const CrawlModel = {
  getCrawlStatusParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getCrawlStatusResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  getCrawlStatusResponse429: t.Object({
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  getCrawlStatusResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  cancelCrawlParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  cancelCrawlResponse200: t.Object({
    status: t.Optional(t.Literal('cancelled', { example: 'cancelled' })),
  }),
  cancelCrawlResponse404: t.Object({
    error: t.Optional(t.String({ example: 'Crawl job not found.' })),
  }),
  cancelCrawlResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  getCrawlErrorsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getCrawlErrorsResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  getCrawlErrorsResponse429: t.Object({
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  getCrawlErrorsResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  crawlUrlsBody: t.Object({
    url: t.String({ format: 'uri', description: 'The base URL to start crawling from' }),
    prompt: t.Optional(
      t.String({
        description:
          'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
      }),
    ),
    excludePaths: t.Optional(
      t.Array(t.String({ maxLength: 2000 }), {
        maxItems: 1000,
        description:
          'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
      }),
    ),
    includePaths: t.Optional(
      t.Array(t.String({ maxLength: 2000 }), {
        maxItems: 1000,
        description:
          'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
      }),
    ),
    maxDiscoveryDepth: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
      }),
    ),
    sitemap: t.Optional(
      t.UnionEnum(['skip', 'include', 'only'], {
        description:
          "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
        default: 'include',
      }),
    ),
    ignoreQueryParameters: t.Optional(
      t.Boolean({
        description: 'Do not re-scrape the same path with different (or none) query parameters',
        default: false,
      }),
    ),
    regexOnFullURL: t.Optional(
      t.Boolean({
        description:
          'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
        default: false,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of pages to crawl. Default limit is 10000.',
        default: 10000,
      }),
    ),
    crawlEntireDomain: t.Optional(
      t.Boolean({
        description:
          "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
        default: false,
      }),
    ),
    allowExternalLinks: t.Optional(
      t.Boolean({
        description:
          "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
        default: false,
      }),
    ),
    allowSubdomains: t.Optional(
      t.Boolean({
        description: 'Allows the crawler to follow links to subdomains of the main domain.',
        default: false,
      }),
    ),
    ignoreRobotsTxt: t.Optional(
      t.Boolean({
        description:
          "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
        default: false,
      }),
    ),
    robotsUserAgent: t.Optional(
      t.String({
        description:
          'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
      }),
    ),
    delay: t.Optional(
      t.Number({
        description:
          'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
      }),
    ),
    maxConcurrency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
      }),
    ),
    webhook: t.Optional(
      t.Object(
        {
          url: t.String({
            description:
              'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
          }),
          headers: t.Optional(
            t.Record(t.String(), t.String(), {
              description: 'Headers to send to the webhook URL.',
            }),
          ),
          metadata: t.Optional(
            t.Object(
              {},
              {
                description:
                  'Custom metadata that will be included in all webhook payloads for this crawl',
              },
            ),
          ),
          events: t.Optional(
            t.Array(
              t.UnionEnum(['completed', 'page', 'failed', 'started'], { default: undefined }),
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
    scrapeOptions: t.Optional(ScrapeOptionsSchema),
    zeroDataRetention: t.Optional(
      t.Boolean({
        description:
          'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
        default: false,
      }),
    ),
  }),
  crawlUrlsResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  crawlUrlsResponse429: t.Object({
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  crawlUrlsResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  crawlParamsPreviewBody: t.Object({
    url: t.String({ format: 'uri', description: 'The URL to crawl' }),
    prompt: t.String({
      maxLength: 10000,
      description: 'Natural language prompt describing what you want to crawl',
    }),
  }),
  crawlParamsPreviewResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    data: t.Optional(
      t.Object({
        url: t.Optional(t.String({ format: 'uri', description: 'The URL to crawl' })),
        includePaths: t.Optional(t.Array(t.String(), { description: 'URL patterns to include' })),
        excludePaths: t.Optional(t.Array(t.String(), { description: 'URL patterns to exclude' })),
        maxDepth: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Maximum crawl depth' }),
        ),
        maxDiscoveryDepth: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Maximum discovery depth' }),
        ),
        crawlEntireDomain: t.Optional(
          t.Boolean({ description: 'Whether to crawl the entire domain' }),
        ),
        allowExternalLinks: t.Optional(
          t.Boolean({ description: 'Whether to allow external links' }),
        ),
        allowSubdomains: t.Optional(t.Boolean({ description: 'Whether to allow subdomains' })),
        sitemap: t.Optional(
          t.UnionEnum(['skip', 'include'], {
            description: 'Sitemap handling strategy',
            default: undefined,
          }),
        ),
        ignoreQueryParameters: t.Optional(
          t.Boolean({ description: 'Whether to ignore query parameters' }),
        ),
        ignoreRobotsTxt: t.Optional(
          t.Boolean({ description: 'Whether robots.txt rules are ignored' }),
        ),
        robotsUserAgent: t.Optional(
          t.String({ description: 'Custom User-Agent string used for robots.txt evaluation' }),
        ),
        deduplicateSimilarURLs: t.Optional(
          t.Boolean({ description: 'Whether to deduplicate similar URLs' }),
        ),
        delay: t.Optional(t.Number({ description: 'Delay between requests in milliseconds' })),
        limit: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Maximum number of pages to crawl' }),
        ),
      }),
    ),
  }),
  crawlParamsPreviewResponse400: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Invalid request parameters' })),
  }),
  crawlParamsPreviewResponse401: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Unauthorized' })),
  }),
  crawlParamsPreviewResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Failed to process natural language prompt' })),
  }),
  getActiveCrawlsResponse200: t.Object({
    success: t.Boolean({ example: true }),
    crawls: t.Optional(
      t.Array(
        t.Object({
          id: t.String({ format: 'uuid', description: 'The unique identifier of the crawl' }),
          teamId: t.String({ description: 'The ID of the team that owns the crawl' }),
          url: t.String({ format: 'uri', description: 'The origin URL of the crawl' }),
          options: t.Object(
            { scrapeOptions: t.Optional(ScrapeOptionsSchema) },
            { description: 'The crawler options used for this crawl' },
          ),
        }),
      ),
    ),
  }),
  getActiveCrawlsResponse402: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  getActiveCrawlsResponse429: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  getActiveCrawlsResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
} as const

export type CrawlModel = { [k in keyof typeof CrawlModel]: UnwrapSchema<(typeof CrawlModel)[k]> }
