import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ordersHandler = new Hono()
  .get(
    '/orders/:order_id/feedback/buyer',
    sValidator('param', z.object({ order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/buyer',
    sValidator('param', z.object({ order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:order_id/feedback/seller',
    sValidator('param', z.object({ order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/seller',
    sValidator('param', z.object({ order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
