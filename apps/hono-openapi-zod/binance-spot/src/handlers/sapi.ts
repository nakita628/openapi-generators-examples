import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MarginOcoOrderSchema,
  MarginOrderSchema,
  MarginOrderDetailSchema,
  CanceledMarginOrderDetailSchema,
  MarginOrderResponseAckSchema,
  MarginOrderResponseResultSchema,
  MarginOrderResponseFullSchema,
  MarginTradeSchema,
  IsolatedMarginAccountInfoSchema,
  RepaymentInfoSchema,
  RepaymentInfo2Schema,
  BnbBurnStatusSchema,
  SnapshotSpotSchema,
  SnapshotMarginSchema,
  SnapshotFuturesSchema,
  SubAccountUSDTFuturesDetailsSchema,
  SubAccountCOINFuturesDetailsSchema,
  SubAccountUSDTFuturesSummarySchema,
  SubAccountCOINFuturesSummarySchema,
  SubAccountUSDTFuturesPositionRiskSchema,
  SubAccountCOINFuturesPositionRiskSchema,
  ErrorSchema,
} from '../components'

export const sapiHandler = new Hono()
  .get(
    '/sapi/v1/margin/borrow-repay',
    describeRoute({
      summary: 'Query borrow/repay records in Margin account(USER_DATA)',
      description:
        'Query borrow/repay records in Margin account\n\n- txId or startTime must be sent. txId takes precedence. Response in descending order\n- If an asset is sent, data within 30 days before endTime; If an asset is not sent, data within 7 days before endTime\n- If neither startTime nor endTime is sent, the recent 7-day data will be returned.\n- startTime set as endTime - 7 days by default, endTime set as current time by default\n\nWeight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin account borrow/repay',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    rows: z.array(
                      z.object({
                        isolatedSymbol: z
                          .string()
                          .meta({
                            description: 'Isolated symbol, will not be returned for crossed margin',
                          })
                          .exactOptional(),
                        amount: z
                          .string()
                          .meta({ description: 'Total amount borrowed/repaid' })
                          .exactOptional(),
                        asset: z.string(),
                        interest: z
                          .string()
                          .meta({ description: 'Interest repaid' })
                          .exactOptional(),
                        principal: z.string().meta({ description: 'Principal repaid' }),
                        status: z
                          .string()
                          .meta({
                            description:
                              'one of PENDING (pending execution), CONFIRMED (successfully execution), FAILED (execution failed, nothing happened to your account)',
                          }),
                        timestamp: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        txId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                      }),
                    ),
                    total: z.int32(),
                  })
                  .meta({
                    examples: [
                      {
                        rows: [
                          {
                            isolatedSymbol: 'BNBUSDT',
                            amount: '14.00000000',
                            asset: 'BNB',
                            interest: '0.01866667',
                            principal: '13.98133333',
                            status: 'CONFIRMED',
                            timestamp: 1563438204000,
                            txId: 2970933056,
                          },
                        ],
                        total: 1,
                      },
                    ],
                  }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin account borrow/repay(MARGIN)',
      description: 'Margin account borrow/repay(MARGIN)\n\nWeight(UID): 3000',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin account borrow/repay',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tranId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [100000001] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Cross Margin Transfer History (USER_DATA)',
      description:
        '- Response in descending order\n- Returns data for last 7 days by default\n- Set `archived` to `true` to query data from 6 months ago\n\nWeight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin account transfer history, response in descending order',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    rows: z.array(
                      z.object({
                        amount: z.string(),
                        asset: z.string(),
                        status: z.string(),
                        timestamp: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        txId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        type: z.string(),
                      }),
                    ),
                    total: z.int32().meta({ examples: [3] }),
                  })
                  .meta({
                    examples: [
                      {
                        rows: [
                          {
                            amount: '0.10000000',
                            asset: 'BNB',
                            status: 'CONFIRMED',
                            timestamp: 1566898617,
                            txId: 5240372201,
                            type: 'ROLL_IN',
                          },
                        ],
                        total: 1,
                      },
                    ],
                  }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get All Margin Assets (MARKET_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Assets details',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    assetFullName: z.string().meta({ examples: ['Binance coin'] }),
                    assetName: z.string().meta({ examples: ['BNB'] }),
                    isBorrowable: z.boolean(),
                    isMortgageable: z.boolean(),
                    userMinBorrow: z.string().meta({ examples: ['0.00000000'] }),
                    userMinRepay: z.string().meta({ examples: ['0.00000000'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ asset: z.string().meta({ examples: ['BTC'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/margin/allPairs',
    describeRoute({
      summary: 'Get All Cross Margin Pairs (MARKET_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin pairs',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    base: z.string().meta({ examples: ['BNB'] }),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [351637150141315840] }),
                    isBuyAllowed: z.boolean(),
                    isMarginTrade: z.boolean(),
                    isSellAllowed: z.boolean(),
                    quote: z.string().meta({ examples: ['BTC'] }),
                    symbol: z.string().meta({ examples: ['BNBBTC'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/margin/priceIndex',
    describeRoute({
      summary: 'Query Margin PriceIndex (MARKET_DATA)',
      description: 'Weight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Price index',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  calcTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1562046418000] }),
                  price: z.string().meta({ examples: ['0.00333930'] }),
                  symbol: z.string().meta({ examples: ['BNBBTC'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/margin/order',
    describeRoute({
      summary: "Query Margin Account's Order (USER_DATA)",
      description:
        '- Either `orderId` or `origClientOrderId` must be sent.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n\nWeight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Interest History, response in descending order',
          content: { 'application/json': { schema: resolver(MarginOrderDetailSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin Account New Order (TRADE)',
      description: 'Post a new order for margin account.\n\nWeight(UID): 6',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin order info',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  MarginOrderResponseAckSchema,
                  MarginOrderResponseResultSchema,
                  MarginOrderResponseFullSchema,
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin Account Cancel Order (TRADE)',
      description:
        'Cancel an active order for margin account.\n\nEither `orderId` or `origClientOrderId` must be sent.\n\nWeight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Cancelled margin order details',
          content: { 'application/json': { schema: resolver(MarginOrderSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Interest History (USER_DATA)',
      description:
        '- Response in descending order\n- If `isolatedSymbol` is not sent, crossed margin data will be returned\n- Set `archived` to `true` to query data from 6 months ago\n- `type` in response has 4 enums:\n  - `PERIODIC` interest charged per hour\n  - `ON_BORROW` first interest charged on borrow\n  - `PERIODIC_CONVERTED` interest charged per hour converted into BNB\n  - `ON_BORROW_CONVERTED` first interest charged on borrow converted into BNB\n\nWeight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Interest History, response in descending order',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      isolatedSymbol: z.string().meta({ examples: ['BNBUSDT'] }),
                      asset: z.string().meta({ examples: ['BNB'] }),
                      interest: z.string().meta({ examples: ['0.01866667'] }),
                      interestAccuredTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1566813600] }),
                      interestRate: z.string().meta({ examples: ['0.01600000'] }),
                      principal: z.string().meta({ examples: ['36.22000000'] }),
                      type: z.string().meta({ examples: ['ON_BORROW'] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Force Liquidation Record (USER_DATA)',
      description: '- Response in descending order\n\nWeight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Force Liquidation History, response in descending order',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    rows: z.array(
                      z.object({
                        avgPrice: z.string(),
                        executedQty: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        price: z.string(),
                        qty: z.string(),
                        side: z.string(),
                        symbol: z.string(),
                        timeInForce: z.string(),
                        isIsolated: z.boolean(),
                        updatedTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                      }),
                    ),
                    total: z.int32().meta({ examples: [1] }),
                  })
                  .meta({
                    examples: [
                      {
                        rows: [
                          {
                            avgPrice: '0.00388359',
                            executedQty: '31.39000000',
                            orderId: 180015097,
                            price: '0.00388110',
                            qty: '31.39000000',
                            side: 'SELL',
                            symbol: 'BNBBTC',
                            timeInForce: 'GTC',
                            isIsolated: true,
                            updatedTime: 1558941374745,
                          },
                        ],
                        total: 1,
                      },
                    ],
                  }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Cross Margin Account Details (USER_DATA)',
      description: 'Weight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin account details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  created: z.boolean().meta({ examples: [true] }),
                  borrowEnabled: z.boolean().meta({ examples: [true] }),
                  marginLevel: z.string().meta({ examples: ['11.64405625'] }),
                  collateralMarginLevel: z.string().meta({ examples: ['3.2'] }),
                  totalAssetOfBtc: z.string().meta({ examples: ['6.82728457'] }),
                  totalLiabilityOfBtc: z.string().meta({ examples: ['0.58633215'] }),
                  totalNetAssetOfBtc: z.string().meta({ examples: ['6.24095242'] }),
                  TotalCollateralValueInUSDT: z.string().meta({ examples: ['5.82728457'] }),
                  tradeEnabled: z.boolean(),
                  transferInEnabled: z.boolean(),
                  transferOutEnabled: z.boolean(),
                  accountType: z.string().meta({ examples: ['MARGIN_1'] }),
                  userAssets: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['BTC'] }),
                      borrowed: z.string().meta({ examples: ['0.00000000'] }),
                      free: z.string().meta({ examples: ['0.00499500'] }),
                      interest: z.string().meta({ examples: ['0.00000000'] }),
                      locked: z.string().meta({ examples: ['0.00000000'] }),
                      netAsset: z.string().meta({ examples: ['0.00499500'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Query Margin Account's Open Orders (USER_DATA)",
      description:
        '- If the `symbol` is not sent, orders for all symbols will be returned in an array.\n- When all symbols are returned, the number of requests counted against the rate limiter is equal to the number of symbols currently trading on the exchange\n- If isIsolated ="TRUE", symbol must be sent.\n\nWeight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin open orders list',
          content: { 'application/json': { schema: resolver(z.array(MarginOrderDetailSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin Account Cancel all Open Orders on a Symbol (TRADE)',
      description:
        '- Cancels all active orders on a symbol for margin account.\n- This includes OCO orders.\n\nWeight(IP): 1\n',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Cancelled margin orders',
          content: {
            'application/json': {
              schema: resolver(
                z.array(z.union([CanceledMarginOrderDetailSchema, MarginOcoOrderSchema])),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Query Margin Account's All Orders (USER_DATA)",
      description:
        '- If `orderId` is set, it will get orders >= that orderId. Otherwise most recent orders are returned.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n\nWeight(IP): 200\n\nRequest Limit: 60 times/min per IP',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin order list',
          content: { 'application/json': { schema: resolver(z.array(MarginOrderDetailSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin Account New OCO (TRADE)',
      description:
        'Send in a new OCO for a margin account\n\n- Price Restrictions:\n  - SELL: Limit Price > Last Price > Stop Price\n  - BUY: Limit Price < Last Price < Stop Price\n- Quantity Restrictions:\n  - Both legs must have the same quantity\n  - ICEBERG quantities however do not have to be the same.\n- Order Rate Limit\n  - OCO counts as 2 orders against the order rate limit.\n\nWeight(UID): 6',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'New Margin OCO details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  orderListId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  contingencyType: z.string().meta({ examples: ['OCO'] }),
                  listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                  listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                  listClientOrderId: z.string().meta({ examples: ['JYVpp3F0f5CAG15DhtrqLp'] }),
                  transactionTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1563417480525] }),
                  symbol: z.string().meta({ examples: ['LTCBTC'] }),
                  marginBuyBorrowAmount: z
                    .string()
                    .meta({
                      description: 'will not return if no margin trade happens',
                      examples: ['5'],
                    }),
                  marginBuyBorrowAsset: z
                    .string()
                    .meta({
                      description: 'will not return if no margin trade happens',
                      examples: ['BTC'],
                    }),
                  isIsolated: z.boolean().meta({ examples: [false] }),
                  orders: z
                    .array(
                      z.object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                      }),
                    )
                    .meta({
                      examples: [
                        [
                          { symbol: 'LTCBTC', orderId: 2, clientOrderId: 'Kk7sqHb9J6mJWTMDVW7Vos' },
                          { symbol: 'LTCBTC', orderId: 3, clientOrderId: 'xTXKaGYd4bluPVp78IVRvl' },
                        ],
                      ],
                    }),
                  orderReports: z
                    .array(
                      z.object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        orderListId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                        transactTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        price: z.string(),
                        origQty: z.string(),
                        executedQty: z.string(),
                        cummulativeQuoteQty: z.string(),
                        status: z.string(),
                        timeInForce: z.string(),
                        type: z.string(),
                        side: z.string(),
                        stopPrice: z.string(),
                      }),
                    )
                    .meta({
                      examples: [
                        [
                          {
                            symbol: 'LTCBTC',
                            orderId: 2,
                            orderListId: 0,
                            clientOrderId: 'Kk7sqHb9J6mJWTMDVW7Vos',
                            transactTime: 1563417480525,
                            price: '0.000000',
                            origQty: '0.624363',
                            executedQty: '0.000000',
                            cummulativeQuoteQty: '0.000000',
                            status: 'NEW',
                            timeInForce: 'GTC',
                            type: 'STOP_LOSS',
                            side: 'BUY',
                            stopPrice: '0.960664',
                          },
                          {
                            symbol: 'LTCBTC',
                            orderId: 3,
                            orderListId: 0,
                            clientOrderId: 'xTXKaGYd4bluPVp78IVRvl',
                            transactTime: 1563417480525,
                            price: '0.036435',
                            origQty: '0.624363',
                            executedQty: '0.000000',
                            cummulativeQuoteQty: '0.000000',
                            status: 'NEW',
                            timeInForce: 'GTC',
                            type: 'LIMIT_MAKER',
                            side: 'BUY',
                          },
                        ],
                      ],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Query Margin Account's OCO (USER_DATA)",
      description:
        'Retrieves a specific OCO based on provided optional parameters\n\n- Either `orderListId` or `origClientOrderId` must be provided\n\nWeight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin OCO details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  orderListId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [27] }),
                  contingencyType: z.string().meta({ examples: ['OCO'] }),
                  listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                  listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                  listClientOrderId: z.string().meta({ examples: ['h2USkA5YQpaXHPIrkd96xE'] }),
                  transactionTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1565245656253] }),
                  symbol: z.string().meta({ examples: ['LTCBTC'] }),
                  isIsolated: z.boolean().meta({ examples: [false] }),
                  orders: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                      })
                      .meta({
                        examples: [
                          [
                            {
                              symbol: 'LTCBTC',
                              orderId: 4,
                              clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS',
                            },
                            {
                              symbol: 'LTCBTC',
                              orderId: 5,
                              clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega',
                            },
                          ],
                        ],
                      }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin Account Cancel OCO (TRADE)',
      description:
        'Cancel an entire Order List for a margin account\n\n- Canceling an individual leg will cancel the entire OCO\n- Either `orderListId` or `listClientOrderId` must be provided\n\nWeight(UID): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin OCO details',
          content: { 'application/json': { schema: resolver(MarginOcoOrderSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Query Margin Account's all OCO (USER_DATA)",
      description:
        'Retrieves all OCO for a specific margin account based on provided optional parameters\n\nWeight(IP): 200',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of Margin OCO orders',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    orderListId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [29] }),
                    contingencyType: z.string().meta({ examples: ['OCO'] }),
                    listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                    listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                    listClientOrderId: z.string().meta({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] }),
                    transactionTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1565245913483] }),
                    symbol: z.string().meta({ examples: ['LTCBTC'] }),
                    isIsolated: z.boolean(),
                    orders: z.array(
                      z
                        .object({
                          symbol: z.string(),
                          orderId: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64()),
                          clientOrderId: z.string(),
                        })
                        .meta({
                          examples: [
                            [
                              {
                                symbol: 'LTCBTC',
                                orderId: 4,
                                clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB',
                              },
                              {
                                symbol: 'LTCBTC',
                                orderId: 5,
                                clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3',
                              },
                            ],
                          ],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Query Margin Account's Open OCO (USER_DATA)",
      description: 'Weight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of Open Margin OCO orders',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    orderListId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [31] }),
                    contingencyType: z.string().meta({ examples: ['OCO'] }),
                    listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                    listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                    listClientOrderId: z.string().meta({ examples: ['wuB13fmulKj3YjdqWEcsnp'] }),
                    transactionTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1565246080644] }),
                    symbol: z.string().meta({ examples: ['LTCBTC'] }),
                    isIsolated: z.boolean().meta({ examples: [false] }),
                    orders: z.array(
                      z
                        .object({
                          symbol: z.string(),
                          orderId: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64()),
                          clientOrderId: z.string(),
                        })
                        .meta({
                          examples: [
                            [
                              {
                                symbol: 'LTCBTC',
                                orderId: 4,
                                clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT',
                              },
                              {
                                symbol: 'LTCBTC',
                                orderId: 5,
                                clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2',
                              },
                            ],
                          ],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Query Margin Account's Trade List (USER_DATA)",
      description:
        '- If `fromId` is set, it will get orders >= that `fromId`. Otherwise most recent trades are returned.\n\nWeight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of margin trades',
          content: { 'application/json': { schema: resolver(z.array(MarginTradeSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Max Borrow (USER_DATA)',
      description:
        '- If `isolatedSymbol` is not sent, crossed margin data will be sent.\n- `borrowLimit` is also available from https://www.binance.com/en/margin-fee\n\nWeight(IP): 50',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Details on max borrow amount',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  amount: z
                    .string()
                    .meta({
                      description:
                        "account's currently max borrowable amount with sufficient system availability",
                      examples: ['1.69248805'],
                    }),
                  borrowLimit: z
                    .string()
                    .meta({
                      description: 'max borrowable amount limited by the account level',
                      examples: ['60'],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Max Transfer-Out Amount (USER_DATA)',
      description:
        '- If `isolatedSymbol` is not sent, crossed margin data will be sent.\n\nWeight(IP): 50',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Details on max transferable amount',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    amount: z
                      .string()
                      .meta({
                        description:
                          "Account's currently max borrowable amount with sufficient system availability",
                      }),
                    borrowLimit: z
                      .string()
                      .meta({ description: 'Max borrowable amount limited by the account level' }),
                  })
                  .meta({ examples: [{ amount: '1.69248805', borrowLimit: '60' }] }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Summary of Margin account (USER_DATA)',
      description: 'Get personal margin level information\n\nWeight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Summary of Margin Account',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .looseObject({
                    normalBar: z
                      .string()
                      .meta({
                        description:
                          "Account's currently max borrowable amount with sufficient system availability",
                        examples: ['1.5'],
                      })
                      .exactOptional(),
                    marginCallBar: z
                      .string()
                      .meta({
                        description: 'Max borrowable amount limited by the account level',
                        examples: ['1.3'],
                      })
                      .exactOptional(),
                    forceLiquidationBar: z
                      .string()
                      .meta({ description: 'Liquidation Margin Ratio', examples: ['1.1'] })
                      .exactOptional(),
                  })
                  .refine((val) => ['amount', 'borrowLimit'].every((key) => key in val)),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Isolated Margin Account Info (USER_DATA)',
      description:
        '- If "symbols" is not sent, all isolated assets will be returned.\n- If "symbols" is sent, only the isolated assets of the sent symbols will be returned.\n\nWeight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Isolated Margin Account Info when "symbols" is not sent',
          content: { 'application/json': { schema: resolver(IsolatedMarginAccountInfoSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Enable Isolated Margin Account (TRADE)',
      description: 'Enable isolated margin account for a specific symbol.\n\nWeight(UID): 300',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Isolated Margin Account status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean(),
                  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Disable Isolated Margin Account (TRADE)',
      description:
        'Disable isolated margin account for a specific symbol. Each trading pair can only be deactivated once every 24 hours .\n\nWeight(UID): 300',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Isolated Margin Account status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean(),
                  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Enabled Isolated Margin Account Limit (USER_DATA)',
      description: 'Query enabled isolated margin account limit.\n\nWeight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Number of enabled Isolated Margin Account and its limit',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  enabledAccount: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [5] }),
                  maxAccount: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [20] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get All Isolated Margin Symbol(USER_DATA)',
      description: 'Weight(IP): 10',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'All Isolated Margin Symbols',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                    base: z.string().meta({ examples: ['BTC'] }),
                    quote: z.string().meta({ examples: ['USDT'] }),
                    isMarginTrade: z.boolean(),
                    isBuyAllowed: z.boolean(),
                    isSellAllowed: z.boolean(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get BNB Burn Status(USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Status on BNB to pay for trading fees',
          content: { 'application/json': { schema: resolver(BnbBurnStatusSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Toggle BNB Burn On Spot Trade And Margin Interest (USER_DATA)',
      description:
        '- "spotBNBBurn" and "interestBNBBurn" should be sent at least one.\n\nWeight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Status on BNB to pay for trading fees',
          content: { 'application/json': { schema: resolver(BnbBurnStatusSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin Interest Rate History (USER_DATA)',
      description: 'The max interval between startTime and endTime is 30 days.\n\nWeight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin Interest Rate History',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['BTC'] }),
                    dailyInterestRate: z.string().meta({ examples: ['0.00025000'] }),
                    timestamp: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1611544731000] }),
                    vipLevel: z.int32().meta({ examples: [1] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Cross Margin Fee Data (USER_DATA)',
      description:
        "Get cross margin fee data collection with any vip level or user's current specific data as https://www.binance.com/en/margin-fee\n\nWeight(IP): 1 when coin is specified; 5 when the coin parameter is omitted",
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Cross Margin Fee Data',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    vipLevel: z.int32().meta({ examples: [0] }),
                    coin: z.string().meta({ examples: ['BTC'] }),
                    transferIn: z.boolean(),
                    borrowable: z.boolean(),
                    dailyInterest: z.string().meta({ examples: ['0.00026125'] }),
                    yearlyInterest: z.string().meta({ examples: ['0.0953'] }),
                    borrowLimit: z.string().meta({ examples: ['180'] }),
                    marginablePairs: z
                      .array(z.string())
                      .meta({ examples: [['BNBBTC', 'TRXBTC', 'ETHBTC', 'BTCUSDT']] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Isolated Margin Fee Data (USER_DATA)',
      description:
        "Get isolated margin fee data collection with any vip level or user's current specific data as https://www.binance.com/en/margin-fee\n\nWeight(IP): 1 when a single is specified; 10 when the symbol parameter is omitted",
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Isolated Margin Fee Data',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    vipLevel: z
                      .int32()
                      .meta({ examples: [0] })
                      .exactOptional(),
                    symbol: z
                      .string()
                      .meta({ examples: ['BTCUSDT'] })
                      .exactOptional(),
                    leverage: z
                      .string()
                      .meta({ examples: ['10'] })
                      .exactOptional(),
                    data: z
                      .array(
                        z.object({
                          coin: z.string().exactOptional(),
                          dailyInterest: z.string().exactOptional(),
                          borrowLimit: z.string().exactOptional(),
                        }),
                      )
                      .meta({
                        examples: [
                          [
                            { coin: 'BTC', dailyInterest: '0.00026125', borrowLimit: '270' },
                            { coin: 'USDT', dailyInterest: '0.000475', borrowLimit: '2100000' },
                          ],
                        ],
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Isolated Margin Tier Data (USER_DATA)',
      description:
        'Get isolated margin tier data collection with any tier as https://www.binance.com/en/margin-data\n\nWeight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Isolated Margin Tier Data',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    symbol: z
                      .string()
                      .meta({ examples: ['BTCUSDT'] })
                      .exactOptional(),
                    tier: z
                      .int32()
                      .meta({ examples: [1] })
                      .exactOptional(),
                    effectiveMultiple: z
                      .string()
                      .meta({ examples: ['10'] })
                      .exactOptional(),
                    initialRiskRatio: z
                      .string()
                      .meta({ examples: ['1.111'] })
                      .exactOptional(),
                    liquidationRiskRatio: z
                      .string()
                      .meta({ examples: ['1.05'] })
                      .exactOptional(),
                    baseAssetMaxBorrowable: z
                      .string()
                      .meta({ examples: ['9'] })
                      .exactOptional(),
                    quoteAssetMaxBorrowable: z
                      .string()
                      .meta({ examples: ['70000'] })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Current Margin Order Count Usage (TRADE)',
      description:
        "Displays the user's current margin order count usage for all intervals.\n\nWeight(IP): 20",
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Usage.',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    rateLimitType: z.string().meta({ examples: ['ORDERS'] }),
                    interval: z.string().meta({ examples: ['SECOND'] }),
                    intervalNum: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [10] }),
                    limit: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [10000] }),
                    count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [0] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
  .get(
    '/sapi/v1/margin/crossMarginCollateralRatio',
    describeRoute({
      summary: 'Cross margin collateral ratio (MARKET_DATA)',
      description: '\nWeight(IP): 100',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin collateral ratio',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    collaterals: z.array(
                      z.object({
                        minUsdValue: z.string().meta({ examples: ['0'] }),
                        maxUsdValue: z.string().meta({ examples: ['13000000'] }),
                        discountRate: z.string().meta({ examples: ['1'] }),
                      }),
                    ),
                    assetNames: z.array(z.string().meta({ examples: ['BNX'] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/margin/exchange-small-liability',
    describeRoute({
      summary: 'Get Small Liability Exchange Coin List (USER_DATA)',
      description: 'Query the coins which can be small liability exchange\n\nWeight(UID): 100',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'coin list',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['ETH'] }),
                    interest: z.string().meta({ examples: ['0.00083334'] }),
                    principal: z.string().meta({ examples: ['0.001'] }),
                    liabilityAsset: z.string().meta({ examples: ['USDT'] }),
                    liabilityQty: z.float32().meta({ examples: [0.3552] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Small Liability Exchange History (USER_DATA)',
      description: 'Get Small liability Exchange History\n\nWeight(UID): 100',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'coin list',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int().meta({ examples: [1] }),
                  rows: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['ETH'] }),
                      amount: z.string().meta({ examples: ['0.00083434'] }),
                      targetAsset: z.string().meta({ examples: ['BUSD'] }),
                      targetAmount: z.string().meta({ examples: ['1.37576819'] }),
                      bizType: z.string().meta({ examples: ['EXCHANGE_SMALL_LIABILITY'] }),
                      timestamp: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1672801339253] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get a future hourly interest rate (USER_DATA)',
      description: 'Get user the next hourly estimate interest\n\nWeight(UID): 100',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'hourly interest',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['BTC'] }),
                    nextHourlyInterestRate: z.string().meta({ examples: ['0.00000571'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get cross or isolated margin capital flow(USER_DATA)',
      description: 'Get cross or isolated margin capital flow\n\nWeight(IP): 100',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin capital flow',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [123456] }),
                    tranId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [123123] }),
                    timestamp: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1691116657000] }),
                    asset: z.string().meta({ examples: ['USDT'] }),
                    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                    type: z.string().meta({ examples: ['BORROW'] }),
                    amount: z.string().meta({ examples: ['101'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary:
        'Get tokens or symbols delist schedule for cross margin and isolated margin (MARKET_DATA)',
      description:
        'Get tokens or symbols delist schedule for cross margin and isolated margin\n\nWeight(IP): 100',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'tokens or symbols delist schedule',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    delistTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1686161202000] })
                      .exactOptional(),
                    crossMarginAssets: z
                      .array(z.string().meta({ examples: ['BTC'] }))
                      .exactOptional(),
                    isolatedMarginSymbols: z
                      .array(z.string().meta({ examples: ['BNBUSDT'] }))
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Margin Available Inventory (USER_DATA)',
      description: 'Margin available Inventory query\n\nWeight(UID): 50',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin available Inventory',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  assets: z.object({
                    MATIC: z.string().meta({ examples: ['100000000'] }),
                    STPT: z.string().meta({ examples: ['100000000'] }),
                    TVK: z.string().meta({ examples: ['100000000'] }),
                    SHIB: z.string().meta({ examples: ['97409653'] }),
                  }),
                  updateTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1699272487] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin manual liquidation(MARGIN)',
      description: 'Margin manual liquidation\n\nWeight(UID): 3000',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin manual liquidation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['ETH'] }),
                    interest: z.string().meta({ examples: ['0.00083334'] }),
                    principal: z.string().meta({ examples: ['0.001'] }),
                    liabilityAsset: z.string().meta({ examples: ['USDT'] }),
                    liabilityQty: z.float32().meta({ examples: [0.3552] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin Account New OTO (TRADE)',
      description:
        'Post a new `OTO` order for margin account:\n- An `OTO` (One-Triggers-the-Other) is an order list comprised of 2 orders\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n- The second order is called the pending order. It can be any order type except for `MARKET` orders using parameter `quoteOrderQty`. The pending order is only placed on the order book when the working order gets fully filled.\n- If either the working order or the pending order is cancelled individually, the other order in the order list will also be canceled or expired.\n- When the order list is placed, if the working order gets immediately fully filled, the placement response will show the working order as `FILLED` but the pending order will still appear as `PENDING_NEW`. You need to query the status of the pending order again to see its updated status.\n- OTOs add 2 orders to the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter and `MAX_NUM_ORDERS` filter.\n\nWeight(UID): 6',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OTO order',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  orderListId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [13551] }),
                  contingencyType: z.string().meta({ examples: ['OTO'] }),
                  listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                  listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                  listClientOrderId: z.string().meta({ examples: ['JDuOrsu0Ge8GTyvx8J7VTD'] }),
                  transactionTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1725521998054] }),
                  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                  isIsolated: z.boolean().meta({ examples: [false] }),
                  orders: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                      })
                      .meta({
                        examples: [
                          [
                            {
                              symbol: 'BTCUSDT',
                              orderId: 29896699,
                              clientOrderId: 'y8RB6tQEMuHUXybqbtzTxk',
                            },
                            {
                              symbol: 'BTCUSDT',
                              orderId: 29896700,
                              clientOrderId: 'dKQEdh5HhXb7Lpp85jz1dQ',
                            },
                          ],
                        ],
                      }),
                  ),
                  orderReports: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        orderListId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                        transactTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        price: z.string(),
                        origQty: z.string(),
                        executedQty: z.string(),
                        cummulativeQuoteQty: z.string(),
                        status: z.string(),
                        timeInForce: z.string(),
                        type: z.string(),
                        side: z.string(),
                        selfTradePreventionMode: z.string(),
                      })
                      .meta({
                        examples: [
                          [
                            {
                              symbol: 'BTCUSDT',
                              orderId: 29896699,
                              orderListId: 13551,
                              clientOrderId: 'y8RB6tQEMuHUXybqbtzTxk',
                              transactTime: 1725521998054,
                              price: '80000.00000000',
                              origQty: '0.02000000',
                              executedQty: '0',
                              cummulativeQuoteQty: '0',
                              status: 'NEW',
                              timeInForce: 'GTC',
                              type: 'LIMIT',
                              side: 'SELL',
                              selfTradePreventionMode: 'NONE',
                            },
                            {
                              symbol: 'BTCUSDT',
                              orderId: 29896700,
                              orderListId: 13551,
                              clientOrderId: 'dKQEdh5HhXb7Lpp85jz1dQ',
                              transactTime: 1725521998054,
                              price: '50000.00000000',
                              origQty: '0.02000000',
                              executedQty: '0',
                              cummulativeQuoteQty: '0',
                              status: 'PENDING_NEW',
                              timeInForce: 'GTC',
                              type: 'LIMIT',
                              side: 'BUY',
                              selfTradePreventionMode: 'NONE',
                            },
                          ],
                        ],
                      }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin Account New OTOCO (TRADE)',
      description:
        'Post a new `OTOCO` order for margin account:\n- An `OTOCO` (One-Triggers-the-Other-Cancel-the-Other) is an order list comprised of 3 orders\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n  - The behavior of the working order is the same as the `OTO`.\n- `OTOCO` has 2 pending orders (pending above and pending below), forming an `OCO` pair. The pending orders are only placed on the order book when the working order gets fully filled.\n  - The rules of the pending above and pending below follow the same rules as the Order List `OCO`.\n- OTOCOs add 3 orders to the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter and `MAX_NUM_ORDERS` filter.\n\nWeight(UID): 6',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OTOCO order',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  orderListId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [13551] }),
                  contingencyType: z.string().meta({ examples: ['OTOCO'] }),
                  listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
                  listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
                  listClientOrderId: z.string().meta({ examples: ['u2AUo48LLef5qVenRtwJZy'] }),
                  transactionTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1725521881300] }),
                  symbol: z.string().meta({ examples: ['BNBUSDT'] }),
                  isIsolated: z.boolean().meta({ examples: [false] }),
                  orders: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                      })
                      .meta({
                        examples: [
                          [
                            {
                              symbol: 'BNBUSDT',
                              orderId: 28282534,
                              clientOrderId: 'IfYDxvrZI4kiyqYpRH13iI',
                            },
                            {
                              symbol: 'BNBUSDT',
                              orderId: 28282535,
                              clientOrderId: '0HCSsPRxVfW8BkTUy9z4np',
                            },
                            {
                              symbol: 'BNBUSDT',
                              orderId: 28282536,
                              clientOrderId: 'dypsgdxWnLY75kwT930cbD',
                            },
                          ],
                        ],
                      }),
                  ),
                  orderReports: z.array(
                    z
                      .object({
                        symbol: z.string(),
                        orderId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        orderListId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        clientOrderId: z.string(),
                        transactTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        price: z.string(),
                        origQty: z.string(),
                        executedQty: z.string(),
                        cummulativeQuoteQty: z.string(),
                        status: z.string(),
                        timeInForce: z.string(),
                        type: z.string(),
                        side: z.string(),
                        selfTradePreventionMode: z.string(),
                      })
                      .meta({
                        examples: [
                          [
                            {
                              symbol: 'BNBUSDT',
                              orderId: 28282534,
                              orderListId: 13509,
                              clientOrderId: 'IfYDxvrZI4kiyqYpRH13iI',
                              transactTime: 1725521881300,
                              price: '300.00000000',
                              origQty: '1.00000000',
                              executedQty: '0',
                              cummulativeQuoteQty: '0',
                              status: 'NEW',
                              timeInForce: 'GTC',
                              type: 'LIMIT',
                              side: 'BUY',
                              selfTradePreventionMode: 'NONE',
                            },
                            {
                              symbol: 'BNBUSDT',
                              orderId: 28282535,
                              orderListId: 13509,
                              clientOrderId: '0HCSsPRxVfW8BkTUy9z4np',
                              transactTime: 1725521881300,
                              price: '0E-8',
                              origQty: '1.00000000',
                              executedQty: '0',
                              cummulativeQuoteQty: '0',
                              status: 'PENDING_NEW',
                              timeInForce: 'GTC',
                              type: 'STOP_LOSS',
                              side: 'SELL',
                              stopPrice: '299.00000000',
                              selfTradePreventionMode: 'NONE',
                            },
                            {
                              symbol: 'BNBUSDT',
                              orderId: 28282536,
                              orderListId: 13509,
                              clientOrderId: 'dypsgdxWnLY75kwT930cbD',
                              transactTime: 1725521881300,
                              price: '301.00000000',
                              origQty: '1.00000000',
                              executedQty: '0',
                              cummulativeQuoteQty: '0',
                              status: 'PENDING_NEW',
                              timeInForce: 'GTC',
                              type: 'LIMIT_MAKER',
                              side: 'SELL',
                              selfTradePreventionMode: 'NONE',
                            },
                          ],
                        ],
                      }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Adjust cross margin max leverage (USER_DATA)',
      description: 'Adjust cross margin max leverage\n\nWeight(UID): 3000',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Adjust result',
          content: {
            'application/json': {
              schema: resolver(z.object({ success: z.boolean().meta({ examples: [true] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
  .get(
    '/sapi/v1/margin/leverageBracket',
    describeRoute({
      summary: 'Query Liability Coin Leverage Bracket in Cross Margin Pro Mode (MARKET_DATA)',
      description: 'Liability Coin Leverage Bracket in Cross Margin Pro Mode\n\nWeight(IP): 1',
      tags: ['Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Leverage info',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    assetNames: z.array(z.string().meta({ examples: ['BTC'] })),
                    rank: z.int().meta({ examples: [1] }),
                    brackets: z.array(
                      z.object({
                        leverage: z
                          .int()
                          .meta({ examples: [10] })
                          .exactOptional(),
                        maxDebt: z
                          .number()
                          .meta({ examples: [1000000] })
                          .exactOptional(),
                        maintenanceMarginRate: z
                          .number()
                          .meta({ examples: [0.02] })
                          .exactOptional(),
                        initialMarginRate: z
                          .number()
                          .meta({ examples: [0.1112] })
                          .exactOptional(),
                        fastNum: z
                          .number()
                          .meta({ examples: [60000] })
                          .exactOptional(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/system/status',
    describeRoute({
      summary: 'System Status (System)',
      description: 'Fetch system status.\n\nWeight(IP): 1',
      tags: ['Wallet'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  status: z
                    .int32()
                    .meta({ description: '0: normal, 1：system maintenance', examples: [0] }),
                  msg: z
                    .string()
                    .meta({ description: '"normal", "system_maintenance"', examples: ['normal'] }),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/capital/config/getall',
    describeRoute({
      summary: "All Coins' Information (USER_DATA)",
      description:
        'Get information of coins (available for deposit and withdraw) for user.\n\nWeight(IP): 10',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'All coins details information',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    coin: z.string().meta({ examples: ['BTC'] }),
                    depositAllEnable: z.boolean(),
                    free: z.string().meta({ examples: ['0.00000000'] }),
                    freeze: z.string().meta({ examples: ['0.00000000'] }),
                    ipoable: z.string().meta({ examples: ['0.00000000'] }),
                    ipoing: z.string().meta({ examples: ['0.00000000'] }),
                    isLegalMoney: z.boolean().meta({ examples: [false] }),
                    locked: z.string().meta({ examples: ['0.00000000'] }),
                    name: z.string().meta({ examples: ['Bitcoin'] }),
                    networkList: z.array(
                      z.object({
                        addressRegex: z.string().meta({ examples: ['^(bnb1)[0-9a-z]{38}$'] }),
                        coin: z.string().meta({ examples: ['BTC'] }),
                        depositDesc: z
                          .string()
                          .meta({
                            description: 'shown only when "depositEnable" is false.',
                            examples: ['Wallet Maintenance, Deposit Suspended'],
                          }),
                        depositEnable: z.boolean().meta({ examples: [false] }),
                        isDefault: z.boolean().meta({ examples: [false] }),
                        memoRegex: z.string().meta({ examples: ['^[0-9A-Za-z\\-_]{1,120}$'] }),
                        minConfirm: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'min number for balance confirmation.',
                            examples: [1],
                          }),
                        name: z.string().meta({ examples: ['BEP2'] }),
                        network: z.string().meta({ examples: ['ETH'] }),
                        specialTips: z
                          .string()
                          .meta({
                            examples: [
                              'Both a MEMO and an Address are required to successfully deposit your BEP2-BTCB tokens to Binance.',
                            ],
                          }),
                        unLockConfirm: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'confirmation number for balance unlock.',
                            examples: [0],
                          }),
                        withdrawDesc: z
                          .string()
                          .meta({
                            description: 'shown only when "withdrawEnable" is false',
                            examples: ['Wallet Maintenance, Withdrawal Suspended'],
                          }),
                        withdrawEnable: z.boolean().meta({ examples: [false] }),
                        withdrawFee: z.string().meta({ examples: ['0.00000220'] }),
                        withdrawIntegerMultiple: z.string().meta({ examples: ['0.00000001'] }),
                        withdrawMax: z.string().meta({ examples: ['9999999999.99999999'] }),
                        withdrawMin: z.string().meta({ examples: ['0.00000440'] }),
                        sameAddress: z.boolean(),
                      }),
                    ),
                    storage: z.string().meta({ examples: ['0.00000000'] }),
                    trading: z.boolean(),
                    withdrawAllEnable: z.boolean(),
                    withdrawing: z.string().meta({ examples: ['0.00000000'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Daily Account Snapshot (USER_DATA)',
      description:
        '- The query time period must be less than 30 days\n- Support query within the last one month only\n- If startTimeand endTime not sent, return records of the last 7 days by default\n\nWeight(IP): 2400',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Account Snapshot',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([SnapshotSpotSchema, SnapshotMarginSchema, SnapshotFuturesSchema]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Disable Fast Withdraw Switch (USER_DATA)',
      description:
        '- This request will disable fastwithdraw switch under your account.\n- You need to enable "trade" option for the api key which requests this endpoint.\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Enable Fast Withdraw Switch (USER_DATA)',
      description:
        '- This request will enable fastwithdraw switch under your account. You need to enable "trade" option for the api key which requests this endpoint.\n- When Fast Withdraw Switch is on, transferring funds to a Binance account will be done instantly. There is no on-chain transaction, no transaction ID and no withdrawal fee.\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Withdraw (USER_DATA)',
      description:
        'Submit a withdraw request.\n\n- If `network` not send, return with default network of the coin.\n- You can get `network` and `isDefault` in `networkList` of a coin in the response of `Get /sapi/v1/capital/config/getall (HMAC SHA256)`.\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transafer Id',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.string().meta({ examples: ['7213fea8e94b4a5593d507237e5a555b'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Deposit History(supporting network) (USER_DATA)',
      description:
        'Fetch deposit history.\n\n- Please notice the default `startTime` and `endTime` to make sure that time interval is within 0-90 days.\n- If both `startTime` and `endTime` are sent, time between `startTime` and `endTime` must be less than 90 days.\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of deposits',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    amount: z.string().meta({ examples: ['0.00999800'] }),
                    coin: z.string().meta({ examples: ['PAXG'] }),
                    network: z.string().meta({ examples: ['ETH'] }),
                    status: z.int32().meta({ examples: [1] }),
                    address: z
                      .string()
                      .meta({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
                    addressTag: z.string().meta({ examples: [''] }),
                    txId: z
                      .string()
                      .meta({
                        examples: [
                          '0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3',
                        ],
                      }),
                    insertTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1599621997000] }),
                    transferType: z.int32().meta({ examples: [0] }),
                    unlockConfirm: z
                      .string()
                      .meta({ description: 'confirm times for unlocking', examples: ['12/12'] }),
                    confirmTimes: z.string().meta({ examples: ['12/12'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Withdraw History (supporting network) (USER_DATA)',
      description:
        "Fetch withdraw history.\n\nThis endpoint specifically uses per second UID rate limit, user's total second level IP rate limit is 180000/second. Response from the endpoint contains header key X-SAPI-USED-UID-WEIGHT-1S, which defines weight used by the current IP.\n\n- `network` may not be in the response for old withdraw.\n- Please notice the default `startTime` and `endTime` to make sure that time interval is within 0-90 days.\n- If both `startTime` and `endTime` are sent, time between `startTime` and `endTime` must be less than 90 days\n- If withdrawOrderId is sent, time between startTime and endTime must be less than 7 days.\n- If withdrawOrderId is sent, startTime and endTime are not sent, will return last 7 days records by default.\n\nWeight(UID): 18000\nRequest Limit: 10 requests per second",
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of withdraw history',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    address: z
                      .string()
                      .meta({ examples: ['0x94df8b352de7f46f64b01d3666bf6e936e44ce60'] }),
                    amount: z.string().meta({ examples: ['8.91000000'] }),
                    applyTime: z.string().meta({ examples: ['2019-10-12 11:12:02'] }),
                    coin: z.string().meta({ examples: ['USDT'] }),
                    id: z.string().meta({ examples: ['b6ae22b3aa844210a7041aee7589627c'] }),
                    withdrawOrderId: z
                      .string()
                      .meta({
                        description:
                          "will not be returned if there's no withdrawOrderId for this withdraw.",
                        examples: ['WITHDRAWtest123'],
                      }),
                    network: z.string().meta({ examples: ['ETH'] }),
                    transferType: z
                      .int32()
                      .meta({
                        description: '1 for internal transfer, 0 for external transfer',
                        examples: [0],
                      }),
                    status: z.int32().meta({ examples: [6] }),
                    transactionFee: z.string().meta({ examples: ['0.004'] }),
                    confirmNo: z
                      .int32()
                      .meta({ examples: [3] })
                      .exactOptional(),
                    info: z
                      .string()
                      .meta({
                        description: 'Reason for withdrawal failure',
                        examples: ['The address is not valid. Please confirm with the recipient'],
                      })
                      .exactOptional(),
                    txId: z
                      .string()
                      .meta({
                        examples: [
                          '0xb5ef8c13b968a406cc62a93a8bd80f9e9a906ef1b3fcf20a2e48573c17659268',
                        ],
                      }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Deposit Address (supporting network) (USER_DATA)',
      description:
        'Fetch deposit address with network.\n\n- If network is not send, return with default network of the coin.\n- You can get network and isDefault in networkList in the response of Get /sapi/v1/capital/config/getall (HMAC SHA256).\n\nWeight(IP): 10',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Deposit address info',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  address: z.string().meta({ examples: ['1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
                  coin: z.string().meta({ examples: ['BTC'] }),
                  tag: z.string().meta({ examples: [''] }),
                  url: z
                    .string()
                    .meta({ examples: ['https://btc.com/1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Account Status (USER_DATA)',
      description: 'Fetch account status detail.\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.string().meta({ examples: ['Normal'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Account API Trading Status (USER_DATA)',
      description: 'Fetch account API trading status with details.\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Account API trading status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.object({
                    isLocked: z
                      .boolean()
                      .meta({
                        description: 'API trading function is locked or not',
                        examples: [false],
                      }),
                    plannedRecoverTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'If API trading function is locked, this is the planned recover time',
                        examples: [0],
                      }),
                    triggerCondition: z.object({
                      GCR: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ description: 'Number of GTC orders', examples: [150] }),
                      IFER: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ description: 'Number of FOK/IOC orders', examples: [150] }),
                      UFR: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ description: 'Number of orders', examples: [300] }),
                    }),
                    indicators: z
                      .object({
                        BTCUSDT: z.array(
                          z.object({
                            i: z
                              .string()
                              .meta({ description: 'Unfilled Ratio (UFR)', examples: ['UFR'] }),
                            c: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({ description: 'Count of all orders', examples: [20] }),
                            v: z
                              .float32()
                              .meta({ description: 'Current UFR value', examples: [0.05] }),
                            t: z
                              .float32()
                              .meta({ description: 'Trigger UFR value', examples: [0.99] }),
                          }),
                        ),
                      })
                      .meta({ description: 'The indicators updated every 30 seconds' }),
                    updateTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1547630471725] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'DustLog(USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Dust log records',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Total counts of exchange', examples: [8] }),
                  userAssetDribblets: z.array(
                    z.object({
                      operateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1615985535000] }),
                      totalTransferedAmount: z
                        .string()
                        .meta({
                          description: 'Total transfered BNB amount for this exchange.',
                          examples: ['0.00132256'],
                        }),
                      totalServiceChargeAmount: z
                        .string()
                        .meta({
                          description: 'Total service charge amount for this exchange.',
                          examples: ['0.00002699'],
                        }),
                      transId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [45178372831] }),
                      userAssetDribbletDetails: z.array(
                        z.object({
                          transId: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ examples: [4359321] }),
                          serviceChargeAmount: z.string().meta({ examples: ['0.000009'] }),
                          amount: z.string().meta({ examples: ['0.0009'] }),
                          operateTime: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ examples: [1615985535000] }),
                          transferedAmount: z.string().meta({ examples: ['0.000441'] }),
                          fromAsset: z.string().meta({ examples: ['USDT'] }),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Assets That Can Be Converted Into BNB (USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Account assets available to be converted to BNB',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  details: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['ADA'] }),
                      assetFullName: z.string().meta({ examples: ['ADA'] }),
                      amountFree: z
                        .string()
                        .meta({ description: 'Convertible amount', examples: ['6.21'] }),
                      toBTC: z
                        .string()
                        .meta({ description: 'BTC amount', examples: ['0.00016848'] }),
                      toBNB: z
                        .string()
                        .meta({
                          description: 'BNB amount(Not deducted commission fee',
                          examples: ['0.01777302'],
                        }),
                      toBNBOffExchange: z
                        .string()
                        .meta({
                          description: 'BNB amount(Deducted commission fee',
                          examples: ['0.01741756'],
                        }),
                      exchange: z
                        .string()
                        .meta({ description: 'Commission fee', examples: ['0.00035546'] }),
                    }),
                  ),
                  totalTransferBtc: z.string().meta({ examples: ['0.00016848'] }),
                  totalTransferBNB: z.string().meta({ examples: ['0.01777302'] }),
                  dribbletPercentage: z
                    .string()
                    .meta({ description: 'Commission fee', examples: ['0.02'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Dust Transfer (USER_DATA)',
      description: 'Convert dust assets to BNB.\n\nWeight(UID): 10',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Dust log records',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  totalServiceCharge: z.string().meta({ examples: ['0.02102542'] }),
                  totalTransfered: z.string().meta({ examples: ['1.05127099'] }),
                  transferResult: z.array(
                    z.object({
                      amount: z.string().meta({ examples: ['0.03000000'] }),
                      fromAsset: z.string().meta({ examples: ['ETH'] }),
                      operateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1563368549307] }),
                      serviceChargeAmount: z.string().meta({ examples: ['0.00500000'] }),
                      tranId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [2970932918] }),
                      transferedAmount: z.string().meta({ examples: ['0.25000000'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Asset Dividend Record (USER_DATA)',
      description: 'Query asset Dividend Record\n\nWeight(IP): 10',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Records of asset devidend',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      id: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [242006910] }),
                      amount: z.string().meta({ examples: ['10.00000000'] }),
                      asset: z.string().meta({ examples: ['BHFT'] }),
                      divTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1563189166000] }),
                      enInfo: z.string().meta({ examples: ['BHFT distribution'] }),
                      tranId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [2968885920] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Asset Detail (USER_DATA)',
      description:
        'Fetch details of assets supported on Binance.\n\n- Please get network and other deposit or withdraw details from `GET /sapi/v1/capital/config/getall`.\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Asset detail',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  CTR: z.object({
                    minWithdrawAmount: z.string().meta({ examples: ['70.00000000'] }),
                    depositStatus: z
                      .boolean()
                      .meta({
                        description: "deposit status (false if ALL of networks' are false)",
                        examples: [false],
                      }),
                    withdrawFee: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [35] }),
                    withdrawStatus: z
                      .boolean()
                      .meta({
                        description: "withdrawStatus status (false if ALL of networks' are false)",
                      }),
                    depositTip: z.string().meta({ examples: ['Delisted, Deposit Suspended'] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Trade Fee (USER_DATA)',
      description: 'Fetch trade fee\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Trade fee info per symbol',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    symbol: z.string().meta({ examples: ['ADABNB'] }),
                    makerCommission: z.string().meta({ examples: ['0.001'] }),
                    takerCommission: z.string().meta({ examples: ['0.001'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query User Universal Transfer History (USER_DATA)',
      description:
        '- `fromSymbol` must be sent when type are ISOLATEDMARGIN_MARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n- `toSymbol` must be sent when type are MARGIN_ISOLATEDMARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n- Support query within the last 6 months only\n- If `startTime` and `endTime` not sent, return records of the last 7 days by default\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Universal transfer history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [1] }),
                  rows: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['USDT'] }),
                      amount: z.string().meta({ examples: ['1'] }),
                      type: z.string().meta({ examples: ['MAIN_UMFUTUR'] }),
                      status: z.string().meta({ examples: ['CONFIRMED'] }),
                      tranId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [11415955596] }),
                      timestamp: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1544433328000] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'User Universal Transfer (USER_DATA)',
      description:
        'You need to enable `Permits Universal Transfer` option for the api key which requests this endpoint.\n\n- `fromSymbol` must be sent when type are ISOLATEDMARGIN_MARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n- `toSymbol` must be sent when type are MARGIN_ISOLATEDMARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n\nENUM of transfer types:\n  - MAIN_UMFUTURE Spot account transfer to USDⓈ-M Futures account\n  - MAIN_CMFUTURE Spot account transfer to COIN-M Futures account\n  - MAIN_MARGIN Spot account transfer to Margin(cross)account\n  - UMFUTURE_MAIN USDⓈ-M Futures account transfer to Spot account\n  - UMFUTURE_MARGIN USDⓈ-M Futures account transfer to Margin(cross)account\n  - CMFUTURE_MAIN COIN-M Futures account transfer to Spot account\n  - CMFUTURE_MARGIN COIN-M Futures account transfer to Margin(cross) account\n  - MARGIN_MAIN Margin(cross)account transfer to Spot account\n  - MARGIN_UMFUTURE Margin(cross)account transfer to USDⓈ-M Futures\n  - MARGIN_CMFUTURE Margin(cross)account transfer to COIN-M Futures\n  - ISOLATEDMARGIN_MARGIN Isolated margin account transfer to Margin(cross) account\n  - MARGIN_ISOLATEDMARGIN Margin(cross) account transfer to Isolated margin account\n  - ISOLATEDMARGIN_ISOLATEDMARGIN Isolated margin account transfer to Isolated margin account\n  - MAIN_FUNDING Spot account transfer to Funding account\n  - FUNDING_MAIN Funding account transfer to Spot account\n  - FUNDING_UMFUTURE Funding account transfer to UMFUTURE account\n  - UMFUTURE_FUNDING UMFUTURE account transfer to Funding account\n  - MARGIN_FUNDING MARGIN account transfer to Funding account\n  - FUNDING_MARGIN Funding account transfer to Margin account\n  - FUNDING_CMFUTURE Funding account transfer to CMFUTURE account\n  - CMFUTURE_FUNDING CMFUTURE account transfer to Funding account\n  - MAIN_OPTION Spot account transfer to Options account\n  - OPTION_MAIN Options account transfer to Spot account\n  - UMFUTURE_OPTION USDⓈ-M Futures account transfer to Options account\n  - OPTION_UMFUTURE Options account transfer to USDⓈ-M Futures account\n  - MARGIN_OPTION Margin(cross)account transfer to Options account\n  - OPTION_MARGIN Options account transfer to Margin(cross)account\n  - FUNDING_OPTION Funding account transfer to Options account\n  - OPTION_FUNDING Options account transfer to Funding account\n  - MAIN_PORTFOLIO_MARGIN Spot account transfer to Portfolio Margin account\n  - PORTFOLIO_MARGIN_MAIN Portfolio Margin account transfer to Spot account\n  - MAIN_ISOLATED_MARGIN Spot account transfer to Isolated margin account\n  - ISOLATED_MARGIN_MAIN Isolated margin account transfer to Spot account\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer id',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tranId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [13526853623] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Funding Wallet (USER_DATA)',
      description:
        '- Currently supports querying the following business assets：Binance Pay, Binance Card, Binance Gift Card, Stock Token\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Funding asset detail',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['USDT'] }),
                    free: z.string().meta({ examples: ['1'] }),
                    locked: z.string().meta({ examples: ['0'] }),
                    freeze: z.string().meta({ examples: ['0'] }),
                    withdrawing: z.string().meta({ examples: ['0'] }),
                    btcValuation: z.string().meta({ examples: ['0.00000091'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'User Asset (USER_DATA)',
      description: 'Get user assets, just for positive data.\n\nWeight(IP): 5',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'User assets',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['AVAX'] }),
                    free: z.string().meta({ examples: ['1'] }),
                    locked: z.string().meta({ examples: ['0'] }),
                    freeze: z.string().meta({ examples: ['0'] }),
                    withdrawing: z.string().meta({ examples: ['0'] }),
                    ipoable: z.string().meta({ examples: ['0'] }),
                    btcValuation: z.string().meta({ examples: ['0'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Convert Transfer (USER_DATA)',
      description:
        'Convert transfer, convert between BUSD and stablecoins.\nIf the clientId has been used before, will not do the convert transfer, the original transfer will be returned.\n\nWeight(UID): 5',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Conversion Information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tranId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [118263407119] }),
                  status: z.string().meta({ examples: ['S'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Convert Transfer (USER_DATA)',
      description: 'Weight(UID): 5',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Query Convert Transfer',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [1] }),
                  rows: z.array(
                    z.object({
                      tranId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [118263407119] }),
                      type: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [244] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1664442078000] }),
                      deductedAsset: z.string().meta({ examples: ['BUSD'] }),
                      deductedAmount: z.string().meta({ examples: ['1'] }),
                      targetAsset: z.string().meta({ examples: ['USDC'] }),
                      targetAmount: z.string().meta({ examples: ['1'] }),
                      status: z.string().meta({ examples: ['S'] }),
                      accountType: z.string().meta({ examples: ['MAIN'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Cloud-Mining payment and refund history (USER_DATA)',
      description: 'The query of Cloud-Mining payment and refund history\n\nWeight(UID): 600',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Cloud Mining Payment and Refund History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [1] }),
                  rows: z.array(
                    z.object({
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1667880112000] }),
                      tranId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [121230610120] }),
                      type: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [248] }),
                      asset: z.string().meta({ examples: ['USDT'] }),
                      amount: z.string().meta({ examples: ['1'] }),
                      status: z.string().meta({ examples: ['S'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get API Key Permission (USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'API Key permissions',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ipRestrict: z.boolean().meta({ examples: [false] }),
                  createTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1623840271000] }),
                  enableInternalTransfer: z
                    .boolean()
                    .meta({
                      description:
                        'This option authorizes this key to transfer funds between your master account and your sub account instantly',
                    }),
                  enableFutures: z
                    .boolean()
                    .meta({
                      description:
                        'API Key created before your futures account opened does not support futures API service',
                      examples: [false],
                    }),
                  enablePortfolioMarginTrading: z
                    .boolean()
                    .meta({
                      description:
                        'API Key created before your activate portfolio margin does not support portfolio margin API service',
                      examples: [false],
                    })
                    .exactOptional(),
                  enableVanillaOptions: z
                    .boolean()
                    .meta({
                      description: 'Authorizes this key to Vanilla options trading',
                      examples: [false],
                    }),
                  permitsUniversalTransfer: z
                    .boolean()
                    .meta({
                      description:
                        "Authorizes this key to be used for a dedicated universal transfer API to transfer multiple supported currencies. Each business's own transfer API rights are not affected by this authorization",
                    }),
                  enableReading: z.boolean().meta({ examples: [true] }),
                  enableSpotAndMarginTrading: z.boolean().meta({ examples: [false] }),
                  enableWithdrawals: z
                    .boolean()
                    .meta({
                      description:
                        'This option allows you to withdraw via API. You must apply the IP Access Restriction filter in order to enable withdrawals',
                      examples: [false],
                    }),
                  enableMargin: z
                    .boolean()
                    .meta({
                      description:
                        'This option can be adjusted after the Cross Margin account transfer is completed',
                      examples: [false],
                    }),
                  tradingAuthorityExpirationTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Expiration time for spot and margin trading permission',
                      examples: [1628985600000],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    '/sapi/v1/capital/contract/convertible-coins',
    describeRoute({
      summary: 'Query auto-converting stable coins (USER_DATA)',
      description:
        "Get a user's auto-conversion settings in deposit/withdrawal\n\nWeight(UID): 600'",
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: "User's auto-conversion settings i",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  convertEnabled: z.boolean(),
                  coins: z.array(z.string().meta({ examples: ['USDC'] })),
                  exchangeRates: z.object({
                    USDC: z.string().meta({ examples: ['1'] }),
                    TUSD: z.string().meta({ examples: ['1'] }),
                    USDP: z.string().meta({ examples: ['1'] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/capital/contract/convertible-coins',
    describeRoute({
      summary: 'Switch on/off BUSD and stable coins conversion (USER_DATA) (USER_DATA)',
      description:
        "User can use it to turn on or turn off the BUSD auto-conversion from/to a specific stable coin.\n\nWeight(UID): 600'",
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ coin: z.string(), enable: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/sub-account/virtualSubAccount',
    describeRoute({
      summary: 'Create a Virtual Sub-account(For Master Account)',
      description:
        '- This request will generate a virtual sub account under your master account.\n- You need to enable "trade" option for the api key which requests this endpoint.\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Return the created virtual email',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.string().meta({ examples: ['addsdd_virtual@aasaixwqnoemail.com'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Sub-account List (For Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of sub-accounts',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  subAccounts: z.array(
                    z.object({
                      email: z.string().meta({ examples: ['testsub@gmail.com'] }),
                      isFreeze: z.boolean().meta({ examples: [false] }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1544433328000] }),
                      isManagedSubAccount: z.boolean().meta({ examples: [false] }),
                      isAssetManagementSubAccount: z.boolean().meta({ examples: [false] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Sub-account Spot Asset Transfer History (For Master Account)',
      description:
        '- fromEmail and toEmail cannot be sent at the same time.\n- Return fromEmail equal master account email by default.\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Sub-account Spot Asset Transfer History',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    from: z.string().meta({ examples: ['aaa@test.com'] }),
                    to: z.string().meta({ examples: ['bbb@test.com'] }),
                    asset: z.string().meta({ examples: ['BTC'] }),
                    qty: z.string().meta({ examples: [10] }),
                    status: z.string().meta({ examples: ['SUCCESS'] }),
                    tranId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [6489943656] }),
                    time: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1544433328000] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Sub-account Futures Asset Transfer History (For Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Sub-account Futures Asset Transfer History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean(),
                  futuresType: z.int32().meta({ examples: [2] }),
                  transfers: z.array(
                    z.object({
                      from: z.string().meta({ examples: ['aaa@test.com'] }),
                      to: z.string().meta({ examples: ['bbb@test.com'] }),
                      asset: z.string().meta({ examples: ['BTC'] }),
                      qty: z.string().meta({ examples: ['1'] }),
                      tranId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [11897001102] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1544433328000] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Sub-account Futures Asset Transfer (For Master Account)',
      description: '- Master account can transfer max 2000 times a minute\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Futures Asset Transfer Info',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean(),
                  txnId: z.string().meta({ examples: ['2934662589'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Sub-account Assets (For Master Account)',
      description: 'Fetch sub-account assets\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of assets balances',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  balances: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['ADA'] }),
                      free: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [10000] }),
                      locked: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [0] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Sub-account Spot Assets Summary (For Master Account)',
      description: 'Get BTC valued asset summary of subaccounts.\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Summary of Sub-account Spot Assets',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  totalCount: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  masterAccountTotalAsset: z.string().meta({ examples: ['0.23231201'] }),
                  spotSubUserAssetBtcVoList: z.array(
                    z.object({
                      email: z.string().meta({ examples: ['sub123@test.com'] }),
                      totalAsset: z.string().meta({ examples: ['9999.00000000'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Sub-account Spot Assets Summary (For Master Account)',
      description: 'Fetch sub-account deposit address\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Deposit address info',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  address: z.string().meta({ examples: ['TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'] }),
                  coin: z.string().meta({ examples: ['USDT'] }),
                  tag: z.string().meta({ examples: [''] }),
                  url: z
                    .string()
                    .meta({
                      examples: [
                        'https://tronscan.org/#/address/TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV',
                      ],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Sub-account Deposit History (For Master Account)',
      description: 'Fetch sub-account deposit history\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Sub-account deposit history',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    amount: z.string().meta({ examples: ['0.00999800'] }),
                    coin: z.string().meta({ examples: ['PAXG'] }),
                    network: z.string().meta({ examples: ['ETH'] }),
                    status: z.int32().meta({ examples: [1] }),
                    address: z
                      .string()
                      .meta({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
                    addressTag: z.string().meta({ examples: [''] }),
                    txId: z
                      .string()
                      .meta({
                        examples: [
                          '0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3',
                        ],
                      }),
                    insertTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1599621997000] }),
                    transferType: z.int32().meta({ examples: [0] }),
                    confirmTimes: z.string().meta({ examples: ['12/12'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'One click arrival deposit apply (USER_DATA)',
      description: 'Apply deposit credit for expired address (One click arrival)\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'deposit result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.boolean().meta({ examples: [true] }),
                  success: z.boolean().meta({ examples: [true] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query User Wallet Balance (USER_DATA)',
      description: 'Query User Wallet Balance\n\nWeight(IP): 60',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'wallet balance',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    activate: z.boolean().meta({ examples: [true] }),
                    balance: z.string().meta({ examples: ['0'] }),
                    walletName: z.string().meta({ examples: ['Spot'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query User Delegation History(For Master Account) (USER_DATA)',
      description: 'Query User Delegation History\n\nWeight(IP): 60',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Delegation History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int().meta({ examples: [3316] }),
                  rows: z.array(
                    z.object({
                      clientTranId: z.string().meta({ examples: ['293915932290879488'] }),
                      transferType: z.string().meta({ examples: ['Undelegate'] }),
                      asset: z.string().meta({ examples: ['ETH'] }),
                      amount: z.string().meta({ examples: ['1'] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1695205406000] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Fetch deposit address list with network (USER_DATA)',
      description: 'Fetch deposit address list with network.\n\nWeight(IP): 10',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Coin address',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    coin: z.string().meta({ examples: ['ETH'] }),
                    address: z
                      .string()
                      .meta({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
                    isDefault: z.int32().meta({ examples: [1] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get symbols delist schedule for spot (MARKET_DATA)',
      description: 'Get symbols delist schedule for spot\n\nWeight(IP): 100',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Symbols delist schedule',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    delistTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1686161202000] }),
                    symbol: z.array(z.string()).meta({ examples: [['ADAUSDT', 'BNBUSDT']] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    '/sapi/v1/capital/withdraw/address/list',
    describeRoute({
      summary: 'Fetch withdraw address list (USER_DATA)',
      description: 'Fetch withdraw address list\n\nWeight(IP): 10',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Withdraw address list',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    address: z
                      .string()
                      .meta({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
                    addressTag: z.string().meta({ examples: ['101764890'] }),
                    coin: z.string().meta({ examples: ['BNB'] }),
                    name: z.string().meta({ examples: [''] }),
                    network: z.string().meta({ examples: ['BNB'] }),
                    origin: z.string().meta({ examples: [''] }),
                    originType: z.string().meta({ examples: [''] }),
                    whiteStatus: z.boolean().meta({ examples: [true] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/account/info',
    describeRoute({
      summary: 'Account info (USER_DATA)',
      description: 'Fetch account info detail.\n\nWeight(IP): 1',
      tags: ['Wallet'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Account info detail',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  vipLevel: z.int32().meta({ examples: [0] }),
                  isMarginEnabled: z
                    .boolean()
                    .meta({ description: 'true or false for margin.', examples: [true] }),
                  isFutureEnabled: z
                    .boolean()
                    .meta({ description: 'true or false for futures.', examples: [true] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Sub-account's Status on Margin/Futures (For Master Account)",
      description:
        "- If no `email` sent, all sub-accounts' information will be returned.\n\nWeight(IP): 10",
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Status on Margin/Futures',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    email: z.string().meta({ examples: ['123@test.com'] }),
                    isSubUserEnabled: z.boolean(),
                    isUserActive: z.boolean(),
                    insertTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'sub account create time', examples: [1570791523523] }),
                    isMarginEnabled: z.boolean(),
                    isFutureEnabled: z.boolean(),
                    mobile: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'user mobile number', examples: [1570791523523] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Enable Margin for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.string().meta({ examples: ['123@test.com'] }),
                  isMarginEnabled: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Detail on Sub-account's Margin Account (For Master Account)",
      description: 'Weight(IP): 10',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin sub-account details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.string().meta({ examples: ['123@test.com'] }),
                  marginLevel: z.string().meta({ examples: ['11.64405625'] }),
                  totalAssetOfBtc: z.string().meta({ examples: ['6.82728457'] }),
                  totalLiabilityOfBtc: z.string().meta({ examples: ['0.58633215'] }),
                  totalNetAssetOfBtc: z.string().meta({ examples: ['6.24095242'] }),
                  marginTradeCoeffVo: z.object({
                    forceLiquidationBar: z
                      .string()
                      .meta({ description: 'Liquidation margin ratio', examples: ['1.10000000'] }),
                    marginCallBar: z
                      .string()
                      .meta({ description: 'Margin call margin ratio', examples: ['1.50000000'] }),
                    normalBar: z
                      .string()
                      .meta({ description: 'Initial margin ratio', examples: ['2.00000000'] }),
                  }),
                  marginUserAssetVoList: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['BTC'] }),
                      borrowed: z.string().meta({ examples: ['0.00000000'] }),
                      free: z.string().meta({ examples: ['0.00499500'] }),
                      interest: z.string().meta({ examples: ['0.00000000'] }),
                      locked: z.string().meta({ examples: ['0.00000000'] }),
                      netAsset: z.string().meta({ examples: ['0.00499500'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Summary of Sub-account's Margin Account (For Master Account)",
      description: 'Weight(IP): 10',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin sub-account details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  totalAssetOfBtc: z.string().meta({ examples: ['4.33333333'] }),
                  totalLiabilityOfBtc: z.string().meta({ examples: ['2.11111112'] }),
                  totalNetAssetOfBtc: z.string().meta({ examples: ['2.22222221'] }),
                  subAccountList: z.array(
                    z.object({
                      email: z.string().meta({ examples: ['123@test.com'] }),
                      totalAssetOfBtc: z.string().meta({ examples: ['2.11111111'] }),
                      totalLiabilityOfBtc: z.string().meta({ examples: ['1.11111111'] }),
                      totalNetAssetOfBtc: z.string().meta({ examples: ['1.00000000'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Enable Futures for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Futures status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.string().meta({ examples: ['123@test.com'] }),
                  isFuturesEnabled: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Detail on Sub-account's Futures Account (For Master Account)",
      description: 'Weight(IP): 10',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Futures account details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.string().meta({ examples: ['abc@test.com'] }),
                  asset: z.string().meta({ examples: ['USDT'] }),
                  assets: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['USDT'] }),
                      initialMargin: z.string().meta({ examples: ['0.00000000'] }),
                      maintenanceMargin: z.string().meta({ examples: ['0.00000000'] }),
                      marginBalance: z.string().meta({ examples: ['0.88308000'] }),
                      maxWithdrawAmount: z.string().meta({ examples: ['0.88308000'] }),
                      openOrderInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
                      positionInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
                      unrealizedProfit: z.string().meta({ examples: ['0.00000000'] }),
                      walletBalance: z.string().meta({ examples: ['0.88308000'] }),
                    }),
                  ),
                  canDeposit: z.boolean(),
                  canTrade: z.boolean(),
                  canWithdraw: z.boolean(),
                  feeTier: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [2] }),
                  maxWithdrawAmount: z.string().meta({ examples: ['0.88308000'] }),
                  totalInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
                  totalMaintenanceMargin: z.string().meta({ examples: ['0.00000000'] }),
                  totalMarginBalance: z.string().meta({ examples: ['0.88308000'] }),
                  totalOpenOrderInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
                  totalPositionInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
                  totalUnrealizedProfit: z.string().meta({ examples: ['0.00000000'] }),
                  totalWalletBalance: z.string().meta({ examples: ['0.88308000'] }),
                  updateTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1576756674610] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Summary of Sub-account's Futures Account (For Master Account)",
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Futures account summary',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  totalInitialMargin: z.string().meta({ examples: ['9.83137400'] }),
                  totalMaintenanceMargin: z.string().meta({ examples: ['0.41568700'] }),
                  totalMarginBalance: z.string().meta({ examples: ['23.03235621'] }),
                  totalOpenOrderInitialMargin: z.string().meta({ examples: ['9.00000000'] }),
                  totalPositionInitialMargin: z.string().meta({ examples: ['0.83137400'] }),
                  totalUnrealizedProfit: z.string().meta({ examples: ['0.03219710'] }),
                  totalWalletBalance: z.string().meta({ examples: ['22.15879444'] }),
                  asset: z.string().meta({ examples: ['USD'] }),
                  subAccountList: z.array(
                    z.object({
                      email: z.string().meta({ examples: ['123@test.com'] }),
                      totalInitialMargin: z.string().meta({ examples: ['9.00000000'] }),
                      totalMaintenanceMargin: z.string().meta({ examples: ['0.00000000'] }),
                      totalMarginBalance: z.string().meta({ examples: ['22.12659734'] }),
                      totalOpenOrderInitialMargin: z.string().meta({ examples: ['9.00000000'] }),
                      totalPositionInitialMargin: z.string().meta({ examples: ['0.00000000'] }),
                      totalUnrealizedProfit: z.string().meta({ examples: ['0.00000000'] }),
                      totalWalletBalance: z.string().meta({ examples: ['22.12659734'] }),
                      asset: z.string().meta({ examples: ['USD'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Futures Position-Risk of Sub-account (For Master Account)',
      description: 'Weight(IP): 10',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Futures account summary',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    entryPrice: z.string().meta({ examples: ['9975.12000'] }),
                    leverage: z
                      .string()
                      .meta({ description: 'current initial leverage', examples: ['50'] }),
                    maxNotional: z
                      .string()
                      .meta({
                        description: 'notional value limit of current initial leverage',
                        examples: ['1000000'],
                      }),
                    liquidationPrice: z.string().meta({ examples: ['7963.54'] }),
                    markPrice: z.string().meta({ examples: ['9973.50770517'] }),
                    positionAmount: z.string().meta({ examples: ['0.010'] }),
                    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                    unrealizedProfit: z.string().meta({ examples: ['-0.01612295'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Transfer for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer id',
          content: {
            'application/json': {
              schema: resolver(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Margin Transfer for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer id',
          content: {
            'application/json': {
              schema: resolver(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Transfer to Sub-account of Same Master (For Sub-account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer id',
          content: {
            'application/json': {
              schema: resolver(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Transfer to Master (For Sub-account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer id',
          content: {
            'application/json': {
              schema: resolver(z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Sub-account Transfer History (For Sub-account)',
      description:
        '- If `type` is not sent, the records of type 2: transfer out will be returned by default.\n- If `startTime` and `endTime` are not sent, the recent 30-day data will be returned.\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer id',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    counterParty: z.string().meta({ examples: ['master'] }),
                    email: z.string().meta({ examples: ['master@test.com'] }),
                    type: z
                      .int32()
                      .meta({
                        description: '1 for transfer in, 2 for transfer out',
                        examples: [1],
                      }),
                    asset: z.string().meta({ examples: ['BTC'] }),
                    qty: z.string().meta({ examples: ['1'] }),
                    fromAccountType: z.string().meta({ examples: ['SPOT'] }),
                    toAccountType: z.string().meta({ examples: ['SPOT'] }),
                    status: z.string().meta({ examples: ['SUCCESS'] }),
                    tranId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [11798835829] }),
                    time: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1544433325000] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Universal Transfer History (For Master Account)',
      description:
        '- `fromEmail` and `toEmail` cannot be sent at the same time.\n- Return `fromEmail` equal master account email by default.\n- The query time period must be less then 30 days.\n- If startTime and endTime not sent, return records of the last 30 days by default.\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer History',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    tranId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [11945860693] }),
                    fromEmail: z.string().meta({ examples: ['master@test.com'] }),
                    toEmail: z.string().meta({ examples: ['subaccount1@test.com'] }),
                    asset: z.string().meta({ examples: ['BTC'] }),
                    amount: z.string().meta({ examples: ['0.1'] }),
                    fromAccountType: z.string().meta({ examples: ['SPOT'] }),
                    toAccountType: z.string().meta({ examples: ['COIN_FUTURE'] }),
                    status: z.string().meta({ examples: ['SUCCESS'] }),
                    createTimeStamp: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1544433325000] }),
                    clientTranId: z.string().meta({ examples: ['11945860694'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Universal Transfer (For Master Account)',
      description:
        '- You need to enable "internal transfer" option for the api key which requests this endpoint.\n- Transfer from master account by default if fromEmail is not sent.\n- Transfer to master account by default if toEmail is not sent.\n- Supported transfer scenarios:\n  - Master account SPOT transfer to sub-account SPOT,USDT_FUTURE,COIN_FUTURE,MARGIN(Cross),ISOLATED_MARGIN\n  - Sub-account SPOT,USDT_FUTURE,COIN_FUTURE,MARGIN(Cross),ISOLATED_MARGIN transfer to master account SPOT\n  - Transfer between two sub-account SPOT accounts\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer id',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tranId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [11945860693] }),
                  clientTranId: z.string().meta({ examples: ['11945860694'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Detail on Sub-account's Futures Account V2 (For Master Account)",
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'USDT or COIN Margined Futures Details',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([SubAccountUSDTFuturesDetailsSchema, SubAccountCOINFuturesDetailsSchema]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: "Summary of Sub-account's Futures Account V2 (For Master Account)",
      description: 'Weight(IP): 10',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'USDT or COIN Margined Futures Summary',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([SubAccountUSDTFuturesSummarySchema, SubAccountCOINFuturesSummarySchema]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Futures Position-Risk of Sub-account V2 (For Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'USDT or COIN Margined Futures Position Risk',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  SubAccountUSDTFuturesPositionRiskSchema,
                  SubAccountCOINFuturesPositionRiskSchema,
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Enable Leverage Token for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'BLVT status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.string().meta({ examples: ['123@test.com'] }),
                  enableBlvt: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Deposit assets into the managed sub-account(For Investor Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer id',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tranId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [66157362489] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Managed sub-account asset details(For Investor Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of asset details',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    coin: z.string().meta({ examples: ['INJ'] }),
                    name: z.string().meta({ examples: ['Injective Protocol'] }),
                    totalBalance: z.string().meta({ examples: ['0'] }),
                    availableBalance: z.string().meta({ examples: ['0'] }),
                    inOrder: z.string().meta({ examples: ['0'] }),
                    btcValue: z.string().meta({ examples: ['0'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Withdrawl assets from the managed sub-account(For Investor Master Account)',
      description: 'Weight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transfer id',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tranId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [66157362489] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Managed sub-account snapshot (For Investor Master Account)',
      description:
        '- The query time period must be less then 30 days\n- Support query within the last one month only\n- If `startTime` and `endTime` not sent, return records of the last 7 days by default\n\nWeight(IP): 2400',
      tags: ['Sub-Account'],
      responses: {
        '200': {
          description: 'Sub-account spot snapshot',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.int32().meta({ examples: [200] }),
                  msg: z.string().meta({ examples: [''] }),
                  snapshotVos: z.array(
                    z.object({
                      data: z.object({
                        balances: z.array(
                          z.object({
                            asset: z.string().meta({ examples: ['BTC'] }),
                            free: z.string().meta({ examples: ['0.09905021'] }),
                            locked: z.string().meta({ examples: ['0.00000000'] }),
                          }),
                        ),
                        totalAssetOfBtc: z.string().meta({ examples: ['0.09942700'] }),
                      }),
                      type: z.string().meta({ examples: ['spot'] }),
                      updateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1576281599000] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Managed Sub Account Transfer Log (For Investor Master Account)',
      description:
        'Investor can use this api to query managed sub account transfer log. This endpoint is available for investor of Managed Sub-Account. A Managed Sub-Account is an account type for investors who value flexibility in asset allocation and account application, while delegating trades to a professional trading team.\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Managed sub account transfer logs (for invest account)',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int32().meta({ examples: [2] }),
                  managerSubTransferHistoryVos: z.array(
                    z.object({
                      fromEmail: z
                        .string()
                        .meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
                      fromAccountType: z.string().meta({ examples: ['SPOT'] }),
                      toEmail: z.string().meta({ examples: ['wdywl0lddakh@test.com'] }),
                      toAccountType: z.string().meta({ examples: ['SPOT'] }),
                      asset: z.string().meta({ examples: ['BNB'] }),
                      amount: z.string().meta({ examples: ['0.01'] }),
                      scheduledData: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1626144956000] }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1626144956000] }),
                      status: z.string().meta({ examples: ['SUCCESS'] }),
                      tranId: z.int().meta({ examples: [91077779] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Managed Sub Account Transfer Log (For Trading Team Master Account)',
      description:
        'Trading team can use this api to query managed sub account transfer log. This endpoint is available for trading team of Managed Sub-Account. A Managed Sub-Account is an account type for investors who value flexibility in asset allocation and account application, while delegating trades to a professional trading team\n\nWeight(IP): 60',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Managed sub account transfer logs (for trading team)',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int32().meta({ examples: [2] }),
                  managerSubTransferHistoryVos: z.array(
                    z.object({
                      fromEmail: z
                        .string()
                        .meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
                      fromAccountType: z.string().meta({ examples: ['SPOT'] }),
                      toEmail: z.string().meta({ examples: ['wdywl0lddakh@test.com'] }),
                      toAccountType: z.string().meta({ examples: ['SPOT'] }),
                      asset: z.string().meta({ examples: ['BNB'] }),
                      amount: z.string().meta({ examples: ['0.01'] }),
                      scheduledData: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1626144956000] }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1626144956000] }),
                      status: z.string().meta({ examples: ['SUCCESS'] }),
                      tranId: z.int().meta({ examples: [91077779] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Managed Sub-account Futures Asset Details (For Investor Master Account)',
      description: 'Investor can use this api to query managed sub account futures asset details',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Sub account futures assset details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.int32().meta({ examples: [200] }),
                  message: z.string().meta({ examples: ['OK'] }),
                  snapshotVos: z.array(
                    z.object({
                      type: z.string().meta({ examples: ['FUTURES'] }),
                      updateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1626400907000] }),
                      data: z.object({
                        assets: z.array(
                          z.object({
                            asset: z.string().meta({ examples: ['USDT'] }),
                            marginBalance: z.float32().meta({ examples: [100] }),
                            walletBalance: z.float32().meta({ examples: [100] }),
                          }),
                        ),
                        position: z.array(
                          z.object({
                            symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                            entryPrice: z.float32().meta({ examples: [17000] }),
                            markPrice: z.float32().meta({ examples: [17000] }),
                            positionAmt: z.float32().meta({ examples: [0.1] }),
                          }),
                        ),
                      }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Managed Sub-account Margin Asset Details (For Investor Master Account)',
      description: 'Investor can use this api to query managed sub account margin asset details',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Sub account margin assset details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  marginLevel: z.string().meta({ examples: ['999'] }),
                  totalAssetOfBtc: z.string().meta({ examples: ['0'] }),
                  totalLiabilityOfBtc: z.string().meta({ examples: ['0'] }),
                  totalNetAssetOfBtc: z.string().meta({ examples: ['0'] }),
                  userAssets: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['BTC'] }),
                      borrowed: z.string().meta({ examples: ['0'] }),
                      free: z.string().meta({ examples: ['0'] }),
                      interest: z.string().meta({ examples: ['0'] }),
                      locked: z.string().meta({ examples: ['0'] }),
                      netAsset: z.string().meta({ examples: ['0'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Managed Sub-account List (For Investor)',
      description: "Get investor's managed sub-account list.\n\nWeight(UID): 60",
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Managed sub account list',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int().meta({ examples: [3] }),
                  managerSubUserInfoVoList: z.array(
                    z.object({
                      rootUserId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1000138475670] }),
                      managersubUserId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1000137842513] }),
                      bindParentUserId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1000138475669] }),
                      email: z
                        .string()
                        .meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] })
                        .exactOptional(),
                      insertTimeStamp: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1678435149000] }),
                      bindParentEmail: z.string().meta({ examples: ['wdyw8xsh8pey@test.com'] }),
                      isSubUserEnabled: z.boolean().meta({ examples: [true] }),
                      isUserActive: z.boolean().meta({ examples: [true] }),
                      isMarginEnabled: z.boolean().meta({ examples: [true] }),
                      isFutureEnabled: z.boolean().meta({ examples: [true] }),
                      isSignedLVTRiskAgreement: z.boolean().meta({ examples: [true] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Managed Sub-account Deposit Address (For Investor Master Account)',
      description: "Get investor's managed sub-account deposit address\n\nWeight(UID): 1",
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Managed sub deposit address',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  coin: z.string().meta({ examples: ['USDT'] }),
                  address: z
                    .string()
                    .meta({ examples: ['0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'] }),
                  tag: z.string(),
                  url: z
                    .string()
                    .meta({
                      examples: [
                        'https://etherscan.io/address/0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d',
                      ],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Managed Sub Account Transfer Log (For Trading Team Sub Account)(USER_DATA)',
      description:
        'Query Managed Sub Account Transfer Log (For Trading Team Sub Account)\n\nWeight(UID): 60',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Managed sub deposit address',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int().meta({ examples: [2] }),
                  managerSubTransferHistoryVos: z.array(
                    z.object({
                      fromEmail: z
                        .string()
                        .meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
                      fromAccountType: z.string().meta({ examples: ['SPOT'] }),
                      toEmail: z.string().meta({ examples: ['wdywl0lddakh@test.com'] }),
                      toAccountType: z.string().meta({ examples: ['SPOT'] }),
                      asset: z.string().meta({ examples: ['BNB'] }),
                      amount: z.string().meta({ examples: ['0.01'] }),
                      scheduledData: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1679416673000] }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1679416673000] }),
                      status: z.string().meta({ examples: ['SUCCESS'] }),
                      tranId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [91077779] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get IP Restriction for a Sub-account API Key (For Master Account)',
      description: 'Weight(UID): 3000',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'IP Restriction information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ipRestrict: z.string().meta({ examples: ['true'] }),
                  ipList: z.array(z.string()).meta({ examples: [['69.210.67.14', '8.34.21.10']] }),
                  updateTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1636369557189] }),
                  apiKey: z
                    .string()
                    .meta({
                      examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Delete IP List for a Sub-account API Key (For Master Account)',
      description: 'Weight(UID): 3000',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Delete IP information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ipRestrict: z.string().meta({ examples: ['true'] }),
                  ipList: z
                    .array(z.string())
                    .meta({ examples: [['69.210.67.14', 'thirdPartyName']] }),
                  updateTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1636369557189] }),
                  apiKey: z
                    .string()
                    .meta({
                      examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Sub-account Transaction Statistics (For Master Account)',
      description:
        'Query Sub-account Transaction statistics (For Master Account).\n\nWeight(UID): 60',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Sub account transaction statistics',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  recent30BtcTotal: z.string().meta({ examples: ['0'] }),
                  recent30BtcFuturesTotal: z.string().meta({ examples: ['0'] }),
                  recent30BtcMarginTotal: z.string().meta({ examples: ['0'] }),
                  recent30BusdTotal: z.string().meta({ examples: ['0'] }),
                  recent30BusdFuturesTotal: z.string().meta({ examples: ['0'] }),
                  recent30BusdMarginTotal: z.string().meta({ examples: ['0'] }),
                  tradeInfoVos: z.array(
                    z.object({
                      userId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1000138138384] })
                        .exactOptional(),
                      btc: z
                        .float32()
                        .meta({ examples: [0] })
                        .exactOptional(),
                      btcFutures: z
                        .float32()
                        .meta({ examples: [0] })
                        .exactOptional(),
                      btcMargin: z
                        .float32()
                        .meta({ examples: [0] })
                        .exactOptional(),
                      busd: z
                        .float32()
                        .meta({ examples: [0] })
                        .exactOptional(),
                      busdFutures: z
                        .float32()
                        .meta({ examples: [0] })
                        .exactOptional(),
                      busdMargin: z
                        .float32()
                        .meta({ examples: [0] })
                        .exactOptional(),
                      date: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1676851200000] })
                        .exactOptional(),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Enable Options for Sub-account (For Master Account)(USER_DATA)',
      description: 'Enable Options for Sub-account (For Master Account).\n\nWeight(IP): 1',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Sub account EOptions status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  email: z.string().meta({ examples: ['alice@test.com'] }),
                  isEOptionsEnabled: z.boolean().meta({ examples: [true] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update IP Restriction for Sub-Account API key (For Master Account)',
      description: 'Update IP Restriction for Sub-Account API key\n\nWeight(UID): 3000',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Update IP Restriction',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  status: z.string().meta({ examples: ['2'] }),
                  ipList: z
                    .array(z.string())
                    .meta({ examples: [['69.210.67.14', '8.34.21.10', 'thirdPartyName']] }),
                  updateTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1636369557189] }),
                  apiKey: z
                    .string()
                    .meta({
                      examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Sub-account Assets (For Master Account)',
      description: 'Fetch sub-account assets\n\nWeight(UID): 60',
      tags: ['Sub-Account'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Sub account balances',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  balances: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['BNB'] }),
                      free: z.string().meta({ examples: ['10000'] }),
                      locked: z.string().meta({ examples: ['0'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Ping/Keep-alive a ListenKey (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
      tags: ['Margin Stream'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
  .post(
    '/sapi/v1/userDataStream',
    describeRoute({
      summary: 'Create a ListenKey (USER_STREAM)',
      description:
        'Start a new user data stream.\nThe stream will close after 60 minutes unless a keepalive is sent. If the account has an active `listenKey`, that `listenKey` will be returned and its validity will be extended for 60 minutes.\n\nWeight: 1',
      tags: ['Margin Stream'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Margin listen key',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  listenKey: z
                    .string()
                    .meta({
                      examples: [
                        'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
                      ],
                    }),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sapi/v1/userDataStream',
    describeRoute({
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 1',
      tags: ['Margin Stream'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Ping/Keep-alive a Listen Key (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
      tags: ['Isolated Margin Stream'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
  .post(
    '/sapi/v1/userDataStream/isolated',
    describeRoute({
      summary: 'Generate a Listen Key (USER_STREAM)',
      description:
        'Start a new user data stream.\nThe stream will close after 60 minutes unless a keepalive is sent. If the account has an active `listenKey`, that `listenKey` will be returned and its validity will be extended for 60 minutes.\n\nWeight: 1',
      tags: ['Isolated Margin Stream'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Isolated margin listen key',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  listenKey: z
                    .string()
                    .meta({
                      examples: ['T3ee22BIYuWqmvne0HNq2A2WsFlEtLhvWCtItw6ffhhdmjifQ2tRbuKkTHhr'],
                    }),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sapi/v1/userDataStream/isolated',
    describeRoute({
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 1',
      tags: ['Isolated Margin Stream'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Fiat Deposit/Withdraw History (USER_DATA)',
      description:
        '- If beginTime and endTime are not sent, the recent 30-day data will be returned.\n\nWeight(UID): 90000',
      tags: ['Fiat'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'History of deposit/withdraw orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.array(
                    z.object({
                      orderNo: z
                        .string()
                        .meta({ examples: ['7d76d611-0568-4f43-afb6-24cac7767365'] }),
                      fiatCurrency: z.string().meta({ examples: ['BRL'] }),
                      indicatedAmount: z.string().meta({ examples: ['10.00'] }),
                      amount: z.string().meta({ examples: ['10.00'] }),
                      totalFee: z.string().meta({ examples: ['0.00'] }),
                      method: z.string().meta({ examples: ['BankAccount'] }),
                      status: z
                        .string()
                        .meta({
                          description:
                            'Processing, Failed, Successful, Finished, Refunding, Refunded, Refund Failed, Order Partial credit Stopped',
                          examples: ['Expired'],
                        }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1626144956000] }),
                      updateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1626400907000] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                  success: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Fiat Payments History (USER_DATA)',
      description:
        '- If beginTime and endTime are not sent, the recent 30-day data will be returned.\n\nWeight(IP): 1',
      tags: ['Fiat'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'History of fiat payments',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.array(
                    z.object({
                      orderNo: z.string().meta({ examples: ['353fca443f06466db0c4dc89f94f027a'] }),
                      sourceAmount: z
                        .string()
                        .meta({ description: 'Fiat trade amount', examples: ['20.00'] }),
                      fiatCurrency: z
                        .string()
                        .meta({ description: 'Fiat token', examples: ['EUR'] }),
                      obtainAmount: z
                        .string()
                        .meta({ description: 'Crypto trade amount', examples: ['4.462'] }),
                      cryptoCurrency: z
                        .string()
                        .meta({ description: 'Crypto token', examples: ['LUNA'] }),
                      totalFee: z.string().meta({ description: 'Trade fee', examples: ['0.2'] }),
                      price: z.string().meta({ examples: ['4.437472'] }),
                      status: z
                        .string()
                        .meta({
                          description: 'Processing, Completed, Failed, Refunded',
                          examples: ['Failed'],
                        }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1624529919000] }),
                      updateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1624529919000] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                  success: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Fixed/Activity Project List(USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Savings'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of fixed projects',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['USDT'] }),
                    displayPriority: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1] }),
                    duration: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [90] }),
                    interestPerLot: z.string().meta({ examples: ['1.35810000'] }),
                    interestRate: z.string().meta({ examples: ['0.05510000'] }),
                    lotSize: z.string().meta({ examples: ['100.00000000'] }),
                    lotsLowLimit: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1] }),
                    lotsPurchased: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [74155] }),
                    lotsUpLimit: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [80000] }),
                    maxLotsPerUser: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [2000] }),
                    needKyc: z.boolean(),
                    projectId: z.string().meta({ examples: ['CUSDT90DAYSS001'] }),
                    projectName: z.string().meta({ examples: ['USDT'] }),
                    status: z.string().meta({ examples: ['PURCHASING'] }),
                    type: z.string().meta({ examples: ['CUSTOMIZED_FIXED'] }),
                    withAreaLimitation: z.boolean(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Purchase Fixed/Activity Project (USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Savings'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Generated Purchase Id',
          content: {
            'application/json': {
              schema: resolver(z.object({ purchaseId: z.string().meta({ examples: ['18356'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Fixed/Activity Project Position (USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Savings'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of fixed project positions',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['USDT'] }),
                    canTransfer: z.boolean(),
                    createTimestamp: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1587010770000] }),
                    duration: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [14] }),
                    endTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1588291200000] }),
                    interest: z.string().meta({ examples: ['0.19950000'] }),
                    interestRate: z.string().meta({ examples: ['0.05201250'] }),
                    lot: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1] }),
                    positionId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [51724] }),
                    principal: z.string().meta({ examples: ['100.00000000'] }),
                    projectId: z.string().meta({ examples: ['CUSDT14DAYSS001'] }),
                    projectName: z.string().meta({ examples: ['USDT'] }),
                    purchaseTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1587010771000] }),
                    redeemDate: z.iso.date().meta({ examples: ['2020-05-01'] }),
                    startTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1587081600000] }),
                    status: z.string().meta({ examples: ['HOLDING'] }),
                    type: z.string().meta({ examples: ['CUSTOMIZED_FIXED'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Change Fixed/Activity Position to Daily Position (USER_DATA)',
      description: '- PositionId is mandatory parameter for fixed position.\n\nWeight(IP): 1',
      tags: ['Savings'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Purchase information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  dailyPurchaseId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [862290] }),
                  success: z.boolean(),
                  time: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1577233578000] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
  .get(
    '/sapi/v1/mining/pub/algoList',
    describeRoute({
      summary: 'Acquiring Algorithm (MARKET_DATA)',
      description: 'Weight(IP): 1',
      security: [{ ApiKeyAuth: [] }],
      tags: ['Mining'],
      responses: {
        '200': {
          description: 'Algorithm information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.array(
                    z.object({
                      algoName: z.string().meta({ examples: ['sha256'] }),
                      algoId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1] }),
                      poolIndex: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [0] }),
                      unit: z.string().meta({ examples: ['h/s'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/mining/pub/coinList',
    describeRoute({
      summary: 'Acquiring CoinName (MARKET_DATA)',
      description: 'Weight(IP): 1',
      security: [{ ApiKeyAuth: [] }],
      tags: ['Mining'],
      responses: {
        '200': {
          description: 'Coin information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.array(
                    z.object({
                      coinName: z.string().meta({ examples: ['BTC'] }),
                      coinId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1] }),
                      poolIndex: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [0] }),
                      algoId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1] }),
                      algoName: z.string().meta({ examples: ['sha256'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v1/mining/worker/detail',
    describeRoute({
      summary: 'Request for Detail Miner List (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: "List of workers' hashrates'",
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.array(
                    z.object({
                      workerName: z
                        .string()
                        .meta({
                          description: 'Mining Account name',
                          examples: ['bhdc1.16A10404B'],
                        }),
                      type: z
                        .string()
                        .meta({ description: 'Type of hourly hashrate', examples: ['H_hashrate'] }),
                      hashrateDatas: z.array(
                        z.object({
                          time: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ examples: [1587902400000] }),
                          hashrate: z.string().meta({ examples: ['0'] }),
                          reject: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ description: 'Rejection Rate', examples: [0] }),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Request for Miner List (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of workers',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.object({
                    workerDatas: z.array(
                      z.object({
                        workerId: z.string().meta({ examples: ['1420554439452400131'] }),
                        workerName: z.string().meta({ examples: ['2X73'] }),
                        status: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Status：1 valid, 2 invalid, 3 no longer valid',
                            examples: [3],
                          }),
                        hashRate: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Real-time rate', examples: [0] }),
                        dayHashRate: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: '24H Hashrate', examples: [0] }),
                        rejectRate: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Real-time Rejection Rate', examples: [0] }),
                        lastShareTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Last submission time', examples: [1587712919000] }),
                      }),
                    ),
                    totalNum: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [18530] }),
                    pageSize: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [20] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Earnings List (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of earnings',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.object({
                    accountProfits: z.array(
                      z.object({
                        time: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Mining date', examples: [1586188800000] }),
                        type: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              '0:Mining Wallet,5:Mining Address,7:Pool Savings,8:Transferred,31:Income Transfer ,32:Hashrate Resale-Mining Wallet 33:Hashrate Resale-Pool Savings',
                            examples: [31],
                          }),
                        hashTransfer: z
                          .int()
                          .meta({ description: 'Transferred Hashrate', examples: [null] }),
                        transferAmount: z
                          .number()
                          .meta({ description: 'Transferred Income', examples: [null] }),
                        dayHashRate: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Daily Hashrate', examples: [129129903378244] }),
                        profitAmount: z
                          .number()
                          .meta({ description: 'Earnings Amount', examples: [8.6083060304] }),
                        coinName: z.string().meta({ description: 'Coin Type', examples: ['BTC'] }),
                        status: z
                          .int32()
                          .meta({
                            description: 'Status：0:Unpaid, 1:Paying  2：Paid',
                            examples: [2],
                          }),
                      }),
                    ),
                    totalNum: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Total Rows', examples: [3] }),
                    pageSize: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Rows per page', examples: [20] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Extra Bonus List (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of extra bonuses',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.object({
                    otherProfits: z.array(
                      z.object({
                        time: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Mining date', examples: [1607443200000] }),
                        coinName: z.string().meta({ description: 'Coin Name', examples: ['BTC'] }),
                        type: z
                          .int32()
                          .meta({
                            description:
                              '1: Merged Mining, 2: Activity Bonus, 3:Rebate 4:Smart Pool 6:Income Transfer 7:Pool Savings',
                            examples: [4],
                          }),
                        profitAmount: z.number().meta({ examples: [0.0011859] }),
                        status: z
                          .int32()
                          .meta({ description: '0:Unpaid, 1:Paying  2：Paid', examples: [2] }),
                      }),
                    ),
                    totalNum: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Total Rows', examples: [3] }),
                    pageSize: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Rows per page', examples: [20] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Hashrate Resale List (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of hashrate resales',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.object({
                    configDetails: z.array(
                      z.object({
                        configId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Mining ID', examples: [168] }),
                        poolUsername: z
                          .string()
                          .meta({ description: 'Transfer out of subaccount', examples: ['123'] }),
                        toPoolUsername: z
                          .string()
                          .meta({ description: 'Transfer into subaccount', examples: ['user1'] }),
                        algoName: z
                          .string()
                          .meta({ description: 'Transfer algorithm', examples: ['Ethash'] }),
                        hashRate: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Transferred Hashrate quantity',
                            examples: [5000000],
                          }),
                        startDay: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Start date', examples: [20201210] }),
                        endDay: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'End date', examples: [20210405] }),
                        status: z
                          .int32()
                          .meta({
                            description: '0 Processing, 1：Cancelled, 2：Terminated ',
                            examples: [1],
                          }),
                      }),
                    ),
                    totalNum: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [21] }),
                    pageSize: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [200] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Hashrate Resale Details (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of hashrate resale details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.object({
                    profitTransferDetails: z.array(
                      z.object({
                        poolUsername: z
                          .string()
                          .meta({
                            description: 'Transfer out of sub-account',
                            examples: ['test4001'],
                          }),
                        toPoolUsername: z
                          .string()
                          .meta({ description: 'Transfer into subaccount', examples: ['pop'] }),
                        algoName: z
                          .string()
                          .meta({ description: 'Transfer algorithm', examples: ['sha256'] }),
                        hashRate: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Transferred Hashrate quantity',
                            examples: [200000000000],
                          }),
                        day: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Transfer date', examples: [20201213] }),
                        amount: z
                          .number()
                          .meta({ description: 'Transfer income', examples: [0.2256872] }),
                        coinName: z.string().meta({ examples: ['BTC'] }),
                      }),
                    ),
                    totalNum: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [8] }),
                    pageSize: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [200] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Hashrate Resale Request (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Mining Account Id',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Mining Account', examples: [171] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Cancel Hashrate Resale configuration (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Success flag',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Statistic List (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Mining account statistics',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.object({
                    fifteenMinHashRate: z
                      .string()
                      .meta({ examples: ['457835490067496409.00000000'] }),
                    dayHashRate: z.string().meta({ examples: ['214289268068874127.65000000'] }),
                    validNum: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [0] }),
                    invalidNum: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [17562] }),
                    profitToday: z.object({
                      BTC: z.string().meta({ examples: ['0.00314332'] }),
                      BSV: z.string().meta({ examples: ['56.17055953'] }),
                      BCH: z.string().meta({ examples: ['106.61586001'] }),
                    }),
                    profitYesterday: z.object({
                      BTC: z.string().meta({ examples: ['0.00314332'] }),
                      BSV: z.string().meta({ examples: ['56.17055953'] }),
                      BCH: z.string().meta({ examples: ['106.61586001'] }),
                    }),
                    userName: z.string().meta({ examples: ['test'] }),
                    unit: z.string().meta({ examples: ['h/s'] }),
                    algo: z.string().meta({ examples: ['sha256'] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Account List (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of mining accounts',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.array(
                    z.object({
                      type: z.string().meta({ examples: ['H_hashrate'] }),
                      userName: z.string().meta({ examples: ['test'] }),
                      list: z.array(
                        z.object({
                          time: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ examples: [1585267200000] }),
                          hashrate: z.string().meta({ examples: ['0.00000000'] }),
                          reject: z.string().meta({ examples: ['0.00000000'] }),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Mining Account Earning (USER_DATA)',
      description: 'Weight(IP): 5',
      tags: ['Mining'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Mining account earnings',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.int32().meta({ examples: [0] }),
                  msg: z.string().meta({ examples: [''] }),
                  data: z.object({
                    accountProfits: z.array(
                      z.object({
                        time: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [1607443200000] }),
                        coinName: z.string().meta({ examples: ['BTC'] }),
                        type: z
                          .int32()
                          .meta({ description: '0:Referral 1:Refund 2:Rebate', examples: [2] }),
                        puid: z.int32().meta({ description: 'puid', examples: [59985472] }),
                        subName: z
                          .string()
                          .meta({ description: 'Mining account', examples: ['vdvaghani'] }),
                        amount: z.number().meta({ examples: [0.09186957] }),
                      }),
                    ),
                    totalNum: z.int32().meta({ examples: [3] }),
                    pageSize: z.int32().meta({ examples: [20] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Future Account Transaction History List (USER_DATA)',
      description: 'Weight(IP): 10',
      tags: ['Futures'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Futures Transfer Query',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['USDT'] }),
                      tranId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [100000001] }),
                      amount: z.string().meta({ examples: ['40.84624400'] }),
                      type: z.string().meta({ examples: ['1'] }),
                      timestamp: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1555056425000] }),
                      status: z
                        .string()
                        .meta({
                          description:
                            'one of PENDING (pending to execution), CONFIRMED (successfully transfered), FAILED (execution failed, nothing happened to your account);',
                          examples: ['CONFIRMED'],
                        }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'New Future Account Transfer (USER_DATA)',
      description: 'Execute transfer between spot account and futures account.\n\nWeight(IP): 1',
      tags: ['Futures'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Futures Transfer',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tranId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [100000001] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Future TickLevel Orderbook Historical Data Download Link (USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Futures'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'data link',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(
                    z.object({
                      day: z.string().meta({ examples: ['2023-06-30'] }),
                      url: z
                        .string()
                        .meta({
                          examples: [
                            'https://bin-prod-user-rebate-bucket.s3.ap-northeast-1.amazonaws.com/xxx',
                          ],
                        }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Volume Participation(VP) New Order (TRADE)',
      description:
        'Send in a VP new order. Only support on USDⓈ-M Contracts.\n\n- You need to enable `Futures Trading Permission` for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\n- Total Algo open orders max allowed: 10 orders.\n- Leverage of symbols and position mode will be the same as your futures account settings. You can set up through the trading page or fapi.\n- Receiving "success": true does not mean that your order will be executed. Please use the query order endpoints(GET sapi/v1/algo/futures/openOrders or GET sapi/v1/algo/futures/historicalOrders) to check the order status. For example: Your futures balance is insufficient, or open position with reduce only or position side is inconsistent with your own setting. In these cases you will receive "success": true, but the order status will be expired after we check it.\n\nWeight(UID): 3000',
      tags: ['Futures Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Volume Participation(VP) Order',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  clientAlgoId: z.string().meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
                  success: z.boolean().meta({ examples: [true] }),
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: ['OK'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Time-Weighted Average Price(Twap) New Order (TRADE)',
      description:
        'Send in a Twap new order. Only support on USDⓈ-M Contracts.\n\nYou need to enable Futures Trading Permission for the api key which requests this endpoint.\nBase URL: https://api.binance.com\n\n- Total Algo open orders max allowed: 10 orders.\n- Leverage of symbols and position mode will be the same as your futures account settings. You can set up through the trading page or fapi.\n- Receiving "success": true does not mean that your order will be executed. Please use the query order endpoints(GET sapi/v1/algo/futures/openOrders or GET sapi/v1/algo/futures/historicalOrders) to check the order status. For example: Your futures balance is insufficient, or open position with reduce only or position side is inconsistent with your own setting. In these cases you will receive "success": true, but the order status will be expired after we check it.\n- quantity * 60 / duration should be larger than minQty\n- duration cannot be less than 5 mins or more than 24 hours.\n- For delivery contracts, TWAP end time should be one hour earlier than the delivery time of the symbol.\n\nWeight(UID): 3000',
      tags: ['Futures Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Time-Weighted Average Price(Twap) New Order',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  clientAlgoId: z.string().meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
                  success: z.boolean().meta({ examples: [true] }),
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: ['OK'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Cancel Algo Order(TRADE)',
      description:
        'Cancel an active order.\n- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      tags: ['Futures Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Cancelled order',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  algoId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [14511] }),
                  success: z.boolean().meta({ examples: [true] }),
                  code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [0] }),
                  msg: z.string().meta({ examples: ['OK'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Current Algo Open Orders (USER_DATA)',
      description:
        '- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      tags: ['Futures Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Open Algo Orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [1] }),
                  orders: z
                    .array(
                      z.object({
                        algoId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [14517] }),
                        symbol: z.string().meta({ examples: ['ETHUSDT'] }),
                        side: z.string().meta({ examples: ['SELL'] }),
                        positionSide: z.string().meta({ examples: ['SHORT'] }),
                        totalQty: z.string().meta({ examples: ['5.00'] }),
                        executedQty: z.string().meta({ examples: ['0.000'] }),
                        executedAmt: z.string().meta({ examples: ['0.00000000'] }),
                        avgPrice: z.string().meta({ examples: ['0.00'] }),
                        clientAlgoId: z
                          .string()
                          .meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
                        bookTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [1649756817004] }),
                        endTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [0] }),
                        algoStatus: z.string().meta({ examples: ['WORKING'] }),
                        algoType: z.string().meta({ examples: ['VP'] }),
                        urgency: z.string().meta({ examples: ['LOW'] }),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Historical Algo Orders (USER_DATA)',
      description:
        '- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      tags: ['Futures Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Historical Algo Orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [1] }),
                  orders: z.array(
                    z.object({
                      algoId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [14517] }),
                      symbol: z.string().meta({ examples: ['ETHUSDT'] }),
                      side: z.string().meta({ examples: ['SELL'] }),
                      positionSide: z.string().meta({ examples: ['SHORT'] }),
                      totalQty: z.string().meta({ examples: ['5.00'] }),
                      executedQty: z.string().meta({ examples: ['0.000'] }),
                      executedAmt: z.string().meta({ examples: ['0.00000000'] }),
                      avgPrice: z.string().meta({ examples: ['0.00'] }),
                      clientAlgoId: z
                        .string()
                        .meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
                      bookTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1649756817004] }),
                      endTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1649757088101] }),
                      algoStatus: z.string().meta({ examples: ['WORKING'] }),
                      algoType: z.string().meta({ examples: ['VP'] }),
                      urgency: z.string().meta({ examples: ['LOW'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Sub Orders (USER_DATA)',
      description:
        '- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      tags: ['Futures Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Sub orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [1] }),
                  executedQty: z.string().meta({ examples: ['1.000'] }),
                  executedAmt: z.string().meta({ examples: ['3229.44000000'] }),
                  subOrders: z.array(
                    z.object({
                      algoId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [13723] }),
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [8389765519993909000] }),
                      orderStatus: z.string().meta({ examples: ['FILLED'] }),
                      executedQty: z
                        .string()
                        .meta({ examples: ['1.000'] })
                        .exactOptional(),
                      executedAmt: z.string().meta({ examples: ['3229.44000000'] }),
                      feeAmt: z.string().meta({ examples: ['-1.61471999'] }),
                      feeAsset: z.string().meta({ examples: ['USDT'] }),
                      bookTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1649756817004] }),
                      avgPrice: z.string().meta({ examples: ['3229.44'] }),
                      side: z.string().meta({ examples: ['SELL'] }),
                      symbol: z.string().meta({ examples: ['ETHUSDT'] }),
                      subId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1] }),
                      timeInForce: z.string().meta({ examples: ['IMMEDIATE_OR_CANCEL'] }),
                      origQty: z.string().meta({ examples: ['1.000'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Time-Weighted Average Price (Twap) New Order',
      description: 'Place a new spot TWAP order with Algo service.\n\nWeight(UID): 3000',
      tags: ['Spot Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'twap order response',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  clientAlgoId: z.string().meta({ examples: ['65ce1630101a480b85915d7e11fd5078'] }),
                  success: z.boolean().meta({ examples: [true] }),
                  code: z.int().meta({ examples: [0] }),
                  msg: z.string().meta({ examples: ['OK'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Cancel Algo Order',
      description: 'Cancel an open TWAP order\n\nWeight(IP): 1',
      tags: ['Spot Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Cancelled twap order response',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  algoId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [14511] }),
                  success: z.boolean().meta({ examples: [true] }),
                  code: z.int().meta({ examples: [0] }),
                  msg: z.string().meta({ examples: ['OK'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Current Algo Open Orders',
      description: 'Get all open SPOT TWAP orders\n\nWeight(IP): 1',
      tags: ['Spot Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'twap open orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  orders: z.array(
                    z.object({
                      algoId: z.int().meta({ examples: [14517] }),
                      symbol: z.string().meta({ examples: ['ETHUSDT'] }),
                      side: z.string().meta({ examples: ['SELL'] }),
                      totalQty: z.string().meta({ examples: ['5.000'] }),
                      executedQty: z.string().meta({ examples: ['0.000'] }),
                      executedAmt: z.string().meta({ examples: ['0.000'] }),
                      avgPrice: z.string().meta({ examples: ['0.00'] }),
                      clientAlgoId: z
                        .string()
                        .meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
                      bookTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1649756817004] }),
                      endTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1649756817004] }),
                      algoStatus: z.string().meta({ examples: ['WORKING'] }),
                      algoType: z.string().meta({ examples: ['TWAP'] }),
                      urgency: z.string().meta({ examples: ['LOW'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Historical Algo Orders',
      description: 'Get all historical SPOT TWAP orders\n\nWeight(IP): 1',
      tags: ['Spot Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'twap historical orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  orders: z.array(
                    z.object({
                      algoId: z.int().meta({ examples: [14517] }),
                      symbol: z.string().meta({ examples: ['ETHUSDT'] }),
                      side: z.string().meta({ examples: ['SELL'] }),
                      totalQty: z.string().meta({ examples: ['5.000'] }),
                      executedQty: z.string().meta({ examples: ['0.000'] }),
                      executedAmt: z.string().meta({ examples: ['0.000'] }),
                      avgPrice: z.string().meta({ examples: ['0.00'] }),
                      clientAlgoId: z
                        .string()
                        .meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
                      bookTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1649756817004] }),
                      endTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1649756817004] }),
                      algoStatus: z.string().meta({ examples: ['WORKING'] }),
                      algoType: z.string().meta({ examples: ['VP'] }),
                      urgency: z.string().meta({ examples: ['LOW'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Sub Orders',
      description: 'Get respective sub orders for a specified algoId\n\nWeight(IP): 1',
      tags: ['Spot Algo'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'twap sub orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  executedQty: z.string().meta({ examples: ['1.000'] }),
                  executedAmt: z.string().meta({ examples: ['3229.44000000'] }),
                  subOrders: z.array(
                    z.object({
                      algoId: z.int().meta({ examples: [14517] }),
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [8389765519993909000] }),
                      orderStatus: z.string().meta({ examples: ['FILLED'] }),
                      executedQty: z.string().meta({ examples: ['0.000'] }),
                      executedAmt: z.string().meta({ examples: ['0.000'] }),
                      feeAmt: z.string().meta({ examples: ['-1.61471999'] }),
                      feeAsset: z.string().meta({ examples: ['USDT'] }),
                      bookTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1649319001964] }),
                      avgPrice: z.string().meta({ examples: ['3229.44'] }),
                      side: z.string().meta({ examples: ['SELL'] }),
                      symbol: z.string().meta({ examples: ['ETHUSDT'] }),
                      subId: z.int().meta({ examples: [1] }),
                      timeInForce: z.string().meta({ examples: ['IMMEDIATE_OR_CANCEL'] }),
                      origQty: z.string().meta({ examples: ['1.000'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Portfolio Margin Account (USER_DATA)',
      description: "Get the account info\n\n'Weight(IP): 1'",
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Portfolio account.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  uniMMR: z
                    .string()
                    .meta({
                      description: 'Classic Portfolio margin account maintenance margin rate',
                      examples: ['1.87987800'],
                    }),
                  accountEquity: z
                    .string()
                    .meta({
                      description: 'Account equity, unit is USD',
                      examples: ['122607.35137903'],
                    }),
                  actualEquity: z
                    .string()
                    .meta({
                      description: 'Actual equity, unit is USD',
                      examples: ['142607.35137903'],
                    }),
                  accountMaintMargin: z
                    .string()
                    .meta({
                      description:
                        'Classic Portfolio margin account maintenance margin, unit is USD',
                      examples: ['23.72469206'],
                    }),
                  accountStatus: z
                    .string()
                    .meta({
                      description:
                        'Classic Portfolio margin account status:"NORMAL", "MARGIN_CALL", "SUPPLY_MARGIN", "REDUCE_ONLY", "ACTIVE_LIQUIDATION", "FORCE_LIQUIDATION", "BANKRUPTED"',
                      examples: ['NORMAL'],
                    }),
                  accountType: z
                    .string()
                    .meta({ description: 'PM_1 for classic PM, PM_2 for PM', examples: ['PM_1'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    '/sapi/v1/portfolio/collateralRate',
    describeRoute({
      summary: 'Portfolio Margin Collateral Rate (MARKET_DATA)',
      description: 'Portfolio Margin Collateral Rate.\n\nWeight(IP): 50',
      security: [{ ApiKeyAuth: [] }],
      tags: ['Portfolio Margin'],
      responses: {
        '200': {
          description: 'Portfolio Margin Collateral Rate.',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['USDC'] }),
                    collateralRate: z.string().meta({ examples: ['1.0000'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sapi/v2/portfolio/collateralRate',
    describeRoute({
      summary: 'Portfolio Margin Pro Tiered Collateral Rate(USER_DATA)',
      description: 'Portfolio Margin PRO Tiered Collateral Rate\n\nWeight(IP): 50',
      security: [{ ApiKeyAuth: [] }],
      tags: ['Portfolio Margin'],
      responses: {
        '200': {
          description: 'Portfolio Margin Collateral Rate.',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['BNB'] }),
                    collateralInfo: z.array(
                      z.object({
                        tierFloor: z.string().meta({ examples: ['0.0000'] }),
                        tierCap: z.string().meta({ examples: ['1000.0000'] }),
                        collateralRate: z.string().meta({ examples: ['1.0000'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Portfolio Margin Bankruptcy Loan Amount (USER_DATA)',
      description: 'Query Portfolio Margin Bankruptcy Loan Amount.\n\nWeight(UID): 500',
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Portfolio Margin Bankruptcy Loan Amount.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  asset: z.string().meta({ examples: ['BUSD'] }),
                  amount: z.string().meta({ examples: ['579.45'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Portfolio Margin Bankruptcy Loan Repay (USER_DATA)',
      description: 'Repay Portfolio Margin Bankruptcy Loan.\n\nWeight(UID): 3000',
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Transaction.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tranId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [58203331886213500] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Classic Portfolio Margin Negative Balance Interest History (USER_DATA)',
      description:
        'Query interest history of negative balance for portfolio margin.\n\nWeight(IP): 50',
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Balance interest history',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['USDT'] }),
                    interest: z.string().meta({ examples: ['24.4440'] }),
                    interestAccruedTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1672801339253] }),
                    interestRate: z.string().meta({ examples: ['0.0001164'] }),
                    principal: z.string().meta({ examples: ['210000'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Portfolio Margin Asset Index Price (MARKET_DATA)',
      description:
        'Query Portfolio Margin Asset Index Price\n\nWeight(IP):\n- 1 if send asset\n- 50 if not send asset',
      security: [{ ApiKeyAuth: [] }],
      tags: ['Portfolio Margin'],
      responses: {
        '200': {
          description: 'asset price index',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['USDT'] }),
                    assetIndexPrice: z.string().meta({ examples: ['28251.9136906'] }),
                    time: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1683518338121] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Fund Auto-collection (USER_DATA)',
      description:
        'Transfers all assets from Futures Account to Margin account\n\nWeight(IP): 1500',
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Result',
          content: {
            'application/json': {
              schema: resolver(z.object({ msg: z.string().meta({ examples: ['success'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'BNB Transfer (USER_DATA)',
      description:
        'BNB transfer can be between Margin Account and USDM Account\n\nWeight(IP): 1500',
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tranId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [100000001] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Auto-repay-futures Status (USER_DATA)',
      description: 'Query Auto-repay-futures Status\n\nWeight(IP): 30',
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Result',
          content: {
            'application/json': {
              schema: resolver(z.object({ autoRepay: z.boolean().meta({ examples: [true] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Change Auto-repay-futures Status (USER_DATA)',
      description: 'Change Auto-repay-futures Status\n\nWeight(IP): 1500',
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Result',
          content: {
            'application/json': {
              schema: resolver(z.object({ msg: z.string().meta({ examples: ['success'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Repay futures Negative Balance (USER_DATA)',
      description: 'Repay futures Negative Balance\n\nWeight(IP): 1500',
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Result',
          content: {
            'application/json': {
              schema: resolver(z.object({ msg: z.string().meta({ examples: ['success'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    '/sapi/v1/portfolio/margin-asset-leverage',
    describeRoute({
      summary: 'Get Portfolio Margin Asset Leverage (USER_DATA)',
      description: 'Weight(IP): 50',
      tags: ['Portfolio Margin'],
      responses: {
        '200': {
          description: 'Classic Portfolio Margin Collateral Rate',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z
                      .string()
                      .meta({ examples: ['USDC'] })
                      .exactOptional(),
                    collateralRate: z
                      .string()
                      .meta({ examples: ['1.0000'] })
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/portfolio/asset-collection',
    describeRoute({
      summary: 'Fund Collection by Asset (USER_DATA)',
      description:
        'Transfers specific asset from Futures Account to Margin account\n\nWeight(IP): 60',
      tags: ['Portfolio Margin'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Result',
          content: {
            'application/json': {
              schema: resolver(z.object({ msg: z.string().meta({ examples: ['success'] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'BLVT Info (MARKET_DATA)',
      description: 'Weight(IP): 1',
      tags: ['BLVT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of token information',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    tokenName: z.string().meta({ examples: ['BTCDOWN'] }),
                    description: z.string().meta({ examples: ['3X Short Bitcoin Token'] }),
                    underlying: z.string().meta({ examples: ['BTC'] }),
                    tokenIssued: z.string().meta({ examples: ['717953.95'] }),
                    basket: z.string().meta({ examples: ['-821.474 BTCUSDT Futures'] }),
                    currentBaskets: z.array(
                      z.object({
                        symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                        amount: z.string().meta({ examples: ['-1183.984'] }),
                        notionalValue: z.string().meta({ examples: ['-22871089.96704'] }),
                      }),
                    ),
                    nav: z.string().meta({ examples: ['4.79'] }),
                    realLeverage: z.string().meta({ examples: ['-2.316'] }),
                    fundingRate: z.string().meta({ examples: ['0.001020'] }),
                    dailyManagementFee: z.string().meta({ examples: ['0.0001'] }),
                    purchaseFeePct: z.string().meta({ examples: ['0.0010'] }),
                    dailyPurchaseLimit: z.string().meta({ examples: ['100000.00'] }),
                    redeemFeePct: z.string().meta({ examples: ['0.0010'] }),
                    dailyRedeemLimit: z.string().meta({ examples: ['1000000.00'] }),
                    timestamp: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1583127900000] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ tokenName: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sapi/v1/blvt/subscribe',
    describeRoute({
      summary: 'Subscribe BLVT (USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['BLVT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Subscription Info',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [123] }),
                  status: z
                    .string()
                    .meta({
                      description: 'S, P, and F for "success", "pending", and "failure"',
                      examples: ['S'],
                    }),
                  tokenName: z.string().meta({ examples: ['LINKUP'] }),
                  amount: z
                    .string()
                    .meta({ description: 'subscribed token amount', examples: ['0.9559090500'] }),
                  cost: z
                    .string()
                    .meta({ description: 'subscription cost in usdt', examples: ['9.99999995'] }),
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1600249972899] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Subscription Record (USER_DATA)',
      description: '- Only the data of the latest 90 days is available\n\nWeight(IP): 1',
      tags: ['BLVT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of subscription record',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  tokenName: z.string().meta({ examples: ['LINKUP'] }),
                  amount: z
                    .string()
                    .meta({ description: 'Subscription amount', examples: ['0.54216292'] }),
                  nav: z
                    .string()
                    .meta({ description: 'NAV price of subscription', examples: ['18.42621386'] }),
                  fee: z
                    .string()
                    .meta({ description: 'Subscription fee in usdt', examples: ['0.00999000'] }),
                  totalCharge: z
                    .string()
                    .meta({ description: 'Subscription cost in usdt', examples: ['9.99999991'] }),
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1599127217916] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Redeem BLVT (USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['BLVT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Redemption record',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [123] }),
                  status: z
                    .string()
                    .meta({
                      description: 'S, P, and F for "success", "pending", and "failure"',
                      examples: ['S'],
                    }),
                  tokenName: z.string().meta({ examples: ['LINKUP'] }),
                  redeemAmount: z
                    .string()
                    .meta({ description: 'Redemption token amount', examples: ['0.95590905'] }),
                  amount: z
                    .string()
                    .meta({ description: 'Redemption value in usdt', examples: ['10.05022099'] }),
                  timestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1600250279614] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Redemption Record (USER_DATA)',
      description: '- Only the data of the latest 90 days is available\n\nWeight(IP): 1',
      tags: ['BLVT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of redemption record',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1] }),
                    tokenName: z.string().meta({ examples: ['LINKUP'] }),
                    amount: z
                      .string()
                      .meta({ description: 'Redemption amount', examples: ['0.54216292'] }),
                    nav: z
                      .string()
                      .meta({ description: 'NAV of redemption', examples: ['18.36345064'] }),
                    fee: z
                      .string()
                      .meta({ description: 'Reemption fee', examples: ['0.00995598'] }),
                    netProceed: z
                      .string()
                      .meta({
                        description: 'Net redemption value in usdt',
                        examples: ['9.94602604'],
                      }),
                    timestamp: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1599128003050] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'BLVT User Limit Info (USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['BLVT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'List of token limits',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    tokenName: z.string().meta({ examples: ['LINKUP'] }),
                    userDailyTotalPurchaseLimit: z
                      .string()
                      .meta({ description: 'USDT', examples: ['1000'] }),
                    userDailyTotalRedeemLimit: z
                      .string()
                      .meta({ description: 'USDT', examples: ['1000'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get C2C Trade History (USER_DATA)',
      description:
        '- If startTimestamp and endTimestamp are not sent, the recent 30-day data will be returned.\n- The max interval between startTimestamp and endTimestamp is 30 days.\n\nWeight(IP): 1',
      tags: ['C2C'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Trades history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.array(
                    z.object({
                      orderNumber: z.string().meta({ examples: ['20219644646554779648'] }),
                      advNo: z.string().meta({ examples: ['11218246497340923904'] }),
                      tradeType: z.string().meta({ examples: ['SELL'] }),
                      asset: z.string().meta({ examples: ['BUSD'] }),
                      fiat: z.string().meta({ examples: ['CNY'] }),
                      fiatSymbol: z.string().meta({ examples: ['￥'] }),
                      amount: z
                        .string()
                        .meta({ description: 'Quantity (in Crypto)', examples: ['5000.00000000'] }),
                      totalPrice: z.string().meta({ examples: ['33400.00000000'] }),
                      unitPrice: z
                        .string()
                        .meta({ description: 'Unit Price (in Fiat)', examples: ['6.68'] }),
                      orderStatus: z
                        .string()
                        .meta({
                          description:
                            'PENDING, TRADING, BUYER_PAYED, DISTRIBUTING, COMPLETED, IN_APPEAL, CANCELLED, CANCELLED_BY_SYSTEM',
                          examples: ['COMPLETED'],
                        }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1619361369000] }),
                      commission: z
                        .string()
                        .meta({ description: 'Transaction Fee (in Crypto)', examples: ['0'] }),
                      counterPartNickName: z.string().meta({ examples: ['ab***'] }),
                      advertisementRole: z.string().meta({ examples: ['TAKER'] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                  success: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get VIP Loan Ongoing Orders (USER_DATA)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 400',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Ongoing VIP Loan Orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [100000001] }),
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      totalDebt: z.string().meta({ examples: ['10000'] }),
                      residualInterest: z.string().meta({ examples: ['10.27687923'] }),
                      collateralAccountId: z.string().meta({ examples: ['12345678, 23456789'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB,BTC,ETH'] }),
                      collateralValue: z
                        .string()
                        .meta({
                          description: 'locked collateral value shown in USD value',
                          examples: ['25000.27565492'],
                        }),
                      totalCollateralValueAfterHaircut: z
                        .string()
                        .meta({ examples: ['25000.27565492'] })
                        .exactOptional(),
                      lockedCollateralValue: z
                        .string()
                        .meta({ examples: ['25000.27565492'] })
                        .exactOptional(),
                      currentLTV: z.string().meta({ examples: ['0.57'] }),
                      expirationTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      loanDate: z.string().meta({ examples: ['1676851200000'] }),
                      loanRate: z.string().meta({ examples: ['0.0123'] }),
                      loanTerm: z.string().meta({ examples: ['30days'] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'VIP Loan Repay (TRADE)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'VIP Loan Repayment',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loanCoin: z.string().meta({ examples: ['BUSD'] }),
                  repayAmount: z.string().meta({ examples: ['200.5'] }),
                  remainingPrincipal: z.string().meta({ examples: ['100.5'] }),
                  remainingInterest: z.string().meta({ examples: ['0'] }),
                  collateralCoin: z.string().meta({ examples: ['BNB,BTC,ETH'] }),
                  currentLTV: z.string().meta({ examples: ['0.25'] }),
                  repayStatus: z
                    .string()
                    .meta({ description: 'Repaid, Repaying, Failed', examples: ['Repaid'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get VIP Loan Repayment History (USER_DATA)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 400',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'VIP Loan Repayment History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      repayAmount: z.string().meta({ examples: ['10000'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB,BTC,ETH'] }),
                      repayStatus: z
                        .string()
                        .meta({ description: 'Repaid, Repaying, Failed', examples: ['Repaid'] }),
                      repayTime: z.string().meta({ examples: ['1575018510000'] }),
                      orderId: z.string().meta({ examples: ['756783308056935434'] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Check Locked Value of VIP Collateral Account (USER_DATA)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 6000',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'VIP Locked Value',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      collateralAccountId: z.string().meta({ examples: ['12345678'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB,BTC,ETH'] }),
                      collateralValue: z
                        .string()
                        .meta({
                          description: 'locked collateral value shown in USD value',
                          examples: ['500.27565492'],
                        }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'VIP Loan Borrow',
      description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Collateral Assets Data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loanAccountId: z.string().meta({ examples: ['12345678'] }),
                  requestId: z.string().meta({ examples: ['12345678'] }),
                  loanCoin: z.string().meta({ examples: ['BTC'] }),
                  isFlexibleRate: z.string().meta({ examples: ['No'] }),
                  loanAmount: z.string().meta({ examples: ['100.55'] }),
                  collateralAccountId: z
                    .string()
                    .meta({ examples: ['12345678,12345678,12345678'] }),
                  collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
                  loanTerm: z
                    .string()
                    .meta({ examples: ['30'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Loanable Assets Data',
      description:
        'Get interest rate and borrow limit of loanable assets. The borrow limit is shown in USD value.\n\nWeight(IP): 400',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loanable Assets Data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int().meta({ examples: [1] }),
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      _flexibleDailyInterestRate: z.string().meta({ examples: ['0.001503'] }),
                      _flexibleYearlyInterestRate: z.string().meta({ examples: ['0.548595'] }),
                      _30dDailyInterestRate: z.string().meta({ examples: ['0.000136'] }),
                      _30dYearlyInterestRate: z.string().meta({ examples: ['0.03450'] }),
                      _60dDailyInterestRate: z.string().meta({ examples: ['0.000145'] }),
                      _60dYearlyInterestRate: z.string().meta({ examples: ['0.04103'] }),
                      minLimit: z.string().meta({ examples: ['100'] }),
                      maxLimit: z.string().meta({ examples: ['1000000'] }),
                      vipLevel: z.int().meta({ examples: [1] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Collateral Asset Data (USER_DATA)',
      description: 'Get collateral asset data.\n\nWeight(IP): 400',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Collateral Asset Data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      collateralCoin: z.string().meta({ examples: ['BUSD'] }),
                      _1stCollateralRatio: z.string().meta({ examples: ['100%'] }),
                      _1stCollateralRange: z.string().meta({ examples: ['1-10000000'] }),
                      _2ndCollateralRatio: z.string().meta({ examples: ['80%'] }),
                      _2ndCollateralRange: z.string().meta({ examples: ['10000000-100000000'] }),
                      _3rdCollateralRatio: z.string().meta({ examples: ['60%'] }),
                      _3rdCollateralRange: z.string().meta({ examples: ['100000000-1000000000'] }),
                      _4thCollateralRatio: z.string().meta({ examples: ['0%'] }),
                      _4thCollateralRange: z.string().meta({ examples: ['>10000000000'] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Application Status (USER_DATA)',
      description: 'Get Application Status\n\nWeight(UID): 400',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Application Status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int().meta({ examples: [1] }),
                  rows: z.array(
                    z.object({
                      loanAccountId: z.string().meta({ examples: ['12345678'] }),
                      orderId: z.string().meta({ examples: ['12345678'] }),
                      requestId: z.string().meta({ examples: ['12345678'] }),
                      loanCoin: z.string().meta({ examples: ['BTC'] }),
                      loanAmount: z.string().meta({ examples: ['100.5'] }),
                      collateralAccountId: z
                        .string()
                        .meta({ examples: ['12345678,12345678,12345678'] }),
                      collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
                      loanTerm: z.int().meta({ examples: ['30'] }),
                      status: z.int().meta({ examples: ['Repaid'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Borrow Interest Rate (USER_DATA)',
      description: 'Get borrow interest rate.\n\nWeight(UID): 400',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Borrow interest rate',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['BUSD'] }),
                    flexibleDailyInterestRate: z.string().meta({ examples: ['0.001503'] }),
                    flexibleYearlyInterestRate: z.string().meta({ examples: ['0.548595'] }),
                    time: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1577233578000] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'VIP Loan Renew',
      description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
      tags: ['VIP Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loan renew result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loanAccountId: z.string().meta({ examples: ['12345678'] }),
                  loanCoin: z.string().meta({ examples: ['BTC'] }),
                  loanAmount: z.string().meta({ examples: ['100.55'] }),
                  collateralAccountId: z
                    .string()
                    .meta({ examples: ['12345677,12345678,12345679'] }),
                  collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
                  loanTerm: z.string().meta({ examples: ['30'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Crypto Loans Income History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 7-day data will be returned.\n- The max interval between startTime and endTime is 30 days.\n\nWeight(UID): 6000',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loan History',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['BUSD'] }),
                    type: z.string().meta({ examples: ['borrowIn'] }),
                    amount: z.string().meta({ examples: ['100'] }),
                    timestamp: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1633771139847] }),
                    tranId: z.string().meta({ examples: ['80423589583'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Crypto Loan Borrow (TRADE)',
      description: 'Weight(UID): 6000',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Borrow Information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loanCoin: z.string().meta({ examples: ['BUSD'] }),
                  loanAmount: z.string().meta({ examples: ['100.5'] }),
                  collateralCoin: z.string().meta({ examples: ['BNB'] }),
                  collateralAmount: z.string().meta({ examples: ['50.5'] }),
                  hourlyInterestRate: z.string().meta({ examples: ['0.001234'] }),
                  orderId: z.string().meta({ examples: ['100000001'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Crypto Loans Borrow History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Borrow History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [100000001] }),
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      initialLoanAmount: z.string().meta({ examples: ['10000'] }),
                      hourlyInterestRate: z.string().meta({ examples: ['0.000057'] }),
                      loanTerm: z.string().meta({ examples: ['7'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      initialCollateralAmount: z.string().meta({ examples: ['49.27565492'] }),
                      borrowTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      status: z
                        .string()
                        .meta({
                          examples: [
                            'Accruing_Interest, Overdue, Liquidating, Repaying, Repaid, Liquidated, Pending, Failed',
                          ],
                        }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Loan Ongoing Orders (USER_DATA)',
      description: 'Weight(IP): 300',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Ongoing Orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [100000001] }),
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      totalDebt: z.string().meta({ examples: ['10000'] }),
                      residualInterest: z.string().meta({ examples: ['10.27687923'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      collateralAmount: z.string().meta({ examples: ['49.27565492'] }),
                      currentLTV: z.string().meta({ examples: ['0.57'] }),
                      expirationTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Crypto Loan Repay (TRADE)',
      description: 'Weight(UID): 6000',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Repayment Information',
          content: {
            'application/json': {
              schema: resolver(z.xor([RepaymentInfoSchema, RepaymentInfo2Schema])),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Loan Repayment History (USER_DATA)',
      description:
        'If startTime and endTime are not sent, the recent 90-day data will be returned.\nThe max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loan Repayment History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      repayAmount: z.string().meta({ examples: ['10000'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      collateralUsed: z.string().meta({ examples: ['0'] }),
                      collateralReturn: z.string().meta({ examples: ['49.27565492'] }),
                      repayType: z.string().meta({ examples: ['1'] }),
                      repayStatus: z
                        .string()
                        .meta({
                          description:
                            "'repayType': '1' // 1 for 'repay with borrowed coin', 2 for 'repay with collateral' 'repayStatus': 'Repaid' // Repaid, Repaying, Failed",
                          examples: ['Repaid'],
                        }),
                      repayTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [756783308056935400] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Crypto Loan Adjust LTV (TRADE)',
      description: 'Weight(UID): 6000',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'LTV Adjust',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loanCoin: z.string().meta({ examples: ['BUSD'] }),
                  collateralCoin: z.string().meta({ examples: ['BNB'] }),
                  direction: z.string().meta({ examples: ['ADDITIONAL'] }),
                  amount: z.string().meta({ examples: ['5.235'] }),
                  currentLTV: z.string().meta({ examples: ['0.52'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Loan LTV Adjustment History (USER_DATA)',
      description:
        'If startTime and endTime are not sent, the recent 90-day data will be returned.\nThe max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'LTV Adjustment History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      direction: z.string().meta({ examples: ['ADDITIONAL'] }),
                      amount: z.string().meta({ examples: ['5.235'] }),
                      preLTV: z.string().meta({ examples: ['0.78'] }),
                      afterLTV: z.string().meta({ examples: ['0.56'] }),
                      adjustTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [756783308056935400] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Loanable Assets Data (USER_DATA)',
      description:
        'Get interest rate and borrow limit of loanable assets. The borrow limit is shown in USD value.\n\nWeight(IP): 400',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loanable Assets Data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      _7dHourlyInterestRate: z.string().meta({ examples: ['0.00000491'] }),
                      _7dDailyInterestRate: z.string().meta({ examples: ['0.000118'] }),
                      _14dHourlyInterestRate: z.string().meta({ examples: ['0.00000491'] }),
                      _14dDailyInterestRate: z.string().meta({ examples: ['0.000118'] }),
                      _30dHourlyInterestRate: z.string().meta({ examples: ['0.00000567'] }),
                      _30dDailyInterestRate: z.string().meta({ examples: ['0.000136'] }),
                      _90dHourlyInterestRate: z.string().meta({ examples: ['0.00000596'] }),
                      _90dDailyInterestRate: z.string().meta({ examples: ['0.000143'] }),
                      _180dHourlyInterestRate: z.string().meta({ examples: ['0.00000631'] }),
                      _180dDailyInterestRate: z.string().meta({ examples: ['0.000151'] }),
                      minLimit: z.string().meta({ examples: ['100'] }),
                      maxLimit: z.string().meta({ examples: ['1000000'] }),
                      vipLevel: z.int32().meta({ examples: [1] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Collateral Assets Data (USER_DATA)',
      description:
        'Get LTV information and collateral limit of collateral assets. The collateral limit is shown in USD value.\n\nWeight(IP): 400',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Collateral Assets Data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      initialLTV: z.string().meta({ examples: ['0.65'] }),
                      marginCallLTV: z.string().meta({ examples: ['0.75'] }),
                      liquidationLTV: z.string().meta({ examples: ['0.83'] }),
                      maxLimit: z.string().meta({ examples: ['1000000'] }),
                      vipLevel: z.int32().meta({ examples: [1] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Check Collateral Repay Rate (USER_DATA)',
      description:
        'Get the the rate of collateral coin / loan coin when using collateral repay, the rate will be valid within 8 second.\n\nWeight(IP): 6000',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Collateral Assets Data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loanCoin: z.string().meta({ examples: ['BUSD'] }),
                  collateralCoin: z.string().meta({ examples: ['BUSD'] }),
                  repayAmount: z.string().meta({ examples: ['1000'] }),
                  rate: z
                    .string()
                    .meta({
                      description: 'rate of collateral coin/loan coin',
                      examples: ['300.36781234'],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Crypto Loan Customize Margin Call (TRADE)',
      description: 'Customize margin call for ongoing orders only.\n\nWeight(UID): 6000',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Collateral Assets Data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      orderId: z.string().meta({ examples: ['100000001'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      preMarginCall: z.string().meta({ examples: ['0.8'] }),
                      afterMarginCall: z.string().meta({ examples: ['0.7'] }),
                      customizeTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Borrow - Flexible Loan Borrow (TRADE)',
      description: '- Only available for master account\n\nWeight(UID): 6000',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Collateral Assets Data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loanCoin: z.string().meta({ examples: ['BUSD'] }),
                  loanAmount: z.string().meta({ examples: ['100.5'] }),
                  collateralCoin: z
                    .string()
                    .meta({ examples: ['BNB'] })
                    .exactOptional(),
                  collateralAmount: z.string().meta({ examples: ['50.5'] }),
                  status: z.string().meta({ examples: ['Succeeds'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Borrow - Get Flexible Loan Ongoing Orders (USER_DATA)',
      description: '\nWeight(IP): 300',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Collateral Assets Data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [1] }),
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      totalDebt: z.string().meta({ examples: ['10000'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      collateralAmount: z.string().meta({ examples: ['49.27565492'] }),
                      currentLTV: z.string().meta({ examples: ['0.57'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Borrow - Get Flexible Loan Borrow History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loan borrow histroy',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int().meta({ examples: [1] }),
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      initialLoanAmount: z.string().meta({ examples: ['10000'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      initialCollateralAmount: z.string().meta({ examples: ['49.27565492'] }),
                      borrowTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      status: z.string().meta({ examples: ['Succeeds'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Repay - Flexible Loan Repay (TRADE)',
      description: '- repayAmount is mandatory even fullRepayment = FALSE\n\nWeight(IP): 6000',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loan repay',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loanCoin: z.string().meta({ examples: ['BUSD'] }),
                  collateralCoin: z.string().meta({ examples: ['BNB'] }),
                  remainingDebt: z.string().meta({ examples: ['50.5'] }),
                  remainingCollateral: z.string().meta({ examples: ['50.5'] }),
                  fullRepayment: z.boolean().meta({ examples: [false] }),
                  currentLTV: z.string().meta({ examples: ['50.5'] }),
                  repayStatus: z
                    .string()
                    .meta({ description: 'Repaid, Repaying, Failed', examples: ['Repaid'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Repay - Get Flexible Loan Repayment History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loan repay history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BUSD'] }),
                      repayAmount: z.string().meta({ examples: ['10000'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      collateralReturn: z.string().meta({ examples: ['100'] }),
                      repayStatus: z.string().meta({ examples: ['Repaid'] }),
                      repayTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Adjust LTV - Flexible Loan Adjust LTV (TRADE)',
      description:
        '- API Key needs Spot & Margin Trading permission for this endpoint\n\nWeight(UID): 6000',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'adjust LTV result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loanCoin: z.string().meta({ examples: ['BUSD'] }),
                  collateralCoin: z.string().meta({ examples: ['BNB'] }),
                  direction: z.string().meta({ examples: ['ADDITIONAL'] }),
                  adjustmentAmount: z.string().meta({ examples: ['5.235'] }),
                  currentLTV: z.string().meta({ examples: ['0.235'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Adjust LTV - Get Flexible Loan LTV Adjustment History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'LTV adjustment history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BNB'] }),
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      direction: z.string().meta({ examples: ['ADDITIONAL'] }),
                      collateralAmount: z.string().meta({ examples: ['5.75'] }),
                      preLTV: z.string().meta({ examples: ['0.83'] }),
                      afterLTV: z.string().meta({ examples: ['0.5'] }),
                      adjustTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Flexible Loan Assets Data (USER_DATA)',
      description:
        'Get interest rate and borrow limit of flexible loanable assets. The borrow limit is shown in USD value.\n\nWeight(IP): 400',
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loan asset data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      loanCoin: z.string().meta({ examples: ['BNB'] }),
                      flexibleInterestRate: z.string().meta({ examples: ['0.01'] }),
                      flexibleMinLimit: z.string().meta({ examples: ['100'] }),
                      flexibleMaxLimit: z.string().meta({ examples: ['1000000'] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Flexible Loan Collateral Assets Data (USER_DATA)',
      description:
        "Get LTV information and collateral limit of flexible loan's collateral assets. The collateral limit is shown in USD value.\n\nWeight(IP): 400",
      tags: ['Crypto Loans'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Loan asset data',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      collateralCoin: z.string().meta({ examples: ['BNB'] }),
                      initialLTV: z.string().meta({ examples: ['0.01'] }),
                      marginCallLTV: z.string().meta({ examples: ['0.7'] }),
                      liquidationLTV: z.string().meta({ examples: ['0.8'] }),
                      maxLimit: z.string().meta({ examples: ['1000000'] }),
                    }),
                  ),
                  total: z.int32().meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Pay Trade History (USER_DATA)',
      description:
        "- If startTime and endTime are not sent, the recent 90 days' data will be returned.\n- The max interval between startTime and endTime is 90 days.\n- Support for querying orders within the last 18 months.\n\nWeight(UID): 3000",
      tags: ['Pay'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Pay History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.array(
                    z.object({
                      orderType: z
                        .string()
                        .meta({
                          description:
                            'Enum：PAY(C2B Merchant Acquiring Payment), PAY_REFUND(C2B Merchant Acquiring Payment,refund), C2C(C2C Transfer Payment),CRYPTO_BOX(Crypto box), CRYPTO_BOX_RF(Crypto Box, refund), C2C_HOLDING(Transfer to new Binance user), C2C_HOLDING_RF(Transfer to new Binance user,refund), PAYOUT(B2C Disbursement Payment)',
                          examples: ['C2C'],
                        }),
                      transactionId: z.string().meta({ examples: ['M_P_71505104267788288'] }),
                      transactionTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1610090460133] }),
                      amount: z
                        .string()
                        .meta({
                          description:
                            'order amount(up to 8 decimal places), positive is income, negative is expenditure',
                          examples: ['23.72469206'],
                        }),
                      currency: z.string().meta({ examples: ['BNB'] }),
                      walletType: z.int().meta({ examples: [1] }),
                      walletTypes: z.array(z.int()),
                      fundsDetail: z.array(
                        z.object({ currency: z.string(), amount: z.string() }).meta({
                          examples: [
                            [
                              { currency: 'USDT', amount: '1.2' },
                              { currency: 'ETH', amount: '0.0001' },
                            ],
                          ],
                        }),
                      ),
                      payerInfo: z.object({
                        name: z.string().meta({ examples: ['Jack'] }),
                        type: z.string().meta({ examples: ['USER'] }),
                        binanceId: z.string().meta({ examples: ['12345678'] }),
                        accountId: z.string().meta({ examples: ['67736251'] }),
                      }),
                      receiverInfo: z.object({
                        name: z.string().meta({ examples: ['Alan'] }),
                        type: z.string().meta({ examples: ['MERCHANT'] }),
                        email: z.string().meta({ examples: ['alan@test.com'] }),
                        binanceId: z.string().meta({ examples: ['34355667'] }),
                        accountId: z.string().meta({ examples: ['21326891'] }),
                        countryCode: z.string().meta({ examples: ['1'] }),
                        phoneNumber: z.string().meta({ examples: ['8057651210'] }),
                        mobileCode: z.string().meta({ examples: ['US'] }),
                        extend: z
                          .array(
                            z.object({
                              institutionName: z.string(),
                              cardNumber: z.string(),
                              digitalWalletId: z.string(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    }),
                  ),
                  success: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List All Convert Pairs',
      description:
        'Query for all convertible token pairs and the tokens’ respective upper/lower limits\n\nWeight(IP): 3000',
      tags: ['Convert'],
      responses: {
        '200': {
          description: 'List Convert Pairs',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    fromAsset: z.string().meta({ examples: ['BTC'] }),
                    toAsset: z.string().meta({ examples: ['USDT'] }),
                    fromAssetMinAmount: z.string().meta({ examples: ['0.0004'] }),
                    fromAssetMaxAmount: z.string().meta({ examples: ['50'] }),
                    toAssetMinAmount: z.string().meta({ examples: ['20'] }),
                    toAssetMaxAmount: z.string().meta({ examples: ['2500000'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query order quantity precision per asset (USER_DATA)',
      description: 'Query for supported asset precision information\n\nWeight(IP): 100',
      tags: ['Convert'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Asset Precision Information',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    asset: z.string().meta({ examples: ['BTC'] }),
                    fraction: z.int32().meta({ examples: [8] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Send quote request (USER_DATA)',
      description: 'Request a quote for the requested token pairs\n\nWeight(UID): 200',
      tags: ['Convert'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Quote Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  quoteId: z.string().meta({ examples: ['12415572564'] }),
                  ratio: z.string().meta({ examples: ['38163.7'] }),
                  inverseRatio: z.string().meta({ examples: ['0.0000262'] }),
                  validTimestamp: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1623319461670] }),
                  toAmount: z.string().meta({ examples: ['3816.37'] }),
                  fromAmount: z.string().meta({ examples: ['0.1'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Accept Quote (TRADE)',
      description: 'Accept the offered quote by quote ID.\n\nWeight(UID): 500',
      tags: ['Convert'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Accept Quote',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  orderId: z.string().meta({ examples: ['933256278426274426'] }),
                  createTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1623381330472] }),
                  orderStatus: z.string().meta({ examples: ['PROCESS'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Order status (USER_DATA)',
      description: 'Query order status by order ID.\n\nWeight(UID): 100',
      tags: ['Convert'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Order Status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  orderId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [933256278426274400] }),
                  orderStatus: z.string().meta({ examples: ['SUCCESS'] }),
                  fromAsset: z.string().meta({ examples: ['BTC'] }),
                  fromAmount: z.string().meta({ examples: ['0.00054414'] }),
                  toAsset: z.string().meta({ examples: ['USDT'] }),
                  toAmount: z.string().meta({ examples: ['20'] }),
                  ratio: z.string().meta({ examples: ['36755'] }),
                  inverseRatio: z.string().meta({ examples: ['0.00002721'] }),
                  createTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1623381330472] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Place limit order (USER_DATA)',
      description:
        'Enable users to place a limit order\n\n- baseAsset or quoteAsset can be determined via exchangeInfo endpoint.\n- Limit price is defined from baseAsset to quoteAsset.\n- Either baseAmount or quoteAmount is used.\n\nWeight(UID): 500',
      tags: ['Convert'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: null,
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  orderId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: ['1603680255057330400'] }),
                  status: z.string().meta({ examples: ['PROCESS'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Cancel limit order (USER_DATA)',
      description: 'Enable users to cancel a limit order\n\nWeight(UID): 200',
      tags: ['Convert'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Cancel Order',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  orderId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1603680255057330400] }),
                  status: z.string().meta({ examples: ['CANCELED'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query limit open orders (USER_DATA)',
      description: 'Enable users to query for all existing limit orders\n\nWeight(UID): 3000',
      tags: ['Convert'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'All existing limit orders',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  list: z.array(
                    z.object({
                      quoteId: z.string().meta({ examples: ['18sdf87kh9df'] }),
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: ['1603680255057330400'] }),
                      orderStatus: z.string().meta({ examples: ['SUCCESS'] }),
                      fromAsset: z.string().meta({ examples: ['BNB'] }),
                      fromAmount: z.string().meta({ examples: ['10'] }),
                      toAsset: z.string().meta({ examples: ['USDT'] }),
                      toAmount: z.string().meta({ examples: ['2317.89'] }),
                      ratio: z.string().meta({ examples: ['231.789'] }),
                      inverseRatio: z.string().meta({ examples: ['0.00431427'] }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1614089498000] }),
                      expiredTimestamp: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1614099498000] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Convert Trade History (USER_DATA)',
      description:
        '- The max interval between startTime and endTime is 30 days.\n\nWeight(UID): 3000',
      tags: ['Convert'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Convert Trade History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  list: z.array(
                    z.object({
                      quoteId: z.string().meta({ examples: ['f3b91c525b2644c7bc1e1cd31b6e1aa6'] }),
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [940708407462087200] }),
                      orderStatus: z.string().meta({ examples: ['SUCCESS'] }),
                      fromAsset: z.string().meta({ examples: ['USDT'] }),
                      fromAmount: z.string().meta({ examples: ['20'] }),
                      toAsset: z.string().meta({ examples: ['BNB'] }),
                      toAmount: z.string().meta({ examples: ['0.06154036'] }),
                      ratio: z
                        .string()
                        .meta({ description: 'price ratio', examples: ['0.00307702'] }),
                      inverseRatio: z
                        .string()
                        .meta({ description: 'inverse price', examples: ['324.99'] }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1624248872184] }),
                    }),
                  ),
                  startTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1623824139000] }),
                  endTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1626416139000] }),
                  limit: z.int32().meta({ examples: [100] }),
                  moreData: z.boolean().meta({ examples: [false] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Spot Rebate History Records (USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n- The earliest startTime is supported on June 10, 2020\n\nWeight(UID): 3000",
      tags: ['Rebate'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Rebate History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  status: z.string().meta({ examples: ['OK'] }),
                  type: z.string().meta({ examples: ['GENERAL'] }),
                  code: z.string().meta({ examples: ['000000000'] }),
                  data: z.object({
                    page: z.int32().meta({ examples: [1] }),
                    totalRecords: z.int32().meta({ examples: [2] }),
                    totalPageNum: z.int32().meta({ examples: [1] }),
                    data: z.array(
                      z.object({
                        asset: z.string().meta({ examples: ['USDT'] }),
                        type: z
                          .int32()
                          .meta({
                            description:
                              'rebate type：1 is commission rebate，2 is referral kickback',
                            examples: [1],
                          }),
                        amount: z.string().meta({ examples: ['0.0001126'] }),
                        updateTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [1637651320000] }),
                      }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get NFT Transaction History (USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n\nWeight(UID): 3000",
      tags: ['NFT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'NFT Transaction History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [1] }),
                  list: z.array(
                    z.object({
                      orderNo: z
                        .string()
                        .meta({
                          description:
                            '0: purchase order, 1: sell order, 2: royalty income, 3: primary market order, 4: mint fee',
                          examples: ['1_470502070600699904'],
                        }),
                      tokens: z.array(
                        z.object({
                          network: z.string().meta({ examples: ['BSC'] }),
                          tokenId: z.string().meta({ examples: ['216000000496'] }),
                          contractAddress: z.string().meta({ examples: ['MYSTERY_BOX0000087'] }),
                        }),
                      ),
                      tradeTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1626941236000] }),
                      tradeAmount: z.string().meta({ examples: ['19.60000000'] }),
                      tradeCurrency: z.string().meta({ examples: ['BNB'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get NFT Deposit History(USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n\nWeight(UID): 3000",
      tags: ['NFT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'NFT Deposit History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [1] }),
                  list: z.array(
                    z.object({
                      network: z.string().meta({ examples: ['ETH'] }),
                      txID: z
                        .int()
                        .nullable()
                        .meta({ examples: [null] }),
                      contractAdrress: z
                        .string()
                        .meta({ examples: ['0xe507c961ee127d4439977a61af39c34eafee0dc6'] }),
                      tokenId: z.string().meta({ examples: ['10014'] }),
                      timestamp: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1629986047000] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get NFT Withdraw History (USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n\nWeight(UID): 3000",
      tags: ['NFT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'NFT Withdraw History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [178] }),
                  list: z.array(
                    z.object({
                      network: z.string().meta({ examples: ['ETH'] }),
                      txID: z
                        .string()
                        .meta({
                          examples: [
                            '0x2be5eed31d787fdb4880bc631c8e76bdfb6150e137f5cf1732e0416ea206f57f',
                          ],
                        }),
                      contractAdrress: z
                        .string()
                        .meta({ examples: ['0xe507c961ee127d4439977a61af39c34eafee0dc6'] }),
                      tokenId: z.string().meta({ examples: ['1000001247'] }),
                      timestamp: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1633674433000] }),
                      fee: z.number().meta({ examples: [0.1] }),
                      feeAsset: z.string().meta({ examples: ['ETH'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get NFT Asset (USER_DATA)',
      description: 'Weight(UID): 3000',
      tags: ['NFT'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Asset Information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.int32().meta({ examples: [347] }),
                  list: z.array(
                    z.object({
                      network: z.string().meta({ examples: ['BSC'] }),
                      contractAddress: z.string().meta({ examples: ['REGULAR11234567891779'] }),
                      tokenId: z.string().meta({ examples: ['100900000017'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create a Binance Code (USER_DATA)',
      description:
        'This API is for creating a Binance Code. To get started with, please make sure:\n\n- You have a Binance account\n- You have passed kyc\n- You have a sufficient balance in your Binance funding wallet\n- You need Enable Withdrawals for the API Key which requests this endpoint.\n\nDaily creation volume: 2 BTC / 24H Daily creation times: 200 Codes / 24H\n\nWeight(IP): 1',
      tags: ['Gift Card'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Code creation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.object({
                    referenceNo: z.string().meta({ examples: ['0033002327977405'] }),
                    code: z.string().meta({ examples: ['AOGANK3NB4GIT3C6'] }),
                    expiredTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1727417154000] }),
                  }),
                  success: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Redeem a Binance Code (USER_DATA)',
      description:
        'This API is for redeeming the Binance Code. Once redeemed, the coins will be deposited in your funding wallet.\n\nPlease note that if you enter the wrong code 5 times within 24 hours, you will no longer be able to redeem any Binance Code that day.\n\nWeight(IP): 1',
      tags: ['Gift Card'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Redeemed Information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.object({
                    token: z.string().meta({ examples: ['BNB'] }),
                    amount: z.string().meta({ examples: ['10'] }),
                    referenceNo: z.string().meta({ examples: ['0033002327977405'] }),
                    identityNo: z.string().meta({ examples: ['10316281761814589440'] }),
                  }),
                  success: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Verify a Binance Code (USER_DATA)',
      description:
        'This API is for verifying whether the Binance Code is valid or not by entering Binance Code or reference number.\n\nPlease note that if you enter the wrong binance code 5 times within an hour, you will no longer be able to verify any binance code for that hour.\n\nWeight(IP): 1',
      tags: ['Gift Card'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Code Verification',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.object({
                    valid: z.boolean(),
                    token: z.string().meta({ examples: ['BNB'] }),
                    amount: z.string().meta({ examples: ['0.00000001'] }),
                  }),
                  success: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Fetch RSA Public Key (USER_DATA)',
      description:
        'This API is for fetching the RSA Public Key.\nThis RSA Public key will be used to encrypt the card code.\nPlease note that the RSA Public key fetched is valid only for the current day.\n\nWeight(IP): 1',
      tags: ['Gift Card'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'RSA Public Key.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z
                    .string()
                    .meta({
                      examples: [
                        'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCXBBVKLAc1GQ5FsIFFqOHrPTox5noBONIKr+IAedTR9FkVxq6e65updEbfdhRNkMOeYIO2i0UylrjGC0X8YSoIszmrVHeV0l06Zh1oJuZos1+7N+WLuz9JvlPaawof3GUakTxYWWCa9+8KIbLKsoKMdfS96VT+8iOXO3quMGKUmQIDAQAB',
                      ],
                    }),
                  success: z.boolean().meta({ examples: [true] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Buy a Binance Code (TRADE)',
      description:
        'This API is for buying a fixed-value Binance Code, which means your Binance Code will be redeemable to a token that is different to the token that you are paying in. If the token you’re paying and the redeemable token are the same, please use the Create Binance Code endpoint.\nYou can use supported crypto currency or fiat token as baseToken to buy Binance Code that is redeemable to your chosen faceToken.\nOnce successfully purchased, the amount of baseToken would be deducted from your funding wallet.\n\nTo get started with, please make sure:\n- You have a Binance account\n- You have passed kyc\n- You have a sufficient balance in your Binance funding wallet\n- You need Enable Withdrawals for the API Key which requests this endpoint.\n\nDaily creation volume: 2 BTC / 24H Daily creation times: 200 Codes / 24H\n\nWeight(IP): 1',
      tags: ['Gift Card'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Code creation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.object({
                    referenceNo: z.string().meta({ examples: ['0033002327977405'] }),
                    code: z.string().meta({ examples: ['AOGANK3NB4GIT3C6'] }),
                    expiredTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1727417154000] }),
                  }),
                  success: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Fetch Token Limit (USER_DATA)',
      description:
        "This API is to help you verify which tokens are available for you to purchase fixed-value gift cards as mentioned in section 2 and it's limitation.\n\nWeight(IP): 1",
      tags: ['Gift Card'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Token limit',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z
                    .looseObject({
                      coin: z
                        .string()
                        .meta({ examples: ['BNB'] })
                        .exactOptional(),
                      fromMin: z
                        .string()
                        .meta({ examples: ['0.01'] })
                        .exactOptional(),
                      fromMax: z
                        .string()
                        .meta({ examples: ['1'] })
                        .exactOptional(),
                    })
                    .refine((val) => ['referenceNo', 'code'].every((key) => key in val)),
                  success: z.boolean(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get target asset list (USER_DATA)',
      description: 'Weight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Target asset list',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  targetAssets: z
                    .string()
                    .meta({ examples: ['BTC'] })
                    .exactOptional(),
                  autoInvestAssetList: z
                    .array(
                      z.object({
                        targetAsset: z.string().meta({ examples: ['BTC'] }),
                        roiAndDimensionTypeList: z.array(
                          z.object({
                            simulateRoi: z.string().meta({ examples: ['5.004'] }),
                            dimensionValue: z.string().meta({ examples: ['3'] }),
                            dimensionUnit: z.string().meta({ examples: ['year'] }),
                          }),
                        ),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get target asset ROI data (USER_DATA)',
      description: 'ROI return list for target asset\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Target asset list',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    date: z.string().meta({ examples: ['1648378800000'] }),
                    simulateRoi: z.string().meta({ examples: ['1.75'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query all source asset and target asset (USER_DATA)',
      description: 'Query all source assets and target assets\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Target asset',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  targetAssets: z.array(z.string().meta({ examples: [['BTC', 'BNB']] })),
                  sourceAssets: z.array(z.string().meta({ examples: [['BTC', 'BNB']] })),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query source asset list (USER_DATA)',
      description: 'Query Source Asset to be used for investment\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Asset list',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  feeRate: z.string().meta({ examples: ['0.002'] }),
                  sourceAssets: z.array(
                    z.object({
                      sourceAsset: z.string().meta({ examples: ['USDT'] }),
                      assetMinAmount: z.string().meta({ examples: ['0.1'] }),
                      assetMaxAmount: z.string().meta({ examples: ['1000000'] }),
                      scale: z.string().meta({ examples: ['2'] }),
                      flexibleAmount: z.string().meta({ examples: ['1111'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Investment plan creation (USER_DATA)',
      description: 'Post an investment plan creation\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Plan result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  planId: z.int().meta({ examples: [12345] }),
                  nextExecutionDateTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1648378800000] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Investment plan adjustment',
      description: 'Query Source Asset to be used for investment\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Plan result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  planId: z.int().meta({ examples: [12345] }),
                  nextExecutionDateTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1648378800000] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Change Plan Status',
      description: 'Change Plan Status\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Plan result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  planId: z.int().meta({ examples: [12345] }),
                  nextExecutionDateTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1648378800000] }),
                  status: z.string().meta({ examples: ['ONGOING'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get list of plans',
      description: 'Query plan lists\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Plan result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  planValueInUSD: z.string().meta({ examples: ['123'] }),
                  planValueInBTC: z.string().meta({ examples: ['0.1'] }),
                  pnlInUSD: z.string().meta({ examples: ['120'] }),
                  roi: z.string().meta({ examples: ['2.3'] }),
                  plan: z.array(
                    z.object({
                      planId: z.int().meta({ examples: [12345] }),
                      planType: z.string().meta({ examples: ['SINGLE'] }),
                      editAllowed: z.string().meta({ examples: ['true'] }),
                      creationDateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1648378800000] }),
                      firstExecutionDateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1648378800000] }),
                      nextExecutionDateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1648378800000] }),
                      status: z.string().meta({ examples: ['ONGOING'] }),
                      lastUpdatedDateTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1648378800000] }),
                      targetAsset: z.string().meta({ examples: ['BTC'] }),
                      totalTargetAmount: z.string().meta({ examples: ['0.111'] }),
                      sourceAsset: z.string().meta({ examples: ['BUSD'] }),
                      totalInvestedInUSD: z.string().meta({ examples: ['4.555'] }),
                      subscriptionAmount: z.string().meta({ examples: ['0.1'] }),
                      subscriptionCycle: z.string().meta({ examples: ['WEEKLY'] }),
                      subscriptionStartDay: z.string().meta({ examples: ['1'] }),
                      subscriptionStartWeekday: z.string().meta({ examples: ['MON'] }),
                      subscriptionStartTime: z.string().meta({ examples: ['1'] }),
                      sourceWallet: z.string().meta({ examples: ['SPOT_WALLET'] }),
                      flexibleAllowedToUse: z.string().meta({ examples: ['false'] }),
                      planValueInUSD: z.string().meta({ examples: ['101.2'] }),
                      pnlInUSD: z.string().meta({ examples: ['101.2'] }),
                      roi: z.string().meta({ examples: ['1.02'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query holding details of the plan',
      description: 'Query holding details of the plan\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Plan result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  planValueInUSD: z
                    .string()
                    .meta({ examples: ['123'] })
                    .exactOptional(),
                  planValueInBTC: z
                    .string()
                    .meta({ examples: ['0.1'] })
                    .exactOptional(),
                  pnlInUSD: z
                    .string()
                    .meta({ examples: ['120'] })
                    .exactOptional(),
                  roi: z
                    .string()
                    .meta({ examples: ['2.3'] })
                    .exactOptional(),
                  plan: z
                    .array(
                      z.object({
                        planId: z.int().meta({ examples: [12345] }),
                        planType: z.string().meta({ examples: ['SINGLE'] }),
                        editAllowed: z.string().meta({ examples: ['true'] }),
                        flexibleAllowedToUse: z.string().meta({ examples: ['false'] }),
                        creationDateTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [1648378800000] }),
                        firstExecutionDateTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [1648378800000] }),
                        nextExecutionDateTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [1648378800000] }),
                        status: z.string().meta({ examples: ['ONGOING'] }),
                        targetAsset: z.string().meta({ examples: ['BTC'] }),
                        sourceAsset: z.string().meta({ examples: ['BUSD'] }),
                        totalInvestedInUSD: z.string().meta({ examples: ['4.555'] }),
                        planValueInUSD: z.string().meta({ examples: ['101.2'] }),
                        pnlInUSD: z.string().meta({ examples: ['101.2'] }),
                        roi: z.string().meta({ examples: ['1.02'] }),
                        details: z.array(
                          z.object({
                            targetAsset: z.string().meta({ examples: ['ADA'] }),
                            averagePriceInUSD: z.string().meta({ examples: ['3.4'] }),
                            totalInvestedInUSD: z.string().meta({ examples: ['222.21'] }),
                            purchasedAmount: z.string().meta({ examples: ['122.12345678'] }),
                            purchasedAmountUnit: z.string().meta({ examples: ['ADA'] }),
                            pnlInUSD: z.string().meta({ examples: ['109.2'] }),
                            roi: z.string().meta({ examples: ['0.1'] }),
                            percentage: z.string().meta({ examples: ['50'] }),
                            assetStatus: z.string().meta({ examples: ['ACTIVE'] }),
                            availableAmount: z.string().meta({ examples: ['122.12345678'] }),
                            availableAmountUnit: z.string().meta({ examples: ['ADA'] }),
                            redeemedAmout: z.string().meta({ examples: ['122.12345678'] }),
                            redeemedAmoutUnit: z.string().meta({ examples: ['ADA'] }),
                            assetValueInUSD: z.string().meta({ examples: ['101.2'] }),
                          }),
                        ),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query subscription transaction history',
      description: 'Query subscription transaction history of a plan\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Plan result',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [12345] }),
                    targetAsset: z.string().meta({ examples: ['BTC'] }),
                    planType: z.string().meta({ examples: ['SINGLE'] }),
                    planName: z.string().meta({ examples: ['BTC'] }),
                    planId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1234] }),
                    transactionDateTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1648378800000] }),
                    transactionStatus: z.string().meta({ examples: ['SUCCESS'] }),
                    failedType: z.string().meta({ examples: ['INSUFFICIENT_BALANCE'] }),
                    sourceAsset: z.string().meta({ examples: ['BUSD'] }),
                    sourceAssetAmount: z.string().meta({ examples: ['297.12345'] }),
                    targetAssetAmount: z.string().meta({ examples: ['297.12345'] }),
                    sourceWallet: z.string().meta({ examples: ['SPOT_WALLET'] }),
                    flexibleUsed: z.string().meta({ examples: ['false'] }),
                    transactionFee: z.string().meta({ examples: ['0.002'] }),
                    transactionFeeUnit: z.string().meta({ examples: ['BUSD'] }),
                    executionPrice: z.string().meta({ examples: ['2342'] }),
                    executionType: z.string().meta({ examples: ['RECURRING'] }),
                    subscriptionCycle: z.string().meta({ examples: ['WEEKLY'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Index Details(USER_DATA)',
      description: 'Query index details\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Index result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  indexId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  indexName: z.string().meta({ examples: ['BINANCE TOP 10 EW'] }),
                  status: z.string().meta({ examples: ['RUNNING'] }),
                  assetAllocation: z.array(
                    z.object({
                      targetAsset: z.string().meta({ examples: ['ADA'] }),
                      allocation: z.string().meta({ examples: ['10'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query Index Linked Plan Position Details(USER_DATA)',
      description: 'Details on users Index-Linked plan position details\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Position Details',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  indexId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  totalInvestedInUSD: z.string().meta({ examples: ['114.555'] }),
                  currentInvestedInUSD: z
                    .string()
                    .meta({ description: 'current invest', examples: ['101.2'] }),
                  pnlInUSD: z
                    .string()
                    .meta({
                      description: 'PNL of the plan in USD based on current amount',
                      examples: ['101.2'],
                    }),
                  roi: z
                    .string()
                    .meta({
                      description: 'ROI of the plan based on current amount',
                      examples: ['1.023'],
                    }),
                  assetAllocation: z.array(
                    z.object({
                      targetAsset: z
                        .string()
                        .meta({ description: 'for pie chart', examples: ['ADA'] }),
                      allocation: z.string().meta({ examples: ['10'] }),
                    }),
                  ),
                  details: z.array(
                    z.object({
                      targetAsset: z.string().meta({ examples: ['ADA'] }),
                      averagePriceInUSD: z
                        .string()
                        .meta({
                          description: 'average price of the asset in USD',
                          examples: ['3.4'],
                        }),
                      totalInvestedInUSD: z
                        .string()
                        .meta({
                          description:
                            'total source asset invested for this target asset in equivilent of USD',
                          examples: ['222.21'],
                        }),
                      currentInvestedInUSD: z
                        .string()
                        .meta({ description: 'current invest', examples: ['101.2'] }),
                      purchasedAmount: z
                        .string()
                        .meta({
                          description: 'purchased amount of target asset',
                          examples: ['122.2'],
                        }),
                      pnlInUSD: z
                        .string()
                        .meta({ description: 'PNL denominated in USD', examples: ['109.2'] }),
                      roi: z
                        .string()
                        .meta({ description: 'ROI calculated in decimal', examples: ['0.2'] }),
                      percentage: z
                        .string()
                        .meta({
                          description:
                            "asset allocation in the plan. If it's single plan, then it's 100",
                          examples: ['10'],
                        }),
                      availableAmount: z.string().meta({ examples: ['122.12345678'] }),
                      redeemedAmount: z.string().meta({ examples: ['122'] }),
                      assetValueInUSD: z.string().meta({ examples: ['101'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'One Time Transaction(TRADE)',
      description: 'One time transaction\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'transaction result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  transactionId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [12345] }),
                  waitSecond: z.int32().meta({ examples: [5] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Query One-Time Transaction Status (USER_DATA)',
      description: 'Transaction status for one-time transaction\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'transaction result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  transactionId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [12345] }),
                  status: z.string().meta({ examples: ['SUCCESS'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Index Linked Plan Redemption (TRADE)',
      description: 'To redeem index-Linked plan holdings\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Redemption result',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  redemptionId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [12345] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Index Linked Plan Redemption History (USER_DATA)',
      description:
        'Get the history of Index Linked Plan Redemption transactions\n\nMax 30 day difference between startTime and endTime\nIf no startTime and endTime, default to show past 30 day records\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Redemption history',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    indexId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1] }),
                    indexName: z.string().meta({ examples: ['BINANCE TOP 10 EW'] }),
                    redemptionId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [11] }),
                    status: z.string().meta({ examples: ['SUCCESS'] }),
                    asset: z.string().meta({ examples: ['BTC'] }),
                    amount: z.string().meta({ examples: ['0.005'] }),
                    redemptionDateTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1648378800000] }),
                    transactionFee: z.string().meta({ examples: ['0'] }),
                    transactionFeeUnit: z.string().meta({ examples: ['USDT'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Index Linked Plan Rebalance Details (USER_DATA)',
      description:
        'Get the history of Index Linked Plan Redemption transactions\n\nMax 30 day difference between startTime and endTime\nIf no startTime and endTime, default to show past 30 day records\n\nWeight(IP): 1',
      tags: ['Auto-Invest'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Rebalance Details',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    indexId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1] }),
                    indexName: z.string().meta({ examples: ['BINANCE TOP 10 EW'] }),
                    rebalanceId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [11] }),
                    status: z.string().meta({ examples: ['SUCCESS'] }),
                    rebalanceFee: z.string().meta({ examples: ['10'] }),
                    rebalanceFeeUnit: z.string().meta({ examples: ['USDT'] }),
                    transactionDetails: z.array(
                      z.object({
                        asset: z.string().meta({ examples: ['BTC'] }),
                        transactionDateTime: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [1648378800000] }),
                        rebalanceDirection: z.string().meta({ examples: ['BUY'] }),
                        rebalanceAmount: z.string().meta({ examples: ['0.005'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Subscribe ETH Staking V2(TRADE)',
      description:
        'Stake ETH to get WBETH\n\n- You need to open Enable Spot & Margin Trading permission for the API Key which requests this endpoint.\n\nWeight(IP): 150',
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Subscribed WBETH',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean().meta({ examples: [true] }),
                  wbethAmount: z.string().meta({ examples: ['0.23092091'] }),
                  conversionRatio: z
                    .string()
                    .meta({ description: 'ETH amount per 1 WBETH', examples: ['1.001212342342'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Redeem ETH (TRADE)',
      description:
        'Redeem WBETH or BETH and get ETH\n\n- You need to open Enable Spot & Margin Trading permission for the API Key which requests this endpoint.\n\nWeight(IP): 150',
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Returned ETH',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean().meta({ examples: [true] }),
                  arrivalTime: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1575018510000] }),
                  ethAmount: z.string().meta({ examples: ['0.23092091'] }),
                  conversionRatio: z.string().meta({ examples: ['1.00121234'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get ETH staking history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'ETH staking history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      asset: z.string().meta({ examples: ['ETH'] }),
                      amount: z.string().meta({ examples: ['21312.23223'] }),
                      status: z
                        .string()
                        .meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
                      distributeAmount: z.string().meta({ examples: ['21286.42584'] }),
                      conversionRatio: z.string().meta({ examples: ['1.00121234'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get ETH redemption history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'ETH redemption history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      arrivalTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      asset: z.string().meta({ examples: ['BETH'] }),
                      amount: z.string().meta({ examples: ['21312.23223'] }),
                      status: z
                        .string()
                        .meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
                      distributeAsset: z.string().meta({ examples: ['ETH'] }),
                      distributeAmount: z.string().meta({ examples: ['21338.0699'] }),
                      conversionRatio: z.string().meta({ examples: ['1.00121234'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get BETH rewards distribution history(USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'BETH rewards distribution history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      asset: z.string().meta({ examples: ['ETH'] }),
                      holding: z
                        .string()
                        .meta({ description: 'BETH holding balance', examples: ['2.3223'] }),
                      amount: z
                        .string()
                        .meta({ description: 'Distributed rewards', examples: ['0.23223'] }),
                      annualPercentageRate: z
                        .string()
                        .meta({ description: '0.5 means 50% here', examples: ['0.5'] }),
                      status: z.string().meta({ examples: ['SUCCESS'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get current ETH staking quota (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Eth staking quota',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  leftStakingPersonalQuota: z
                    .string()
                    .meta({
                      description: 'Show min(Daily available limit, total personal staking quota)',
                      examples: ['1000'],
                    }),
                  leftRedemptionPersonalQuota: z
                    .string()
                    .meta({
                      description: 'Show min(Daily personal redeem quota, total redemption limit)',
                      examples: ['1000'],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get WBETH Rate History (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'WBETH Rate History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      annualPercentageRate: z
                        .string()
                        .meta({ description: 'BETH APR', examples: ['0.5'] }),
                      exchangeRate: z
                        .string()
                        .meta({ description: 'BETH value per 1 WBETH', examples: ['1.00121234'] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'ETH Staking account V2(USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'ETH Staking account',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  holdingInETH: z.string().meta({ examples: ['1.22330928'] }),
                  holdings: z.object({
                    wbethAmount: z.string().meta({ examples: ['1.10928781'] }),
                    bethAmount: z.string().meta({ examples: ['1.90002112'] }),
                  }),
                  thirtyDaysProfitInETH: z.string().meta({ examples: ['0.22330928'] }),
                  profit: z.object({
                    amountFromWBETH: z.string().meta({ examples: ['0.12330928'] }),
                    amountFromBETH: z.string().meta({ examples: ['0.1'] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Wrap BETH(TRADE)',
      description:
        '- You need to open Enable Spot & Margin Trading permission for the API Key which requests this endpoint.\n\nWeight(IP): 150',
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Wrap BETH',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean().meta({ examples: [true] }),
                  wbethAmount: z.string().meta({ examples: ['0.22330928'] }),
                  exchangeRate: z.string().meta({ examples: ['1.001212343432'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get WBETH wrap history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'WBETH wrap history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      fromAsset: z.string().meta({ examples: ['BETH'] }),
                      fromAmount: z.string().meta({ examples: ['21312.23223'] }),
                      toAsset: z.string().meta({ examples: ['WBETH'] }),
                      toAmount: z.string().meta({ examples: ['21312.23223'] }),
                      exchangeRate: z
                        .string()
                        .meta({ description: 'BETH amount per 1 WBETH', examples: ['1.01243253'] }),
                      status: z
                        .string()
                        .meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get WBETH unwrap history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'WBETH unwrap history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      fromAsset: z.string().meta({ examples: ['WBETH'] }),
                      fromAmount: z.string().meta({ examples: ['21312.23223'] }),
                      toAsset: z.string().meta({ examples: ['BETH'] }),
                      toAmount: z.string().meta({ examples: ['21312.23223'] }),
                      exchangeRate: z
                        .string()
                        .meta({ description: 'BETH amount per 1 WBETH', examples: ['1.01243253'] }),
                      status: z
                        .string()
                        .meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get WBETH rewards history(USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      tags: ['Staking'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'WBETH rewards history',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  estRewardsInETH: z.string().meta({ examples: ['1.23230920'] }),
                  rows: z.array(
                    z.object({
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      amountInETH: z
                        .string()
                        .meta({
                          description: 'Estimated rewards accrued within WBETH',
                          examples: ['0.23223'],
                        }),
                      holding: z
                        .string()
                        .meta({ description: 'WBETH holding balance', examples: ['2.3223'] }),
                      holdingInETH: z.string().meta({ examples: ['2.4231'] }),
                      annualPercentageRate: z.string().meta({ examples: ['0.5'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Futures Lead Trader Status(TRADE)',
      description: 'Get Futures Lead Trader Status\n\nWeight(UID): 20',
      tags: ['Copy Trading'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Futures Lead Trader Status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.object({
                    isLeadTrader: z.boolean().meta({ examples: [true] }),
                    time: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1717382310843] }),
                  }),
                  success: z.boolean().meta({ examples: [true] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Futures Lead Trading Symbol Whitelist(USER_DATA)',
      description: 'Get Futures Lead Trading Symbol Whitelist\n\nWeight(IP): 20',
      tags: ['Copy Trading'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Futures Lead Trading Symbol Whitelist',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ examples: ['000000'] }),
                  message: z.string().meta({ examples: ['success'] }),
                  data: z.object({
                    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
                    baseAsset: z.string().meta({ examples: ['BTC'] }),
                    quoteAsset: z.string().meta({ examples: ['USDT'] }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Simple Earn Flexible Product List (USER_DATA)',
      description: 'Get available Simple Earn flexible product list\n\nWeight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Simple Earn Flexible Product List',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['BTC'] }),
                      latestAnnualPercentageRate: z.string().meta({ examples: ['0.05000000'] }),
                      tierAnnualPercentageRate: z.object({
                        '0-5BTC': z.number().meta({ examples: [0.05] }),
                        '5-10BTC': z.number().meta({ examples: [0.03] }),
                      }),
                      airDropPercentageRate: z.string().meta({ examples: ['0.05000000'] }),
                      canPurchase: z.boolean().meta({ examples: [true] }),
                      canRedeem: z.boolean().meta({ examples: [true] }),
                      isSoldOut: z.boolean().meta({ examples: [true] }),
                      hot: z.boolean().meta({ examples: [true] }),
                      minPurchaseAmount: z.string().meta({ examples: ['0.01000000'] }),
                      productId: z.string().meta({ examples: ['BTC001'] }),
                      subscriptionStartTime: z.string().meta({ examples: ['1646182276000'] }),
                      status: z.string().meta({ examples: ['PURCHASING'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Simple Earn Locked Product List (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Simple Earn Locked Product List',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      projectId: z.string().meta({ examples: ['BNB'] }),
                      detail: z.object({
                        asset: z.string().meta({ examples: ['AXS'] }),
                        rewardAsset: z.string().meta({ examples: ['AXS'] }),
                        duration: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ examples: [90] }),
                        renewable: z.boolean().meta({ examples: [true] }),
                        isSoldOut: z.boolean().meta({ examples: [true] }),
                        apr: z.string().meta({ examples: ['1.2069'] }),
                        status: z.string().meta({ examples: ['CREATED'] }),
                        subscriptionStartTime: z.string().meta({ examples: ['1646182276000'] }),
                        extraRewardAsset: z.string().meta({ examples: ['BNB'] }),
                        extraRewardAPR: z.string().meta({ examples: ['0.23'] }),
                      }),
                      quota: z.object({
                        totalPersonalQuota: z.string().meta({ examples: ['2'] }),
                        minimum: z.string().meta({ examples: ['0.001'] }),
                      }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Subscribe Flexible Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Flexible Product Subscription Response',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  purchaseId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [40607] }),
                  success: z.boolean().meta({ examples: [true] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Subscribe Locked Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Locked Product Subscription Response',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  purchaseId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [40607] }),
                  positionId: z.string().meta({ examples: ['12345'] }),
                  success: z.boolean().meta({ examples: [true] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Redeem Flexible Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Redeem Flexible Product',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  redeemId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [40607] }),
                  success: z.boolean().meta({ examples: [true] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Redeem Locked Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Redeem Locked Product',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  redeemId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [40607] }),
                  success: z.boolean().meta({ examples: [true] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Flexible Product Position (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Flexible Product Position',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      totalAmount: z.string().meta({ examples: ['75.46000000'] }),
                      tierAnnualPercentageRate: z.object({
                        '0-5BTC': z.number().meta({ examples: [0.05] }),
                        '5-10BTC': z.number().meta({ examples: [0.03] }),
                      }),
                      latestAnnualPercentageRate: z.string().meta({ examples: ['0.02599895'] }),
                      yesterdayAirdropPercentageRate: z.string().meta({ examples: ['0.02599895'] }),
                      asset: z.string().meta({ examples: ['USDT'] }),
                      airDropAsset: z.string().meta({ examples: ['BETH'] }),
                      canRedeem: z.boolean().meta({ examples: [true] }),
                      collateralAmount: z.string().meta({ examples: ['232.23123213'] }),
                      productId: z.string().meta({ examples: ['USDT001'] }),
                      yesterdayRealTimeRewards: z.string().meta({ examples: ['0.10293829'] }),
                      cumulativeBonusRewards: z.string().meta({ examples: ['0.22759183'] }),
                      cumulativeRealTimeRewards: z.string().meta({ examples: ['0.22759183'] }),
                      cumulativeTotalRewards: z.string().meta({ examples: ['0.45459183'] }),
                      autoSubscribe: z.boolean().meta({ examples: [true] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Locked Product Position (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Locked Product Position',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      positionId: z.string().meta({ examples: ['123123'] }),
                      parentPositionId: z.string().meta({ examples: ['123122'] }),
                      projectId: z.string().meta({ examples: ['Axs*90'] }),
                      asset: z.string().meta({ examples: ['AXS'] }),
                      amount: z.string().meta({ examples: ['122.09202928'] }),
                      purchaseTime: z.string().meta({ examples: ['1646182276000'] }),
                      duration: z.string().meta({ examples: ['60'] }),
                      accrualDays: z.string().meta({ examples: ['4'] }),
                      rewardAsset: z.string().meta({ examples: ['AXS'] }),
                      APY: z.string().meta({ examples: ['0.23'] }),
                      rewardAmt: z
                        .string()
                        .meta({ description: 'Earned amount', examples: ['5.17181528'] }),
                      extraRewardAsset: z
                        .string()
                        .meta({
                          description: 'Rewards assets of extra staking type',
                          examples: ['BNB'],
                        }),
                      extraRewardAPR: z
                        .string()
                        .meta({ description: 'APR of extra staking type', examples: ['0.0203'] }),
                      estExtraRewardAmt: z
                        .string()
                        .meta({
                          description:
                            'Rewards of extra staking type, distribute when order expires',
                          examples: ['5.17181528'],
                        }),
                      nextPay: z
                        .string()
                        .meta({
                          description: 'Next estimated rewards payment',
                          examples: ['1.29295383'],
                        }),
                      nextPayDate: z
                        .string()
                        .meta({
                          description: 'Next rewards payment date',
                          examples: ['1646697600000'],
                        }),
                      payPeriod: z.string().meta({ description: 'Payment cycle', examples: ['1'] }),
                      redeemAmountEarly: z
                        .string()
                        .meta({
                          description: 'Early redemption amount',
                          examples: ['2802.24068892'],
                        }),
                      rewardsEndDate: z
                        .string()
                        .meta({
                          description: 'Rewards accrual end date',
                          examples: ['1651449600000'],
                        }),
                      deliverDate: z
                        .string()
                        .meta({
                          description: 'Redemption arrival time',
                          examples: ['1651536000000'],
                        }),
                      redeemPeriod: z
                        .string()
                        .meta({ description: 'Redemption interval', examples: ['1'] }),
                      redeemingAmt: z
                        .string()
                        .meta({ description: 'Amount under redemption', examples: ['232.2323'] }),
                      redeemTo: z
                        .string()
                        .meta({
                          description: 'Redeem to Flexible product or Spot wallet',
                          examples: ['FLEXIBLE'],
                        }),
                      partialAmtDeliverDate: z
                        .string()
                        .meta({
                          description: 'Arrival time of partial redemption amount of order',
                          examples: ['1651536000000'],
                        }),
                      canRedeemEarly: z
                        .boolean()
                        .meta({
                          description: 'When it is true, early redemption can be operated',
                          examples: [true],
                        }),
                      canFastRedemption: z
                        .boolean()
                        .meta({
                          description: 'When it is true, fast redemption can be operated',
                          examples: [true],
                        }),
                      autoSubscribe: z
                        .boolean()
                        .meta({
                          description: 'When it is true, auto staking can be operated',
                          examples: [true],
                        }),
                      type: z
                        .string()
                        .meta({
                          description: 'Order type is auto subscribe or normal',
                          examples: ['AUTO'],
                        }),
                      status: z.string().meta({ examples: ['HOLDING'] }),
                      canReStake: z.boolean().meta({ examples: [true] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Simple Account (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Account Information',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  totalAmountInBTC: z.string().meta({ examples: ['0.01067982'] }),
                  totalAmountInUSDT: z.string().meta({ examples: ['77.13289230'] }),
                  totalFlexibleAmountInBTC: z.string().meta({ examples: ['0.00000000'] }),
                  totalFlexibleAmountInUSDT: z.string().meta({ examples: ['0.00000000'] }),
                  totalLockedInBTC: z.string().meta({ examples: ['0.01067982'] }),
                  totalLockedInUSDT: z.string().meta({ examples: ['77.13289230'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Flexible Subscription Record (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Flexible Product Position',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      amount: z.string().meta({ examples: ['100.00000000'] }),
                      asset: z.string().meta({ examples: ['USDT'] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      purchaseId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [26055] }),
                      productId: z.string().meta({ examples: ['USDT001'] }),
                      type: z
                        .string()
                        .meta({
                          description:
                            'AUTO for auto subscribe, NORMAL for normal subscription, CONVERT for Locked to Flexible, LOAN for flexible loan collateral, AI for Auto Invest subscribe, TRANSFER for Locked Savings to Flexible',
                          examples: ['AUTO'],
                        }),
                      sourceAccount: z
                        .string()
                        .meta({ description: 'SPOT, FUNDING, SPOTANDFUNDING', examples: ['SPOT'] }),
                      amtFromSpot: z
                        .string()
                        .meta({
                          description: 'Display if sourceAccount is SPOTANDFUNDING ',
                          examples: ['30'],
                        }),
                      amtFromFunding: z
                        .string()
                        .meta({
                          description: 'Display if sourceAccount is SPOTANDFUNDING',
                          examples: ['70'],
                        }),
                      status: z
                        .string()
                        .meta({ description: 'PURCHASING/SUCCESS/FAILED', examples: ['SUCCESS'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Locked Subscription Record (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Locked Subscription Record',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      positionId: z.string().meta({ examples: ['123123'] }),
                      purchaseId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [26055] }),
                      projectId: z.string().meta({ examples: ['Axs*90'] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      asset: z.string().meta({ examples: ['BNB'] }),
                      amount: z.string().meta({ examples: ['21312.23223'] }),
                      lockPeriod: z.string().meta({ examples: ['30'] }),
                      type: z
                        .string()
                        .meta({
                          description:
                            'NORMAL for normal subscription, AUTO for auto-subscription order, ACTIVITY for activity order, TRIAL for trial fund order, RESTAKE for restake order',
                          examples: ['AUTO'],
                        }),
                      sourceAccount: z
                        .string()
                        .meta({ description: 'SPOT, FUNDING, SPOTANDFUNDING', examples: ['SPOT'] }),
                      amtFromSpot: z
                        .string()
                        .meta({
                          description: 'Display if sourceAccount is SPOTANDFUNDING ',
                          examples: ['30'],
                        }),
                      amtFromFunding: z
                        .string()
                        .meta({
                          description: 'Display if sourceAccount is SPOTANDFUNDING',
                          examples: ['70'],
                        }),
                      status: z
                        .string()
                        .meta({ description: 'PURCHASING/SUCCESS/FAILED', examples: ['SUCCESS'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Flexible Redemption Record (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Flexible Redemption Record',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      amount: z.string().meta({ examples: ['10.54000000'] }),
                      asset: z.string().meta({ examples: ['USDT'] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1577257222000] }),
                      projectId: z.string().meta({ examples: ['USDT001'] }),
                      redeemId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [40607] }),
                      destAccount: z
                        .string()
                        .meta({ description: 'SPOT, FUNDING', examples: ['SPOT'] }),
                      status: z.string().meta({ examples: ['PAID'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Locked Redemption Record (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Locked Redemption Record',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      positionId: z.string().meta({ examples: ['123123'] }),
                      redeemId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [40607] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      asset: z.string().meta({ examples: ['BNB'] }),
                      lockPeriod: z.string().meta({ examples: ['30'] }),
                      amount: z.string().meta({ examples: ['21312.23223'] }),
                      originalAmount: z.string().meta({ examples: ['21312.23223'] }),
                      type: z
                        .string()
                        .meta({
                          description:
                            'MATURE for redeem to Spot Wallet, NEW_TRANSFERRED for redeem to Flexible product, AHEAD for early redemption',
                          examples: ['MATURE'],
                        }),
                      deliverDate: z.string().meta({ examples: ['1575018510000'] }),
                      lossAmount: z
                        .string()
                        .meta({
                          description: 'Loss of profit on early redemption',
                          examples: ['0.00001232'],
                        }),
                      isComplete: z.boolean().meta({ examples: ['true,'] }),
                      rewardAsset: z.string().meta({ examples: ['AXS'] }),
                      rewardAmt: z.string().meta({ examples: ['5.17181528'] }),
                      extraRewardAsset: z.string().meta({ examples: ['BNB'] }),
                      estExtraRewardAmt: z.string().meta({ examples: ['5.17181528'] }),
                      status: z.string().meta({ examples: ['PAID'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Flexible Rewards History (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Flexible Rewards History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      asset: z.string().meta({ examples: ['BUSD'] }),
                      rewards: z.string().meta({ examples: ['0.00006408'] }),
                      projectId: z.string().meta({ examples: ['USDT001'] }),
                      type: z.string().meta({ examples: ['BONUS'] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1577257222000] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [2] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Locked Rewards History (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Locked Rewards History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      positionId: z.string().meta({ examples: ['123123'] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1577257222000] }),
                      asset: z.string().meta({ examples: ['BNB'] }),
                      lockPeriod: z.string().meta({ examples: ['30'] }),
                      amount: z.string().meta({ examples: ['21312.23223'] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Set Flexible Auto Subscribe (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Flexible Product Subscription Response',
          content: {
            'application/json': {
              schema: resolver(z.object({ success: z.boolean().meta({ examples: [true] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Set Locked Auto Subscribe (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Locked Auto Subscribe',
          content: {
            'application/json': {
              schema: resolver(z.object({ success: z.boolean().meta({ examples: [true] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Flexible Personal Left Quota (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Flexible Personal Left Quota',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ leftPersonalQuota: z.string().meta({ examples: ['1000'] }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Locked Personal Left Quota (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Locked Personal Left Quota',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ leftPersonalQuota: z.string().meta({ examples: ['1000'] }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Flexible Subscription Preview (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Flexible Subscription Preview',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  totalAmount: z.string().meta({ examples: ['1232.32230982'] }),
                  rewardAsset: z.string().meta({ examples: ['BUSD'] }),
                  airDropAsset: z.string().meta({ examples: ['BETH'] }),
                  estDailyBonusRewards: z.string().meta({ examples: ['0.22759183'] }),
                  estDailyRealTimeRewards: z.string().meta({ examples: ['0.22759183'] }),
                  estDailyAirdropRewards: z.string().meta({ examples: ['0.22759183'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Locked Subscription Preview (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Locked Product Subscription Response',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    rewardAsset: z.string().meta({ examples: ['AXS'] }),
                    totalRewardAmt: z.string().meta({ examples: ['5.17181528'] }),
                    extraRewardAsset: z.string().meta({ examples: ['BNB'] }),
                    estTotalExtraRewardAmt: z.string().meta({ examples: ['5.17181528'] }),
                    nextPay: z.string().meta({ examples: ['1.29295383'] }),
                    nextPayDate: z.string().meta({ examples: ['1646697600000'] }),
                    valueDate: z.string().meta({ examples: ['1646697600000'] }),
                    rewardsEndDate: z.string().meta({ examples: ['1651449600000'] }),
                    deliverDate: z.string().meta({ examples: ['1651536000000'] }),
                    nextSubscriptionDate: z.string().meta({ examples: ['1651536000000'] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Set Locked Product Redeem Option(USER_DATA)',
      description: 'Set redeem option for Locked product\n\nWeight(IP): 50',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Locked Product Redeem Option',
          content: {
            'application/json': {
              schema: resolver(z.object({ success: z.boolean().meta({ examples: [true] }) })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Rate History (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Rate History',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      productId: z.string().meta({ examples: ['BUSD001'] }),
                      asset: z.string().meta({ examples: ['BUSD'] }),
                      annualPercentageRate: z.string().meta({ examples: ['0.00006408'] }),
                      time: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1577233578000] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Collateral Record (USER_DATA)',
      description: 'Weight(IP): 150',
      tags: ['Simple Earn'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Collateral Record',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  rows: z.array(
                    z.object({
                      amount: z.string().meta({ examples: ['100.00000000'] }),
                      productId: z.string().meta({ examples: ['BUSD001'] }),
                      asset: z.string().meta({ examples: ['USDT'] }),
                      createTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1575018510000] }),
                      type: z.string().meta({ examples: ['REPAY'] }),
                      productName: z.string().meta({ examples: ['USDT'] }),
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [26055] }),
                    }),
                  ),
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Dual Investment product list(USER_DATA)',
      description: 'Get Dual Investment product list\n\nWeight(IP): 1',
      tags: ['Dual Investment'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Dual Investment product list',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  list: z.array(
                    z.object({
                      id: z.string().meta({ examples: ['741590'] }),
                      investCoin: z.string().meta({ examples: ['USDT'] }),
                      exercisedCoin: z.string().meta({ examples: ['BNB'] }),
                      strikePrice: z.string().meta({ examples: ['380'] }),
                      duration: z.int32().meta({ examples: [4] }),
                      settleDate: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1709020800000] }),
                      purchaseDecimal: z.int32().meta({ examples: [8] }),
                      purchaseEndTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1708934400000] }),
                      canPurchase: z.boolean().meta({ examples: [true] }),
                      apr: z.string().meta({ examples: ['0.6076'] }),
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [8257205859] }),
                      minAmount: z.string().meta({ examples: ['0.1'] }),
                      maxAmount: z.string().meta({ examples: ['25265.7'] }),
                      createTimestamp: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1708560084000] }),
                      optionType: z.string().meta({ examples: ['PUT'] }),
                      isAutoCompoundEnable: z.boolean().meta({ examples: [true] }),
                      autoCompoundPlanList: z
                        .array(z.string())
                        .meta({ examples: [['STANDARD', 'ADVANCE']] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Subscribe Dual Investment products(USER_DATA)',
      description:
        'Subscribe Dual Investment products\n\n- `Products are not available.` means that the APR changes to lower value, or the orders are not available.\n- `Failed` is a system or network errors.\n\nWeight(IP): 1',
      tags: ['Dual Investment'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Dual Investment product subscription response',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .looseObject({
                    positionId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [10208824] }),
                    investCoin: z.string().meta({ examples: ['BNB'] }),
                    exercisedCoin: z.string().meta({ examples: ['USDT'] }),
                    subscriptionAmount: z.string().meta({ examples: ['0.002'] }),
                    duration: z.int32().meta({ examples: [4] }),
                    autoCompoundPlan: z
                      .string()
                      .meta({
                        description:
                          "STANDARD, ADVANCED, this field won't display when autocompound is set to None",
                        examples: ['STANDARD'],
                      }),
                    strikePrice: z.string().meta({ examples: ['380'] }),
                    settleDate: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1709020800000] }),
                    purchaseStatus: z.string().meta({ examples: ['PURCHASE_SUCCESS'] }),
                    apr: z.string().meta({ examples: ['0.7397'] }),
                    orderId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [8259117597] }),
                    purchaseTime: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ examples: [1708677583874] }),
                    'optionType"': z
                      .string()
                      .meta({ examples: ['CALL'] })
                      .exactOptional(),
                  })
                  .refine((val) => ['optionType'].every((key) => key in val)),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get Dual Investment positions(USER_DATA)',
      description: 'Get Dual Investment positions (batch)\n\nWeight(IP): 1',
      tags: ['Dual Investment'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Dual Investment product list',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1] }),
                  list: z.array(
                    z.object({
                      id: z.string().meta({ examples: ['741590'] }),
                      investCoin: z.string().meta({ examples: ['USDT'] }),
                      exercisedCoin: z.string().meta({ examples: ['BNB'] }),
                      subscriptionAmount: z.string().meta({ examples: ['0.5'] }),
                      strikePrice: z.string().meta({ examples: ['380'] }),
                      duration: z.int32().meta({ examples: [4] }),
                      settleDate: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1709020800000] }),
                      purchaseStatus: z.string().meta({ examples: ['PURCHASE_SUCCESS'] }),
                      apr: z.string().meta({ examples: ['0.0365'] }),
                      orderId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [7973677530] }),
                      purchaseEndTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ examples: [1708329600000] }),
                      optionType: z.string().meta({ examples: ['PUT'] }),
                      autoCompoundPlan: z.string().meta({ examples: ['STANDARD'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Check Dual Investment accounts(USER_DATA)',
      description: 'Check Dual Investment accounts\n\nWeight(IP): 1',
      tags: ['Dual Investment'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Dual Investment accounts',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  totalAmountInBTC: z
                    .string()
                    .meta({
                      description: 'Total BTC amounts in Dual Investment',
                      examples: ['0.01067982'],
                    }),
                  totalAmountInUSDT: z
                    .string()
                    .meta({
                      description: 'Total USDT equivalents in BTC in Dual Investment',
                      examples: ['77.13289230'],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Change Auto-Compound status(USER_DATA)',
      description:
        'Change Auto-Compound status\n\n- 15:31 ~ 16:00 UTC+8 This function is disabled\n\nWeight(IP): 1\n\nRate Limit: Maximum 1 time/s per account',
      tags: ['Dual Investment'],
      security: [{ ApiKeyAuth: [] }],
      responses: {
        '200': {
          description: 'Change Auto-Compound status response',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  positionId: z.string().meta({ examples: [123456789] }),
                  autoCompoundPlan: z
                    .string()
                    .meta({ description: 'NONE, STANDARD, ADVANCED', examples: ['ADVANCED'] }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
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
