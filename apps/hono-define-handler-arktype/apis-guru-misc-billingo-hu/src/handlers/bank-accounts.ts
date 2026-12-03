import { Hono } from 'hono'
import {
  getBankAccountsHandler,
  postBankAccountsHandler,
  getBankAccountsIdHandler,
  putBankAccountsIdHandler,
  deleteBankAccountsIdHandler,
} from '../routes'

export const bankAccountsHandler = new Hono()
  .get(
    '/bank-accounts',
    getBankAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank-accounts',
    postBankAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bank-accounts/:id',
    getBankAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bank-accounts/:id',
    putBankAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bank-accounts/:id',
    deleteBankAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
