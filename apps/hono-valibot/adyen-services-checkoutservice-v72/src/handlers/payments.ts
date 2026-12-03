import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/details',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', PaymentDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/amountUpdates',
    sValidator('param', v.object({ paymentPspReference: v.string() })),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', PaymentAmountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/cancels',
    sValidator('param', v.object({ paymentPspReference: v.string() })),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', PaymentCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/captures',
    sValidator('param', v.object({ paymentPspReference: v.string() })),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', PaymentCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/refunds',
    sValidator('param', v.object({ paymentPspReference: v.string() })),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', PaymentRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/reversals',
    sValidator('param', v.object({ paymentPspReference: v.string() })),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', PaymentReversalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
