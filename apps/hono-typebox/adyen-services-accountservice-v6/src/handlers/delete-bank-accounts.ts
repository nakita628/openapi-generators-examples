import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeleteBankAccountRequestSchema } from '../components'

export const deleteBankAccountsHandler = new Hono().post(
  '/deleteBankAccounts',
  tbValidator('json', DeleteBankAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
