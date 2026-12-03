import { Hono } from 'hono'
import {
  getMarketSpotPricesHandler,
  getMarketSpotPricesHistoryHandler,
  getMarketSpotPricesMetrosHandler,
} from '../routes'

export const marketHandler = new Hono()
  .get(
    '/market/spot/prices',
    getMarketSpotPricesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/market/spot/prices/history',
    getMarketSpotPricesHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/market/spot/prices/metros',
    getMarketSpotPricesMetrosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
