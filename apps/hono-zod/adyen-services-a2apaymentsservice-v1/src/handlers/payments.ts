import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CancelPaymentRequestSchema,
  ConfirmPaymentRequestSchema,
  IdealPaymentDetailsRequestSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .post('/payments/cancel', sValidator('json', CancelPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/payments/confirm',
    sValidator('header', z.object({ 'www-authenticate': z.string().exactOptional() })),
    sValidator('json', ConfirmPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payments/details', sValidator('json', IdealPaymentDetailsRequestSchema), (c) => { throw new Error('Not implemented') })
