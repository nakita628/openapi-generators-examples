import { Hono } from 'hono'
import {
  getV3StocksFeedBarsHandler,
  getV3StocksFeedLatestBarsHandler,
  getV3StocksFeedLatestQuotesHandler,
  getV3StocksFeedLatestTradesHandler,
  getV3StocksFeedQuotesHandler,
  getV3StocksFeedSnapshotsHandler,
  getV3StocksFeedTradesHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/stocks/:feed/bars',
    getV3StocksFeedBarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/stocks/:feed/latest/bars',
    getV3StocksFeedLatestBarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/stocks/:feed/latest/quotes',
    getV3StocksFeedLatestQuotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/stocks/:feed/latest/trades',
    getV3StocksFeedLatestTradesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/stocks/:feed/quotes',
    getV3StocksFeedQuotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/stocks/:feed/snapshots',
    getV3StocksFeedSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/stocks/:feed/trades',
    getV3StocksFeedTradesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
