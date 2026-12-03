import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  PaymentProfileCreateRequestSchema,
  PaymentProfileGetRequestSchema,
  PaymentProfileRemoveRequestSchema,
} from '../components'

export const paymentProfileHandler = new Hono()
  .post(
    '/payment_profile/create',
    sValidator('json', Schema.toStandardSchemaV1(PaymentProfileCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_profile/get',
    sValidator('json', Schema.toStandardSchemaV1(PaymentProfileGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_profile/remove',
    sValidator('json', Schema.toStandardSchemaV1(PaymentProfileRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
