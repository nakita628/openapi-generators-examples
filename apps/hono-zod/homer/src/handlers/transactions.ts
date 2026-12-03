import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SearchObjectSchema, TransactionSessionRequestSchema } from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      z.object({
        from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[transaction_id]': z.string().exactOptional(),
        'filter[src_ip]': z.string().exactOptional(),
        'filter[dst_ip]': z.string().exactOptional(),
        'filter[protocol]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[method]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/search', sValidator('json', SearchObjectSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/messages', sValidator('json', TransactionSessionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/qos', sValidator('json', TransactionSessionRequestSchema), (c) => { throw new Error('Not implemented') })
