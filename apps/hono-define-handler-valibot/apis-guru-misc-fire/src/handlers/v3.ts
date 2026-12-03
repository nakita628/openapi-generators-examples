import { Hono } from 'hono'
import { getV3AccountsIcanTransactionsHandler } from '../routes'

export const v3Handler = new Hono().get(
  '/v3/accounts/:ican/transactions',
  getV3AccountsIcanTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
