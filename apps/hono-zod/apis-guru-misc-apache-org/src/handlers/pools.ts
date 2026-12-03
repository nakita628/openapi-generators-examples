import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PoolSchema } from '../components'

export const poolsHandler = new Hono()
  .get(
    '/pools',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/pools', sValidator('json', PoolSchema), (c) => { throw new Error('Not implemented') })
  .get('/pools/:pool_name', sValidator('param', z.object({ pool_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/pools/:pool_name', sValidator('param', z.object({ pool_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/pools/:pool_name',
    sValidator('param', z.object({ pool_name: z.string() })),
    sValidator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
