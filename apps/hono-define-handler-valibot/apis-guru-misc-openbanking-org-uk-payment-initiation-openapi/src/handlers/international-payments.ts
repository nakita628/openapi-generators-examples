import { Hono } from 'hono'
import {
  postInternationalPaymentsHandler,
  getInternationalPaymentsInternationalPaymentIdHandler,
  getInternationalPaymentsInternationalPaymentIdPaymentDetailsHandler,
} from '../routes'

export const internationalPaymentsHandler = new Hono()
  .post(
    '/international-payments',
    postInternationalPaymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/international-payments/:InternationalPaymentId',
    getInternationalPaymentsInternationalPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/international-payments/:InternationalPaymentId/payment-details',
    getInternationalPaymentsInternationalPaymentIdPaymentDetailsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
