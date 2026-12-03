import { Hono } from 'hono'
import { postGetTransactionsHandler } from '../routes'

export const getTransactionsHandler = new Hono().post(
  '/getTransactions',
  postGetTransactionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
