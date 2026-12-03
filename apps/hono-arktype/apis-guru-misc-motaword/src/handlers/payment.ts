import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdatePaymentInfoSchema } from '../components'

export const paymentHandler = new Hono()
  .get('/payment', (c) => { throw new Error('Not implemented') })
  .post('/payment', sValidator('json', UpdatePaymentInfoSchema), (c) => { throw new Error('Not implemented') })
  .post('/payment/reset-corporate-payment-code', (c) => { throw new Error('Not implemented') })
  .post('/payment/toggle-corporate-auto-charge', (c) => { throw new Error('Not implemented') })
  .get(
    '/payment/:cardId',
    sValidator(
      'param',
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment/:cardId/delete',
    sValidator(
      'param',
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment/:cardId/reset-payment-code',
    sValidator(
      'param',
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
