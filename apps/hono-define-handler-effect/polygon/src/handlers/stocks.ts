import { Hono } from 'hono'
import {
  getStocksDevTradesTickerHandler,
  getStocksFilings10KVXSectionsHandler,
  getStocksFilings10KVX0SectionsHandler,
  getStocksFilings8KVXDisclosuresHandler,
  getStocksFilings8KVXTextHandler,
  getStocksFilingsVX13FHandler,
  getStocksFilingsVXForm3Handler,
  getStocksFilingsVXForm4Handler,
  getStocksFilingsVXForm5Handler,
  getStocksFilingsVXIndexHandler,
  getStocksFilingsVXRiskFactorsHandler,
  getStocksFinancialsV1BalanceSheetsHandler,
  getStocksFinancialsV1CashFlowStatementsHandler,
  getStocksFinancialsV1IncomeStatementsHandler,
  getStocksFinancialsV1RatiosHandler,
  getStocksInsidersVXActivityHandler,
  getStocksInsidersVXHoldingsHandler,
  getStocksTaxonomiesVXDisclosuresHandler,
  getStocksTaxonomiesVXRiskFactorsHandler,
  getStocksV1DividendsHandler,
  getStocksV1ExchangesHandler,
  getStocksV1ShortInterestHandler,
  getStocksV1ShortVolumeHandler,
  getStocksV1SplitsHandler,
  getStocksVXFloatHandler,
} from '../routes'

export const stocksHandler = new Hono()
  .get(
    '/stocks/dev/trades/:ticker',
    getStocksDevTradesTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/10-K/vX/sections',
    getStocksFilings10KVXSectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/10-K/vX_0/sections',
    getStocksFilings10KVX0SectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/8-K/vX/disclosures',
    getStocksFilings8KVXDisclosuresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/8-K/vX/text',
    getStocksFilings8KVXTextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/vX/13-F',
    getStocksFilingsVX13FHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/vX/form-3',
    getStocksFilingsVXForm3Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/vX/form-4',
    getStocksFilingsVXForm4Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/vX/form-5',
    getStocksFilingsVXForm5Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/vX/index',
    getStocksFilingsVXIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/filings/vX/risk-factors',
    getStocksFilingsVXRiskFactorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/financials/v1/balance-sheets',
    getStocksFinancialsV1BalanceSheetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/financials/v1/cash-flow-statements',
    getStocksFinancialsV1CashFlowStatementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/financials/v1/income-statements',
    getStocksFinancialsV1IncomeStatementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/financials/v1/ratios',
    getStocksFinancialsV1RatiosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/insiders/vX/activity',
    getStocksInsidersVXActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/insiders/vX/holdings',
    getStocksInsidersVXHoldingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/taxonomies/vX/disclosures',
    getStocksTaxonomiesVXDisclosuresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/taxonomies/vX/risk-factors',
    getStocksTaxonomiesVXRiskFactorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/v1/dividends',
    getStocksV1DividendsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/v1/exchanges',
    getStocksV1ExchangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/v1/short-interest',
    getStocksV1ShortInterestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/v1/short-volume',
    getStocksV1ShortVolumeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/v1/splits',
    getStocksV1SplitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stocks/vX/float',
    getStocksVXFloatHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
