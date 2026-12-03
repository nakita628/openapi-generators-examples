import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const promotionHandler = new Hono()
  .get(
    '/promotion',
    sValidator(
      'query',
      z.object({
        limit: z.string().exactOptional(),
        marketplace_id: z.string(),
        offset: z.string().exactOptional(),
        promotion_status: z.string().exactOptional(),
        promotion_type: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/promotion/:promotion_id/get_listing_set',
    sValidator('param', z.object({ promotion_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/pause',
    sValidator('param', z.object({ promotion_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/resume',
    sValidator('param', z.object({ promotion_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
