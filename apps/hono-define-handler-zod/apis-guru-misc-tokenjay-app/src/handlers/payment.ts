import { Hono } from 'hono'
import { postPaymentAddrequestHandler, getPaymentStateRequestIdHandler } from '../routes'

export const paymentHandler = new Hono()
  .post(
    '/payment/addrequest',
    postPaymentAddrequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment/state/:requestId',
    getPaymentStateRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
