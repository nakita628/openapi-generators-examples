import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const healthHandler = new Hono()
  .get('/health', (c) => { throw new Error('Not implemented') })
  .get('/health/anti-virus', (c) => { throw new Error('Not implemented') })
  .get('/health/cache', (c) => { throw new Error('Not implemented') })
  .get(
    '/health/certificate',
    sValidator('query', v.partial(v.object({ domain: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/health/db', (c) => { throw new Error('Not implemented') })
  .get('/health/pubsub', (c) => { throw new Error('Not implemented') })
  .get(
    '/health/queue/builds',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/certificates',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/databases',
    sValidator(
      'query',
      v.object({
        name: v.optional(v.string(), 'database_db_main'),
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/deletes',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/failed/:name',
    sValidator(
      'param',
      v.object({
        name: v.picklist([
          'v1-database',
          'v1-deletes',
          'v1-audits',
          'v1-mails',
          'v1-functions',
          'v1-stats-resources',
          'v1-stats-usage',
          'v1-webhooks',
          'v1-certificates',
          'v1-builds',
          'v1-messaging',
          'v1-migrations',
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/functions',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/logs',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/mails',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/messaging',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/migrations',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/stats-resources',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/stats-usage',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/webhooks',
    sValidator(
      'query',
      v.object({
        threshold: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/health/storage', (c) => { throw new Error('Not implemented') })
  .get('/health/storage/local', (c) => { throw new Error('Not implemented') })
  .get('/health/time', (c) => { throw new Error('Not implemented') })
