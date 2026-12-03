import { Hono } from 'hono'
import {
  postInternationalPaymentConsentsHandler,
  getInternationalPaymentConsentsConsentIdHandler,
  getInternationalPaymentConsentsConsentIdFundsConfirmationHandler,
} from '../routes'

export const internationalPaymentConsentsHandler = new Hono()
  .post(
    '/international-payment-consents',
    postInternationalPaymentConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/international-payment-consents/:ConsentId',
    getInternationalPaymentConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/international-payment-consents/:ConsentId/funds-confirmation',
    getInternationalPaymentConsentsConsentIdFundsConfirmationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
