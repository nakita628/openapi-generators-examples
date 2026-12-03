import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ordersHandler = new Hono()
  .get(
    '/orders/:order_id/feedback/buyer',
    sValidator('param', type({ order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/buyer',
    sValidator('param', type({ order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:order_id/feedback/seller',
    sValidator('param', type({ order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/seller',
    sValidator('param', type({ order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
