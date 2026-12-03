import { Hono } from 'hono'
import { postListTransactionsHandler } from '../routes'

export const listTransactionsHandler = new Hono().post(
  '/ListTransactions',
  postListTransactionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
