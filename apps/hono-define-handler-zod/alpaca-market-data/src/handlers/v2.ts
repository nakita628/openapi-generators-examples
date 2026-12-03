import { Hono } from 'hono'
import {
  getV2StocksSymbolAuctionsHandler,
  getV2StocksSymbolBarsHandler,
  getV2StocksSymbolBarsLatestHandler,
  getV2StocksSymbolQuotesHandler,
  getV2StocksSymbolQuotesLatestHandler,
  getV2StocksSymbolSnapshotHandler,
  getV2StocksSymbolTradesHandler,
  getV2StocksSymbolTradesLatestHandler,
  getV2StocksAuctionsHandler,
  getV2StocksBarsHandler,
  getV2StocksBarsLatestHandler,
  getV2StocksMetaConditionsTicktypeHandler,
  getV2StocksMetaExchangesHandler,
  getV2StocksQuotesHandler,
  getV2StocksQuotesLatestHandler,
  getV2StocksSnapshotsHandler,
  getV2StocksTradesHandler,
  getV2StocksTradesLatestHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/stocks/:symbol/auctions',
    getV2StocksSymbolAuctionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/:symbol/bars',
    getV2StocksSymbolBarsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/:symbol/bars/latest',
    getV2StocksSymbolBarsLatestHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/:symbol/quotes',
    getV2StocksSymbolQuotesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/:symbol/quotes/latest',
    getV2StocksSymbolQuotesLatestHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/:symbol/snapshot',
    getV2StocksSymbolSnapshotHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/:symbol/trades',
    getV2StocksSymbolTradesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/:symbol/trades/latest',
    getV2StocksSymbolTradesLatestHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/auctions',
    getV2StocksAuctionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/bars',
    getV2StocksBarsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/bars/latest',
    getV2StocksBarsLatestHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/meta/conditions/:ticktype',
    getV2StocksMetaConditionsTicktypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/meta/exchanges',
    getV2StocksMetaExchangesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/quotes',
    getV2StocksQuotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/quotes/latest',
    getV2StocksQuotesLatestHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/snapshots',
    getV2StocksSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/trades',
    getV2StocksTradesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/stocks/trades/latest',
    getV2StocksTradesLatestHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
