import { Hono } from 'hono'
import { getStocksHandler } from '../routes'

export const stocksHandler = new Hono().get(
  '/stocks',
  getStocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
