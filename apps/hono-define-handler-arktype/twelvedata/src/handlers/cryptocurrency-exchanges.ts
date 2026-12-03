import { Hono } from 'hono'
import { getCryptocurrencyExchangesHandler } from '../routes'

export const cryptocurrencyExchangesHandler = new Hono().get(
  '/cryptocurrency_exchanges',
  getCryptocurrencyExchangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
