import { Hono } from 'hono'
import {
  getAccountsHandler,
  getAccountsAccountIdHandler,
  getAccountsAccountIdBankDetailsHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account_id',
    getAccountsAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account_id/bank-details',
    getAccountsAccountIdBankDetailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
