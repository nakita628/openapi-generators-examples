import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CancelPaymentRequestSchema,
  ConfirmPaymentRequestSchema,
  IdealPaymentDetailsRequestSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .post('/payments/cancel', sValidator('json', CancelPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/payments/confirm',
    sValidator('header', type({ 'www-authenticate?': 'string' })),
    sValidator('json', ConfirmPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payments/details', sValidator('json', IdealPaymentDetailsRequestSchema), (c) => { throw new Error('Not implemented') })
