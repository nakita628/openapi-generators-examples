import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const paymentsHandler = new Hono()
  .get(
    '/payments/assets/pay_button/:token/button.png',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/coupons/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/payments/providers', (c) => { throw new Error('Not implemented') })
  .get('/payments/tokens/stripe', (c) => { throw new Error('Not implemented') })
  .post(
    '/payments/:bid/end/stripe',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
