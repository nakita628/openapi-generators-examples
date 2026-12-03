import { Hono } from 'hono'
import { postValidateBankAccountIdentificationHandler } from '../routes'

export const validateBankAccountIdentificationHandler = new Hono().post(
  '/validateBankAccountIdentification',
  postValidateBankAccountIdentificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
