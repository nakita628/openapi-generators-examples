import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdatePaymentInfoSchema } from '../components'

export const paymentHandler = new Hono()
  .get('/payment', (c) => { throw new Error('Not implemented') })
  .post(
    '/payment',
    sValidator('json', Schema.toStandardSchemaV1(UpdatePaymentInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payment/reset-corporate-payment-code', (c) => { throw new Error('Not implemented') })
  .post('/payment/toggle-corporate-auto-charge', (c) => { throw new Error('Not implemented') })
  .get(
    '/payment/:cardId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment/:cardId/delete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment/:cardId/reset-payment-code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
