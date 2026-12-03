import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sapiHandler = new Hono()
  .get(
    '/sapi/v1/margin/borrow-repay',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isolatedSymbol: z.string().exactOptional(),
        txId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        type: z.string(),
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
    '/sapi/v1/margin/borrow-repay',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isIsolated: z.string(),
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        type: z.string(),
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
    '/sapi/v1/margin/transfer',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z.enum(['ROLL_IN', 'ROLL_OUT']).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        isolatedSymbol: z.string().exactOptional(),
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
    '/sapi/v1/margin/allAssets',
    sValidator('query', z.object({ asset: z.string().meta({ examples: ['BTC'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/margin/allPairs',
    sValidator('query', z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/margin/priceIndex',
    sValidator('query', z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/margin/order',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    '/sapi/v1/margin/order',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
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
        newClientOrderId: z.string().exactOptional(),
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
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY']).exactOptional(),
        timeInForce: z
          .enum(['GTC', 'IOC', 'FOK'])
          .meta({ examples: ['GTC'] })
          .exactOptional(),
        autoRepayAtCancel: z.stringbool().meta({ examples: [true] }),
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
    '/sapi/v1/margin/order',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        origClientOrderId: z.string().exactOptional(),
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
    '/sapi/v1/margin/interestHistory',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        isolatedSymbol: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        archived: z.string().exactOptional(),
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
    '/sapi/v1/margin/forceLiquidationRec',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        isolatedSymbol: z.string().exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/margin/account',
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
    '/sapi/v1/margin/openOrders',
    sValidator(
      'query',
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    '/sapi/v1/margin/openOrders',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    '/sapi/v1/margin/allOrders',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    '/sapi/v1/margin/order/oco',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
        limitClientOrderId: z.string().exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [218] }),
        limitIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        stopClientOrderId: z.string().exactOptional(),
        stopPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [220] }),
        stopLimitPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        stopIcebergQty: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        stopLimitTimeInForce: z.enum(['GTC', 'FOK', 'IOC']).exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY']).exactOptional(),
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
    '/sapi/v1/margin/orderList',
    sValidator(
      'query',
      z.object({
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        symbol: z.string().exactOptional(),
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
    '/sapi/v1/margin/orderList',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    '/sapi/v1/margin/allOrderList',
    sValidator(
      'query',
      z.object({
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        symbol: z.string().exactOptional(),
        fromId: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/margin/openOrderList',
    sValidator(
      'query',
      z.object({
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        symbol: z.string().exactOptional(),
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
    '/sapi/v1/margin/myTrades',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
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
    '/sapi/v1/margin/maxBorrowable',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isolatedSymbol: z.string().exactOptional(),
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
    '/sapi/v1/margin/maxTransferable',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        isolatedSymbol: z.string().exactOptional(),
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
    '/sapi/v1/margin/tradeCoeff',
    sValidator(
      'query',
      z.object({
        email: z.string().meta({ examples: ['me@email.com'] }),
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
    '/sapi/v1/margin/isolated/account',
    sValidator(
      'query',
      z.object({
        symbols: z
          .string()
          .meta({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] })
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
    '/sapi/v1/margin/isolated/account',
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
  .delete(
    '/sapi/v1/margin/isolated/account',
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
    '/sapi/v1/margin/isolated/accountLimit',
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
    '/sapi/v1/margin/isolated/allPairs',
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
    '/sapi/v1/bnbBurn',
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
    '/sapi/v1/bnbBurn',
    sValidator(
      'query',
      z.object({
        spotBNBBurn: z
          .enum(['true', 'false'])
          .meta({ examples: ['true'] })
          .exactOptional(),
        interestBNBBurn: z
          .enum(['true', 'false'])
          .meta({ examples: ['false'] })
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
    '/sapi/v1/margin/interestRateHistory',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/sapi/v1/margin/crossMarginData',
    sValidator(
      'query',
      z.object({
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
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
    '/sapi/v1/margin/isolatedMarginData',
    sValidator(
      'query',
      z.object({
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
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
  .get(
    '/sapi/v1/margin/isolatedMarginTier',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        tier: z
          .string()
          .meta({ examples: [1] })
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
    '/sapi/v1/margin/rateLimit/order',
    sValidator(
      'query',
      z.object({
        isIsolated: z.string().exactOptional(),
        symbol: z.string().exactOptional(),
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
  .get('/sapi/v1/margin/crossMarginCollateralRatio', (c) => { throw new Error('Not implemented') })
  .get(
    '/sapi/v1/margin/exchange-small-liability',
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
    '/sapi/v1/margin/exchange-small-liability-history',
    sValidator(
      'query',
      z.object({
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/sapi/v1/margin/next-hourly-interest-rate',
    sValidator(
      'query',
      z.object({
        assets: z
          .string()
          .meta({ examples: ['BTC,ETH'] })
          .exactOptional(),
        isIsolated: z
          .enum(['TRUE', 'FALSE'])
          .meta({ examples: ['TRUE'] })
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
    '/sapi/v1/margin/capital-flow',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        symbol: z
          .string()
          .meta({ examples: ['BTCUSDT'] })
          .exactOptional(),
        type: z
          .enum([
            'TRANSFER',
            'BORROW',
            'REPAY',
            'BUY_INCOME',
            'BUY_EXPENSE',
            'SELL_INCOME',
            'SELL_EXPENSE',
            'TRADING_COMMISSION',
            'BUY_LIQUIDATION',
            'SELL_LIQUIDATION',
            'REPAY_LIQUIDATION',
            'OTHER_LIQUIDATION',
            'LIQUIDATION_FEE',
            'SMALL_BALANCE_CONVERT',
            'COMMISSION_RETURN',
            'SMALL_CONVERT',
          ])
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/sapi/v1/margin/delist-schedule',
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
    '/sapi/v1/margin/available-inventory',
    sValidator(
      'query',
      z.object({
        type: z.enum(['MARGIN', 'ISOLATED']),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/margin/manual-liquidation',
    sValidator(
      'query',
      z.object({
        type: z.enum(['MARGIN', 'ISOLATED']),
        symbol: z
          .string()
          .meta({ examples: ['BTCUSDT'] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/margin/order/oto',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        listClientOrderId: z.string().exactOptional(),
        newOrderRespType: z.enum(['ACK', 'RESULT', 'FULL']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY']).exactOptional(),
        selfTradePreventionMode: z
          .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
          .meta({ examples: ['EXPIRE_TAKER'] })
          .exactOptional(),
        autoRepayAtCancel: z
          .stringbool()
          .meta({ examples: [true] })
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
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/margin/order/otoco',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
        sideEffectType: z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY']).exactOptional(),
        autoRepayAtCancel: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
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
        timestamp: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/margin/max-leverage',
    sValidator(
      'query',
      z.object({
        maxLeverage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [3] }),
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
  .get('/sapi/v1/margin/leverageBracket', (c) => { throw new Error('Not implemented') })
  .get('/sapi/v1/system/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/sapi/v1/capital/config/getall',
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
    '/sapi/v1/accountSnapshot',
    sValidator(
      'query',
      z.object({
        type: z.enum(['SPOT', 'MARGIN', 'FUTURES']),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(7).max(30),
          )
          .default(7)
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
    '/sapi/v1/account/disableFastWithdrawSwitch',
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
    '/sapi/v1/account/enableFastWithdrawSwitch',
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
    '/sapi/v1/capital/withdraw/apply',
    sValidator(
      'query',
      z.object({
        coin: z.string().meta({ examples: ['BNB'] }),
        withdrawOrderId: z.string().exactOptional(),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        address: z.string(),
        addressTag: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        transactionFeeFlag: z.stringbool().default(false).exactOptional(),
        name: z.string().exactOptional(),
        walletType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/capital/deposit/hisrec',
    sValidator(
      'query',
      z.object({
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/capital/withdraw/history',
    sValidator(
      'query',
      z.object({
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        withdrawOrderId: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(6),
          )
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/capital/deposit/address',
    sValidator(
      'query',
      z.object({
        coin: z.string().meta({ examples: ['BNB'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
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
    '/sapi/v1/account/status',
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
    '/sapi/v1/account/apiTradingStatus',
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
    '/sapi/v1/asset/dribblet',
    sValidator(
      'query',
      z.object({
        accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/sapi/v1/asset/dust-btc',
    sValidator(
      'query',
      z.object({
        accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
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
    '/sapi/v1/asset/dust',
    sValidator(
      'query',
      z.object({
        asset: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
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
    '/sapi/v1/asset/assetDividend',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(500),
          )
          .default(20)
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
    '/sapi/v1/asset/assetDetail',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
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
    '/sapi/v1/asset/tradeFee',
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
  .get(
    '/sapi/v1/asset/transfer',
    sValidator(
      'query',
      z.object({
        type: z
          .enum([
            'MAIN_C2C',
            'MAIN_UMFUTURE',
            'MAIN_CMFUTURE',
            'MAIN_MARGIN',
            'MAIN_MINING',
            'C2C_MAIN',
            'C2C_UMFUTURE',
            'C2C_MINING',
            'C2C_MARGIN',
            'UMFUTURE_MAIN',
            'UMFUTURE_C2C',
            'UMFUTURE_MARGIN',
            'CMFUTURE_MAIN',
            'CMFUTURE_MARGIN',
            'MARGIN_MAIN',
            'MARGIN_UMFUTURE',
            'MARGIN_CMFUTURE',
            'MARGIN_MINING',
            'MARGIN_C2C',
            'MINING_MAIN',
            'MINING_UMFUTURE',
            'MINING_C2C',
            'MINING_MARGIN',
            'MAIN_PAY',
            'PAY_MAIN',
            'ISOLATEDMARGIN_MARGIN',
            'MARGIN_ISOLATEDMARGIN',
            'ISOLATEDMARGIN_ISOLATEDMARGIN',
          ])
          .meta({ examples: ['MAIN_C2C'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        fromSymbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        toSymbol: z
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
  .post(
    '/sapi/v1/asset/transfer',
    sValidator(
      'query',
      z.object({
        type: z
          .enum([
            'MAIN_C2C',
            'MAIN_UMFUTURE',
            'MAIN_CMFUTURE',
            'MAIN_MARGIN',
            'MAIN_MINING',
            'C2C_MAIN',
            'C2C_UMFUTURE',
            'C2C_MINING',
            'C2C_MARGIN',
            'UMFUTURE_MAIN',
            'UMFUTURE_C2C',
            'UMFUTURE_MARGIN',
            'CMFUTURE_MAIN',
            'CMFUTURE_MARGIN',
            'MARGIN_MAIN',
            'MARGIN_UMFUTURE',
            'MARGIN_CMFUTURE',
            'MARGIN_MINING',
            'MARGIN_C2C',
            'MINING_MAIN',
            'MINING_UMFUTURE',
            'MINING_C2C',
            'MINING_MARGIN',
            'MAIN_PAY',
            'PAY_MAIN',
            'ISOLATEDMARGIN_MARGIN',
            'MARGIN_ISOLATEDMARGIN',
            'ISOLATEDMARGIN_ISOLATEDMARGIN',
          ])
          .meta({ examples: ['MAIN_C2C'] }),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        fromSymbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        toSymbol: z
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
  .post(
    '/sapi/v1/asset/get-funding-asset',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        needBtcValuation: z.enum(['true', 'false']).exactOptional(),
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
    '/sapi/v3/asset/getUserAsset',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        needBtcValuation: z.enum(['true', 'false']).exactOptional(),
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
    '/sapi/v1/asset/convert-transfer',
    sValidator(
      'query',
      z.object({
        clientTranId: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        targetAsset: z.string().meta({ examples: ['BNB'] }),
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
    '/sapi/v1/asset/convert-transfer/queryByPage',
    sValidator(
      'query',
      z.object({
        tranId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [118263615991] })
          .exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()),
        endTime: z.coerce.bigint().pipe(z.int64()),
        accountType: z.enum(['MAIN', 'CARD']).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage',
    sValidator(
      'query',
      z.object({
        tranId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [118263615991] })
          .exactOptional(),
        clientTranId: z.string().exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()),
        endTime: z.coerce.bigint().pipe(z.int64()),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/account/apiRestrictions',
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
  .get('/sapi/v1/capital/contract/convertible-coins', (c) => { throw new Error('Not implemented') })
  .post(
    '/sapi/v1/capital/contract/convertible-coins',
    sValidator('query', z.object({ coin: z.string(), enable: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/sub-account/virtualSubAccount',
    sValidator(
      'query',
      z.object({
        subAccountString: z.string(),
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
    '/sapi/v1/sub-account/list',
    sValidator(
      'query',
      z.object({
        email: z.string().exactOptional(),
        isFreeze: z.enum(['true', 'false']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/sub-account/sub/transfer/history',
    sValidator(
      'query',
      z.object({
        fromEmail: z.string().exactOptional(),
        toEmail: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/sub-account/futures/internalTransfer',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/sub-account/futures/internalTransfer',
    sValidator(
      'query',
      z.object({
        fromEmail: z.string(),
        toEmail: z.string(),
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2] }),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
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
    '/sapi/v3/sub-account/assets',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v1/sub-account/spotSummary',
    sValidator(
      'query',
      z.object({
        email: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/capital/deposit/subAddress',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        coin: z.string().meta({ examples: ['BNB'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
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
    '/sapi/v1/capital/deposit/subHisrec',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/capital/deposit/credit-apply',
    sValidator(
      'query',
      z.object({
        depositId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        txId: z.string().exactOptional(),
        subAccountId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        subUserId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/sapi/v1/asset/wallet/balance',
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
    '/sapi/v1/asset/custody/transfer-history',
    sValidator(
      'query',
      z.object({
        email: z.string().meta({ examples: ['alice@test.com'] }),
        startTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1695205406000] }),
        endTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1695205396000] }),
        type: z
          .string()
          .meta({ examples: ['Delegate'] })
          .exactOptional(),
        asset: z.string().meta({ examples: ['BTC'] }),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/capital/deposit/address/list',
    sValidator(
      'query',
      z.object({
        coin: z.string().meta({ examples: ['BTC'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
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
    '/sapi/v1/spot/delist-schedule',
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
  .get('/sapi/v1/capital/withdraw/address/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/sapi/v1/account/info',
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
    '/sapi/v1/sub-account/status',
    sValidator(
      'query',
      z.object({
        email: z.string().exactOptional(),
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
    '/sapi/v1/sub-account/margin/enable',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v1/sub-account/margin/account',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v1/sub-account/margin/accountSummary',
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
    '/sapi/v1/sub-account/futures/enable',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v1/sub-account/futures/account',
    sValidator(
      'query',
      z.object({
        email: z.string().meta({ examples: ['alice@test.com'] }),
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
    '/sapi/v1/sub-account/futures/accountSummary',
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
    '/sapi/v1/sub-account/futures/positionRisk',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v1/sub-account/futures/transfer',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(4),
        ),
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
    '/sapi/v1/sub-account/margin/transfer',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2),
        ),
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
    '/sapi/v1/sub-account/transfer/subToSub',
    sValidator(
      'query',
      z.object({
        toEmail: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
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
    '/sapi/v1/sub-account/transfer/subToMaster',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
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
    '/sapi/v1/sub-account/transfer/subUserHistory',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    '/sapi/v1/sub-account/universalTransfer',
    sValidator(
      'query',
      z.object({
        fromEmail: z.string().exactOptional(),
        toEmail: z.string().exactOptional(),
        clientTranId: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/sub-account/universalTransfer',
    sValidator(
      'query',
      z.object({
        fromEmail: z.string().exactOptional(),
        toEmail: z.string().exactOptional(),
        fromAccountType: z.enum([
          'SPOT',
          'USDT_FUTURE',
          'COIN_FUTURE',
          'MARGIN',
          'ISOLATED_MARGIN',
        ]),
        toAccountType: z.enum(['SPOT', 'USDT_FUTURE', 'COIN_FUTURE', 'MARGIN', 'ISOLATED_MARGIN']),
        clientTranId: z.string().exactOptional(),
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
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
    '/sapi/v2/sub-account/futures/account',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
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
    '/sapi/v2/sub-account/futures/accountSummary',
    sValidator(
      'query',
      z.object({
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v2/sub-account/futures/positionRisk',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        futuresType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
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
    '/sapi/v1/sub-account/blvt/enable',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        enableBlvt: z.stringbool(),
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
    '/sapi/v1/managed-subaccount/deposit',
    sValidator(
      'query',
      z.object({
        toEmail: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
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
    '/sapi/v1/managed-subaccount/asset',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v1/managed-subaccount/withdraw',
    sValidator(
      'query',
      z.object({
        fromEmail: z.string(),
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        transferDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/sapi/v1/managed-subaccount/accountSnapshot',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        type: z.string().meta({ examples: ['SPOT'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/managed-subaccount/queryTransLogForInvestor',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
        transfers: z
          .string()
          .meta({ examples: ['FROM'] })
          .exactOptional(),
        transferFunctionAccountType: z
          .string()
          .meta({ examples: ['SPOT'] })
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
    '/sapi/v1/managed-subaccount/queryTransLogForTradeParent',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
        transfers: z
          .string()
          .meta({ examples: ['FROM'] })
          .exactOptional(),
        transferFunctionAccountType: z
          .string()
          .meta({ examples: ['SPOT'] })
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
    '/sapi/v1/managed-subaccount/fetch-future-asset',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v1/managed-subaccount/marginAsset',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v1/managed-subaccount/info',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/managed-subaccount/deposit/address',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        coin: z.string().meta({ examples: ['BNB'] }),
        network: z
          .string()
          .meta({ examples: ['BTC'] })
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
    '/sapi/v1/managed-subaccount/query-trans-log',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
        transfers: z.enum(['FROM', 'TO']),
        transferFunctionAccountType: z.enum([
          'SPOT',
          'MARGIN',
          'ISOLATED_MARGIN',
          'USDT_FUTURE',
          'COIN_FUTURE',
        ]),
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
    '/sapi/v1/sub-account/subAccountApi/ipRestriction',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        subAccountApiKey: z.string(),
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
    '/sapi/v1/sub-account/subAccountApi/ipRestriction/ipList',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        subAccountApiKey: z.string(),
        ipAddress: z.string().exactOptional(),
        thirdPartyName: z.string().exactOptional(),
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
    '/sapi/v1/sub-account/transaction-statistics',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v1/sub-account/eoptions/enable',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
    '/sapi/v2/sub-account/subAccountApi/ipRestriction',
    sValidator(
      'query',
      z.object({
        email: z.string(),
        subAccountApiKey: z.string(),
        status: z.string().meta({ examples: ['1'] }),
        thirdPartyName: z.string().exactOptional(),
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
    '/sapi/v4/sub-account/assets',
    sValidator(
      'query',
      z.object({
        email: z.string(),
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
  .put(
    '/sapi/v1/userDataStream',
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
  .post('/sapi/v1/userDataStream', (c) => { throw new Error('Not implemented') })
  .delete(
    '/sapi/v1/userDataStream',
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
  .put(
    '/sapi/v1/userDataStream/isolated',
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
  .post('/sapi/v1/userDataStream/isolated', (c) => { throw new Error('Not implemented') })
  .delete(
    '/sapi/v1/userDataStream/isolated',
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
  .get(
    '/sapi/v1/fiat/orders',
    sValidator(
      'query',
      z.object({
        transactionType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(1),
        ),
        beginTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1626144956000] })
          .exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [300] })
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
    '/sapi/v1/fiat/payments',
    sValidator(
      'query',
      z.object({
        transactionType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(1),
        ),
        beginTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1626144956000] })
          .exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [300] })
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
    '/sapi/v1/lending/project/list',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z.enum(['ACTIVITY', 'CUSTOMIZED_FIXED']),
        status: z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']).exactOptional(),
        isSortAsc: z.stringbool().exactOptional(),
        sortBy: z.enum(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION']).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/lending/customizedFixed/purchase',
    sValidator(
      'query',
      z.object({
        projectId: z.string(),
        lot: z.string(),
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
    '/sapi/v1/lending/project/position/list',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        projectId: z.string().exactOptional(),
        status: z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']).exactOptional(),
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
    '/sapi/v1/lending/positionChanged',
    sValidator(
      'query',
      z.object({
        projectId: z.string(),
        lot: z.string(),
        positionId: z.string().exactOptional(),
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
  .get('/sapi/v1/mining/pub/algoList', (c) => { throw new Error('Not implemented') })
  .get('/sapi/v1/mining/pub/coinList', (c) => { throw new Error('Not implemented') })
  .get(
    '/sapi/v1/mining/worker/detail',
    sValidator(
      'query',
      z.object({
        algo: z.string(),
        userName: z.string(),
        workerName: z.string(),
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
    '/sapi/v1/mining/worker/list',
    sValidator(
      'query',
      z.object({
        algo: z.string(),
        userName: z.string(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sortColumn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        workerStatus: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/mining/payment/list',
    sValidator(
      'query',
      z.object({
        algo: z.string(),
        userName: z.string(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    '/sapi/v1/mining/payment/other',
    sValidator(
      'query',
      z.object({
        algo: z.string(),
        userName: z.string(),
        coin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    '/sapi/v1/mining/hash-transfer/config/details/list',
    sValidator(
      'query',
      z.object({
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    '/sapi/v1/mining/hash-transfer/profit/details',
    sValidator(
      'query',
      z.object({
        configId: z.string(),
        userName: z.string(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    '/sapi/v1/mining/hash-transfer/config',
    sValidator(
      'query',
      z.object({
        userName: z.string(),
        algo: z.string(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        toPoolUser: z.string(),
        hashRate: z.string(),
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
    '/sapi/v1/mining/hash-transfer/config/cancel',
    sValidator(
      'query',
      z.object({
        configId: z.string(),
        userName: z.string(),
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
    '/sapi/v1/mining/statistics/user/status',
    sValidator(
      'query',
      z.object({
        algo: z.string(),
        userName: z.string(),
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
    '/sapi/v1/mining/statistics/user/list',
    sValidator(
      'query',
      z.object({
        algo: z.string(),
        userName: z.string(),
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
    '/sapi/v1/mining/payment/uid',
    sValidator(
      'query',
      z.object({
        algo: z.string(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    '/sapi/v1/futures/transfer',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        startTime: z.coerce.bigint().pipe(z.int64()),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/futures/transfer',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
        type: z.coerce.bigint().pipe(z.int64()),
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
    '/sapi/v1/futures/histDataLink',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BTCUSDT'] }),
        dataType: z.enum(['T_DEPTH', 'S_DEPTH']).meta({ examples: ['T_DEPTH'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/sapi/v1/algo/futures/newOrderVp',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        positionSide: z
          .enum(['BOTH', 'LONG', 'SHORT'])
          .meta({ examples: ['BOTH'] })
          .exactOptional(),
        quantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        urgency: z.enum(['LOW', 'MEDIUM', 'HIGH']).meta({ examples: ['LOW'] }),
        clientAlgoId: z
          .string()
          .meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })
          .exactOptional(),
        reduceOnly: z.stringbool().exactOptional(),
        limitPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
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
    '/sapi/v1/algo/futures/newOrderTwap',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        positionSide: z
          .enum(['BOTH', 'LONG', 'SHORT'])
          .meta({ examples: ['BOTH'] })
          .exactOptional(),
        quantity: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        duration: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [300] }),
        clientAlgoId: z
          .string()
          .meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })
          .exactOptional(),
        reduceOnly: z.stringbool().exactOptional(),
        limitPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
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
    '/sapi/v1/algo/futures/order',
    sValidator(
      'query',
      z.object({
        algoId: z.coerce.bigint().pipe(z.int64()),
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
    '/sapi/v1/algo/futures/openOrders',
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
    '/sapi/v1/algo/futures/historicalOrders',
    sValidator(
      'query',
      z.object({
        symbol: z
          .string()
          .meta({ examples: ['BNBUSDT'] })
          .exactOptional(),
        side: z
          .enum(['SELL', 'BUY'])
          .meta({ examples: ['SELL'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    '/sapi/v1/algo/futures/subOrders',
    sValidator(
      'query',
      z.object({
        algoId: z.coerce.bigint().pipe(z.int64()),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    '/sapi/v1/algo/spot/newOrderTwap',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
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
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [300] }),
        clientAlgoId: z.string().exactOptional(),
        limitPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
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
    '/sapi/v1/algo/spot/order',
    sValidator(
      'query',
      z.object({
        algoId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] }),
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
    '/sapi/v1/algo/spot/openOrders',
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
    '/sapi/v1/algo/spot/historicalOrders',
    sValidator(
      'query',
      z.object({
        symbol: z.string().meta({ examples: ['BNBUSDT'] }),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    '/sapi/v1/algo/spot/subOrders',
    sValidator(
      'query',
      z.object({
        algoId: z.coerce.bigint().pipe(z.int64()),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z.string().exactOptional(),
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
    '/sapi/v1/portfolio/account',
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
  .get('/sapi/v1/portfolio/collateralRate', (c) => { throw new Error('Not implemented') })
  .get(
    '/sapi/v2/portfolio/collateralRate',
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
    '/sapi/v1/portfolio/pmLoan',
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
    '/sapi/v1/portfolio/repay',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({ examples: ['SPOT'] })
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
    '/sapi/v1/portfolio/interest-history',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/portfolio/asset-index-price',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/portfolio/auto-collection',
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
    '/sapi/v1/portfolio/bnb-transfer',
    sValidator(
      'query',
      z.object({
        transferSide: z.enum(['TO_UM', 'FROM_UM']).meta({ examples: ['TO_UM'] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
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
    '/sapi/v1/portfolio/repay-futures-switch',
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
    '/sapi/v1/portfolio/repay-futures-switch',
    sValidator(
      'query',
      z.object({
        autoRepay: z.stringbool().meta({ examples: [true] }),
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
    '/sapi/v1/portfolio/repay-futures-negative-balance',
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
  .get('/sapi/v1/portfolio/margin-asset-leverage', (c) => { throw new Error('Not implemented') })
  .post(
    '/sapi/v1/portfolio/asset-collection',
    sValidator(
      'query',
      z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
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
    '/sapi/v1/blvt/tokenInfo',
    sValidator('query', z.object({ tokenName: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/blvt/subscribe',
    sValidator(
      'query',
      z.object({
        tokenName: z.string(),
        cost: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    '/sapi/v1/blvt/subscribe/record',
    sValidator(
      'query',
      z.object({
        tokenName: z.string().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/sapi/v1/blvt/redeem',
    sValidator(
      'query',
      z.object({
        tokenName: z.string(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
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
    '/sapi/v1/blvt/redeem/record',
    sValidator(
      'query',
      z.object({
        tokenName: z.string().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/blvt/userLimit',
    sValidator(
      'query',
      z.object({
        tokenName: z.string().exactOptional(),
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
    '/sapi/v1/c2c/orderMatch/listUserOrderHistory',
    sValidator(
      'query',
      z.object({
        tradeType: z.enum(['BUY', 'SELL']),
        startTimestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTimestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/loan/vip/ongoing/orders',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        collateralAccountId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [10] })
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
    '/sapi/v1/loan/vip/repay',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['1.01'] }),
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
    '/sapi/v1/loan/vip/repay/history',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [10] })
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
    '/sapi/v1/loan/vip/collateral/account',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        collateralAccountId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/sapi/v1/loan/vip/borrow',
    sValidator(
      'query',
      z.object({
        loanAccountId: z.coerce.bigint().pipe(z.int64()),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        loanAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        collateralAccountId: z.string(),
        collateralCoin: z.string(),
        isFlexibleRate: z.enum(['TRUE', 'FALSE']).meta({ examples: ['TRUE'] }),
        loanTerm: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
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
    '/sapi/v1/loan/vip/loanable/data',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/loan/vip/collateral/data',
    sValidator(
      'query',
      z.object({
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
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
    '/sapi/v1/loan/vip/request/data',
    sValidator(
      'query',
      z.object({
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/loan/vip/request/interestRate',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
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
    '/sapi/v1/loan/vip/renew',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        loanTerm: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [30] })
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
    '/sapi/v1/loan/income',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        type: z
          .enum([
            'borrowIn',
            'collateralSpent',
            'repayAmount',
            'collateralReturn',
            'addCollateral',
            'removeCollateral',
            'collateralReturnAfterLiquidation',
          ])
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [20] })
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
    '/sapi/v1/loan/borrow',
    sValidator(
      'query',
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        loanAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [100.1] })
          .exactOptional(),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        collateralAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [50.5] })
          .exactOptional(),
        loanTerm: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [30] }),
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
    '/sapi/v1/loan/borrow/history',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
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
    '/sapi/v1/loan/ongoing/orders',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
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
    '/sapi/v1/loan/repay',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [123456789] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100.5] }),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        collateralReturn: z
          .stringbool()
          .meta({ examples: [true] })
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
    '/sapi/v1/loan/repay/history',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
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
    '/sapi/v1/loan/adjust/ltv',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [123456789] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100.5] }),
        direction: z.enum(['ADDITIONAL', 'REDUCED']).meta({ examples: ['ADDITIONAL'] }),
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
    '/sapi/v1/loan/ltv/adjustment/history',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
          .exactOptional(),
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [10] })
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
    '/sapi/v1/loan/loanable/data',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/loan/collateral/data',
    sValidator(
      'query',
      z.object({
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        vipLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/loan/repay/collateral/rate',
    sValidator(
      'query',
      z.object({
        loanCoin: z.string().meta({ examples: ['BUSD'] }),
        collateralCoin: z.string().meta({ examples: ['BNB'] }),
        repayAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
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
    '/sapi/v1/loan/customize/margin_call',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        marginCall: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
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
    '/sapi/v2/loan/flexible/borrow',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        loanAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [100.1] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        collateralAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [50.5] })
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
    '/sapi/v2/loan/flexible/ongoing/orders',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v2/loan/flexible/borrow/history',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
  .post(
    '/sapi/v2/loan/flexible/repay',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        repayAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        collateralReturn: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        fullRepayment: z
          .stringbool()
          .meta({ examples: [true] })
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
    '/sapi/v2/loan/flexible/repay/history',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
  .post(
    '/sapi/v2/loan/flexible/adjust/ltv',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        adjustmentAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        direction: z.enum(['ADDITIONAL', 'REDUCED']),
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
    '/sapi/v2/loan/flexible/ltv/adjustment/history',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
          .exactOptional(),
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v2/loan/flexible/loanable/data',
    sValidator(
      'query',
      z.object({
        loanCoin: z
          .string()
          .meta({ examples: ['BUSD'] })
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
    '/sapi/v2/loan/flexible/collateral/data',
    sValidator(
      'query',
      z.object({
        collateralCoin: z
          .string()
          .meta({ examples: ['BNB'] })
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
    '/sapi/v1/pay/transactions',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/convert/exchangeInfo',
    sValidator(
      'query',
      z.object({
        fromAsset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        toAsset: z
          .string()
          .meta({ examples: ['USDT'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/convert/assetInfo',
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
    '/sapi/v1/convert/getQuote',
    sValidator(
      'query',
      z.object({
        fromAsset: z.string().meta({ examples: ['BTC'] }),
        toAsset: z.string().meta({ examples: ['USDT'] }),
        fromAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        toAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        validTime: z
          .string()
          .meta({ examples: ['10s'] })
          .exactOptional(),
        walletType: z
          .string()
          .meta({ examples: ['SPOT'] })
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
    '/sapi/v1/convert/acceptQuote',
    sValidator(
      'query',
      z.object({
        quoteId: z.string().meta({ examples: [1000] }),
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
    '/sapi/v1/convert/orderStatus',
    sValidator(
      'query',
      z.object({
        orderId: z
          .string()
          .meta({ examples: [1000] })
          .exactOptional(),
        quoteId: z
          .string()
          .meta({ examples: [1000] })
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
    '/sapi/v1/convert/limit/placeOrder',
    sValidator(
      'query',
      z.object({
        baseAsset: z.string().meta({ examples: ['BUSD'] }),
        quoteAsset: z.string().meta({ examples: ['USDT'] }),
        limitPrice: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        baseAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quoteAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
        walletType: z
          .enum(['SPOT', 'FUNDING', 'SPOT_FUNDING'])
          .meta({ examples: ['SPOT'] })
          .exactOptional(),
        expiredType: z
          .enum(['1_D', '3_D', '7_D', '30_D'])
          .meta({ examples: ['1_D'] })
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
    '/sapi/v1/convert/limit/cancelOrder',
    sValidator(
      'query',
      z.object({
        orderId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1603680255057330400] }),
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
    '/sapi/v1/convert/limit/queryOpenOrders',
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
    '/sapi/v1/convert/tradeFlow',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1624248872184] }),
        endTime: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1624248872185] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/rebate/taxQuery',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/nft/history/transactions',
    sValidator(
      'query',
      z.object({
        orderType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/nft/history/deposit',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/nft/history/withdraw',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/nft/user/getAsset',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/giftcard/createCode',
    sValidator(
      'query',
      z.object({
        token: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    '/sapi/v1/giftcard/redeemCode',
    sValidator(
      'query',
      z.object({
        code: z.string(),
        externalUid: z.string().exactOptional(),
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
    '/sapi/v1/giftcard/verify',
    sValidator(
      'query',
      z.object({
        referenceNo: z.string(),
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
    '/sapi/v1/giftcard/cryptography/rsa-public-key',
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
    '/sapi/v1/giftcard/buyCode',
    sValidator(
      'query',
      z.object({
        baseToken: z.string(),
        faceToken: z.string(),
        baseTokenAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    '/sapi/v1/giftcard/buyCode/token-limit',
    sValidator(
      'query',
      z.object({
        baseToken: z.string(),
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
    '/sapi/v1/lending/auto-invest/target-asset/list',
    sValidator(
      'query',
      z.object({
        targetAsset: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/lending/auto-invest/target-asset/roi/list',
    sValidator(
      'query',
      z.object({
        targetAsset: z.string().meta({ examples: ['BTC'] }),
        hisRoiType: z.string().meta({ examples: ['FIVE_YEAR'] }),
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
    '/sapi/v1/lending/auto-invest/all/asset',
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
    '/sapi/v1/lending/auto-invest/source-asset/list',
    sValidator(
      'query',
      z.object({
        targetAsset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        indexId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        usageType: z.string().meta({ examples: ['RECURRING'] }),
        flexibleAllowedToUse: z
          .stringbool()
          .meta({ examples: [true] })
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
    '/sapi/v1/lending/auto-invest/plan/add',
    sValidator(
      'query',
      z.object({
        sourceType: z.enum(['MAIN_SITE', 'TR']).meta({ examples: ['MAIN_SITE'] }),
        requestId: z.string().exactOptional(),
        planType: z.enum(['SINGLE', 'PORTFOLIO', 'INDEX']).meta({ examples: ['SINGLE'] }),
        IndexId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        subscriptionAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        subscriptionCycle: z.enum([
          'H1',
          'H4',
          'H8',
          'H12',
          'WEEKLY',
          'DAILY',
          'MONTHLY',
          'BI_WEEKLY',
        ]),
        subscriptionStartDay: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        subscriptionStartWeekday: z
          .enum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'])
          .exactOptional(),
        subscriptionStartTime: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sourceAsset: z.string().meta({ examples: ['USDT'] }),
        flexibleAllowedToUse: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        details: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              targetAsset: z
                .string()
                .meta({ examples: ['BTC'] })
                .exactOptional(),
              percentage: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            }),
          ),
        ),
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
    '/sapi/v1/lending/auto-invest/plan/edit',
    sValidator(
      'query',
      z.object({
        planId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        subscriptionAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        subscriptionCycle: z.enum([
          'H1',
          'H4',
          'H8',
          'H12',
          'WEEKLY',
          'DAILY',
          'MONTHLY',
          'BI_WEEKLY',
        ]),
        subscriptionStartDay: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        subscriptionStartWeekday: z
          .enum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'])
          .exactOptional(),
        subscriptionStartTime: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sourceAsset: z.string().meta({ examples: ['USDT'] }),
        flexibleAllowedToUse: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                targetAsset: z
                  .string()
                  .meta({ examples: ['BTC'] })
                  .exactOptional(),
                percentage: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
            ),
          )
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
    '/sapi/v1/lending/auto-invest/plan/edit-status',
    sValidator(
      'query',
      z.object({
        planId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z.enum(['ONGOING', 'PAUSED', 'REMOVED']),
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
    '/sapi/v1/lending/auto-invest/plan/list',
    sValidator(
      'query',
      z.object({
        planType: z.string(),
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
    '/sapi/v1/lending/auto-invest/plan/id',
    sValidator(
      'query',
      z.object({
        planId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        requestId: z.string().exactOptional(),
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
    '/sapi/v1/lending/auto-invest/history/list',
    sValidator(
      'query',
      z.object({
        planId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        targetAsset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        planType: z.enum(['SINGLE', 'PORTFOLIO', 'INDEX', 'ALL']).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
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
    '/sapi/v1/lending/auto-invest/index/info',
    sValidator(
      'query',
      z.object({
        indexId: z.coerce.bigint().pipe(z.int64()),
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
    '/sapi/v1/lending/auto-invest/index/user-summary',
    sValidator(
      'query',
      z.object({
        indexId: z.coerce.bigint().pipe(z.int64()),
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
    '/sapi/v1/lending/auto-invest/one-off',
    sValidator(
      'query',
      z.object({
        sourceType: z.string().meta({ examples: ['MAIN_SITE'] }),
        requestId: z
          .string()
          .meta({ examples: ['TR12354859'] })
          .exactOptional(),
        subscriptionAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [10.1] }),
        sourceAsset: z.string().meta({ examples: ['USDT'] }),
        flexibleAllowedToUse: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        planId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [12345] })
          .exactOptional(),
        indexId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                targetAsset: z
                  .string()
                  .meta({ examples: ['BTC'] })
                  .exactOptional(),
                percentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ examples: [40] })
                  .exactOptional(),
              }),
            ),
          )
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
    '/sapi/v1/lending/auto-invest/one-off/status',
    sValidator(
      'query',
      z.object({
        transactionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [12345] }),
        requestId: z
          .string()
          .meta({ examples: ['TR12354859'] })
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
    '/sapi/v1/lending/auto-invest/redeem',
    sValidator(
      'query',
      z.object({
        indexId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [123456] }),
        requestId: z
          .string()
          .meta({ examples: ['TR12354859'] })
          .exactOptional(),
        redemptionPercentage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] }),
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
    '/sapi/v1/lending/auto-invest/redeem/history',
    sValidator(
      'query',
      z.object({
        requestId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [12345] }),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/lending/auto-invest/rebalance/history',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v2/eth-staking/eth/stake',
    sValidator(
      'query',
      z.object({
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    '/sapi/v1/eth-staking/eth/redeem',
    sValidator(
      'query',
      z.object({
        asset: z.string().exactOptional(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    '/sapi/v1/eth-staking/eth/history/stakingHistory',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/eth-staking/eth/history/redemptionHistory',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/eth-staking/eth/history/rewardsHistory',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/eth-staking/eth/quota',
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
    '/sapi/v1/eth-staking/eth/history/rateHistory',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v2/eth-staking/account',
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
    '/sapi/v1/eth-staking/wbeth/wrap',
    sValidator(
      'query',
      z.object({
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    '/sapi/v1/eth-staking/wbeth/history/wrapHistory',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/eth-staking/wbeth/history/unwrapHistory',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/eth-staking/eth/history/wbethRewardsHistory',
    sValidator(
      'query',
      z.object({
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/copyTrading/futures/userStatus',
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
    '/sapi/v1/copyTrading/futures/leadSymbol',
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
    '/sapi/v1/simple-earn/flexible/list',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BTC'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/simple-earn/locked/list',
    sValidator(
      'query',
      z.object({
        asset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/simple-earn/flexible/subscribe',
    sValidator(
      'query',
      z.object({
        productId: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        autoSubscribe: z.stringbool().exactOptional(),
        sourceAccount: z.string().exactOptional(),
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
    '/sapi/v1/simple-earn/locked/subscribe',
    sValidator(
      'query',
      z.object({
        projectId: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        autoSubscribe: z.stringbool().exactOptional(),
        sourceAccount: z.string().exactOptional(),
        redeemTo: z.enum(['SPOT', 'FLEXIBLE']).exactOptional(),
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
    '/sapi/v1/simple-earn/flexible/redeem',
    sValidator(
      'query',
      z.object({
        productId: z.string(),
        redeemAll: z.stringbool().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        destAccount: z.string().exactOptional(),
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
    '/sapi/v1/simple-earn/locked/redeem',
    sValidator(
      'query',
      z.object({
        positionId: z.string(),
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
    '/sapi/v1/simple-earn/flexible/position',
    sValidator(
      'query',
      z.object({
        asset: z.string().exactOptional(),
        productId: z.string().exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/simple-earn/locked/position',
    sValidator(
      'query',
      z.object({
        asset: z.string().exactOptional(),
        positionId: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/simple-earn/account',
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
    '/sapi/v1/simple-earn/flexible/history/subscriptionRecord',
    sValidator(
      'query',
      z.object({
        productId: z.string().exactOptional(),
        purchaseId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/simple-earn/locked/history/subscriptionRecord',
    sValidator(
      'query',
      z.object({
        purchaseId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/simple-earn/flexible/history/redemptionRecord',
    sValidator(
      'query',
      z.object({
        productId: z.string().exactOptional(),
        redeemId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/simple-earn/locked/history/redemptionRecord',
    sValidator(
      'query',
      z.object({
        positionId: z.string().exactOptional(),
        redeemId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/simple-earn/flexible/history/rewardsRecord',
    sValidator(
      'query',
      z.object({
        productId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        type: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/simple-earn/locked/history/rewardsRecord',
    sValidator(
      'query',
      z.object({
        positionId: z.string().exactOptional(),
        asset: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/simple-earn/flexible/setAutoSubscribe',
    sValidator(
      'query',
      z.object({
        productId: z.string(),
        autoSubscribe: z.stringbool(),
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
    '/sapi/v1/simple-earn/locked/setAutoSubscribe',
    sValidator(
      'query',
      z.object({
        positionId: z.string(),
        autoSubscribe: z.stringbool(),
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
    '/sapi/v1/simple-earn/flexible/personalLeftQuota',
    sValidator(
      'query',
      z.object({
        productId: z.string(),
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
    '/sapi/v1/simple-earn/locked/personalLeftQuota',
    sValidator(
      'query',
      z.object({
        projectId: z.string(),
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
    '/sapi/v1/simple-earn/flexible/subscriptionPreview',
    sValidator(
      'query',
      z.object({
        productId: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    '/sapi/v1/simple-earn/locked/subscriptionPreview',
    sValidator(
      'query',
      z.object({
        projectId: z.string(),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        autoSubscribe: z.stringbool().exactOptional(),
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
    '/sapi/v1/simple-earn/locked/setRedeemOption',
    sValidator(
      'query',
      z.object({
        positionId: z.string(),
        redeemTo: z.enum(['SPOT', 'FLEXIBLE']).exactOptional(),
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
    '/sapi/v1/simple-earn/flexible/history/rateHistory',
    sValidator(
      'query',
      z.object({
        productId: z.string(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/simple-earn/flexible/history/collateralRecord',
    sValidator(
      'query',
      z.object({
        productId: z.string().exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        current: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [100] })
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
    '/sapi/v1/dci/product/list',
    sValidator(
      'query',
      z.object({
        optionType: z.enum(['CALL', 'PUT']),
        exercisedCoin: z.string(),
        investCoin: z.string(),
        pageSize: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/dci/product/subscribe',
    sValidator(
      'query',
      z.object({
        id: z.string(),
        orderId: z.string(),
        depositAmount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        autoCompoundPlan: z.enum(['NONE', 'STANDARD', 'ADVANCE']),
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
    '/sapi/v1/dci/product/positions',
    sValidator(
      'query',
      z.object({
        status: z
          .enum([
            'PENDING',
            'PURCHASE_SUCCESS',
            'SETTLED',
            'PURCHASE_FAIL',
            'REFUNDING',
            'REFUND_SUCCESS',
            'SETTLING',
          ])
          .exactOptional(),
        pageSize: z.string().exactOptional(),
        pageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
    '/sapi/v1/dci/product/accounts',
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
    '/sapi/v1/dci/product/auto_compound/edit-status',
    sValidator(
      'query',
      z.object({
        positionId: z.coerce.bigint().pipe(z.int64()),
        autoCompoundPlan: z.enum(['NONE', 'STANDARD', 'ADVANCE']),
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
