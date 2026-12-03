import { Hono } from 'hono'
import {
  postInternationalScheduledPaymentConsentsHandler,
  getInternationalScheduledPaymentConsentsConsentIdHandler,
  getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationHandler,
} from '../routes'

export const internationalScheduledPaymentConsentsHandler = new Hono()
  .post(
    '/international-scheduled-payment-consents',
    postInternationalScheduledPaymentConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/international-scheduled-payment-consents/:ConsentId',
    getInternationalScheduledPaymentConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/international-scheduled-payment-consents/:ConsentId/funds-confirmation',
    getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
