import { Hono } from 'hono'
import {
  getV1beta1EventsCorporateActionsHandler,
  getV1beta1FixedIncomeLatestPricesHandler,
  getV1beta1FixedIncomeLatestQuotesHandler,
  getV1beta1LogosSymbolHandler,
  getV1beta1NewsHandler,
  getV1beta1OptionsBarsHandler,
  getV1beta1OptionsMetaConditionsTicktypeHandler,
  getV1beta1OptionsMetaExchangesHandler,
  getV1beta1OptionsQuotesLatestHandler,
  getV1beta1OptionsSnapshotsHandler,
  getV1beta1OptionsSnapshotsUnderlyingSymbolHandler,
  getV1beta1OptionsTradesHandler,
  getV1beta1OptionsTradesLatestHandler,
  getV1beta1ScreenerMarketTypeMoversHandler,
  getV1beta1ScreenerStocksMostActivesHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/events/corporate-actions',
    getV1beta1EventsCorporateActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/fixed_income/latest/prices',
    getV1beta1FixedIncomeLatestPricesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/fixed_income/latest/quotes',
    getV1beta1FixedIncomeLatestQuotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/logos/:symbol',
    getV1beta1LogosSymbolHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/news',
    getV1beta1NewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/options/bars',
    getV1beta1OptionsBarsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/options/meta/conditions/:ticktype',
    getV1beta1OptionsMetaConditionsTicktypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/options/meta/exchanges',
    getV1beta1OptionsMetaExchangesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/options/quotes/latest',
    getV1beta1OptionsQuotesLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/options/snapshots',
    getV1beta1OptionsSnapshotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/options/snapshots/:underlying_symbol',
    getV1beta1OptionsSnapshotsUnderlyingSymbolHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/options/trades',
    getV1beta1OptionsTradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/options/trades/latest',
    getV1beta1OptionsTradesLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/screener/:market_type/movers',
    getV1beta1ScreenerMarketTypeMoversHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/screener/stocks/most-actives',
    getV1beta1ScreenerStocksMostActivesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
