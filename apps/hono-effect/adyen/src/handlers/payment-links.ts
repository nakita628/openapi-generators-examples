import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PaymentLinkRequestSchema, UpdatePaymentLinkRequestSchema } from '../components'

export const paymentLinksHandler = new Hono()
  .post(
    '/paymentLinks',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentLinks/:linkId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentLinks/:linkId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePaymentLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
