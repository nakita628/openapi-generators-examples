import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const ordersHandler = new Hono()
  .get(
    '/orders/:order_id/feedback/buyer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/buyer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:order_id/feedback/seller',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/seller',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
