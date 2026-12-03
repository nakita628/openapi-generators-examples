import { Hono } from 'hono'
import {
  postDomesticPaymentConsentsHandler,
  getDomesticPaymentConsentsConsentIdHandler,
  getDomesticPaymentConsentsConsentIdFundsConfirmationHandler,
} from '../routes'

export const domesticPaymentConsentsHandler = new Hono()
  .post(
    '/domestic-payment-consents',
    postDomesticPaymentConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-payment-consents/:ConsentId',
    getDomesticPaymentConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-payment-consents/:ConsentId/funds-confirmation',
    getDomesticPaymentConsentsConsentIdFundsConfirmationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
