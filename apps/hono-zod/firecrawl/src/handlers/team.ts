import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamHandler = new Hono()
  .get('/team/credit-usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/credit-usage/historical',
    sValidator('query', z.object({ byApiKey: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/token-usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/token-usage/historical',
    sValidator('query', z.object({ byApiKey: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/queue-status', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/activity',
    sValidator(
      'query',
      z.object({
        endpoint: z
          .enum([
            'scrape',
            'crawl',
            'batch_scrape',
            'search',
            'extract',
            'llmstxt',
            'deep_research',
            'map',
            'agent',
            'browser',
            'interact',
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/threat-protection', (c) => { throw new Error('Not implemented') })
  .put(
    '/team/threat-protection',
    sValidator(
      'json',
      z.object({
        mode: z
          .enum(['off', 'normal'])
          .meta({
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            examples: ['normal'],
          }),
        riskScoreThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            examples: [75],
          })
          .exactOptional(),
        blacklist: z
          .array(z.string())
          .meta({
            description:
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            examples: [['*.risky.example']],
          })
          .exactOptional(),
        whitelist: z
          .array(z.string())
          .meta({
            description: 'Exact domains or globs always allowed. Wins over every other rule.',
            examples: [['*.trusted.example']],
          })
          .exactOptional(),
        blockedTlds: z
          .array(z.string())
          .meta({
            description: 'Top-level domains to block outright, lowercase without a leading dot.',
            examples: [['zip']],
          })
          .exactOptional(),
        failurePolicy: z
          .enum(['open', 'closed'])
          .meta({
            description:
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            examples: ['closed'],
          })
          .exactOptional(),
        allowRequestOverrides: z
          .boolean()
          .meta({
            description:
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
