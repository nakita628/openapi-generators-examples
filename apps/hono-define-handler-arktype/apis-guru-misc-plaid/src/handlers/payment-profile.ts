import { Hono } from 'hono'
import {
  postPaymentProfileCreateHandler,
  postPaymentProfileGetHandler,
  postPaymentProfileRemoveHandler,
} from '../routes'

export const paymentProfileHandler = new Hono()
  .post(
    '/payment_profile/create',
    postPaymentProfileCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_profile/get',
    postPaymentProfileGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_profile/remove',
    postPaymentProfileRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
