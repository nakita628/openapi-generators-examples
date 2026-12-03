import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ordersHandler = new Hono()
  .get(
    '/orders/:order_id/feedback/buyer',
    sValidator('param', v.object({ order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/buyer',
    sValidator('param', v.object({ order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:order_id/feedback/seller',
    sValidator('param', v.object({ order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/seller',
    sValidator('param', v.object({ order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
