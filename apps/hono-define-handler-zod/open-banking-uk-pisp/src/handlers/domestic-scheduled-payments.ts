import { Hono } from 'hono'
import {
  postDomesticScheduledPaymentsHandler,
  getDomesticScheduledPaymentsDomesticScheduledPaymentIdHandler,
  getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsHandler,
} from '../routes'

export const domesticScheduledPaymentsHandler = new Hono()
  .post(
    '/domestic-scheduled-payments',
    postDomesticScheduledPaymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-scheduled-payments/:DomesticScheduledPaymentId',
    getDomesticScheduledPaymentsDomesticScheduledPaymentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/domestic-scheduled-payments/:DomesticScheduledPaymentId/payment-details',
    getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
