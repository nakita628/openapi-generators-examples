import { Hono } from 'hono'
import { getAccountTransactionsHandler } from '../routes'

export const accountTransactionsHandler = new Hono().get(
  '/account-transactions',
  getAccountTransactionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
