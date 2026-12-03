import { Hono } from 'hono'
import {
  postDomesticPaymentsHandler,
  getDomesticPaymentsDomesticPaymentIdHandler,
  getDomesticPaymentsDomesticPaymentIdPaymentDetailsHandler,
} from '../routes'

export const domesticPaymentsHandler = new Hono()
  .post(
    '/domestic-payments',
    postDomesticPaymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-payments/:DomesticPaymentId',
    getDomesticPaymentsDomesticPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-payments/:DomesticPaymentId/payment-details',
    getDomesticPaymentsDomesticPaymentIdPaymentDetailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
