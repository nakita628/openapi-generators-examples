import { Hono } from 'hono'
import { getCryptocurrenciesHandler } from '../routes'

export const cryptocurrenciesHandler = new Hono().get(
  '/cryptocurrencies',
  getCryptocurrenciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
