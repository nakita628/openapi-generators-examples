import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const addressesHandler = new Hono()
  .get('/addresses/:address', sValidator('param', v.object({ address: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/addresses/:address/extended',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/total',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/utxos',
    sValidator('param', v.object({ address: v.string() })),
    sValidator(
      'query',
      v.object({
        count: v.pipe(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/utxos/:asset',
    sValidator('param', v.object({ address: v.string(), asset: v.string() })),
    sValidator(
      'query',
      v.object({
        count: v.pipe(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/txs',
    sValidator('param', v.object({ address: v.string() })),
    sValidator(
      'query',
      v.object({
        count: v.pipe(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/transactions',
    sValidator('param', v.object({ address: v.string() })),
    sValidator(
      'query',
      v.object({
        count: v.pipe(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
