import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamHandler = new Hono()
  .get('/team/credit-usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/credit-usage/historical',
    sValidator(
      'query',
      type({
        'byApiKey?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/token-usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/token-usage/historical',
    sValidator(
      'query',
      type({
        'byApiKey?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/queue-status', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/activity',
    sValidator(
      'query',
      type({
        'endpoint?':
          "'scrape' | 'crawl' | 'batch_scrape' | 'search' | 'extract' | 'llmstxt' | 'deep_research' | 'map' | 'agent' | 'browser' | 'interact'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/threat-protection', (c) => { throw new Error('Not implemented') })
  .put(
    '/team/threat-protection',
    sValidator(
      'json',
      type({
        mode: type("'off' | 'normal'").describe(
          'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
        ),
        'riskScoreThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
          'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
        ),
        'blacklist?': type('string[]').describe(
          'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
        ),
        'whitelist?': type('string[]').describe(
          'Exact domains or globs always allowed. Wins over every other rule.',
        ),
        'blockedTlds?': type('string[]').describe(
          'Top-level domains to block outright, lowercase without a leading dot.',
        ),
        'failurePolicy?': type("'open' | 'closed'").describe(
          'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
        ),
        'allowRequestOverrides?': type('boolean').describe(
          'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
