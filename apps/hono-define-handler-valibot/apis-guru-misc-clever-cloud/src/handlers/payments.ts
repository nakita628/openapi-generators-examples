import { Hono } from 'hono'
import {
  getPaymentsAssetsPayButtonTokenButtonPngHandler,
  getPaymentsCouponsNameHandler,
  getPaymentsProvidersHandler,
  getPaymentsTokensStripeHandler,
  postPaymentsBidEndStripeHandler,
} from '../routes'

export const paymentsHandler = new Hono()
  .get(
    '/payments/assets/pay_button/:token/button.png',
    getPaymentsAssetsPayButtonTokenButtonPngHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payments/coupons/:name',
    getPaymentsCouponsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payments/providers',
    getPaymentsProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payments/tokens/stripe',
    getPaymentsTokensStripeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/:bid/end/stripe',
    postPaymentsBidEndStripeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
