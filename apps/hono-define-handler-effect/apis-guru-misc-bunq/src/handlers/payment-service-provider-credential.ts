import { Hono } from 'hono'
import {
  postPaymentServiceProviderCredentialHandler,
  getPaymentServiceProviderCredentialItemIdHandler,
} from '../routes'

export const paymentServiceProviderCredentialHandler = new Hono()
  .post(
    '/payment-service-provider-credential',
    postPaymentServiceProviderCredentialHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment-service-provider-credential/:itemId',
    getPaymentServiceProviderCredentialItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
