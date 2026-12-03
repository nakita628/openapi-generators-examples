import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const gsiHandler = new Hono()
  .get(
    '/gsi/bestHour',
    sValidator(
      'query',
      v.partial(
        v.object({
          zip: v.string(),
          key: v.string(),
          timeframe: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          hours: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/dispatch',
    sValidator('query', v.partial(v.object({ zip: v.string(), key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gsi/marketdata', sValidator('query', v.partial(v.object({ zip: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/gsi/prediction',
    sValidator('query', v.partial(v.object({ zip: v.string(), key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
