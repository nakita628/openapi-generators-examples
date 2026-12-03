import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteBankAccountRequestSchema } from '../components'

export const deleteBankAccountsHandler = new Hono().post(
  '/deleteBankAccounts',
  sValidator('json', Schema.toStandardSchemaV1(DeleteBankAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
