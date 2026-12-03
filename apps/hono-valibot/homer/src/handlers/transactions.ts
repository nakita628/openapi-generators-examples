import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SearchObjectSchema, TransactionSessionRequestSchema } from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          to: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[transaction_id]': v.string(),
          'filter[src_ip]': v.string(),
          'filter[dst_ip]': v.string(),
          'filter[protocol]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'filter[method]': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/search', sValidator('json', SearchObjectSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/messages', sValidator('json', TransactionSessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/qos', sValidator('json', TransactionSessionRequestSchema), (c) => { throw new Error('Not implemented') })
