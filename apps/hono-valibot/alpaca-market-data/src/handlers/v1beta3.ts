import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CryptoHistoricalLocSchema, CryptoLatestLocSchema, SortSchema } from '../components'

export const v1beta3Handler = new Hono()
  .get(
    '/v1beta3/crypto/:loc/bars',
    sValidator('param', v.object({ loc: CryptoHistoricalLocSchema })),
    sValidator(
      'query',
      v.object({
        symbols: v.string(),
        timeframe: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        page_token: v.optional(v.string()),
        sort: v.optional(v.intersect([SortSchema, v.string()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/bars',
    sValidator('param', v.object({ loc: CryptoLatestLocSchema })),
    sValidator('query', v.object({ symbols: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/orderbooks',
    sValidator('param', v.object({ loc: CryptoLatestLocSchema })),
    sValidator('query', v.object({ symbols: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/quotes',
    sValidator('param', v.object({ loc: CryptoLatestLocSchema })),
    sValidator('query', v.object({ symbols: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/trades',
    sValidator('param', v.object({ loc: CryptoLatestLocSchema })),
    sValidator('query', v.object({ symbols: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/quotes',
    sValidator('param', v.object({ loc: CryptoHistoricalLocSchema })),
    sValidator(
      'query',
      v.object({
        symbols: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        page_token: v.optional(v.string()),
        sort: v.optional(v.intersect([SortSchema, v.string()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/snapshots',
    sValidator('param', v.object({ loc: CryptoLatestLocSchema })),
    sValidator('query', v.object({ symbols: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/trades',
    sValidator('param', v.object({ loc: CryptoHistoricalLocSchema })),
    sValidator(
      'query',
      v.object({
        symbols: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        page_token: v.optional(v.string()),
        sort: v.optional(v.intersect([SortSchema, v.string()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
