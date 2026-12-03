import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  PaymentProfileCreateRequestSchema,
  PaymentProfileGetRequestSchema,
  PaymentProfileRemoveRequestSchema,
} from '../components'

export const paymentProfileHandler = new Hono()
  .post('/payment_profile/create', sValidator('json', PaymentProfileCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/payment_profile/get', sValidator('json', PaymentProfileGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/payment_profile/remove', sValidator('json', PaymentProfileRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
