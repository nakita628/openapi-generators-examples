import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ScrapeOptionsSchema, AlexandriaCallSchema } from '../components'

export const scrapeHandler = new Hono()
  .post(
    '/scrape',
    sValidator(
      'json',
      type(
        type(
          type(type({ url: type('string.url').describe('The URL to scrape') })).and(
            ScrapeOptionsSchema,
          ),
        ).and(
          type({
            'zeroDataRetention?': type('boolean').describe(
              'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
            ),
          }),
        ),
      ).and(
        type({
          'alexandria?': type(AlexandriaCallSchema)
            .or(type(type(AlexandriaCallSchema).array()).and(type('1 <= unknown[] <= 10')))
            .describe(
              'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
            ),
          'domainTools?': type('boolean').describe(
            "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
          ),
          'toolDetail?': type("'compact' | 'summary' | 'full'").describe(
            'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrape/:jobId/interact',
    sValidator('param', type({ jobId: 'string.uuid' })),
    sValidator(
      'json',
      type({
        code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          )
          .describe('Code to execute in the scrape-bound browser sandbox'),
        'language?': type("'python' | 'node' | 'bash'").describe(
          'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
        ),
        'timeout?': type('number.integer >= 1 & number.integer <= 300').describe(
          'Execution timeout in seconds',
        ),
        'origin?': type('string').describe('Optional origin label used for execution telemetry'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/scrape/:jobId/interact', sValidator('param', type({ jobId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/scrape/:jobId', sValidator('param', type({ jobId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
