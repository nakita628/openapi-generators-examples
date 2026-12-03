import { Hono } from 'hono'
import {
  postInternationalStandingOrdersHandler,
  getInternationalStandingOrdersInternationalStandingOrderPaymentIdHandler,
  getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsHandler,
} from '../routes'

export const internationalStandingOrdersHandler = new Hono()
  .post(
    '/international-standing-orders',
    postInternationalStandingOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/international-standing-orders/:InternationalStandingOrderPaymentId',
    getInternationalStandingOrdersInternationalStandingOrderPaymentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/international-standing-orders/:InternationalStandingOrderPaymentId/payment-details',
    getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
