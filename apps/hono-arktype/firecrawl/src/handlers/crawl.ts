import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ScrapeOptionsSchema } from '../components'

export const crawlHandler = new Hono()
  .get('/crawl/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/crawl/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/crawl/:id/errors', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/crawl',
    sValidator(
      'json',
      type({
        url: type('string.url').describe('The base URL to start crawling from'),
        'prompt?': type('string').describe(
          'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
        ),
        'excludePaths?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 1000'))
          .describe(
            'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          ),
        'includePaths?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 1000'))
          .describe(
            'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          ),
        'maxDiscoveryDepth?': type('number.integer').describe(
          "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
        ),
        'sitemap?': type("'skip' | 'include' | 'only'").describe(
          "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
        ),
        'ignoreQueryParameters?': type('boolean').describe(
          'Do not re-scrape the same path with different (or none) query parameters',
        ),
        'regexOnFullURL?': type('boolean').describe(
          'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
        ),
        'limit?': type('number.integer').describe(
          'Maximum number of pages to crawl. Default limit is 10000.',
        ),
        'crawlEntireDomain?': type('boolean').describe(
          "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
        ),
        'allowExternalLinks?': type('boolean').describe(
          "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
        ),
        'allowSubdomains?': type('boolean').describe(
          'Allows the crawler to follow links to subdomains of the main domain.',
        ),
        'ignoreRobotsTxt?': type('boolean').describe(
          "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
        ),
        'robotsUserAgent?': type('string').describe(
          'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
        ),
        'delay?': type('number').describe(
          'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
        ),
        'maxConcurrency?': type('number.integer').describe(
          "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
        ),
        'webhook?': type({
          url: type('string').describe(
            'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
          ),
          'headers?': type({ '[string]': 'string' }).describe(
            'Headers to send to the webhook URL.',
          ),
          'metadata?': type('unknown').describe(
            'Custom metadata that will be included in all webhook payloads for this crawl',
          ),
          'events?': type("'completed' | 'page' | 'failed' | 'started'")
            .array()
            .describe('Type of events that should be sent to the webhook URL. (default: all)'),
        }).describe('A webhook specification object.'),
        'scrapeOptions?': ScrapeOptionsSchema,
        'zeroDataRetention?': type('boolean').describe(
          'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crawl/params-preview',
    sValidator(
      'json',
      type({
        url: type('string.url').describe('The URL to crawl'),
        prompt: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('Natural language prompt describing what you want to crawl'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crawl/active', (c) => { throw new Error('Not implemented') })
