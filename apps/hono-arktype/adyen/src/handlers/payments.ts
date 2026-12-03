import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/details',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/amountUpdates',
    sValidator('param', type({ paymentPspReference: 'string' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentAmountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/cancels',
    sValidator('param', type({ paymentPspReference: 'string' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/captures',
    sValidator('param', type({ paymentPspReference: 'string' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/refunds',
    sValidator('param', type({ paymentPspReference: 'string' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/reversals',
    sValidator('param', type({ paymentPspReference: 'string' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentReversalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
