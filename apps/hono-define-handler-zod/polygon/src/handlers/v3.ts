import { Hono } from 'hono'
import {
  getV3QuotesFxTickerHandler,
  getV3QuotesOptionsTickerHandler,
  getV3QuotesStockTickerHandler,
  getV3ReferenceConditionsHandler,
  getV3ReferenceDividendsHandler,
  getV3ReferenceExchangesHandler,
  getV3ReferenceOptionsContractsHandler,
  getV3ReferenceOptionsContractsOptionsTickerHandler,
  getV3ReferenceSplitsHandler,
  getV3ReferenceTickersHandler,
  getV3ReferenceTickersTypesHandler,
  getV3ReferenceTickersTickerHandler,
  getV3SnapshotHandler,
  getV3SnapshotIndicesHandler,
  getV3SnapshotOptionsUnderlyingAssetHandler,
  getV3SnapshotOptionsUnderlyingAssetOptionContractHandler,
  getV3TradesCryptoTickerHandler,
  getV3TradesOptionsTickerHandler,
  getV3TradesStockTickerHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/quotes/:fxTicker',
    getV3QuotesFxTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/quotes/:optionsTicker',
    getV3QuotesOptionsTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/quotes/:stockTicker',
    getV3QuotesStockTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/reference/conditions',
    getV3ReferenceConditionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/reference/dividends',
    getV3ReferenceDividendsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/reference/exchanges',
    getV3ReferenceExchangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/reference/options/contracts',
    getV3ReferenceOptionsContractsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/reference/options/contracts/:options_ticker',
    getV3ReferenceOptionsContractsOptionsTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/reference/splits',
    getV3ReferenceSplitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/reference/tickers',
    getV3ReferenceTickersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/reference/tickers/types',
    getV3ReferenceTickersTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/reference/tickers/:ticker',
    getV3ReferenceTickersTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/snapshot',
    getV3SnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/snapshot/indices',
    getV3SnapshotIndicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset',
    getV3SnapshotOptionsUnderlyingAssetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/snapshot/options/:underlyingAsset/:optionContract',
    getV3SnapshotOptionsUnderlyingAssetOptionContractHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/trades/:cryptoTicker',
    getV3TradesCryptoTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/trades/:optionsTicker',
    getV3TradesOptionsTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/trades/:stockTicker',
    getV3TradesStockTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
