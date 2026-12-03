import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UpdatePaymentInfoSchema } from '../components'

export const paymentHandler = new Hono()
  .get('/payment', (c) => { throw new Error('Not implemented') })
  .post('/payment', tbValidator('json', UpdatePaymentInfoSchema), (c) => { throw new Error('Not implemented') })
  .post('/payment/reset-corporate-payment-code', (c) => { throw new Error('Not implemented') })
  .post('/payment/toggle-corporate-auto-charge', (c) => { throw new Error('Not implemented') })
  .get(
    '/payment/:cardId',
    tbValidator(
      'param',
      Type.Object({
        cardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment/:cardId/delete',
    tbValidator(
      'param',
      Type.Object({
        cardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment/:cardId/reset-payment-code',
    tbValidator(
      'param',
      Type.Object({
        cardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
