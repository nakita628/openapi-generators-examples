import { Hono } from 'hono'
import {
  postBankAccountsBankIdVerifyHandler,
  getBankAccountsBankIdHandler,
  deleteBankAccountsBankIdHandler,
  getBankAccountsHandler,
  postBankAccountsHandler,
} from '../routes'

export const bankAccountsHandler = new Hono()
  .post(
    '/bank_accounts/:bank_id/verify',
    postBankAccountsBankIdVerifyHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bank_accounts/:bank_id',
    getBankAccountsBankIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bank_accounts/:bank_id',
    deleteBankAccountsBankIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bank_accounts',
    getBankAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank_accounts',
    postBankAccountsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
