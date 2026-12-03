import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeleteBankAccountRequestSchema } from '../components'

export const deleteBankAccountsHandler = new Hono().post(
  '/deleteBankAccounts',
  sValidator('json', DeleteBankAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
