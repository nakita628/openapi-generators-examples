import { Elysia, t } from 'elysia'
import {
  DateSchema,
  NextPageTokenSchema,
  StockAuctionSchema,
  StockAuctionsRespSchema,
  StockAuctionsRespSingleSchema,
  StockBarSchema,
  StockBarsRespSchema,
  StockBarsRespSingleSchema,
  StockConditionsSchema,
  StockDailyAuctionsSchema,
  StockExchangesSchema,
  StockLatestBarsRespSchema,
  StockLatestBarsRespSingleSchema,
  StockLatestQuotesRespSchema,
  StockLatestQuotesRespSingleSchema,
  StockLatestTradesRespSchema,
  StockLatestTradesRespSingleSchema,
  StockQuoteSchema,
  StockQuotesRespSchema,
  StockQuotesRespSingleSchema,
  StockSnapshotSchema,
  StockSnapshotsRespSchema,
  StockSnapshotsRespSingleSchema,
  StockTapeSchema,
  StockTradeSchema,
  StockTradeUpdateSchema,
  StockTradesRespSchema,
  StockTradesRespSingleSchema,
  TimestampSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    Date: DateSchema,
    NextPageToken: NextPageTokenSchema,
    StockAuction: StockAuctionSchema,
    StockAuctionsResp: StockAuctionsRespSchema,
    StockAuctionsRespSingle: StockAuctionsRespSingleSchema,
    StockBar: StockBarSchema,
    StockBarsResp: StockBarsRespSchema,
    StockBarsRespSingle: StockBarsRespSingleSchema,
    StockConditions: StockConditionsSchema,
    StockDailyAuctions: StockDailyAuctionsSchema,
    StockExchanges: StockExchangesSchema,
    StockLatestBarsResp: StockLatestBarsRespSchema,
    StockLatestBarsRespSingle: StockLatestBarsRespSingleSchema,
    StockLatestQuotesResp: StockLatestQuotesRespSchema,
    StockLatestQuotesRespSingle: StockLatestQuotesRespSingleSchema,
    StockLatestTradesResp: StockLatestTradesRespSchema,
    StockLatestTradesRespSingle: StockLatestTradesRespSingleSchema,
    StockQuote: StockQuoteSchema,
    StockQuotesResp: StockQuotesRespSchema,
    StockQuotesRespSingle: StockQuotesRespSingleSchema,
    StockSnapshot: StockSnapshotSchema,
    StockSnapshotsResp: StockSnapshotsRespSchema,
    StockSnapshotsRespSingle: StockSnapshotsRespSingleSchema,
    StockTape: StockTapeSchema,
    StockTrade: StockTradeSchema,
    StockTradeUpdate: StockTradeUpdateSchema,
    StockTradesResp: StockTradesRespSchema,
    StockTradesRespSingle: StockTradesRespSingleSchema,
    Timestamp: TimestampSchema,
  })
  .get('/v2/stocks/:symbol/auctions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.StockAuctionSingleParams,
    query: V2Model.StockAuctionSingleQuery,
    headers: V2Model.StockAuctionSingleHeaders,
    response: {
      200: 'StockAuctionsRespSingle',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Historical auctions (single)',
      description:
        'The historical auctions endpoint provides auction prices for the given stock symbol between the specified dates.\n',
      operationId: 'StockAuctionSingle',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/:symbol/bars', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.StockBarSingleParams,
    query: V2Model.StockBarSingleQuery,
    headers: V2Model.StockBarSingleHeaders,
    response: {
      200: 'StockBarsRespSingle',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Historical bars (single symbol)',
      description:
        'The historical stock bars API provides aggregates for the stock symbol between the specified dates.',
      operationId: 'StockBarSingle',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/:symbol/bars/latest', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.StockLatestBarSingleParams,
    query: V2Model.StockLatestBarSingleQuery,
    headers: V2Model.StockLatestBarSingleHeaders,
    response: {
      200: 'StockLatestBarsRespSingle',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Latest bar (single symbol)',
      description:
        'The latest bar endpoint returns the latest minute bar for the given ticker symbol.\n',
      operationId: 'StockLatestBarSingle',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/:symbol/quotes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.StockQuoteSingleParams,
    query: V2Model.StockQuoteSingleQuery,
    headers: V2Model.StockQuoteSingleHeaders,
    response: {
      200: 'StockQuotesRespSingle',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Historical quotes (single symbol)',
      description:
        'The historical stock quotes API provides quote data for a stock symbol between the specified dates.',
      operationId: 'StockQuoteSingle',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/:symbol/quotes/latest', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.StockLatestQuoteSingleParams,
    query: V2Model.StockLatestQuoteSingleQuery,
    headers: V2Model.StockLatestQuoteSingleHeaders,
    response: {
      200: 'StockLatestQuotesRespSingle',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Latest quote (single symbol)',
      description:
        'The latest quote endpoint provides the latest best bid and ask prices for a given ticker symbol.\n',
      operationId: 'StockLatestQuoteSingle',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/:symbol/snapshot', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.StockSnapshotSingleParams,
    query: V2Model.StockSnapshotSingleQuery,
    headers: V2Model.StockSnapshotSingleHeaders,
    response: {
      200: 'StockSnapshotsRespSingle',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Snapshot (single symbol)',
      description:
        'The snapshot endpoint provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar data for a given ticker symbol.\n',
      operationId: 'StockSnapshotSingle',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/:symbol/trades', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.StockTradeSingleParams,
    query: V2Model.StockTradeSingleQuery,
    headers: V2Model.StockTradeSingleHeaders,
    response: {
      200: 'StockTradesRespSingle',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Historical trades (single symbol)',
      description:
        'The historical stock trades API provides trade data for a stock symbol between the specified dates.',
      operationId: 'StockTradeSingle',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/:symbol/trades/latest', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.StockLatestTradeSingleParams,
    query: V2Model.StockLatestTradeSingleQuery,
    headers: V2Model.StockLatestTradeSingleHeaders,
    response: {
      200: 'StockLatestTradesRespSingle',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Latest trade (single symbol)',
      description:
        'The latest trade endpoint provides the latest trade for the given ticker symbol.\n\nTrades with any conditions that causes them to not update the bar price are excluded. For example a trade with condition `I` (odd lot) will never appear on this endpoint. You can find the complete list of excluded conditions in [this FAQ](https://docs.alpaca.markets/docs/market-data-faq#how-are-bars-aggregated).',
      operationId: 'StockLatestTradeSingle',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/auctions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.StockAuctionsQuery,
    headers: V2Model.StockAuctionsHeaders,
    response: {
      200: 'StockAuctionsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Historical auctions',
      description:
        'The historical auctions endpoint provides auction prices for a list of stock symbols between the specified dates.\n',
      operationId: 'StockAuctions',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/bars', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.StockBarsQuery,
    headers: V2Model.StockBarsHeaders,
    response: {
      200: 'StockBarsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Historical bars',
      description:
        'The historical stock bars API provides aggregates for a list of stock symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by bar timestamp. This means that you are likely to see only one symbol in your first response if there are enough bars for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any bars were found for them.',
      operationId: 'StockBars',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/bars/latest', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.StockLatestBarsQuery,
    headers: V2Model.StockLatestBarsHeaders,
    response: {
      200: 'StockLatestBarsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Latest bars',
      description:
        'The latest bars endpoint provides the latest minute bar for the given ticker symbols.\n',
      operationId: 'StockLatestBars',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/meta/conditions/:ticktype', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.StockMetaConditionsParams,
    query: V2Model.StockMetaConditionsQuery,
    headers: V2Model.StockMetaConditionsHeaders,
    response: {
      200: 'StockConditions',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Condition codes',
      description: 'Returns the mapping between the condition codes and names.',
      operationId: 'StockMetaConditions',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/meta/exchanges', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.StockMetaExchangesHeaders,
    response: {
      200: 'StockExchanges',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Exchange codes',
      description:
        'Returns the mapping between the stock exchange codes and the corresponding exchange names.\n',
      operationId: 'StockMetaExchanges',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/quotes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.StockQuotesQuery,
    headers: V2Model.StockQuotesHeaders,
    response: {
      200: 'StockQuotesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Historical quotes',
      description:
        'The historical stock quotes API provides quote data for a list of stock symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by the quote timestamp. This means that you are likely to see only one symbol in your first response if there are enough quotes for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any quotes were found for them.',
      operationId: 'StockQuotes',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/quotes/latest', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.StockLatestQuotesQuery,
    headers: V2Model.StockLatestQuotesHeaders,
    response: {
      200: 'StockLatestQuotesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Latest quotes',
      description:
        'The latest quotes endpoint provides the latest best bid and ask prices for the given ticker symbols.\n',
      operationId: 'StockLatestQuotes',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/snapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.StockSnapshotsQuery,
    headers: V2Model.StockSnapshotsHeaders,
    response: {
      200: 'StockSnapshotsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Snapshots',
      description:
        'The snapshot endpoint for multiple tickers provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar data for each given ticker symbol.\n',
      operationId: 'StockSnapshots',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/trades', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.StockTradesQuery,
    headers: V2Model.StockTradesHeaders,
    response: {
      200: 'StockTradesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Historical trades',
      description:
        'The historical stock trades API provides trade data for a list of stock symbols between the specified dates.\n\nThe returned results are sorted by symbol first then by trade timestamp. This means that you are likely to see only one symbol in your first response if there are enough trades for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any trades were found for them.',
      operationId: 'StockTrades',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v2/stocks/trades/latest', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.StockLatestTradesQuery,
    headers: V2Model.StockLatestTradesHeaders,
    response: {
      200: 'StockLatestTradesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock'],
      summary: 'Latest trades',
      description:
        'The latest trades endpoint provides the latest trades for the given ticker symbols.\n\nTrades with any conditions that causes them to not update the bar price are excluded. For example a trade with condition `I` (odd lot) will never appear on this endpoint. You can find the complete list of excluded conditions in [this FAQ](https://docs.alpaca.markets/docs/market-data-faq#how-are-bars-aggregated).',
      operationId: 'StockLatestTrades',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
