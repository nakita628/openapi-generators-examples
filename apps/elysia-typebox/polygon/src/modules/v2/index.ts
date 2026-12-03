import { Elysia, t } from 'elysia'
import { V2Model } from './model'

export const v2 = new Elysia()
  .get('/v2/aggs/grouped/locale/global/market/crypto/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetGroupedCryptoAggregatesParams,
    query: V2Model.GetGroupedCryptoAggregatesQuery,
    response: { 200: V2Model.GetGroupedCryptoAggregatesResponse200, default: t.Void() },
    detail: {
      tags: ['crypto:aggregates'],
      summary: 'Grouped Daily (Bars)',
      description:
        'Get the daily open, high, low, and close (OHLC) for the entire cryptocurrency markets.\n',
      operationId: 'GetGroupedCryptoAggregates',
    },
  })
  .get('/v2/aggs/grouped/locale/global/market/fx/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetGroupedForexAggregatesParams,
    query: V2Model.GetGroupedForexAggregatesQuery,
    response: { 200: V2Model.GetGroupedForexAggregatesResponse200, default: t.Void() },
    detail: {
      tags: ['fx:aggregates'],
      summary: 'Grouped Daily (Bars)',
      description:
        'Get the daily open, high, low, and close (OHLC) for the entire forex markets.\n',
      operationId: 'GetGroupedForexAggregates',
    },
  })
  .get('/v2/aggs/grouped/locale/us/market/stocks/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetGroupedStocksAggregatesParams,
    query: V2Model.GetGroupedStocksAggregatesQuery,
    response: { 200: V2Model.GetGroupedStocksAggregatesResponse200, default: t.Void() },
    detail: {
      tags: ['stocks:aggregates'],
      summary: 'Grouped Daily (Bars)',
      description:
        'Get the daily open, high, low, and close (OHLC) for the entire stocks/equities markets.\n',
      operationId: 'GetGroupedStocksAggregates',
    },
  })
  .get('/v2/aggs/ticker/:indicesTicker/prev', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetPreviousCryptoAggregatesParams,
    query: V2Model.GetPreviousCryptoAggregatesQuery,
    response: { 200: V2Model.GetPreviousCryptoAggregatesResponse200, default: t.Void() },
    detail: {
      tags: ['crypto:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified cryptocurrency pair.\n",
      operationId: 'GetPreviousCryptoAggregates',
    },
  })
  .get(
    '/v2/aggs/ticker/:indicesTicker/range/:multiplier/:timespan/:from/:to',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetCryptoAggregatesParams,
      query: V2Model.GetCryptoAggregatesQuery,
      response: { 200: V2Model.GetCryptoAggregatesResponse200, default: t.Void() },
      detail: {
        tags: ['crypto:aggregates'],
        summary: 'Aggregates (Bars)',
        description:
          'Get aggregate bars for a cryptocurrency pair over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
        operationId: 'GetCryptoAggregates',
      },
    },
  )
  .get('/v2/aggs/ticker/:indicesTicker/prev', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetPreviousForexAggregatesParams,
    query: V2Model.GetPreviousForexAggregatesQuery,
    response: { 200: V2Model.GetPreviousForexAggregatesResponse200, default: t.Void() },
    detail: {
      tags: ['fx:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified forex pair.\n",
      operationId: 'GetPreviousForexAggregates',
    },
  })
  .get(
    '/v2/aggs/ticker/:indicesTicker/range/:multiplier/:timespan/:from/:to',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetForexAggregatesParams,
      query: V2Model.GetForexAggregatesQuery,
      response: { 200: V2Model.GetForexAggregatesResponse200, default: t.Void() },
      detail: {
        tags: ['fx:aggregates'],
        summary: 'Aggregates (Bars)',
        description:
          'Get aggregate bars for a forex pair over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
        operationId: 'GetForexAggregates',
      },
    },
  )
  .get('/v2/aggs/ticker/:indicesTicker/prev', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetPreviousIndicesAggregatesParams,
    response: { 200: V2Model.GetPreviousIndicesAggregatesResponse200, default: t.Void() },
    detail: {
      tags: ['indices:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified index.\n",
      operationId: 'GetPreviousIndicesAggregates',
    },
  })
  .get(
    '/v2/aggs/ticker/:indicesTicker/range/:multiplier/:timespan/:from/:to',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetIndicesAggregatesParams,
      query: V2Model.GetIndicesAggregatesQuery,
      response: { 200: V2Model.GetIndicesAggregatesResponse200, default: t.Void() },
      detail: {
        tags: ['indices:aggregates'],
        summary: 'Aggregates (Bars)',
        description:
          'Get aggregate bars for an index over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
        operationId: 'GetIndicesAggregates',
      },
    },
  )
  .get('/v2/aggs/ticker/:indicesTicker/prev', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetPreviousOptionsAggregatesParams,
    query: V2Model.GetPreviousOptionsAggregatesQuery,
    response: { 200: V2Model.GetPreviousOptionsAggregatesResponse200, default: t.Void() },
    detail: {
      tags: ['options:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified option contract.\n",
      operationId: 'GetPreviousOptionsAggregates',
    },
  })
  .get(
    '/v2/aggs/ticker/:indicesTicker/range/:multiplier/:timespan/:from/:to',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetOptionsAggregatesParams,
      query: V2Model.GetOptionsAggregatesQuery,
      response: { 200: V2Model.GetOptionsAggregatesResponse200, default: t.Void() },
      detail: {
        tags: ['options:aggregates'],
        summary: 'Aggregates (Bars)',
        description:
          'Get aggregate bars for an option contract over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
        operationId: 'GetOptionsAggregates',
      },
    },
  )
  .get('/v2/aggs/ticker/:indicesTicker/prev', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetPreviousStocksAggregatesParams,
    query: V2Model.GetPreviousStocksAggregatesQuery,
    response: { 200: V2Model.GetPreviousStocksAggregatesResponse200, default: t.Void() },
    detail: {
      tags: ['stocks:aggregates'],
      summary: 'Previous Close',
      description:
        "Get the previous day's open, high, low, and close (OHLC) for the specified stock ticker.\n",
      operationId: 'GetPreviousStocksAggregates',
    },
  })
  .get(
    '/v2/aggs/ticker/:indicesTicker/range/:multiplier/:timespan/:from/:to',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetStocksAggregatesParams,
      query: V2Model.GetStocksAggregatesQuery,
      response: { 200: V2Model.GetStocksAggregatesResponse200, default: t.Void() },
      detail: {
        tags: ['stocks:aggregates'],
        summary: 'Aggregates (Bars)',
        description:
          'Get aggregate bars for a stock over a given date range in custom time window sizes.\n<br />\n<br />\nFor example, if timespan = ‘minute’ and multiplier = ‘5’ then 5-minute bars will be returned.\n',
        operationId: 'GetStocksAggregates',
      },
    },
  )
  .get('/v2/last/nbbo/:stocksTicker', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.LastQuoteParams,
    response: { 200: V2Model.LastQuoteResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['stocks:last:quote'],
      summary: 'Last Quote',
      description: 'Get the most recent NBBO (Quote) tick for a given stock.',
      operationId: 'LastQuote',
    },
  })
  .get('/v2/last/trade/:optionsTicker', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.LastTradeOptionsParams,
    response: { 200: V2Model.LastTradeOptionsResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['options:last:trade'],
      summary: 'Last Trade',
      description: 'Get the most recent trade for a given options contract.',
      operationId: 'LastTradeOptions',
    },
  })
  .get('/v2/last/trade/:optionsTicker', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.LastTradeParams,
    response: { 200: V2Model.LastTradeResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['stocks:last:trade'],
      summary: 'Last Trade',
      description: 'Get the most recent trade for a given stock.',
      operationId: 'LastTrade',
    },
  })
  .get('/v2/reference/news', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.ListNewsQuery,
    response: { 200: V2Model.ListNewsResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['reference:news'],
      summary: 'Ticker News',
      description:
        'Get the most recent news articles relating to a stock ticker symbol, including a summary of the article and a link to the original source.',
      operationId: 'ListNews',
    },
  })
  .get('/v2/snapshot/locale/global/markets/crypto/tickers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.GetCryptoSnapshotTickersQuery,
    response: { 200: V2Model.GetCryptoSnapshotTickersResponse200, default: t.Void() },
    detail: {
      tags: ['crypto:snapshot'],
      summary: 'All Tickers',
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for all traded cryptocurrency symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      operationId: 'GetCryptoSnapshotTickers',
    },
  })
  .get('/v2/snapshot/locale/global/markets/crypto/tickers/:ticker', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetCryptoSnapshotTickerParams,
    response: { 200: V2Model.GetCryptoSnapshotTickerResponse200, default: t.Void() },
    detail: {
      tags: ['crypto:snapshot'],
      summary: 'Ticker',
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for a single traded cryptocurrency symbol.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
      operationId: 'GetCryptoSnapshotTicker',
    },
  })
  .get('/v2/snapshot/locale/global/markets/crypto/tickers/:ticker/book', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeprecatedGetCryptoSnapshotTickerBookParams,
    response: { 200: V2Model.DeprecatedGetCryptoSnapshotTickerBookResponse200, default: t.Void() },
    detail: {
      tags: ['crypto:snapshot'],
      summary: 'Ticker Full Book (L2)',
      description:
        'Get the current level 2 book of a single ticker. This is the combined book from all of the exchanges.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
      operationId: 'DeprecatedGetCryptoSnapshotTickerBook',
    },
  })
  .get('/v2/snapshot/locale/global/markets/crypto/:direction', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetCryptoSnapshotDirectionParams,
    response: { 200: V2Model.GetCryptoSnapshotDirectionResponse200, default: t.Void() },
    detail: {
      tags: ['crypto:snapshot'],
      summary: 'Gainers/Losers',
      description:
        "Get the current top 20 gainers or losers of the day in cryptocurrency markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n",
      operationId: 'GetCryptoSnapshotDirection',
    },
  })
  .get('/v2/snapshot/locale/global/markets/forex/tickers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.GetForexSnapshotTickersQuery,
    response: { 200: V2Model.GetForexSnapshotTickersResponse200, default: t.Void() },
    detail: {
      tags: ['fx:snapshot'],
      summary: 'All Tickers',
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for all traded forex symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      operationId: 'GetForexSnapshotTickers',
    },
  })
  .get('/v2/snapshot/locale/global/markets/forex/tickers/:ticker', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetForexSnapshotTickerParams,
    response: { 200: V2Model.GetForexSnapshotTickerResponse200, default: t.Void() },
    detail: {
      tags: ['fx:snapshot'],
      summary: 'Ticker',
      description:
        'Get the current minute, day, and previous day’s aggregate, as well as the last trade and quote for a single traded currency symbol.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n',
      operationId: 'GetForexSnapshotTicker',
    },
  })
  .get('/v2/snapshot/locale/global/markets/forex/:direction', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetForexSnapshotDirectionParams,
    response: { 200: V2Model.GetForexSnapshotDirectionResponse200, default: t.Void() },
    detail: {
      tags: ['fx:snapshot'],
      summary: 'Gainers/Losers',
      description:
        "Get the current top 20 gainers or losers of the day in forex markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\n<br />\n<br />\nNote: Snapshot data is cleared at 12am EST and gets populated as data is received from the exchanges.\n",
      operationId: 'GetForexSnapshotDirection',
    },
  })
  .get('/v2/snapshot/locale/us/markets/stocks/tickers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.GetStocksSnapshotTickersQuery,
    response: { 200: V2Model.GetStocksSnapshotTickersResponse200, default: t.Void() },
    detail: {
      tags: ['stocks:snapshot'],
      summary: 'All Tickers',
      description:
        'Get the most up-to-date market data for all traded stock symbols.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      operationId: 'GetStocksSnapshotTickers',
    },
  })
  .get('/v2/snapshot/locale/us/markets/stocks/tickers/:stocksTicker', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetStocksSnapshotTickerParams,
    response: { 200: V2Model.GetStocksSnapshotTickerResponse200, default: t.Void() },
    detail: {
      tags: ['stocks:snapshot'],
      summary: 'Ticker',
      description:
        'Get the most up-to-date market data for a single traded stock ticker.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges. This can happen as early as 4am EST.\n',
      operationId: 'GetStocksSnapshotTicker',
    },
  })
  .get('/v2/snapshot/locale/us/markets/stocks/:direction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetStocksSnapshotDirectionParams,
    query: V2Model.GetStocksSnapshotDirectionQuery,
    response: { 200: V2Model.GetStocksSnapshotDirectionResponse200, default: t.Void() },
    detail: {
      tags: ['stocks:snapshot'],
      summary: 'Gainers/Losers',
      description:
        "Get the most up-to-date market data for the current top 20 gainers or losers of the day in the stocks/equities markets.\n<br />\n<br />\nTop gainers are those tickers whose price has increased by the highest percentage since the previous day's close.\nTop losers are those tickers whose price has decreased by the highest percentage since the previous day's close.\nThis output will only include tickers with a trading volume of 10,000 or more.\n<br />\n<br />\nNote: Snapshot data is cleared at 3:30am EST and gets populated as data is received from the exchanges.\n",
      operationId: 'GetStocksSnapshotDirection',
    },
  })
  .get('/v2/ticks/stocks/nbbo/:ticker/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeprecatedGetHistoricStocksQuotesParams,
    query: V2Model.DeprecatedGetHistoricStocksQuotesQuery,
    response: { 200: V2Model.DeprecatedGetHistoricStocksQuotesResponse200, default: t.Void() },
    detail: {
      tags: ['stocks:quotes'],
      summary: 'Quotes (NBBO)',
      description: 'Get NBBO quotes for a given ticker symbol on a specified date.\n',
      operationId: 'DeprecatedGetHistoricStocksQuotes',
    },
  })
  .get('/v2/ticks/stocks/trades/:ticker/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeprecatedGetHistoricStocksTradesParams,
    query: V2Model.DeprecatedGetHistoricStocksTradesQuery,
    response: { 200: V2Model.DeprecatedGetHistoricStocksTradesResponse200, default: t.Void() },
    detail: {
      tags: ['stocks:trades'],
      summary: 'Trades',
      description: 'Get trades for a given ticker symbol on a specified date.\n',
      operationId: 'DeprecatedGetHistoricStocksTrades',
    },
  })
