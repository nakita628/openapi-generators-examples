import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountHolderTransactionListRequestSchema } from '../components'

export const accountHolderTransactionListHandler = new Hono().post(
  '/accountHolderTransactionList',
  sValidator('json', Schema.toStandardSchemaV1(AccountHolderTransactionListRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
