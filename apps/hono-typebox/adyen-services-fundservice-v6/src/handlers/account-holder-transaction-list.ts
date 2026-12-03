import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccountHolderTransactionListRequestSchema } from '../components'

export const accountHolderTransactionListHandler = new Hono().post(
  '/accountHolderTransactionList',
  tbValidator('json', AccountHolderTransactionListRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
