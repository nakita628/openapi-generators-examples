import { Hono } from 'hono'
import {
  getCheckoutDomainsHandler,
  getCheckoutDomainsDomainIdHandler,
  deleteCheckoutDomainsDomainIdHandler,
  postCheckoutDomainsDomainIdVerifyPaymentMethodHandler,
} from '../routes'

export const checkoutDomainsHandler = new Hono()
  .get(
    '/checkout-domains',
    getCheckoutDomainsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checkout-domains/:domain_id',
    getCheckoutDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/checkout-domains/:domain_id',
    deleteCheckoutDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/checkout-domains/:domain_id/verify-payment-method',
    postCheckoutDomainsDomainIdVerifyPaymentMethodHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
