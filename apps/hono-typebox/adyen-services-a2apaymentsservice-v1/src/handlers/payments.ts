import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CancelPaymentRequestSchema,
  ConfirmPaymentRequestSchema,
  IdealPaymentDetailsRequestSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .post('/payments/cancel', tbValidator('json', CancelPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/payments/confirm',
    tbValidator('header', Type.Object({ 'www-authenticate': Type.Optional(Type.String()) })),
    tbValidator('json', ConfirmPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payments/details', tbValidator('json', IdealPaymentDetailsRequestSchema), (c) => { throw new Error('Not implemented') })
