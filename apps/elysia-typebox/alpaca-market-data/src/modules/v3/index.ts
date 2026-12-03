import { Elysia, t } from 'elysia'
import {
  NextPageTokenSchema,
  StockV3BarSchema,
  StockV3BarsRespSchema,
  StockV3LatestBarsRespSchema,
  StockV3LatestQuotesRespSchema,
  StockV3LatestTradesRespSchema,
  StockV3QuoteSchema,
  StockV3QuotesRespSchema,
  StockV3SnapshotSchema,
  StockV3SnapshotsRespSchema,
  StockV3TradeSchema,
  StockV3TradesRespSchema,
  TimestampSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    NextPageToken: NextPageTokenSchema,
    StockV3Bar: StockV3BarSchema,
    StockV3BarsResp: StockV3BarsRespSchema,
    StockV3LatestBarsResp: StockV3LatestBarsRespSchema,
    StockV3LatestQuotesResp: StockV3LatestQuotesRespSchema,
    StockV3LatestTradesResp: StockV3LatestTradesRespSchema,
    StockV3Quote: StockV3QuoteSchema,
    StockV3QuotesResp: StockV3QuotesRespSchema,
    StockV3Snapshot: StockV3SnapshotSchema,
    StockV3SnapshotsResp: StockV3SnapshotsRespSchema,
    StockV3Trade: StockV3TradeSchema,
    StockV3TradesResp: StockV3TradesRespSchema,
    Timestamp: TimestampSchema,
  })
  .get('/v3/stocks/:feed/bars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.StockV3BarsParams,
    query: V3Model.StockV3BarsQuery,
    response: {
      200: 'StockV3BarsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock v3'],
      summary: 'Historical bars',
      description:
        "The historical bars API provides aggregates for a list of symbols between the specified times.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n\nDaily, weekly and monthly bars start at midnight in the market's time zone. Weekly bars start on the market's first trading day of the week.\n\nThe bars of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.\n",
      operationId: 'StockV3Bars',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v3/stocks/:feed/latest/bars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.StockV3LatestBarsParams,
    query: V3Model.StockV3LatestBarsQuery,
    response: {
      200: 'StockV3LatestBarsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock v3'],
      summary: 'Latest bars',
      description:
        'The latest bars endpoint provides the latest minute bar for the given symbols.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Latest bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
      operationId: 'StockV3LatestBars',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v3/stocks/:feed/latest/quotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.StockV3LatestQuotesParams,
    query: V3Model.StockV3LatestQuotesQuery,
    response: {
      200: 'StockV3LatestQuotesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock v3'],
      summary: 'Latest quotes',
      description:
        'The latest quotes endpoint provides the latest best bid and ask prices for the given symbols.\n',
      operationId: 'StockV3LatestQuotes',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v3/stocks/:feed/latest/trades', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.StockV3LatestTradesParams,
    query: V3Model.StockV3LatestTradesQuery,
    response: {
      200: 'StockV3LatestTradesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock v3'],
      summary: 'Latest trades',
      description: 'The latest trades endpoint provides the latest trade for the given symbols.\n',
      operationId: 'StockV3LatestTrades',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v3/stocks/:feed/quotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.StockV3QuotesParams,
    query: V3Model.StockV3QuotesQuery,
    response: {
      200: 'StockV3QuotesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock v3'],
      summary: 'Historical quotes',
      description:
        'The historical quotes API provides quote data for a list of symbols between the specified times.\n\nThe quotes of each symbol are sorted by timestamp. The order of symbols is not guaranteed. Continue with `next_page_token`.\n',
      operationId: 'StockV3Quotes',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v3/stocks/:feed/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.StockV3SnapshotsParams,
    query: V3Model.StockV3SnapshotsQuery,
    response: {
      200: 'StockV3SnapshotsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock v3'],
      summary: 'Snapshots',
      description:
        'The snapshot endpoint provides the latest trade, latest quote, minute bar, daily bar, and previous daily bar for each requested symbol.\n\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used. Trades, bars, and snapshots may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
      operationId: 'StockV3Snapshots',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v3/stocks/:feed/trades', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.StockV3TradesParams,
    query: V3Model.StockV3TradesQuery,
    response: {
      200: 'StockV3TradesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Stock v3'],
      summary: 'Historical trades',
      description:
        'The historical trades API provides trade data for a list of symbols between the specified times.\n\nThe trades of each symbol are sorted by timestamp. The order of symbols is not guaranteed. A page can contain one symbol when that symbol fills `page_size`. Continue with `next_page_token`.\n',
      operationId: 'StockV3Trades',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
