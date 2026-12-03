import { Hono } from 'hono'
import {
  postPaymentsHandler,
  postPaymentsDetailsHandler,
  postPaymentsPaymentPspReferenceAmountUpdatesHandler,
  postPaymentsPaymentPspReferenceCancelsHandler,
  postPaymentsPaymentPspReferenceCapturesHandler,
  postPaymentsPaymentPspReferenceRefundsHandler,
  postPaymentsPaymentPspReferenceReversalsHandler,
} from '../routes'

export const paymentsHandler = new Hono()
  .post(
    '/payments',
    postPaymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/details',
    postPaymentsDetailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/:paymentPspReference/amountUpdates',
    postPaymentsPaymentPspReferenceAmountUpdatesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/:paymentPspReference/cancels',
    postPaymentsPaymentPspReferenceCancelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/:paymentPspReference/captures',
    postPaymentsPaymentPspReferenceCapturesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/:paymentPspReference/refunds',
    postPaymentsPaymentPspReferenceRefundsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments/:paymentPspReference/reversals',
    postPaymentsPaymentPspReferenceReversalsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
