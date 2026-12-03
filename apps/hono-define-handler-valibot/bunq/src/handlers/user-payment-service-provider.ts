import { Hono } from 'hono'
import { getUserPaymentServiceProviderItemIdHandler } from '../routes'

export const userPaymentServiceProviderHandler = new Hono().get(
  '/user-payment-service-provider/:itemId',
  getUserPaymentServiceProviderItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
