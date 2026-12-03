import { Hono } from 'hono'
import {
  postInternationalScheduledPaymentsHandler,
  getInternationalScheduledPaymentsInternationalScheduledPaymentIdHandler,
  getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsHandler,
} from '../routes'

export const internationalScheduledPaymentsHandler = new Hono()
  .post(
    '/international-scheduled-payments',
    postInternationalScheduledPaymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/international-scheduled-payments/:InternationalScheduledPaymentId',
    getInternationalScheduledPaymentsInternationalScheduledPaymentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/international-scheduled-payments/:InternationalScheduledPaymentId/payment-details',
    getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
