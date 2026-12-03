import { Hono } from 'hono'
import {
  getFuturesV1AggsTickerHandler,
  getFuturesV1ContractsHandler,
  getFuturesV1ExchangesHandler,
  getFuturesV1MarketStatusHandler,
  getFuturesV1ProductsHandler,
  getFuturesV1QuotesTickerHandler,
  getFuturesV1SchedulesHandler,
  getFuturesV1SnapshotHandler,
  getFuturesV1TradesTickerHandler,
} from '../routes'

export const futuresHandler = new Hono()
  .get(
    '/futures/v1/aggs/:ticker',
    getFuturesV1AggsTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/futures/v1/contracts',
    getFuturesV1ContractsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/futures/v1/exchanges',
    getFuturesV1ExchangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/futures/v1/market-status',
    getFuturesV1MarketStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/futures/v1/products',
    getFuturesV1ProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/futures/v1/quotes/:ticker',
    getFuturesV1QuotesTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/futures/v1/schedules',
    getFuturesV1SchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/futures/v1/snapshot',
    getFuturesV1SnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/futures/v1/trades/:ticker',
    getFuturesV1TradesTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
