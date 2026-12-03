import { Hono } from 'hono'
import {
  getCheckoutTenantCheckoutIdHandler,
  patchCheckoutTenantCheckoutIdHandler,
  getCheckoutTenantCheckoutIdFulfilmentAvailabletimesHandler,
} from '../routes'

export const checkoutHandler = new Hono()
  .get(
    '/checkout/:tenant/:checkoutId',
    getCheckoutTenantCheckoutIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/checkout/:tenant/:checkoutId',
    patchCheckoutTenantCheckoutIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/checkout/:tenant/:checkoutId/fulfilment/availabletimes',
    getCheckoutTenantCheckoutIdFulfilmentAvailabletimesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
