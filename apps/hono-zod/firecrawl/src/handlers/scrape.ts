import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ScrapeOptionsSchema, AlexandriaCallSchema } from '../components'

export const scrapeHandler = new Hono()
  .post(
    '/scrape',
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({ url: z.url().meta({ description: 'The URL to scrape' }) }),
            ScrapeOptionsSchema,
          ),
          z.object({
            zeroDataRetention: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
              })
              .exactOptional(),
          }),
        ),
        z.object({
          alexandria: z
            .xor([AlexandriaCallSchema, z.array(AlexandriaCallSchema).min(1).max(10)])
            .meta({
              description:
                'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
            })
            .exactOptional(),
          domainTools: z
            .boolean()
            .default(false)
            .meta({
              description:
                "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
            })
            .exactOptional(),
          toolDetail: z
            .enum(['compact', 'summary', 'full'])
            .meta({
              description:
                'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrape/:jobId/interact',
    sValidator('param', z.object({ jobId: z.uuid() })),
    sValidator(
      'json',
      z.object({
        code: z
          .string()
          .min(1)
          .max(100000)
          .meta({ description: 'Code to execute in the scrape-bound browser sandbox' }),
        language: z
          .enum(['python', 'node', 'bash'])
          .default('node')
          .meta({
            description:
              'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
          })
          .exactOptional(),
        timeout: z
          .int()
          .min(1)
          .max(300)
          .default(30)
          .meta({ description: 'Execution timeout in seconds' })
          .exactOptional(),
        origin: z
          .string()
          .meta({ description: 'Optional origin label used for execution telemetry' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/scrape/:jobId/interact', sValidator('param', z.object({ jobId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/scrape/:jobId', sValidator('param', z.object({ jobId: z.uuid() })), (c) => { throw new Error('Not implemented') })
