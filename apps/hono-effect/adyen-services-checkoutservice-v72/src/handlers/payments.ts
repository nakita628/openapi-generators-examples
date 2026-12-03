import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/details',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/amountUpdates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentAmountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/cancels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/captures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/refunds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:paymentPspReference/reversals',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentPspReference: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentReversalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
