import { Hono } from 'hono'
import {
  postDomesticStandingOrdersHandler,
  getDomesticStandingOrdersDomesticStandingOrderIdHandler,
  getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsHandler,
} from '../routes'

export const domesticStandingOrdersHandler = new Hono()
  .post(
    '/domestic-standing-orders',
    postDomesticStandingOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-standing-orders/:DomesticStandingOrderId',
    getDomesticStandingOrdersDomesticStandingOrderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-standing-orders/:DomesticStandingOrderId/payment-details',
    getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
