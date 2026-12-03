import { Hono } from 'hono'
import {
  postCustomGatewayPaymentOwnershipIdHandler,
  postCustomGatewayRefundOwnershipIdHandler,
} from '../routes'

export const customGatewayHandler = new Hono()
  .post(
    '/custom-gateway/payment/:ownershipId',
    postCustomGatewayPaymentOwnershipIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom-gateway/refund/:ownershipId',
    postCustomGatewayRefundOwnershipIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
