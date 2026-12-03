import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderStatus: Schema.optionalKey(Schema.Literals(['Active', 'Cancelled', 'Completed'])),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
