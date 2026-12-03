import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CancelPaymentRequestSchema,
  ConfirmPaymentRequestSchema,
  IdealPaymentDetailsRequestSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .post(
    '/payments/cancel',
    sValidator('json', Schema.toStandardSchemaV1(CancelPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/confirm',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'www-authenticate': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConfirmPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/details',
    sValidator('json', Schema.toStandardSchemaV1(IdealPaymentDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
