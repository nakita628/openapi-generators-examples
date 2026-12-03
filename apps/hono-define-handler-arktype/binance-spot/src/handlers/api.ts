import { Hono } from 'hono'
import {
  getApiV3PingHandler,
  getApiV3TimeHandler,
  getApiV3ExchangeInfoHandler,
  getApiV3DepthHandler,
  getApiV3TradesHandler,
  getApiV3HistoricalTradesHandler,
  getApiV3AggTradesHandler,
  getApiV3KlinesHandler,
  getApiV3UiKlinesHandler,
  getApiV3AvgPriceHandler,
  getApiV3Ticker24hrHandler,
  getApiV3TickerTradingDayHandler,
  getApiV3TickerPriceHandler,
  getApiV3TickerBookTickerHandler,
  getApiV3TickerHandler,
  postApiV3OrderTestHandler,
  getApiV3OrderHandler,
  postApiV3OrderHandler,
  deleteApiV3OrderHandler,
  postApiV3OrderCancelReplaceHandler,
  getApiV3OpenOrdersHandler,
  deleteApiV3OpenOrdersHandler,
  getApiV3AllOrdersHandler,
  postApiV3OrderListOcoHandler,
  postApiV3OrderListOtoHandler,
  postApiV3OrderListOtocoHandler,
  getApiV3OrderListHandler,
  deleteApiV3OrderListHandler,
  getApiV3AllOrderListHandler,
  getApiV3OpenOrderListHandler,
  postApiV3SorOrderHandler,
  postApiV3SorOrderTestHandler,
  getApiV3AccountHandler,
  getApiV3MyTradesHandler,
  getApiV3RateLimitOrderHandler,
  getApiV3MyPreventedMatchesHandler,
  getApiV3MyAllocationsHandler,
  getApiV3AccountCommissionHandler,
  putApiV3UserDataStreamHandler,
  postApiV3UserDataStreamHandler,
  deleteApiV3UserDataStreamHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v3/ping',
    getApiV3PingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/time',
    getApiV3TimeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/exchangeInfo',
    getApiV3ExchangeInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/depth',
    getApiV3DepthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/trades',
    getApiV3TradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/historicalTrades',
    getApiV3HistoricalTradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/aggTrades',
    getApiV3AggTradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/klines',
    getApiV3KlinesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/uiKlines',
    getApiV3UiKlinesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/avgPrice',
    getApiV3AvgPriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/ticker/24hr',
    getApiV3Ticker24hrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/ticker/tradingDay',
    getApiV3TickerTradingDayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/ticker/price',
    getApiV3TickerPriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/ticker/bookTicker',
    getApiV3TickerBookTickerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/ticker',
    getApiV3TickerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/order/test',
    postApiV3OrderTestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/order',
    getApiV3OrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/order',
    postApiV3OrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/order',
    deleteApiV3OrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/order/cancelReplace',
    postApiV3OrderCancelReplaceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/openOrders',
    getApiV3OpenOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/openOrders',
    deleteApiV3OpenOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/allOrders',
    getApiV3AllOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/orderList/oco',
    postApiV3OrderListOcoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/orderList/oto',
    postApiV3OrderListOtoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/orderList/otoco',
    postApiV3OrderListOtocoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/orderList',
    getApiV3OrderListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/orderList',
    deleteApiV3OrderListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/allOrderList',
    getApiV3AllOrderListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/openOrderList',
    getApiV3OpenOrderListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/sor/order',
    postApiV3SorOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/sor/order/test',
    postApiV3SorOrderTestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/account',
    getApiV3AccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/myTrades',
    getApiV3MyTradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/rateLimit/order',
    getApiV3RateLimitOrderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/myPreventedMatches',
    getApiV3MyPreventedMatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/myAllocations',
    getApiV3MyAllocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/account/commission',
    getApiV3AccountCommissionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/userDataStream',
    putApiV3UserDataStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/userDataStream',
    postApiV3UserDataStreamHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v3/userDataStream',
    deleteApiV3UserDataStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
