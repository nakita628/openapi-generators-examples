import { Hono } from 'hono'
import { getInsiderTransactionsHandler } from '../routes'

export const insiderTransactionsHandler = new Hono().get(
  '/insider_transactions',
  getInsiderTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
