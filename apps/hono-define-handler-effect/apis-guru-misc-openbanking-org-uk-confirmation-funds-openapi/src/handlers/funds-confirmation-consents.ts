import { Hono } from 'hono'
import {
  postFundsConfirmationConsentsHandler,
  getFundsConfirmationConsentsConsentIdHandler,
  deleteFundsConfirmationConsentsConsentIdHandler,
} from '../routes'

export const fundsConfirmationConsentsHandler = new Hono()
  .post(
    '/funds-confirmation-consents',
    postFundsConfirmationConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/funds-confirmation-consents/:ConsentId',
    getFundsConfirmationConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/funds-confirmation-consents/:ConsentId',
    deleteFundsConfirmationConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
