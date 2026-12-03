import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
      'query',
      z.object({
        orderStatus: z.enum(['Active', 'Cancelled', 'Completed']).exactOptional(),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/orders/:orderId', sValidator('param', z.object({ orderId: z.uuid() })), (c) => { throw new Error('Not implemented') })
