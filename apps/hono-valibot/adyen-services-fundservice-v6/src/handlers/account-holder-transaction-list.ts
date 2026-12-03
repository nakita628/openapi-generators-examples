import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccountHolderTransactionListRequestSchema } from '../components'

export const accountHolderTransactionListHandler = new Hono().post(
  '/accountHolderTransactionList',
  sValidator('json', AccountHolderTransactionListRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
