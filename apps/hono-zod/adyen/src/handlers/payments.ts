import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/details',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/amountUpdates',
    sValidator('param', z.object({ paymentPspReference: z.string() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentAmountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/cancels',
    sValidator('param', z.object({ paymentPspReference: z.string() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/captures',
    sValidator('param', z.object({ paymentPspReference: z.string() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/refunds',
    sValidator('param', z.object({ paymentPspReference: z.string() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/reversals',
    sValidator('param', z.object({ paymentPspReference: z.string() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentReversalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
