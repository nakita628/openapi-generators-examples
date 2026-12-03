import { Hono } from 'hono'
import {
  postFilePaymentConsentsHandler,
  getFilePaymentConsentsConsentIdHandler,
  getFilePaymentConsentsConsentIdFileHandler,
  postFilePaymentConsentsConsentIdFileHandler,
} from '../routes'

export const filePaymentConsentsHandler = new Hono()
  .post(
    '/file-payment-consents',
    postFilePaymentConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-payment-consents/:ConsentId',
    getFilePaymentConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file-payment-consents/:ConsentId/file',
    getFilePaymentConsentsConsentIdFileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file-payment-consents/:ConsentId/file',
    postFilePaymentConsentsConsentIdFileHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
