import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamHandler = new Hono()
  .get('/team/credit-usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/credit-usage/historical',
    sValidator(
      'query',
      v.object({
        byApiKey: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      v.object({
        byApiKey: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      v.object({
        endpoint: v.optional(
          v.picklist([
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
          ]),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/threat-protection', (c) => { throw new Error('Not implemented') })
  .put(
    '/team/threat-protection',
    sValidator(
      'json',
      v.object({
        mode: v.pipe(
          v.picklist(['off', 'normal']),
          v.description(
            'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
          ),
          v.metadata({ examples: ['normal'] }),
        ),
        riskScoreThreshold: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            ),
            v.metadata({ examples: [75] }),
          ),
        ),
        blacklist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            ),
            v.metadata({ examples: [['*.risky.example']] }),
          ),
        ),
        whitelist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Exact domains or globs always allowed. Wins over every other rule.'),
            v.metadata({ examples: [['*.trusted.example']] }),
          ),
        ),
        blockedTlds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Top-level domains to block outright, lowercase without a leading dot.'),
            v.metadata({ examples: [['zip']] }),
          ),
        ),
        failurePolicy: v.optional(
          v.pipe(
            v.picklist(['open', 'closed']),
            v.description(
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            ),
            v.metadata({ examples: ['closed'] }),
          ),
        ),
        allowRequestOverrides: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
