import { Hono } from 'hono'
import {
  getPaymentServiceProviderCredentialItemIdHandler,
  postPaymentServiceProviderCredentialHandler,
} from '../routes'

export const paymentServiceProviderCredentialHandler = new Hono()
  .get(
    '/payment-service-provider-credential/:itemId',
    getPaymentServiceProviderCredentialItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment-service-provider-credential',
    postPaymentServiceProviderCredentialHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
