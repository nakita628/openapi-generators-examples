import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  PaymentProfileCreateRequestSchema,
  PaymentProfileGetRequestSchema,
  PaymentProfileRemoveRequestSchema,
} from '../components'

export const paymentProfileHandler = new Hono()
  .post(
    '/payment_profile/create',
    tbValidator('json', PaymentProfileCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payment_profile/get', tbValidator('json', PaymentProfileGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/payment_profile/remove',
    tbValidator('json', PaymentProfileRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
