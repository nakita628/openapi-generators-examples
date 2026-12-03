import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    tbValidator(
      'query',
      Type.Object({
        orderStatus: Type.Optional(
          Type.Union([
            Type.Literal('Active'),
            Type.Literal('Cancelled'),
            Type.Literal('Completed'),
          ]),
        ),
        offset: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:orderId',
    tbValidator('param', Type.Object({ orderId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
