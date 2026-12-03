import { Hono } from 'hono'
import { getBalancesHandler } from '../routes'

export const balancesHandler = new Hono().get(
  '/balances',
  getBalancesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
