import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        cardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment/:cardId/delete',
    sValidator(
      'param',
      v.object({
        cardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment/:cardId/reset-payment-code',
    sValidator(
      'param',
      v.object({
        cardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
