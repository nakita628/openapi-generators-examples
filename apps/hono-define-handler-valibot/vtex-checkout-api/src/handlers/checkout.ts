import { Hono } from 'hono'
import { getCheckoutChangeToAnonymousUserOrderFormIdHandler } from '../routes'

export const checkoutHandler = new Hono().get(
  '/checkout/changeToAnonymousUser/:orderFormId',
  getCheckoutChangeToAnonymousUserOrderFormIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
