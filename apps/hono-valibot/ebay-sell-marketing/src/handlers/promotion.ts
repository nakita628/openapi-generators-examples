import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const promotionHandler = new Hono()
  .get(
    '/promotion',
    sValidator(
      'query',
      v.object({
        limit: v.optional(v.string()),
        marketplace_id: v.string(),
        offset: v.optional(v.string()),
        promotion_status: v.optional(v.string()),
        promotion_type: v.optional(v.string()),
        q: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/promotion/:promotion_id/get_listing_set',
    sValidator('param', v.object({ promotion_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.string(),
          offset: v.string(),
          q: v.string(),
          sort: v.string(),
          status: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/pause',
    sValidator('param', v.object({ promotion_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/resume',
    sValidator('param', v.object({ promotion_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
