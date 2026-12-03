import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ orderID: Schema.String, name: Schema.String })),
  ),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
