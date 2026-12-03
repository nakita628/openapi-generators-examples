import { Hono } from 'hono'
import {
  getV2AggsGroupedLocaleGlobalMarketCryptoDateHandler,
  getV2AggsGroupedLocaleGlobalMarketFxDateHandler,
  getV2AggsGroupedLocaleUsMarketStocksDateHandler,
  getV2AggsTickerCryptoTickerPrevHandler,
  getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToHandler,
  getV2AggsTickerForexTickerPrevHandler,
  getV2AggsTickerForexTickerRangeMultiplierTimespanFromToHandler,
  getV2AggsTickerIndicesTickerPrevHandler,
  getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToHandler,
  getV2AggsTickerOptionsTickerPrevHandler,
  getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToHandler,
  getV2AggsTickerStocksTickerPrevHandler,
  getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToHandler,
  getV2LastNbboStocksTickerHandler,
  getV2LastTradeOptionsTickerHandler,
  getV2LastTradeStocksTickerHandler,
  getV2ReferenceNewsHandler,
  getV2SnapshotLocaleGlobalMarketsCryptoTickersHandler,
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerHandler,
  getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookHandler,
  getV2SnapshotLocaleGlobalMarketsCryptoDirectionHandler,
  getV2SnapshotLocaleGlobalMarketsForexTickersHandler,
  getV2SnapshotLocaleGlobalMarketsForexTickersTickerHandler,
  getV2SnapshotLocaleGlobalMarketsForexDirectionHandler,
  getV2SnapshotLocaleUsMarketsStocksTickersHandler,
  getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerHandler,
  getV2SnapshotLocaleUsMarketsStocksDirectionHandler,
  getV2TicksStocksNbboTickerDateHandler,
  getV2TicksStocksTradesTickerDateHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/aggs/grouped/locale/global/market/crypto/:date',
    getV2AggsGroupedLocaleGlobalMarketCryptoDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/aggs/grouped/locale/global/market/fx/:date',
    getV2AggsGroupedLocaleGlobalMarketFxDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/aggs/grouped/locale/us/market/stocks/:date',
    getV2AggsGroupedLocaleUsMarketStocksDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/aggs/ticker/:cryptoTicker/prev',
    getV2AggsTickerCryptoTickerPrevHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/aggs/ticker/:cryptoTicker/range/:multiplier/:timespan/:from/:to',
    getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/aggs/ticker/:forexTicker/prev',
    getV2AggsTickerForexTickerPrevHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/aggs/ticker/:forexTicker/range/:multiplier/:timespan/:from/:to',
    getV2AggsTickerForexTickerRangeMultiplierTimespanFromToHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/aggs/ticker/:indicesTicker/prev',
    getV2AggsTickerIndicesTickerPrevHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/aggs/ticker/:indicesTicker/range/:multiplier/:timespan/:from/:to',
    getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/aggs/ticker/:optionsTicker/prev',
    getV2AggsTickerOptionsTickerPrevHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/aggs/ticker/:optionsTicker/range/:multiplier/:timespan/:from/:to',
    getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/aggs/ticker/:stocksTicker/prev',
    getV2AggsTickerStocksTickerPrevHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/aggs/ticker/:stocksTicker/range/:multiplier/:timespan/:from/:to',
    getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/last/nbbo/:stocksTicker',
    getV2LastNbboStocksTickerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/last/trade/:optionsTicker',
    getV2LastTradeOptionsTickerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/last/trade/:stocksTicker',
    getV2LastTradeStocksTickerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/reference/news',
    getV2ReferenceNewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/tickers',
    getV2SnapshotLocaleGlobalMarketsCryptoTickersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/tickers/:ticker',
    getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/tickers/:ticker/book',
    getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/global/markets/crypto/:direction',
    getV2SnapshotLocaleGlobalMarketsCryptoDirectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/global/markets/forex/tickers',
    getV2SnapshotLocaleGlobalMarketsForexTickersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/global/markets/forex/tickers/:ticker',
    getV2SnapshotLocaleGlobalMarketsForexTickersTickerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/global/markets/forex/:direction',
    getV2SnapshotLocaleGlobalMarketsForexDirectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/us/markets/stocks/tickers',
    getV2SnapshotLocaleUsMarketsStocksTickersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/us/markets/stocks/tickers/:stocksTicker',
    getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/snapshot/locale/us/markets/stocks/:direction',
    getV2SnapshotLocaleUsMarketsStocksDirectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/ticks/stocks/nbbo/:ticker/:date',
    getV2TicksStocksNbboTickerDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/ticks/stocks/trades/:ticker/:date',
    getV2TicksStocksTradesTickerDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
