import { Hono } from 'hono'
import { postAccountHolderTransactionListHandler } from '../routes'

export const accountHolderTransactionListHandler = new Hono().post(
  '/accountHolderTransactionList',
  postAccountHolderTransactionListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
