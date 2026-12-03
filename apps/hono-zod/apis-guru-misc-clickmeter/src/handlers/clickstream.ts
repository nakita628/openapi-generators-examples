import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clickstreamHandler = new Hono().get(
  '/clickstream',
  sValidator(
    'query',
    z.object({
      group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      datapoint: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      conversion: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
      filter: z.enum(['', 'spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
