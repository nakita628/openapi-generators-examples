import { Hono } from 'hono'
import {
  postDomesticScheduledPaymentConsentsHandler,
  getDomesticScheduledPaymentConsentsConsentIdHandler,
} from '../routes'

export const domesticScheduledPaymentConsentsHandler = new Hono()
  .post(
    '/domestic-scheduled-payment-consents',
    postDomesticScheduledPaymentConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-scheduled-payment-consents/:ConsentId',
    getDomesticScheduledPaymentConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
