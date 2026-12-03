import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get('/api/v3/ping', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/time', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/exchangeInfo',
    sValidator(
      'query',
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        permissions: z
          .string()
          .meta({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/depth',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(5000),
          )
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/trades',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/historicalTrades',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/aggTrades',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/klines',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        interval: z
          .enum([
            '1s',
            '1m',
            '3m',
            '5m',
            '15m',
            '30m',
            '1h',
            '2h',
            '4h',
            '6h',
            '8h',
            '12h',
            '1d',
            '3d',
            '1w',
            '1M',
          ])
          .meta({ examples: ['"1m"'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timeZone: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/uiKlines',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        interval: z
          .enum([
            '1s',
            '1m',
            '3m',
            '5m',
            '15m',
            '30m',
            '1h',
            '2h',
            '4h',
            '6h',
            '8h',
            '12h',
            '1d',
            '3d',
            '1w',
            '1M',
          ])
          .meta({ examples: ['"1m"'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timeZone: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/avgPrice',
    sValidator('query', z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker/24hr',
    sValidator(
      'query',
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        type: z
          .enum(['FULL', 'MINI'])
          .meta({ examples: ['FULL'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker/tradingDay',
    sValidator(
      'query',
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        timeZone: z.string().exactOptional(),
        type: z
          .enum(['FULL', 'MINI'])
          .meta({ examples: ['FULL'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker/price',
    sValidator(
      'query',
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker/bookTicker',
    sValidator(
      'query',
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/ticker',
    sValidator(
      'query',
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        symbols: z
          .string()
          .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
          .exactOptional(),
        windowSize: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/order/test',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        computeCommissionRates: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/order',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/order',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/order',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        cancelRestrictions: z
          .enum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED'])
          .meta({ examples: ['ONLY_NEW'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/order/cancelReplace',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        cancelReplaceMode: z.string().meta({ examples: ['STOP_ON_FAILURE'] }),
        cancelRestrictions: z
          .enum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED'])
          .meta({ examples: ['ONLY_NEW'] })
          .exactOptional(),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        quoteOrderQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [219] })
          .exactOptional(),
        cancelNewClientOrderId: z.string().exactOptional(),
        cancelOrigClientOrderId: z.string().exactOptional(),
        cancelOrderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [12] })
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [221.01] })
          .exactOptional(),
        trailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/openOrders',
    sValidator(
      'query',
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/openOrders',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/allOrders',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/orderList/oco',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        aboveType: z.string(),
        aboveClientOrderId: z.string().exactOptional(),
        aboveIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        abovePrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveTimeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        aboveStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        aboveStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        belowType: z.string(),
        belowClientOrderId: z.string().exactOptional(),
        belowIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowTimeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        belowStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        belowStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/orderList/oto',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        workingType: z.enum(['LIMIT', 'LIMIT_MAKER']),
        workingSide: z.enum(['BUY', 'SELL']),
        workingClientOrderId: z.string().exactOptional(),
        workingPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingIcebergQty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        workingStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        workingStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pendingType: z.enum([
          'LIMIT',
          'MARKET',
          'STOP_LOSS',
          'STOP_LOSS_LIMIT',
          'TAKE_PROFIT',
          'TAKE_PROFIT_LIMIT',
          'LIMIT_MAKER',
        ]),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingClientOrderId: z.string().exactOptional(),
        pendingPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        pendingIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/orderList/otoco',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        listClientOrderId: z.string().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        workingType: z.enum(['LIMIT', 'LIMIT_MAKER']),
        workingSide: z.enum(['BUY', 'SELL']),
        workingClientOrderId: z.string().exactOptional(),
        workingPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingIcebergQty: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        workingTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        workingStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        workingStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pendingSide: z.enum(['BUY', 'SELL']),
        pendingQuantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        pendingAboveType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
        pendingAboveClientOrderId: z.string().exactOptional(),
        pendingAbovePrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingAboveStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingAboveStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pendingBelowType: z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']).exactOptional(),
        pendingBelowClientOrderId: z.string().exactOptional(),
        pendingBelowPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowStopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowTrailingDelta: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowTimeInForce: z.enum(['GTC', 'IOC', 'FOK']).exactOptional(),
        pendingBelowStrategyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        pendingBelowStrategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/orderList',
    sValidator(
      'query',
      z.object({
        orderListId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/orderList',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderListId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/allOrderList',
    sValidator(
      'query',
      z.object({
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/openOrderList',
    sValidator(
      'query',
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/sor/order',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/sor/order/test',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        type: z
          .enum([
            'LIMIT',
            'MARKET',
            'STOP_LOSS',
            'STOP_LOSS_LIMIT',
            'TAKE_PROFIT',
            'TAKE_PROFIT_LIMIT',
            'LIMIT_MAKER',
          ])
          .meta({ examples: ['LIMIT'] }),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newClientOrderId: z.string().exactOptional(),
        strategyId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        strategyType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        icebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        computeCommissionRates: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/account',
    sValidator(
      'query',
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/myTrades',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/rateLimit/order',
    sValidator(
      'query',
      z.object({
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/myPreventedMatches',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        preventedMatchId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromPreventedMatchId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/myAllocations',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromAllocationId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        recvWindow: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [5000] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/account/commission',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/userDataStream',
    sValidator(
      'query',
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/userDataStream', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v3/userDataStream',
    sValidator(
      'query',
      z.object({
        listenKey: z
          .string()
          .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
