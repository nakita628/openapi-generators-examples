import { Hono } from 'hono'
import {
  getOptionsV1AdminMessagesHandler,
  getOptionsV1AnalyticsHandler,
  getOptionsV1AnalyticsExpirationHandler,
  getOptionsV1AnalyticsStrikeHandler,
  getOptionsV1AnalyticsUnderlyingHandler,
  getOptionsV1ExchangesHandler,
  getOptionsV1OpenInterestHandler,
  getOptionsV1OpenInterestUnderlyingHandler,
  getOptionsV1UnusualTradesHandler,
  getOptionsV3QuotesTickerHandler,
  getOptionsV3TradesTickerHandler,
} from '../routes'

export const optionsHandler = new Hono()
  .get(
    '/options/v1/admin-messages',
    getOptionsV1AdminMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v1/analytics',
    getOptionsV1AnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v1/analytics/expiration',
    getOptionsV1AnalyticsExpirationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v1/analytics/strike',
    getOptionsV1AnalyticsStrikeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v1/analytics/underlying',
    getOptionsV1AnalyticsUnderlyingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v1/exchanges',
    getOptionsV1ExchangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v1/open-interest',
    getOptionsV1OpenInterestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v1/open-interest/underlying',
    getOptionsV1OpenInterestUnderlyingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v1/unusual-trades',
    getOptionsV1UnusualTradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v3/quotes/:ticker',
    getOptionsV3QuotesTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/options/v3/trades/:ticker',
    getOptionsV3TradesTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
