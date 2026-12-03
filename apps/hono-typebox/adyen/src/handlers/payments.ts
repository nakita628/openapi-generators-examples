import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  PaymentAmountUpdateRequestSchema,
  PaymentCancelRequestSchema,
  PaymentCaptureRequestSchema,
  PaymentDetailsRequestSchema,
  PaymentRefundRequestSchema,
  PaymentRequestSchema,
  PaymentReversalRequestSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .post(
    '/payments',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/details',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/amountUpdates',
    tbValidator('param', Type.Object({ paymentPspReference: Type.String() })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentAmountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/cancels',
    tbValidator('param', Type.Object({ paymentPspReference: Type.String() })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/captures',
    tbValidator('param', Type.Object({ paymentPspReference: Type.String() })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/refunds',
    tbValidator('param', Type.Object({ paymentPspReference: Type.String() })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/reversals',
    tbValidator('param', Type.Object({ paymentPspReference: Type.String() })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentReversalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
