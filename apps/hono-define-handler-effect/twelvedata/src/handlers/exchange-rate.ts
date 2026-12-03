import { Hono } from 'hono'
import { getExchangeRateHandler } from '../routes'

export const exchangeRateHandler = new Hono().get(
  '/exchange_rate',
  getExchangeRateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
