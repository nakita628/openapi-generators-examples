import { Elysia, t } from 'elysia'
import {
  CryptoBarSchema,
  CryptoBarsRespSchema,
  CryptoLatestBarsRespSchema,
  CryptoLatestOrderbooksRespSchema,
  CryptoLatestQuotesRespSchema,
  CryptoLatestTradesRespSchema,
  CryptoOrderbookSchema,
  CryptoOrderbookEntrySchema,
  CryptoQuoteSchema,
  CryptoQuotesRespSchema,
  CryptoSnapshotSchema,
  CryptoSnapshotsRespSchema,
  CryptoTakerSideSchema,
  CryptoTradeSchema,
  CryptoTradesRespSchema,
  NextPageTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { V1beta3Model } from './model'

export const v1beta3 = new Elysia()
  .model({
    CryptoBar: CryptoBarSchema,
    CryptoBarsResp: CryptoBarsRespSchema,
    CryptoLatestBarsResp: CryptoLatestBarsRespSchema,
    CryptoLatestOrderbooksResp: CryptoLatestOrderbooksRespSchema,
    CryptoLatestQuotesResp: CryptoLatestQuotesRespSchema,
    CryptoLatestTradesResp: CryptoLatestTradesRespSchema,
    CryptoOrderbook: CryptoOrderbookSchema,
    CryptoOrderbookEntry: CryptoOrderbookEntrySchema,
    CryptoQuote: CryptoQuoteSchema,
    CryptoQuotesResp: CryptoQuotesRespSchema,
    CryptoSnapshot: CryptoSnapshotSchema,
    CryptoSnapshotsResp: CryptoSnapshotsRespSchema,
    CryptoTakerSide: CryptoTakerSideSchema,
    CryptoTrade: CryptoTradeSchema,
    CryptoTradesResp: CryptoTradesRespSchema,
    NextPageToken: NextPageTokenSchema,
    Timestamp: TimestampSchema,
  })
  .get('/v1beta3/crypto/:loc/bars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.CryptoBarsParams,
    query: V1beta3Model.CryptoBarsQuery,
    response: {
      200: 'CryptoBarsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Crypto'],
      summary: 'Historical bars',
      description:
        'The crypto bars API provides historical aggregates for a list of crypto symbols between the specified dates.\n',
      operationId: 'CryptoBars',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta3/crypto/:loc/latest/bars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.CryptoLatestBarsParams,
    query: V1beta3Model.CryptoLatestBarsQuery,
    response: {
      200: 'CryptoLatestBarsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Crypto'],
      summary: 'Latest bars',
      description:
        'The latest multi-bars endpoint returns the latest minute-aggregated historical bar data for each of the crypto symbols provided.\n',
      operationId: 'CryptoLatestBars',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta3/crypto/:loc/latest/orderbooks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.CryptoLatestOrderbooksParams,
    query: V1beta3Model.CryptoLatestOrderbooksQuery,
    response: {
      200: 'CryptoLatestOrderbooksResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Crypto'],
      summary: 'Latest orderbook',
      description:
        'The latest orderbook endpoint returns the latest bid and ask orderbook for the crypto symbols provided.\n',
      operationId: 'CryptoLatestOrderbooks',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta3/crypto/:loc/latest/quotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.CryptoLatestQuotesParams,
    query: V1beta3Model.CryptoLatestQuotesQuery,
    response: {
      200: 'CryptoLatestQuotesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Crypto'],
      summary: 'Latest quotes',
      description:
        'The latest quotes endpoint returns the latest bid and ask prices for the crypto symbols provided.\n',
      operationId: 'CryptoLatestQuotes',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta3/crypto/:loc/latest/trades', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.CryptoLatestTradesParams,
    query: V1beta3Model.CryptoLatestTradesQuery,
    response: {
      200: 'CryptoLatestTradesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Crypto'],
      summary: 'Latest trades',
      description:
        'The latest trades endpoint returns the latest trade data for the crypto symbols provided.\n',
      operationId: 'CryptoLatestTrades',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta3/crypto/:loc/quotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.CryptoQuotesParams,
    query: V1beta3Model.CryptoQuotesQuery,
    response: {
      200: 'CryptoQuotesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Crypto'],
      summary: 'Historical quotes',
      description:
        'The crypto quotes API provides historical quote data for a list of crypto symbols between the specified dates.\nThe oldest date to retrieve historical quotes of us-1 location is 14th October, 2025 12AM UTC.',
      operationId: 'CryptoQuotes',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta3/crypto/:loc/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.CryptoSnapshotsParams,
    query: V1beta3Model.CryptoSnapshotsQuery,
    response: {
      200: 'CryptoSnapshotsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Crypto'],
      summary: 'Snapshots',
      description:
        'The snapshots endpoint returns the latest trade, latest quote, latest minute bar, latest daily bar, and previous daily bar data for crypto symbols.\n',
      operationId: 'CryptoSnapshots',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta3/crypto/:loc/trades', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta3Model.CryptoTradesParams,
    query: V1beta3Model.CryptoTradesQuery,
    response: {
      200: 'CryptoTradesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Crypto'],
      summary: 'Historical trades',
      description:
        'The crypto trades API provides historical trade data for a list of crypto symbols between the specified dates.\n',
      operationId: 'CryptoTrades',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
