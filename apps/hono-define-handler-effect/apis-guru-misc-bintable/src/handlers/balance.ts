import { Hono } from 'hono'
import { getBalanceHandler } from '../routes'

export const balanceHandler = new Hono().get(
  '/balance',
  getBalanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
