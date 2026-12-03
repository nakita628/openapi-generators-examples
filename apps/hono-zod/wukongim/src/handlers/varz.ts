import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const varzHandler = new Hono()
  .get(
    '/varz',
    sValidator(
      'query',
      z.object({
        show: z.literal('conn').exactOptional(),
        conn_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        node_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/varz/setting', (c) => { throw new Error('Not implemented') })
