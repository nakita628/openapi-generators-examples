import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateDropsEntitlementsBodySchema } from '../components'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements/drops',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        user_id: z.string().exactOptional(),
        game_id: z.string().exactOptional(),
        fulfillment_status: z.enum(['CLAIMED', 'FULFILLED']).exactOptional(),
        after: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/entitlements/drops', sValidator('json', UpdateDropsEntitlementsBodySchema), (c) => { throw new Error('Not implemented') })
