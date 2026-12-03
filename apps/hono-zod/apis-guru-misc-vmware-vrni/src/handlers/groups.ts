import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApplicationRequestSchema, TierRequestSchema } from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups/applications',
    sValidator(
      'query',
      z.object({
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/groups/applications', sValidator('json', ApplicationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/groups/applications/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/groups/applications/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/applications/:id/tiers',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/applications/:id/tiers',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', TierRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/applications/:id/tiers/:tier-id',
    sValidator('param', z.object({ id: z.string(), 'tier-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/applications/:id/tiers/:tier-id',
    sValidator('param', z.object({ id: z.string(), 'tier-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/tiers/:tier-id',
    sValidator('param', z.object({ 'tier-id': z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
