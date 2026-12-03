import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const promotionHandler = new Hono()
  .get(
    '/promotion',
    sValidator(
      'query',
      type({
        'limit?': 'string',
        marketplace_id: 'string',
        'offset?': 'string',
        'promotion_status?': 'string',
        'promotion_type?': 'string',
        'q?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/promotion/:promotion_id/get_listing_set',
    sValidator('param', type({ promotion_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': 'string',
        'offset?': 'string',
        'q?': 'string',
        'sort?': 'string',
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/pause',
    sValidator('param', type({ promotion_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/resume',
    sValidator('param', type({ promotion_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
