import { Hono } from 'hono'
import {
  postAccountAccessConsentsHandler,
  getAccountAccessConsentsConsentIdHandler,
  deleteAccountAccessConsentsConsentIdHandler,
} from '../routes'

export const accountAccessConsentsHandler = new Hono()
  .post(
    '/account-access-consents',
    postAccountAccessConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account-access-consents/:ConsentId',
    getAccountAccessConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account-access-consents/:ConsentId',
    deleteAccountAccessConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
