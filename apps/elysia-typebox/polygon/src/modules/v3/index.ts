import { Elysia, t } from 'elysia'
import { V3Model } from './model'

export const v3 = new Elysia()
  .get('/v3/quotes/:optionsTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.QuotesFxParams,
    query: V3Model.QuotesFxQuery,
    response: { 200: V3Model.QuotesFxResponse200 },
    detail: {
      tags: ['fx:quotes'],
      summary: 'Quotes (BBO)',
      description: 'Get BBO quotes for a ticker symbol in a given time range.',
      operationId: 'QuotesFx',
    },
  })
  .get('/v3/quotes/:optionsTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.QuotesOptionsParams,
    query: V3Model.QuotesOptionsQuery,
    response: { 200: V3Model.QuotesOptionsResponse200 },
    detail: {
      tags: ['options:quotes'],
      summary: 'Quotes',
      description: 'Get quotes for an options ticker symbol in a given time range.',
      operationId: 'QuotesOptions',
    },
  })
  .get('/v3/quotes/:optionsTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.QuotesParams,
    query: V3Model.QuotesQuery,
    response: { 200: V3Model.QuotesResponse200 },
    detail: {
      tags: ['stocks:quotes'],
      summary: 'Quotes (NBBO)',
      description: 'Get NBBO quotes for a ticker symbol in a given time range.',
      operationId: 'Quotes',
    },
  })
  .get('/v3/reference/conditions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.ListConditionsQuery,
    response: {
      200: V3Model.ListConditionsResponse200,
      400: V3Model.ListConditionsResponse400,
      default: V3Model.ListConditionsResponsedefault,
    },
    detail: {
      tags: ['reference:conditions'],
      summary: 'Conditions',
      description: 'List all conditions that Massive uses.',
      operationId: 'ListConditions',
    },
  })
  .get('/v3/reference/dividends', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.ListDividendsQuery,
    response: { 200: V3Model.ListDividendsResponse200 },
    detail: {
      tags: ['reference:dividends'],
      summary: 'Dividends v3',
      description:
        'Get a list of historical cash dividends, including the ticker symbol,\ndeclaration date, ex-dividend date, record date, pay date, frequency,\nand amount.',
      operationId: 'ListDividends',
    },
  })
  .get('/v3/reference/exchanges', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.ListExchangesQuery,
    response: {
      200: V3Model.ListExchangesResponse200,
      400: V3Model.ListExchangesResponse400,
      default: V3Model.ListExchangesResponsedefault,
    },
    detail: {
      tags: ['reference:exchanges'],
      summary: 'Exchanges',
      description: 'List all exchanges that Massive knows about.',
      operationId: 'ListExchanges',
    },
  })
  .get('/v3/reference/options/contracts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.ListOptionsContractsQuery,
    response: { 200: V3Model.ListOptionsContractsResponse200 },
    detail: {
      tags: ['reference:options:contracts:list'],
      summary: 'Options Contracts',
      description:
        'Query for historical options contracts. This provides both active and expired options contracts.',
      operationId: 'ListOptionsContracts',
    },
  })
  .get('/v3/reference/options/contracts/:options_ticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.GetOptionsContractParams,
    query: V3Model.GetOptionsContractQuery,
    response: { 200: V3Model.GetOptionsContractResponse200 },
    detail: {
      tags: ['reference:options:contract'],
      summary: 'Options Contract',
      description: 'Get an options contract',
      operationId: 'GetOptionsContract',
    },
  })
  .get('/v3/reference/splits', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.ListStockSplitsQuery,
    response: { 200: V3Model.ListStockSplitsResponse200 },
    detail: {
      tags: ['reference:stocks'],
      summary: 'Stock Splits v3',
      description:
        'Get a list of historical stock splits, including the ticker symbol, the execution date, and the factors of the split ratio.',
      operationId: 'ListStockSplits',
    },
  })
  .get('/v3/reference/tickers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.ListTickersQuery,
    response: { 200: V3Model.ListTickersResponse200, 401: t.Void() },
    detail: {
      tags: ['reference:tickers:list'],
      summary: 'Tickers',
      description:
        'Query all ticker symbols which are supported by Massive. This API currently includes Stocks/Equities, Indices, Forex, and Crypto.',
      operationId: 'ListTickers',
    },
  })
  .get('/v3/reference/tickers/types', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.ListTickerTypesQuery,
    response: {
      200: V3Model.ListTickerTypesResponse200,
      400: V3Model.ListTickerTypesResponse400,
      default: V3Model.ListTickerTypesResponsedefault,
    },
    detail: {
      tags: ['reference:tickers:types'],
      summary: 'Ticker Types',
      description: 'List all ticker types that Massive has.',
      operationId: 'ListTickerTypes',
    },
  })
  .get('/v3/reference/tickers/:ticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.GetTickerParams,
    query: V3Model.GetTickerQuery,
    response: { 200: V3Model.GetTickerResponse200, 401: t.Void() },
    detail: {
      tags: ['reference:tickers:get'],
      summary: 'Ticker Details v3',
      description:
        'Get a single ticker supported by Massive. This response will have detailed information about the ticker and the company behind it.',
      operationId: 'GetTicker',
    },
  })
  .get('/v3/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.SnapshotsQuery,
    response: { 200: V3Model.SnapshotsResponse200 },
    detail: {
      tags: [],
      summary: 'Universal Snapshot',
      description: 'Get snapshots for assets of all types',
      operationId: 'Snapshots',
    },
  })
  .get('/v3/snapshot/indices', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.IndicesSnapshotQuery,
    response: { 200: V3Model.IndicesSnapshotResponse200 },
    detail: {
      tags: ['indices:snapshot'],
      summary: 'Indices Snapshot',
      description: 'Get a Snapshot of indices data for said tickers',
      operationId: 'IndicesSnapshot',
    },
  })
  .get('/v3/snapshot/options/:underlyingAsset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.OptionsChainParams,
    query: V3Model.OptionsChainQuery,
    response: { 200: V3Model.OptionsChainResponse200 },
    detail: {
      tags: ['options:snapshot'],
      summary: 'Options Chain',
      description: 'Get the snapshot of all options contracts for an underlying ticker.',
      operationId: 'OptionsChain',
    },
  })
  .get('/v3/snapshot/options/:underlyingAsset/:optionContract', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.OptionContractParams,
    response: { 200: V3Model.OptionContractResponse200 },
    detail: {
      tags: ['options:snapshot'],
      summary: 'Option Contract',
      description: 'Get the snapshot of an option contract for a stock equity.',
      operationId: 'OptionContract',
    },
  })
  .get('/v3/trades/:optionsTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.TradesCryptoParams,
    query: V3Model.TradesCryptoQuery,
    response: { 200: V3Model.TradesCryptoResponse200 },
    detail: {
      tags: ['crypto:trades'],
      summary: 'Trades',
      description: 'Get trades for a crypto ticker symbol in a given time range.',
      operationId: 'TradesCrypto',
    },
  })
  .get('/v3/trades/:optionsTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.TradesOptionsParams,
    query: V3Model.TradesOptionsQuery,
    response: { 200: V3Model.TradesOptionsResponse200 },
    detail: {
      tags: ['options:trades'],
      summary: 'Trades',
      description: 'Get trades for an options ticker symbol in a given time range.',
      operationId: 'TradesOptions',
    },
  })
  .get('/v3/trades/:optionsTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.TradesParams,
    query: V3Model.TradesQuery,
    response: { 200: V3Model.TradesResponse200 },
    detail: {
      tags: ['stocks:trades'],
      summary: 'Trades',
      description: 'Get trades for a ticker symbol in a given time range.',
      operationId: 'Trades',
    },
  })
