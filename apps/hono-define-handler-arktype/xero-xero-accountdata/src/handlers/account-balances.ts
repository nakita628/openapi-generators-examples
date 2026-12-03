import { Hono } from 'hono'
import { getAccountBalancesHandler } from '../routes'

export const accountBalancesHandler = new Hono().get(
  '/account-balances',
  getAccountBalancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
