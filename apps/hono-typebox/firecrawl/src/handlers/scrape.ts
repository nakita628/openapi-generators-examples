import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ScrapeOptionsSchema, AlexandriaCallSchema } from '../components'

export const scrapeHandler = new Hono()
  .post(
    '/scrape',
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({ url: Type.String({ format: 'uri', description: 'The URL to scrape' }) }),
        ScrapeOptionsSchema,
        Type.Object({
          zeroDataRetention: Type.Optional(
            Type.Boolean({
              description:
                'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
              default: false,
            }),
          ),
        }),
        Type.Object({
          alexandria: Type.Optional(
            Type.Union(
              [
                AlexandriaCallSchema,
                Type.Array(AlexandriaCallSchema, { minItems: 1, maxItems: 10 }),
              ],
              {
                description:
                  'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
              },
            ),
          ),
          domainTools: Type.Optional(
            Type.Boolean({
              description:
                "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
              default: false,
            }),
          ),
          toolDetail: Type.Optional(
            Type.Union([Type.Literal('compact'), Type.Literal('summary'), Type.Literal('full')], {
              description:
                'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrape/:jobId/interact',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        code: Type.String({
          minLength: 1,
          maxLength: 100000,
          description: 'Code to execute in the scrape-bound browser sandbox',
        }),
        language: Type.Optional(
          Type.Union([Type.Literal('python'), Type.Literal('node'), Type.Literal('bash')], {
            description:
              'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
            default: 'node',
          }),
        ),
        timeout: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 300,
            description: 'Execution timeout in seconds',
            default: 30,
          }),
        ),
        origin: Type.Optional(
          Type.String({ description: 'Optional origin label used for execution telemetry' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrape/:jobId/interact',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrape/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
