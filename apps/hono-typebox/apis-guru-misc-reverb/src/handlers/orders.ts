import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const ordersHandler = new Hono()
  .get(
    '/orders/:order_id/feedback/buyer',
    tbValidator('param', Type.Object({ order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/buyer',
    tbValidator('param', Type.Object({ order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:order_id/feedback/seller',
    tbValidator('param', Type.Object({ order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/seller',
    tbValidator('param', Type.Object({ order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
