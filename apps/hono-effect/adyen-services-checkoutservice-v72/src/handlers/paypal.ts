import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PaypalUpdateOrderRequestSchema } from '../components'

export const paypalHandler = new Hono().post(
  '/paypal/updateOrder',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(PaypalUpdateOrderRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
