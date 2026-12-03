import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
      'query',
      type({
        'orderStatus?': "'Active' | 'Cancelled' | 'Completed'",
        'offset?': 'string',
        'limit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/orders/:orderId', sValidator('param', type({ orderId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
