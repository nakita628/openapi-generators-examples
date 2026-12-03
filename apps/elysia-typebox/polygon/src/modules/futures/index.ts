import { Elysia } from 'elysia'
import { FuturesModel } from './model'

export const futures = new Elysia()
  .get('/futures/v1/aggs/:ticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FuturesModel.AggregatesV1Params,
    query: FuturesModel.AggregatesV1Query,
    response: { 200: FuturesModel.AggregatesV1Response200 },
    detail: {
      tags: ['futures:aggregates'],
      summary: 'Aggregates',
      description: 'Get aggregates for a contract in a given time range.',
      operationId: 'AggregatesV1',
    },
  })
  .get('/futures/v1/contracts', ({ query }) => { throw new Error('Not implemented') }, {
    query: FuturesModel.get_futures_v1_contractsQuery,
    response: {
      200: FuturesModel.get_futures_v1_contractsResponse200,
      400: FuturesModel.get_futures_v1_contractsResponse400,
    },
    detail: {
      tags: ['us_futures'],
      summary: 'futures contracts API',
      description:
        'The Contracts API provides a single source for discovering all listed futures contracts and retrieving complete contract specifications. You can query the full contract index with filters for product code, trade dates, active status, and date, returning key attributes such as ticker, first and last trade dates, days to maturity, exchange code, and order quantity limits in paginated form. The same API also returns the full specification for a single contract, including settlement dates, tick sizes, and other trading and risk related fields. Point-in-time lookups allow you to reconstruct the exact contract definition that applied on any given day.\n\nUse Cases: Historical research, trading system integration, portfolio workflows, risk management.',
      operationId: 'get_futures_v1_contracts',
    },
  })
  .get('/futures/v1/exchanges', ({ query }) => { throw new Error('Not implemented') }, {
    query: FuturesModel.get_futures_v1_exchangesQuery,
    response: {
      200: FuturesModel.get_futures_v1_exchangesResponse200,
      400: FuturesModel.get_futures_v1_exchangesResponse400,
    },
    detail: {
      tags: ['us_futures'],
      description:
        'US futures exchanges and trading venues including major derivatives exchanges (CME, CBOT, NYMEX, COMEX) and other futures market infrastructure for commodity, financial, and other derivative contract trading.',
      operationId: 'get_futures_v1_exchanges',
    },
  })
  .get('/futures/v1/market-status', ({ query }) => { throw new Error('Not implemented') }, {
    query: FuturesModel.getFuturesV1MarketStatusQuery,
    response: {
      200: FuturesModel.getFuturesV1MarketStatusResponse200,
      400: FuturesModel.getFuturesV1MarketStatusResponse400,
    },
    detail: {
      tags: ['us_futures'],
      summary: 'Market Status API',
      description:
        'Retrieve the current market status for a specific product or products. This endpoint returns real-time indicators, such as open, pause, close, for futures products, along with the corresponding exchange and product codes and an evaluation timestamp. This information enables users to monitor operational conditions and adjust their trading strategies accordingly.\n\nUse Cases: Real-time monitoring, algorithm scheduling, UI updates, operational planning.',
      operationId: 'get_futures_v1_market-status',
    },
  })
  .get('/futures/v1/products', ({ query }) => { throw new Error('Not implemented') }, {
    query: FuturesModel.get_futures_v1_productsQuery,
    response: {
      200: FuturesModel.get_futures_v1_productsResponse200,
      400: FuturesModel.get_futures_v1_productsResponse400,
    },
    detail: {
      tags: ['us_futures'],
      summary: 'Futures Products API',
      description:
        'The Products API is a unified source for discovering all supported futures products and retrieving full product specifications. It returns the complete product universe with product codes, names, exchange identifiers, sector and asset class classifications, product type, settlement method, and pricing and quotation details. You can filter by name, exchange, sector, asset class, product type, or date to capture the product set or product definition that existed at a specific point in time. It also retrieves the full specification for a single product, supporting accurate system configuration, analytics, trading workflows, and historical reconciliation.\n\nUse Cases: Product specification, historical product checks, risk management, trading system integration.',
      operationId: 'get_futures_v1_products',
    },
  })
  .get('/futures/v1/quotes/:ticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FuturesModel.get_futures_v1_quotes_tickerParams,
    query: FuturesModel.get_futures_v1_quotes_tickerQuery,
    response: {
      200: FuturesModel.get_futures_v1_quotes_tickerResponse200,
      400: FuturesModel.get_futures_v1_quotes_tickerResponse400,
    },
    detail: {
      tags: ['us_futures'],
      description:
        'Retrieve quote data for a specified futures contract ticker. Each record includes the best bid and offer prices, sizes, and timestamps, reflecting the prevailing quote environment at each moment. This endpoint supports detailed analysis of price dynamics and liquidity conditions to inform trading decisions and market research.\n\nUse Cases: Liquidity analysis, price discovery, trading strategy refinement, market research.',
      operationId: 'get_futures_v1_quotes_ticker',
    },
  })
  .get('/futures/v1/schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: FuturesModel.get_futures_v1_schedulesQuery,
    response: {
      200: FuturesModel.get_futures_v1_schedulesResponse200,
      400: FuturesModel.get_futures_v1_schedulesResponse400,
    },
    detail: {
      tags: ['us_futures'],
      summary: 'Futures Schedules API',
      description:
        'The Schedules API provides a unified way to retrieve trading schedules for futures markets, returning precise session open and close times, intraday breaks, and any adjustments for holidays or special events. You can filter schedules by session_end_date or retrieve the schedule for a single product using its product code. All times are returned in Coordinated Universal Time (UTC), making it straightforward to align trading, execution, and operational workflows across systems.\n\nUse Cases: Schedule planning, market analysis, strategy alignment, risk and operations management.',
      operationId: 'get_futures_v1_schedules',
    },
  })
  .get('/futures/v1/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: FuturesModel.get_futures_v1_snapshotQuery,
    response: {
      200: FuturesModel.get_futures_v1_snapshotResponse200,
      400: FuturesModel.get_futures_v1_snapshotResponse400,
    },
    detail: {
      tags: ['us_futures'],
      summary: 'futures_snapshot_v1 API',
      description: 'Retrieve a snapshot of the most recent futures contract data.',
      operationId: 'get_futures_v1_snapshot',
    },
  })
  .get('/futures/v1/trades/:ticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FuturesModel.get_futures_v1_trades_tickerParams,
    query: FuturesModel.get_futures_v1_trades_tickerQuery,
    response: {
      200: FuturesModel.get_futures_v1_trades_tickerResponse200,
      400: FuturesModel.get_futures_v1_trades_tickerResponse400,
    },
    detail: {
      tags: ['us_futures'],
      description:
        'Retrieve comprehensive, tick-level trade data for a specified futures contract ticker over a defined time range. Each record includes the trade price, size, session start date, and precise timestamps, capturing individual trade events throughout the period. This granular data is essential for constructing aggregated bars and performing detailed analyses of intraday price movements, making it a valuable tool for backtesting, algorithmic strategy development, and market research.\n\nUse Cases: Intraday analysis, algorithmic trading, backtesting, market research.',
      operationId: 'get_futures_v1_trades_ticker',
    },
  })
