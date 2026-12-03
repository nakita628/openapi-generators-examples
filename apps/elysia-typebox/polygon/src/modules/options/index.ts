import { Elysia } from 'elysia'
import { OptionsModel } from './model'

export const options = new Elysia()
  .get('/options/v1/admin-messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: OptionsModel.getOptionsV1AdminMessagesQuery,
    response: {
      200: OptionsModel.getOptionsV1AdminMessagesResponse200,
      400: OptionsModel.getOptionsV1AdminMessagesResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        "OPRA administrative messages: the free-text channel of the OPRA feed, carrying FLEX option prints and quotes, operational notices, and other messages that don't fit a fixed format. One record per OPRA Category C message, written once and never modified.",
      operationId: 'get_options_v1_admin-messages',
    },
  })
  .get('/options/v1/analytics', ({ query }) => { throw new Error('Not implemented') }, {
    query: OptionsModel.get_options_v1_analyticsQuery,
    response: {
      200: OptionsModel.get_options_v1_analyticsResponse200,
      400: OptionsModel.get_options_v1_analyticsResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        'Daily end-of-day greeks and implied volatility for every listed US options contract, with every input used to compute them.',
      operationId: 'get_options_v1_analytics',
    },
  })
  .get('/options/v1/analytics/expiration', ({ query }) => { throw new Error('Not implemented') }, {
    query: OptionsModel.get_options_v1_analytics_expirationQuery,
    response: {
      200: OptionsModel.get_options_v1_analytics_expirationResponse200,
      400: OptionsModel.get_options_v1_analytics_expirationResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        'Daily options analytics per underlying asset and expiration date: open interest, max pain, gamma exposure and delta exposure. Only standard contracts that deliver 100 shares count.',
      operationId: 'get_options_v1_analytics_expiration',
    },
  })
  .get('/options/v1/analytics/strike', ({ query }) => { throw new Error('Not implemented') }, {
    query: OptionsModel.get_options_v1_analytics_strikeQuery,
    response: {
      200: OptionsModel.get_options_v1_analytics_strikeResponse200,
      400: OptionsModel.get_options_v1_analytics_strikeResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        'Daily options analytics per underlying asset and strike price, summed over all expiration dates: open interest, gamma exposure and delta exposure. Only standard contracts that deliver 100 shares count.',
      operationId: 'get_options_v1_analytics_strike',
    },
  })
  .get('/options/v1/analytics/underlying', ({ query }) => { throw new Error('Not implemented') }, {
    query: OptionsModel.get_options_v1_analytics_underlyingQuery,
    response: {
      200: OptionsModel.get_options_v1_analytics_underlyingResponse200,
      400: OptionsModel.get_options_v1_analytics_underlyingResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        'Daily options analytics per underlying asset: open interest, put/call ratio, gamma exposure, delta exposure, the call and put walls, and the gamma flip. Only standard contracts that deliver 100 shares count.',
      operationId: 'get_options_v1_analytics_underlying',
    },
  })
  .get('/options/v1/exchanges', ({ query }) => { throw new Error('Not implemented') }, {
    query: OptionsModel.get_options_v1_exchangesQuery,
    response: {
      200: OptionsModel.get_options_v1_exchangesResponse200,
      400: OptionsModel.get_options_v1_exchangesResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        'US options exchanges and trading venues including traditional options exchanges (CBOE, ISE, etc.), Securities Information Processors (SIP), and other options market infrastructure for derivatives trading.',
      operationId: 'get_options_v1_exchanges',
    },
  })
  .get('/options/v1/open-interest', ({ query }) => { throw new Error('Not implemented') }, {
    query: OptionsModel.getOptionsV1OpenInterestQuery,
    response: {
      200: OptionsModel.getOptionsV1OpenInterestResponse200,
      400: OptionsModel.getOptionsV1OpenInterestResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        "Daily open interest for every US options contract as reported by OPRA, one row per contract per trading day, with the contract's underlying, type, expiration and strike.",
      operationId: 'get_options_v1_open-interest',
    },
  })
  .get('/options/v1/open-interest/underlying', ({ query }) => { throw new Error('Not implemented') }, {
    query: OptionsModel.getOptionsV1OpenInterestUnderlyingQuery,
    response: {
      200: OptionsModel.getOptionsV1OpenInterestUnderlyingResponse200,
      400: OptionsModel.getOptionsV1OpenInterestUnderlyingResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        "Daily open interest for US options rolled up across each underlying's whole chain, as reported by OPRA, with the call and put split.",
      operationId: 'get_options_v1_open-interest_underlying',
    },
  })
  .get('/options/v1/unusual-trades', ({ query }) => { throw new Error('Not implemented') }, {
    query: OptionsModel.getOptionsV1UnusualTradesQuery,
    response: {
      200: OptionsModel.getOptionsV1UnusualTradesResponse200,
      400: OptionsModel.getOptionsV1UnusualTradesResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        'Contains unusual trades for US options contracts, from real-time data for the most recent days and from historical trade records before that. A trade qualifies when its notional premium (price x size x 100) is $100,000 or more, when its size is 1,000 contracts or more, or when it is an intermarket sweep (condition 219). Cancels, late reports, and compression trades are excluded. The flags column lists every case the trade meets. Each record captures trade execution details including pricing, timing, and exchange information.',
      operationId: 'get_options_v1_unusual-trades',
    },
  })
  .get('/options/v3/quotes/:ticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OptionsModel.get_options_v3_quotes_tickerParams,
    query: OptionsModel.get_options_v3_quotes_tickerQuery,
    response: {
      200: OptionsModel.get_options_v3_quotes_tickerResponse200,
      400: OptionsModel.get_options_v3_quotes_tickerResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        'Contains NBBO (National Best Bid and Offer) quote records for US options contracts, capturing bid/ask prices, sizes, and exchange attribution at nanosecond precision.',
      operationId: 'get_options_v3_quotes_ticker',
    },
  })
  .get('/options/v3/trades/:ticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OptionsModel.get_options_v3_trades_tickerParams,
    query: OptionsModel.get_options_v3_trades_tickerQuery,
    response: {
      200: OptionsModel.get_options_v3_trades_tickerResponse200,
      400: OptionsModel.get_options_v3_trades_tickerResponse400,
    },
    detail: {
      tags: ['us_options'],
      description:
        'Contains individual trade transactions for US options contracts, capturing trade execution details including pricing, timing, and exchange information.',
      operationId: 'get_options_v3_trades_ticker',
    },
  })
