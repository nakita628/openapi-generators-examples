import { Hono } from 'hono'
import { postDeleteBankAccountsHandler } from '../routes'

export const deleteBankAccountsHandler = new Hono().post(
  '/deleteBankAccounts',
  postDeleteBankAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
