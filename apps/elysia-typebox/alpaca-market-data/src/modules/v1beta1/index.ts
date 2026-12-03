import { Elysia, t } from 'elysia'
import {
  FixedIncomeLatestPricesRespSchema,
  FixedIncomeLatestQuotesRespSchema,
  FixedIncomePriceSchema,
  FixedIncomeQuoteSchema,
  MarketTypeSchema,
  MostActiveSchema,
  MostActivesRespSchema,
  MoverSchema,
  MoversRespSchema,
  NewsSchema,
  NewsImageSchema,
  NewsRespSchema,
  NextPageTokenSchema,
  OptionBarSchema,
  OptionBarsRespSchema,
  OptionConditionsSchema,
  OptionExchangesSchema,
  OptionGreeksSchema,
  OptionLatestQuotesRespSchema,
  OptionLatestTradesRespSchema,
  OptionQuoteSchema,
  OptionSnapshotSchema,
  OptionSnapshotsRespSchema,
  OptionTradeSchema,
  OptionTradesRespSchema,
  TimestampSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    FixedIncomeLatestPricesResp: FixedIncomeLatestPricesRespSchema,
    FixedIncomeLatestQuotesResp: FixedIncomeLatestQuotesRespSchema,
    FixedIncomePrice: FixedIncomePriceSchema,
    FixedIncomeQuote: FixedIncomeQuoteSchema,
    MarketType: MarketTypeSchema,
    MostActive: MostActiveSchema,
    MostActivesResp: MostActivesRespSchema,
    Mover: MoverSchema,
    MoversResp: MoversRespSchema,
    News: NewsSchema,
    NewsImage: NewsImageSchema,
    NewsResp: NewsRespSchema,
    NextPageToken: NextPageTokenSchema,
    OptionBar: OptionBarSchema,
    OptionBarsResp: OptionBarsRespSchema,
    OptionConditions: OptionConditionsSchema,
    OptionExchanges: OptionExchangesSchema,
    OptionGreeks: OptionGreeksSchema,
    OptionLatestQuotesResp: OptionLatestQuotesRespSchema,
    OptionLatestTradesResp: OptionLatestTradesRespSchema,
    OptionQuote: OptionQuoteSchema,
    OptionSnapshot: OptionSnapshotSchema,
    OptionSnapshotsResp: OptionSnapshotsRespSchema,
    OptionTrade: OptionTradeSchema,
    OptionTradesResp: OptionTradesRespSchema,
    Timestamp: TimestampSchema,
  })
  .get('/v1beta1/events/corporate-actions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.SubscribeToCorporateActionsEventsSSEQuery,
    headers: V1beta1Model.SubscribeToCorporateActionsEventsSSEHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Corporate actions'],
      summary: 'Subscribe to Corporate Actions Events (SSE)',
      description:
        'Server-Sent Events (SSE) stream that delivers every corporate-action mutation (`insert` / `update` / `delete`) across all supported CA types on a single long-lived `text/event-stream` connection. When `since`, `since_id`, or the `Last-Event-Id` reconnect header is provided, historical events are replayed first; otherwise only live events are pushed.\n\nEach event carries an `event_type` discriminator that selects the shape of the `ca` payload -- see the [`corporate_action_event`](#/components/schemas/corporate_action_event) schema for the mapping to each per-type schema. The same underlying data is available on demand via [`GET /v1/corporate-actions`](#operation/CorporateActions).\n',
      operationId: 'SubscribeToCorporateActionsEventsSSE',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/fixed_income/latest/prices', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.FixedIncomeLatestPricesQuery,
    response: {
      200: 'FixedIncomeLatestPricesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Fixed income'],
      summary: 'Latest prices',
      description:
        'This endpoint returns the latest prices for the given fixed income securities.\n',
      operationId: 'FixedIncomeLatestPrices',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/fixed_income/latest/quotes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.FixedIncomeLatestQuotesQuery,
    response: {
      200: 'FixedIncomeLatestQuotesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Fixed income'],
      summary: 'Latest quotes',
      description:
        'This endpoint returns the latest quotes for the given fixed income securities.\n',
      operationId: 'FixedIncomeLatestQuotes',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/logos/:symbol', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.LogosParams,
    query: V1beta1Model.LogosQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Logos'],
      summary: 'Logos',
      description: 'Get the image of the company logo for the given symbol.',
      operationId: 'Logos',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/news', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.NewsQuery,
    response: {
      200: 'NewsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['News'],
      summary: 'News articles',
      description:
        'Returns the latest news articles across stocks and crypto. By default, returns the latest 10 news articles.\n',
      operationId: 'News',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/options/bars', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.optionBarsQuery,
    response: {
      200: 'OptionBarsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Option'],
      summary: 'Historical bars',
      description:
        'The historical option bars API provides aggregates for a list of option symbols between the specified dates.\n\nThe returned results are sorted by symbol first, then by bar timestamp.\nThis means that you are likely to see only one symbol in your first response if there are enough bars for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any bars were found for them.',
      operationId: 'optionBars',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/options/meta/conditions/:ticktype', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.OptionMetaConditionsParams,
    response: {
      200: 'OptionConditions',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Option'],
      summary: 'Condition codes',
      description: 'Returns the mapping between the condition codes and names.',
      operationId: 'OptionMetaConditions',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/options/meta/exchanges', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'OptionExchanges',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Option'],
      summary: 'Exchange codes',
      description:
        'Returns the mapping between the option exchange codes and the corresponding exchange names.',
      operationId: 'OptionMetaExchanges',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/options/quotes/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.OptionLatestQuotesQuery,
    response: {
      200: 'OptionLatestQuotesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Option'],
      summary: 'Latest quotes',
      description:
        'The latest multi-quotes endpoint provides the latest bid and ask prices for each given contract symbol.\n',
      operationId: 'OptionLatestQuotes',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/options/snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.OptionSnapshotsQuery,
    response: {
      200: 'OptionSnapshotsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Option'],
      summary: 'Snapshots',
      description:
        'The snapshots endpoint provides the latest trade, latest quote and greeks for each given contract symbol.\n',
      operationId: 'OptionSnapshots',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/options/snapshots/:underlying_symbol', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.OptionChainParams,
    query: V1beta1Model.OptionChainQuery,
    response: {
      200: 'OptionSnapshotsResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Option'],
      summary: 'Option chain',
      description:
        'The option chain endpoint provides the latest trade, latest quote, and greeks for each contract symbol of the underlying symbol.\n',
      operationId: 'OptionChain',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/options/trades', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.OptionTradesQuery,
    response: {
      200: 'OptionTradesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Option'],
      summary: 'Historical trades',
      description:
        'The historical option trades API provides trade data for a list of contract symbols between the specified dates.\n\nThe returned results are sorted by symbol first then by trade timestamp.\nThis means that you are likely to see only one symbol in your first response if there are enough trades for that symbol to hit the limit you requested.\n\nIn these situations, if you keep requesting again with the `next_page_token` from the previous response, you will eventually reach the other symbols if any trades were found for them.',
      operationId: 'OptionTrades',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/options/trades/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.OptionLatestTradesQuery,
    response: {
      200: 'OptionLatestTradesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Option'],
      summary: 'Latest trades',
      description:
        'The latest multi-trades endpoint provides the latest historical trade data for multiple given contract symbols.\n',
      operationId: 'OptionLatestTrades',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/screener/:market_type/movers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.MoversParams,
    query: V1beta1Model.MoversQuery,
    response: {
      200: 'MoversResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Screener'],
      summary: 'Top market movers',
      description:
        "Returns the top market movers (gainers and losers) based on real time SIP data.\nThe change for each symbol is calculated from the previous closing price and the latest closing price.\n\nFor stocks, the endpoint resets at market open. Until then, it shows the previous market day's movers.\nThe data is split-adjusted. Only tradable symbols in exchanges are included.\n\nFor crypto, the endpoint resets at midnight.",
      operationId: 'Movers',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
  .get('/v1beta1/screener/stocks/most-actives', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.MostActivesQuery,
    response: {
      200: 'MostActivesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Screener'],
      summary: 'Most active stocks',
      description:
        'Returns the most active stocks by volume or trade count based on real time SIP data. By default, returns the top 10 symbols by volume.\n',
      operationId: 'MostActives',
      security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    },
  })
