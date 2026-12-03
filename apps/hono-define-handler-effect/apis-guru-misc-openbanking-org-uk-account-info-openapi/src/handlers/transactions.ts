import { Hono } from 'hono'
import { getTransactionsHandler } from '../routes'

export const transactionsHandler = new Hono().get(
  '/transactions',
  getTransactionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
