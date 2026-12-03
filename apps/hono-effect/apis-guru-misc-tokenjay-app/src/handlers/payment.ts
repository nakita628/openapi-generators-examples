import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreatePaymentRequestSchema } from '../components'

export const paymentHandler = new Hono()
  .post(
    '/payment/addrequest',
    sValidator('json', Schema.toStandardSchemaV1(CreatePaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment/state/:requestId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
