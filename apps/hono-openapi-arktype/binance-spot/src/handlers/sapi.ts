import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  rows: type(
                    type({
                      'isolatedSymbol?': type('string').describe(
                        'Isolated symbol, will not be returned for crossed margin',
                      ),
                      'amount?': type('string').describe('Total amount borrowed/repaid'),
                      asset: 'string',
                      'interest?': type('string').describe('Interest repaid'),
                      principal: type('string').describe('Principal repaid'),
                      status: type('string').describe(
                        'one of PENDING (pending execution), CONFIRMED (successfully execution), FAILED (execution failed, nothing happened to your account)',
                      ),
                      timestamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      txId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        asset: 'string',
        'isolatedSymbol?': 'string',
        'txId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        type: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  tranId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
    validator(
      'query',
      type({
        asset: 'string',
        isIsolated: 'string',
        symbol: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      amount: 'string',
                      asset: 'string',
                      status: 'string',
                      timestamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      txId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      type: 'string',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'asset?': 'string',
        'type?': "'ROLL_IN' | 'ROLL_OUT'",
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'isolatedSymbol?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    assetFullName: 'string',
                    assetName: 'string',
                    isBorrowable: 'boolean',
                    isMortgageable: 'boolean',
                    userMinBorrow: 'string',
                    userMinRepay: 'string',
                  }),
                ).array(),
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
    validator('query', type({ asset: 'string' })),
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
                type(
                  type({
                    base: 'string',
                    id: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    isBuyAllowed: 'boolean',
                    isMarginTrade: 'boolean',
                    isSellAllowed: 'boolean',
                    quote: 'string',
                    symbol: 'string',
                  }),
                ).array(),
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
    validator('query', type({ symbol: 'string' })),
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
                type({
                  calcTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  price: 'string',
                  symbol: 'string',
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
    validator('query', type({ symbol: 'string' })),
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
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'origClientOrderId?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(type(MarginOrderResponseAckSchema).or(MarginOrderResponseResultSchema)).or(
                  MarginOrderResponseFullSchema,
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
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        side: "'SELL' | 'BUY'",
        type: "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quoteOrderQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newClientOrderId?': 'string',
        'icebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'newOrderRespType?': "'ACK' | 'RESULT' | 'FULL'",
        'sideEffectType?': "'NO_SIDE_EFFECT' | 'MARGIN_BUY' | 'AUTO_REPAY'",
        'timeInForce?': "'GTC' | 'IOC' | 'FOK'",
        autoRepayAtCancel: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'selfTradePreventionMode?': "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'origClientOrderId?': 'string',
        'newClientOrderId?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      isolatedSymbol: 'string',
                      asset: 'string',
                      interest: 'string',
                      interestAccuredTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      interestRate: 'string',
                      principal: 'string',
                      type: 'string',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'asset?': 'string',
        'isolatedSymbol?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'archived?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      avgPrice: 'string',
                      executedQty: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      price: 'string',
                      qty: 'string',
                      side: 'string',
                      symbol: 'string',
                      timeInForce: 'string',
                      isIsolated: 'boolean',
                      updatedTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'isolatedSymbol?': 'string',
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  created: 'boolean',
                  borrowEnabled: 'boolean',
                  marginLevel: 'string',
                  collateralMarginLevel: 'string',
                  totalAssetOfBtc: 'string',
                  totalLiabilityOfBtc: 'string',
                  totalNetAssetOfBtc: 'string',
                  TotalCollateralValueInUSDT: 'string',
                  tradeEnabled: 'boolean',
                  transferInEnabled: 'boolean',
                  transferOutEnabled: 'boolean',
                  accountType: 'string',
                  userAssets: type(
                    type({
                      asset: 'string',
                      borrowed: 'string',
                      free: 'string',
                      interest: 'string',
                      locked: 'string',
                      netAsset: 'string',
                    }),
                  ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: {
            'application/json': { schema: resolver(type(MarginOrderDetailSchema).array()) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'symbol?': 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(type(CanceledMarginOrderDetailSchema).or(MarginOcoOrderSchema)).array(),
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
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: {
            'application/json': { schema: resolver(type(MarginOrderDetailSchema).array()) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  orderListId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  contingencyType: 'string',
                  listStatusType: 'string',
                  listOrderStatus: 'string',
                  listClientOrderId: 'string',
                  transactionTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  symbol: 'string',
                  marginBuyBorrowAmount: type('string').describe(
                    'will not return if no margin trade happens',
                  ),
                  marginBuyBorrowAsset: type('string').describe(
                    'will not return if no margin trade happens',
                  ),
                  isIsolated: 'boolean',
                  orders: type(
                    type({
                      symbol: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      clientOrderId: 'string',
                    }),
                  ).array(),
                  orderReports: type(
                    type({
                      symbol: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderListId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      clientOrderId: 'string',
                      transactTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      price: 'string',
                      origQty: 'string',
                      executedQty: 'string',
                      cummulativeQuoteQty: 'string',
                      status: 'string',
                      timeInForce: 'string',
                      type: 'string',
                      side: 'string',
                      stopPrice: 'string',
                    }),
                  ).array(),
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
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'listClientOrderId?': 'string',
        side: "'SELL' | 'BUY'",
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limitClientOrderId?': 'string',
        price: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limitIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopClientOrderId?': 'string',
        stopPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopLimitPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stopLimitTimeInForce?': "'GTC' | 'FOK' | 'IOC'",
        'newOrderRespType?': "'ACK' | 'RESULT' | 'FULL'",
        'sideEffectType?': "'NO_SIDE_EFFECT' | 'MARGIN_BUY' | 'AUTO_REPAY'",
        'selfTradePreventionMode?': "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  orderListId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  contingencyType: 'string',
                  listStatusType: 'string',
                  listOrderStatus: 'string',
                  listClientOrderId: 'string',
                  transactionTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  symbol: 'string',
                  isIsolated: 'boolean',
                  orders: type(
                    type({
                      symbol: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      clientOrderId: 'string',
                    }),
                  ).array(),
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
      type({
        'isIsolated?': "'TRUE' | 'FALSE'",
        'symbol?': 'string',
        'orderListId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'origClientOrderId?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'orderListId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'listClientOrderId?': 'string',
        'newClientOrderId?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    orderListId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    contingencyType: 'string',
                    listStatusType: 'string',
                    listOrderStatus: 'string',
                    listClientOrderId: 'string',
                    transactionTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    symbol: 'string',
                    isIsolated: 'boolean',
                    orders: type(
                      type({
                        symbol: 'string',
                        orderId: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        clientOrderId: 'string',
                      }),
                    ).array(),
                  }),
                ).array(),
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
      type({
        'isIsolated?': "'TRUE' | 'FALSE'",
        'symbol?': 'string',
        'fromId?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    orderListId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    contingencyType: 'string',
                    listStatusType: 'string',
                    listOrderStatus: 'string',
                    listClientOrderId: 'string',
                    transactionTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    symbol: 'string',
                    isIsolated: 'boolean',
                    orders: type(
                      type({
                        symbol: 'string',
                        orderId: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        clientOrderId: 'string',
                      }),
                    ).array(),
                  }),
                ).array(),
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
      type({
        'isIsolated?': "'TRUE' | 'FALSE'",
        'symbol?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type(MarginTradeSchema).array()) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fromId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  amount: type('string').describe(
                    "account's currently max borrowable amount with sufficient system availability",
                  ),
                  borrowLimit: type('string').describe(
                    'max borrowable amount limited by the account level',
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
      type({
        asset: 'string',
        'isolatedSymbol?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  amount: type('string').describe(
                    "Account's currently max borrowable amount with sufficient system availability",
                  ),
                  borrowLimit: type('string').describe(
                    'Max borrowable amount limited by the account level',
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
      type({
        asset: 'string',
        'isolatedSymbol?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  'normalBar?': type('string').describe(
                    "Account's currently max borrowable amount with sufficient system availability",
                  ),
                  'marginCallBar?': type('string').describe(
                    'Max borrowable amount limited by the account level',
                  ),
                  'forceLiquidationBar?': type('string').describe('Liquidation Margin Ratio'),
                  amount: 'unknown',
                  borrowLimit: 'unknown',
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
      type({
        'symbols?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type({ success: 'boolean', symbol: 'string' })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        symbol: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type({ success: 'boolean', symbol: 'string' })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        symbol: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  enabledAccount: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  maxAccount: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    symbol: 'string',
                    base: 'string',
                    quote: 'string',
                    isMarginTrade: 'boolean',
                    isBuyAllowed: 'boolean',
                    isSellAllowed: 'boolean',
                  }),
                ).array(),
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
      type({
        symbol: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
      type({
        'spotBNBBurn?': "'true' | 'false'",
        'interestBNBBurn?': "'true' | 'false'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    dailyInterestRate: 'string',
                    timestamp: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  }),
                ).array(),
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
      type({
        asset: 'string',
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    coin: 'string',
                    transferIn: 'boolean',
                    borrowable: 'boolean',
                    dailyInterest: 'string',
                    yearlyInterest: 'string',
                    borrowLimit: 'string',
                    marginablePairs: 'string[]',
                  }),
                ).array(),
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
      type({
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'coin?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    'vipLevel?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    'symbol?': 'string',
                    'leverage?': 'string',
                    'data?': type(
                      type({
                        'coin?': 'string',
                        'dailyInterest?': 'string',
                        'borrowLimit?': 'string',
                      }),
                    ).array(),
                  }),
                ).array(),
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
      type({
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'symbol?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    'symbol?': 'string',
                    'tier?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    'effectiveMultiple?': 'string',
                    'initialRiskRatio?': 'string',
                    'liquidationRiskRatio?': 'string',
                    'baseAssetMaxBorrowable?': 'string',
                    'quoteAssetMaxBorrowable?': 'string',
                  }),
                ).array(),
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
      type({
        symbol: 'string',
        'tier?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    rateLimitType: 'string',
                    interval: 'string',
                    intervalNum: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    limit: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    count: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                ).array(),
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
      type({
        'isIsolated?': 'string',
        'symbol?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    collaterals: type(
                      type({
                        minUsdValue: 'string',
                        maxUsdValue: 'string',
                        discountRate: 'string',
                      }),
                    ).array(),
                    assetNames: 'string[]',
                  }),
                ).array(),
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
                type(
                  type({
                    asset: 'string',
                    interest: 'string',
                    principal: 'string',
                    liabilityAsset: 'string',
                    liabilityQty: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                  }),
                ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer',
                  rows: type(
                    type({
                      asset: 'string',
                      amount: 'string',
                      targetAsset: 'string',
                      targetAmount: 'string',
                      bizType: 'string',
                      timestamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(type({ asset: 'string', nextHourlyInterestRate: 'string' })).array(),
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
      type({
        'assets?': 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    id: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    tranId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    timestamp: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    asset: 'string',
                    symbol: 'string',
                    type: 'string',
                    amount: 'string',
                  }),
                ).array(),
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
      type({
        'asset?': 'string',
        'symbol?': 'string',
        'type?':
          "'TRANSFER' | 'BORROW' | 'REPAY' | 'BUY_INCOME' | 'BUY_EXPENSE' | 'SELL_INCOME' | 'SELL_EXPENSE' | 'TRADING_COMMISSION' | 'BUY_LIQUIDATION' | 'SELL_LIQUIDATION' | 'REPAY_LIQUIDATION' | 'OTHER_LIQUIDATION' | 'LIQUIDATION_FEE' | 'SMALL_BALANCE_CONVERT' | 'COMMISSION_RETURN' | 'SMALL_CONVERT'",
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fromId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    'delistTime?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'crossMarginAssets?': 'string[]',
                    'isolatedMarginSymbols?': 'string[]',
                  }),
                ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  assets: type({ MATIC: 'string', STPT: 'string', TVK: 'string', SHIB: 'string' }),
                  updateTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        type: "'MARGIN' | 'ISOLATED'",
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    interest: 'string',
                    principal: 'string',
                    liabilityAsset: 'string',
                    liabilityQty: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                  }),
                ).array(),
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
      type({
        type: "'MARGIN' | 'ISOLATED'",
        'symbol?': 'string',
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  orderListId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  contingencyType: 'string',
                  listStatusType: 'string',
                  listOrderStatus: 'string',
                  listClientOrderId: 'string',
                  transactionTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  symbol: 'string',
                  isIsolated: 'boolean',
                  orders: type(
                    type({
                      symbol: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      clientOrderId: 'string',
                    }),
                  ).array(),
                  orderReports: type(
                    type({
                      symbol: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderListId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      clientOrderId: 'string',
                      transactTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      price: 'string',
                      origQty: 'string',
                      executedQty: 'string',
                      cummulativeQuoteQty: 'string',
                      status: 'string',
                      timeInForce: 'string',
                      type: 'string',
                      side: 'string',
                      selfTradePreventionMode: 'string',
                    }),
                  ).array(),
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
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'listClientOrderId?': 'string',
        'newOrderRespType?': "'ACK' | 'RESULT' | 'FULL'",
        'sideEffectType?': "'NO_SIDE_EFFECT' | 'MARGIN_BUY'",
        'selfTradePreventionMode?': "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        'autoRepayAtCancel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        workingType: "'LIMIT' | 'LIMIT_MAKER'",
        workingSide: "'BUY' | 'SELL'",
        'workingClientOrderId?': 'string',
        workingPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingIcebergQty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'workingTimeInForce?': "'GTC' | 'IOC' | 'FOK'",
        pendingType:
          "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
        pendingSide: "'BUY' | 'SELL'",
        'pendingClientOrderId?': 'string',
        'pendingPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        pendingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingTimeInForce?': "'GTC' | 'IOC' | 'FOK'",
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  orderListId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  contingencyType: 'string',
                  listStatusType: 'string',
                  listOrderStatus: 'string',
                  listClientOrderId: 'string',
                  transactionTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  symbol: 'string',
                  isIsolated: 'boolean',
                  orders: type(
                    type({
                      symbol: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      clientOrderId: 'string',
                    }),
                  ).array(),
                  orderReports: type(
                    type({
                      symbol: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderListId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      clientOrderId: 'string',
                      transactTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      price: 'string',
                      origQty: 'string',
                      executedQty: 'string',
                      cummulativeQuoteQty: 'string',
                      status: 'string',
                      timeInForce: 'string',
                      type: 'string',
                      side: 'string',
                      selfTradePreventionMode: 'string',
                    }),
                  ).array(),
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
      type({
        symbol: 'string',
        'isIsolated?': "'TRUE' | 'FALSE'",
        'sideEffectType?': "'NO_SIDE_EFFECT' | 'MARGIN_BUY'",
        'autoRepayAtCancel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'listClientOrderId?': 'string',
        'newOrderRespType?': "'ACK' | 'RESULT' | 'FULL'",
        'selfTradePreventionMode?': "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
        workingType: "'LIMIT' | 'LIMIT_MAKER'",
        workingSide: "'BUY' | 'SELL'",
        'workingClientOrderId?': 'string',
        workingPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        workingIcebergQty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'workingTimeInForce?': "'GTC' | 'IOC' | 'FOK'",
        pendingSide: "'BUY' | 'SELL'",
        pendingQuantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        pendingAboveType: "'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'",
        'pendingAboveClientOrderId?': 'string',
        'pendingAbovePrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingAboveTimeInForce?': "'GTC' | 'IOC' | 'FOK'",
        'pendingBelowType?': "'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'",
        'pendingBelowClientOrderId?': 'string',
        'pendingBelowPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowStopPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowTrailingDelta?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowIcebergQty?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'pendingBelowTimeInForce?': "'GTC' | 'IOC' | 'FOK'",
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        maxLeverage: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    assetNames: 'string[]',
                    rank: 'number.integer',
                    brackets: type(
                      type({
                        'leverage?': 'number.integer',
                        'maxDebt?': 'number',
                        'maintenanceMarginRate?': 'number',
                        'initialMarginRate?': 'number',
                        'fastNum?': 'number',
                      }),
                    ).array(),
                  }),
                ).array(),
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
                type({
                  status: type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('0: normal, 1：system maintenance'),
                  msg: type('string').describe('"normal", "system_maintenance"'),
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
                type(
                  type({
                    coin: 'string',
                    depositAllEnable: 'boolean',
                    free: 'string',
                    freeze: 'string',
                    ipoable: 'string',
                    ipoing: 'string',
                    isLegalMoney: 'boolean',
                    locked: 'string',
                    name: 'string',
                    networkList: type(
                      type({
                        addressRegex: 'string',
                        coin: 'string',
                        depositDesc: type('string').describe(
                          'shown only when "depositEnable" is false.',
                        ),
                        depositEnable: 'boolean',
                        isDefault: 'boolean',
                        memoRegex: 'string',
                        minConfirm: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('min number for balance confirmation.'),
                        name: 'string',
                        network: 'string',
                        specialTips: 'string',
                        unLockConfirm: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('confirmation number for balance unlock.'),
                        withdrawDesc: type('string').describe(
                          'shown only when "withdrawEnable" is false',
                        ),
                        withdrawEnable: 'boolean',
                        withdrawFee: 'string',
                        withdrawIntegerMultiple: 'string',
                        withdrawMax: 'string',
                        withdrawMin: 'string',
                        sameAddress: 'boolean',
                      }),
                    ).array(),
                    storage: 'string',
                    trading: 'boolean',
                    withdrawAllEnable: 'boolean',
                    withdrawing: 'string',
                  }),
                ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(type(SnapshotSpotSchema).or(SnapshotMarginSchema)).or(SnapshotFuturesSchema),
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
      type({
        type: "'SPOT' | 'MARGIN' | 'FUTURES'",
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 7 & number.integer <= 30',
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ id: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        coin: 'string',
        'withdrawOrderId?': 'string',
        'network?': 'string',
        address: 'string',
        'addressTag?': 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'transactionFeeFlag?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'name?': 'string',
        'walletType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    amount: 'string',
                    coin: 'string',
                    network: 'string',
                    status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    address: 'string',
                    addressTag: 'string',
                    txId: 'string',
                    insertTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    transferType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    unlockConfirm: type('string').describe('confirm times for unlocking'),
                    confirmTimes: 'string',
                  }),
                ).array(),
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
      type({
        'coin?': 'string',
        'status?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    address: 'string',
                    amount: 'string',
                    applyTime: 'string',
                    coin: 'string',
                    id: 'string',
                    withdrawOrderId: type('string').describe(
                      "will not be returned if there's no withdrawOrderId for this withdraw.",
                    ),
                    network: 'string',
                    transferType: type(
                      'number.integer >= -2147483648 & number.integer <= 2147483647',
                    ).describe('1 for internal transfer, 0 for external transfer'),
                    status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    transactionFee: 'string',
                    'confirmNo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    'info?': type('string').describe('Reason for withdrawal failure'),
                    txId: 'string',
                  }),
                ).array(),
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
      type({
        'coin?': 'string',
        'withdrawOrderId?': 'string',
        'status?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 6',
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({ address: 'string', coin: 'string', tag: 'string', url: 'string' }),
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
      type({
        coin: 'string',
        'network?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ data: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  data: type({
                    isLocked: type('boolean').describe('API trading function is locked or not'),
                    plannedRecoverTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe(
                        'If API trading function is locked, this is the planned recover time',
                      ),
                    triggerCondition: type({
                      GCR: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of GTC orders'),
                      IFER: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of FOK/IOC orders'),
                      UFR: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of orders'),
                    }),
                    indicators: type({
                      BTCUSDT: type(
                        type({
                          i: type('string').describe('Unfilled Ratio (UFR)'),
                          c: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe('Count of all orders'),
                          v: type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38)
                            .describe('Current UFR value'),
                          t: type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38)
                            .describe('Trigger UFR value'),
                        }),
                      ).array(),
                    }).describe('The indicators updated every 30 seconds'),
                    updateTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Total counts of exchange'),
                  userAssetDribblets: type(
                    type({
                      operateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      totalTransferedAmount: type('string').describe(
                        'Total transfered BNB amount for this exchange.',
                      ),
                      totalServiceChargeAmount: type('string').describe(
                        'Total service charge amount for this exchange.',
                      ),
                      transId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      userAssetDribbletDetails: type(
                        type({
                          transId: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          serviceChargeAmount: 'string',
                          amount: 'string',
                          operateTime: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          transferedAmount: 'string',
                          fromAsset: 'string',
                        }),
                      ).array(),
                    }),
                  ).array(),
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
      type({
        'accountType?': "'SPOT' | 'MARGIN'",
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  details: type(
                    type({
                      asset: 'string',
                      assetFullName: 'string',
                      amountFree: type('string').describe('Convertible amount'),
                      toBTC: type('string').describe('BTC amount'),
                      toBNB: type('string').describe('BNB amount(Not deducted commission fee'),
                      toBNBOffExchange: type('string').describe(
                        'BNB amount(Deducted commission fee',
                      ),
                      exchange: type('string').describe('Commission fee'),
                    }),
                  ).array(),
                  totalTransferBtc: 'string',
                  totalTransferBNB: 'string',
                  dribbletPercentage: type('string').describe('Commission fee'),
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
      type({
        'accountType?': "'SPOT' | 'MARGIN'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  totalServiceCharge: 'string',
                  totalTransfered: 'string',
                  transferResult: type(
                    type({
                      amount: 'string',
                      fromAsset: 'string',
                      operateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      serviceChargeAmount: 'string',
                      tranId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      transferedAmount: 'string',
                    }),
                  ).array(),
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
      type({
        asset: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'accountType?': "'SPOT' | 'MARGIN'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      id: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      amount: 'string',
                      asset: 'string',
                      divTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      enInfo: 'string',
                      tranId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'asset?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 500',
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  CTR: type({
                    minWithdrawAmount: 'string',
                    depositStatus: type('boolean').describe(
                      "deposit status (false if ALL of networks' are false)",
                    ),
                    withdrawFee: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    withdrawStatus: type('boolean').describe(
                      "withdrawStatus status (false if ALL of networks' are false)",
                    ),
                    depositTip: 'string',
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
      type({
        'asset?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({ symbol: 'string', makerCommission: 'string', takerCommission: 'string' }),
                ).array(),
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
      type({
        'symbol?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  rows: type(
                    type({
                      asset: 'string',
                      amount: 'string',
                      type: 'string',
                      status: 'string',
                      tranId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      timestamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        type: type.enumerated(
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
        ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fromSymbol?': 'string',
        'toSymbol?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  tranId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        type: type.enumerated(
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
        ),
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'fromSymbol?': 'string',
        'toSymbol?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    free: 'string',
                    locked: 'string',
                    freeze: 'string',
                    withdrawing: 'string',
                    btcValuation: 'string',
                  }),
                ).array(),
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
      type({
        'asset?': 'string',
        'needBtcValuation?': "'true' | 'false'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    free: 'string',
                    locked: 'string',
                    freeze: 'string',
                    withdrawing: 'string',
                    ipoable: 'string',
                    btcValuation: 'string',
                  }),
                ).array(),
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
      type({
        'asset?': 'string',
        'needBtcValuation?': "'true' | 'false'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  tranId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  status: 'string',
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
      type({
        clientTranId: 'string',
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        targetAsset: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  rows: type(
                    type({
                      tranId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      type: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      deductedAsset: 'string',
                      deductedAmount: 'string',
                      targetAsset: 'string',
                      targetAmount: 'string',
                      status: 'string',
                      accountType: 'string',
                    }),
                  ).array(),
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
      type({
        'tranId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'asset?': 'string',
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        endTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'accountType?': "'MAIN' | 'CARD'",
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  rows: type(
                    type({
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      tranId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      type: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      asset: 'string',
                      amount: 'string',
                      status: 'string',
                    }),
                  ).array(),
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
      type({
        'tranId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'clientTranId?': 'string',
        'asset?': 'string',
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        endTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  ipRestrict: 'boolean',
                  createTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  enableInternalTransfer: type('boolean').describe(
                    'This option authorizes this key to transfer funds between your master account and your sub account instantly',
                  ),
                  enableFutures: type('boolean').describe(
                    'API Key created before your futures account opened does not support futures API service',
                  ),
                  'enablePortfolioMarginTrading?': type('boolean').describe(
                    'API Key created before your activate portfolio margin does not support portfolio margin API service',
                  ),
                  enableVanillaOptions: type('boolean').describe(
                    'Authorizes this key to Vanilla options trading',
                  ),
                  permitsUniversalTransfer: type('boolean').describe(
                    "Authorizes this key to be used for a dedicated universal transfer API to transfer multiple supported currencies. Each business's own transfer API rights are not affected by this authorization",
                  ),
                  enableReading: 'boolean',
                  enableSpotAndMarginTrading: 'boolean',
                  enableWithdrawals: type('boolean').describe(
                    'This option allows you to withdraw via API. You must apply the IP Access Restriction filter in order to enable withdrawals',
                  ),
                  enableMargin: type('boolean').describe(
                    'This option can be adjusted after the Cross Margin account transfer is completed',
                  ),
                  tradingAuthorityExpirationTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Expiration time for spot and margin trading permission'),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  convertEnabled: 'boolean',
                  coins: 'string[]',
                  exchangeRates: type({ USDC: 'string', TUSD: 'string', USDP: 'string' }),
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
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        coin: 'string',
        enable: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(type({ email: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        subAccountString: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  subAccounts: type(
                    type({
                      email: 'string',
                      isFreeze: 'boolean',
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      isManagedSubAccount: 'boolean',
                      isAssetManagementSubAccount: 'boolean',
                    }),
                  ).array(),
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
      type({
        'email?': 'string',
        'isFreeze?': "'true' | 'false'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    from: 'string',
                    to: 'string',
                    asset: 'string',
                    qty: 'string',
                    status: 'string',
                    tranId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    time: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                ).array(),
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
      type({
        'fromEmail?': 'string',
        'toEmail?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  success: 'boolean',
                  futuresType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  transfers: type(
                    type({
                      from: 'string',
                      to: 'string',
                      asset: 'string',
                      qty: 'string',
                      tranId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        email: 'string',
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
            'application/json': { schema: resolver(type({ success: 'boolean', txnId: 'string' })) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        fromEmail: 'string',
        toEmail: 'string',
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  balances: type(
                    type({
                      asset: 'string',
                      free: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      locked: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  totalCount: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  masterAccountTotalAsset: 'string',
                  spotSubUserAssetBtcVoList: type(
                    type({ email: 'string', totalAsset: 'string' }),
                  ).array(),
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
      type({
        'email?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({ address: 'string', coin: 'string', tag: 'string', url: 'string' }),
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
      type({
        email: 'string',
        coin: 'string',
        'network?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    amount: 'string',
                    coin: 'string',
                    network: 'string',
                    status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    address: 'string',
                    addressTag: 'string',
                    txId: 'string',
                    insertTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    transferType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    confirmTimes: 'string',
                  }),
                ).array(),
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
      type({
        email: 'string',
        'coin?': 'string',
        'status?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({ code: 'string', message: 'string', data: 'boolean', success: 'boolean' }),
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
      type({
        'depositId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'txId?': 'string',
        'subAccountId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subUserId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({ activate: 'boolean', balance: 'string', walletName: 'string' }),
                ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer',
                  rows: type(
                    type({
                      clientTranId: 'string',
                      transferType: 'string',
                      asset: 'string',
                      amount: 'string',
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        email: 'string',
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        endTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': 'string',
        asset: 'string',
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    coin: 'string',
                    address: 'string',
                    isDefault: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  }),
                ).array(),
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
      type({
        coin: 'string',
        'network?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    delistTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    symbol: 'string[]',
                  }),
                ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    address: 'string',
                    addressTag: 'string',
                    coin: 'string',
                    name: 'string',
                    network: 'string',
                    origin: 'string',
                    originType: 'string',
                    whiteStatus: 'boolean',
                  }),
                ).array(),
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
                type({
                  vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  isMarginEnabled: type('boolean').describe('true or false for margin.'),
                  isFutureEnabled: type('boolean').describe('true or false for futures.'),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    email: 'string',
                    isSubUserEnabled: 'boolean',
                    isUserActive: 'boolean',
                    insertTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('sub account create time'),
                    isMarginEnabled: 'boolean',
                    isFutureEnabled: 'boolean',
                    mobile: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('user mobile number'),
                  }),
                ).array(),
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
      type({
        'email?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type({ email: 'string', isMarginEnabled: 'boolean' })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  email: 'string',
                  marginLevel: 'string',
                  totalAssetOfBtc: 'string',
                  totalLiabilityOfBtc: 'string',
                  totalNetAssetOfBtc: 'string',
                  marginTradeCoeffVo: type({
                    forceLiquidationBar: type('string').describe('Liquidation margin ratio'),
                    marginCallBar: type('string').describe('Margin call margin ratio'),
                    normalBar: type('string').describe('Initial margin ratio'),
                  }),
                  marginUserAssetVoList: type(
                    type({
                      asset: 'string',
                      borrowed: 'string',
                      free: 'string',
                      interest: 'string',
                      locked: 'string',
                      netAsset: 'string',
                    }),
                  ).array(),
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  totalAssetOfBtc: 'string',
                  totalLiabilityOfBtc: 'string',
                  totalNetAssetOfBtc: 'string',
                  subAccountList: type(
                    type({
                      email: 'string',
                      totalAssetOfBtc: 'string',
                      totalLiabilityOfBtc: 'string',
                      totalNetAssetOfBtc: 'string',
                    }),
                  ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type({ email: 'string', isFuturesEnabled: 'boolean' })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  email: 'string',
                  asset: 'string',
                  assets: type(
                    type({
                      asset: 'string',
                      initialMargin: 'string',
                      maintenanceMargin: 'string',
                      marginBalance: 'string',
                      maxWithdrawAmount: 'string',
                      openOrderInitialMargin: 'string',
                      positionInitialMargin: 'string',
                      unrealizedProfit: 'string',
                      walletBalance: 'string',
                    }),
                  ).array(),
                  canDeposit: 'boolean',
                  canTrade: 'boolean',
                  canWithdraw: 'boolean',
                  feeTier: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  maxWithdrawAmount: 'string',
                  totalInitialMargin: 'string',
                  totalMaintenanceMargin: 'string',
                  totalMarginBalance: 'string',
                  totalOpenOrderInitialMargin: 'string',
                  totalPositionInitialMargin: 'string',
                  totalUnrealizedProfit: 'string',
                  totalWalletBalance: 'string',
                  updateTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  totalInitialMargin: 'string',
                  totalMaintenanceMargin: 'string',
                  totalMarginBalance: 'string',
                  totalOpenOrderInitialMargin: 'string',
                  totalPositionInitialMargin: 'string',
                  totalUnrealizedProfit: 'string',
                  totalWalletBalance: 'string',
                  asset: 'string',
                  subAccountList: type(
                    type({
                      email: 'string',
                      totalInitialMargin: 'string',
                      totalMaintenanceMargin: 'string',
                      totalMarginBalance: 'string',
                      totalOpenOrderInitialMargin: 'string',
                      totalPositionInitialMargin: 'string',
                      totalUnrealizedProfit: 'string',
                      totalWalletBalance: 'string',
                      asset: 'string',
                    }),
                  ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    entryPrice: 'string',
                    leverage: type('string').describe('current initial leverage'),
                    maxNotional: type('string').describe(
                      'notional value limit of current initial leverage',
                    ),
                    liquidationPrice: 'string',
                    markPrice: 'string',
                    positionAmount: 'string',
                    symbol: 'string',
                    unrealizedProfit: 'string',
                  }),
                ).array(),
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ txnId: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        email: 'string',
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ txnId: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        email: 'string',
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ txnId: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        toEmail: 'string',
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ txnId: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    counterParty: 'string',
                    email: 'string',
                    type: type(
                      'number.integer >= -2147483648 & number.integer <= 2147483647',
                    ).describe('1 for transfer in, 2 for transfer out'),
                    asset: 'string',
                    qty: 'string',
                    fromAccountType: 'string',
                    toAccountType: 'string',
                    status: 'string',
                    tranId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    time: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                ).array(),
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
      type({
        'asset?': 'string',
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    tranId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    fromEmail: 'string',
                    toEmail: 'string',
                    asset: 'string',
                    amount: 'string',
                    fromAccountType: 'string',
                    toAccountType: 'string',
                    status: 'string',
                    createTimeStamp: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    clientTranId: 'string',
                  }),
                ).array(),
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
      type({
        'fromEmail?': 'string',
        'toEmail?': 'string',
        'clientTranId?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  tranId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  clientTranId: 'string',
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
      type({
        'fromEmail?': 'string',
        'toEmail?': 'string',
        fromAccountType: "'SPOT' | 'USDT_FUTURE' | 'COIN_FUTURE' | 'MARGIN' | 'ISOLATED_MARGIN'",
        toAccountType: "'SPOT' | 'USDT_FUTURE' | 'COIN_FUTURE' | 'MARGIN' | 'ISOLATED_MARGIN'",
        'clientTranId?': 'string',
        'symbol?': 'string',
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(SubAccountUSDTFuturesDetailsSchema).or(SubAccountCOINFuturesDetailsSchema),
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
      type({
        email: 'string',
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(SubAccountUSDTFuturesSummarySchema).or(SubAccountCOINFuturesSummarySchema),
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
      type({
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(SubAccountUSDTFuturesPositionRiskSchema).or(
                  SubAccountCOINFuturesPositionRiskSchema,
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
      type({
        email: 'string',
        futuresType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type({ email: 'string', enableBlvt: 'boolean' })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        email: 'string',
        enableBlvt: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  tranId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        toEmail: 'string',
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    coin: 'string',
                    name: 'string',
                    totalBalance: 'string',
                    availableBalance: 'string',
                    inOrder: 'string',
                    btcValue: 'string',
                  }),
                ).array(),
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  tranId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        fromEmail: 'string',
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'transferDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  msg: 'string',
                  snapshotVos: type(
                    type({
                      data: type({
                        balances: type(
                          type({ asset: 'string', free: 'string', locked: 'string' }),
                        ).array(),
                        totalAssetOfBtc: 'string',
                      }),
                      type: 'string',
                      updateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        email: 'string',
        type: 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  managerSubTransferHistoryVos: type(
                    type({
                      fromEmail: 'string',
                      fromAccountType: 'string',
                      toEmail: 'string',
                      toAccountType: 'string',
                      asset: 'string',
                      amount: 'string',
                      scheduledData: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      status: 'string',
                      tranId: 'number.integer',
                    }),
                  ).array(),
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
      type({
        email: 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'transfers?': 'string',
        'transferFunctionAccountType?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  managerSubTransferHistoryVos: type(
                    type({
                      fromEmail: 'string',
                      fromAccountType: 'string',
                      toEmail: 'string',
                      toAccountType: 'string',
                      asset: 'string',
                      amount: 'string',
                      scheduledData: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      status: 'string',
                      tranId: 'number.integer',
                    }),
                  ).array(),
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
      type({
        email: 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'transfers?': 'string',
        'transferFunctionAccountType?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  message: 'string',
                  snapshotVos: type(
                    type({
                      type: 'string',
                      updateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      data: type({
                        assets: type(
                          type({
                            asset: 'string',
                            marginBalance: type('number')
                              .atLeast(-3.4028234663852886e38)
                              .atMost(3.4028234663852886e38),
                            walletBalance: type('number')
                              .atLeast(-3.4028234663852886e38)
                              .atMost(3.4028234663852886e38),
                          }),
                        ).array(),
                        position: type(
                          type({
                            symbol: 'string',
                            entryPrice: type('number')
                              .atLeast(-3.4028234663852886e38)
                              .atMost(3.4028234663852886e38),
                            markPrice: type('number')
                              .atLeast(-3.4028234663852886e38)
                              .atMost(3.4028234663852886e38),
                            positionAmt: type('number')
                              .atLeast(-3.4028234663852886e38)
                              .atMost(3.4028234663852886e38),
                          }),
                        ).array(),
                      }),
                    }),
                  ).array(),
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  marginLevel: 'string',
                  totalAssetOfBtc: 'string',
                  totalLiabilityOfBtc: 'string',
                  totalNetAssetOfBtc: 'string',
                  userAssets: type(
                    type({
                      asset: 'string',
                      borrowed: 'string',
                      free: 'string',
                      interest: 'string',
                      locked: 'string',
                      netAsset: 'string',
                    }),
                  ).array(),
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer',
                  managerSubUserInfoVoList: type(
                    type({
                      rootUserId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      managersubUserId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      bindParentUserId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'email?': 'string',
                      insertTimeStamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      bindParentEmail: 'string',
                      isSubUserEnabled: 'boolean',
                      isUserActive: 'boolean',
                      isMarginEnabled: 'boolean',
                      isFutureEnabled: 'boolean',
                      isSignedLVTRiskAgreement: 'boolean',
                    }),
                  ).array(),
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
      type({
        email: 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({ coin: 'string', address: 'string', tag: 'string', url: 'string' }),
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
      type({
        email: 'string',
        coin: 'string',
        'network?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  count: 'number.integer',
                  managerSubTransferHistoryVos: type(
                    type({
                      fromEmail: 'string',
                      fromAccountType: 'string',
                      toEmail: 'string',
                      toAccountType: 'string',
                      asset: 'string',
                      amount: 'string',
                      scheduledData: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      status: 'string',
                      tranId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        transfers: "'FROM' | 'TO'",
        transferFunctionAccountType:
          "'SPOT' | 'MARGIN' | 'ISOLATED_MARGIN' | 'USDT_FUTURE' | 'COIN_FUTURE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  ipRestrict: 'string',
                  ipList: 'string[]',
                  updateTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  apiKey: 'string',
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
      type({
        email: 'string',
        subAccountApiKey: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  ipRestrict: 'string',
                  ipList: 'string[]',
                  updateTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  apiKey: 'string',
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
      type({
        email: 'string',
        subAccountApiKey: 'string',
        'ipAddress?': 'string',
        'thirdPartyName?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  recent30BtcTotal: 'string',
                  recent30BtcFuturesTotal: 'string',
                  recent30BtcMarginTotal: 'string',
                  recent30BusdTotal: 'string',
                  recent30BusdFuturesTotal: 'string',
                  recent30BusdMarginTotal: 'string',
                  tradeInfoVos: type(
                    type({
                      'userId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'btc?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'btcFutures?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'btcMargin?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'busd?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'busdFutures?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'busdMargin?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      'date?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type({ email: 'string', isEOptionsEnabled: 'boolean' })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  status: 'string',
                  ipList: 'string[]',
                  updateTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  apiKey: 'string',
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
      type({
        email: 'string',
        subAccountApiKey: 'string',
        status: 'string',
        'thirdPartyName?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  balances: type(
                    type({ asset: 'string', free: 'string', locked: 'string' }),
                  ).array(),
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
      type({
        email: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', type({ 'listenKey?': 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ listenKey: 'string' })) } },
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
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', type({ 'listenKey?': 'string' })),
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
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', type({ 'listenKey?': 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ listenKey: 'string' })) } },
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
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', type({ 'listenKey?': 'string' })),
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type(
                    type({
                      orderNo: 'string',
                      fiatCurrency: 'string',
                      indicatedAmount: 'string',
                      amount: 'string',
                      totalFee: 'string',
                      method: 'string',
                      status: type('string').describe(
                        'Processing, Failed, Successful, Finished, Refunding, Refunded, Refund Failed, Order Partial credit Stopped',
                      ),
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      updateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  success: 'boolean',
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
      type({
        transactionType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1',
          ),
        'beginTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rows?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type(
                    type({
                      orderNo: 'string',
                      sourceAmount: type('string').describe('Fiat trade amount'),
                      fiatCurrency: type('string').describe('Fiat token'),
                      obtainAmount: type('string').describe('Crypto trade amount'),
                      cryptoCurrency: type('string').describe('Crypto token'),
                      totalFee: type('string').describe('Trade fee'),
                      price: 'string',
                      status: type('string').describe('Processing, Completed, Failed, Refunded'),
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      updateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  success: 'boolean',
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
      type({
        transactionType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1',
          ),
        'beginTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rows?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    displayPriority: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    duration: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    interestPerLot: 'string',
                    interestRate: 'string',
                    lotSize: 'string',
                    lotsLowLimit: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    lotsPurchased: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    lotsUpLimit: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    maxLotsPerUser: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    needKyc: 'boolean',
                    projectId: 'string',
                    projectName: 'string',
                    status: 'string',
                    type: 'string',
                    withAreaLimitation: 'boolean',
                  }),
                ).array(),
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
      type({
        'asset?': 'string',
        type: "'ACTIVITY' | 'CUSTOMIZED_FIXED'",
        'status?': "'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'",
        'isSortAsc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': "'START_TIME' | 'LOT_SIZE' | 'INTEREST_RATE' | 'DURATION'",
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ purchaseId: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        projectId: 'string',
        lot: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    canTransfer: 'boolean',
                    createTimestamp: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    duration: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    endTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    interest: 'string',
                    interestRate: 'string',
                    lot: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    positionId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    principal: 'string',
                    projectId: 'string',
                    projectName: 'string',
                    purchaseTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    redeemDate: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    startTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    status: 'string',
                    type: 'string',
                  }),
                ).array(),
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
      type({
        asset: 'string',
        'projectId?': 'string',
        'status?': "'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  dailyPurchaseId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  success: 'boolean',
                  time: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        projectId: 'string',
        lot: 'string',
        'positionId?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type(
                    type({
                      algoName: 'string',
                      algoId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      poolIndex: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      unit: 'string',
                    }),
                  ).array(),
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type(
                    type({
                      coinName: 'string',
                      coinId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      poolIndex: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      algoId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      algoName: 'string',
                    }),
                  ).array(),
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type(
                    type({
                      workerName: type('string').describe('Mining Account name'),
                      type: type('string').describe('Type of hourly hashrate'),
                      hashrateDatas: type(
                        type({
                          time: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          hashrate: 'string',
                          reject: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe('Rejection Rate'),
                        }),
                      ).array(),
                    }),
                  ).array(),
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
      type({
        algo: 'string',
        userName: 'string',
        workerName: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type({
                    workerDatas: type(
                      type({
                        workerId: 'string',
                        workerName: 'string',
                        status: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Status：1 valid, 2 invalid, 3 no longer valid'),
                        hashRate: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Real-time rate'),
                        dayHashRate: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('24H Hashrate'),
                        rejectRate: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Real-time Rejection Rate'),
                        lastShareTime: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Last submission time'),
                      }),
                    ).array(),
                    totalNum: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    pageSize: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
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
      type({
        algo: 'string',
        userName: 'string',
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortColumn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'workerStatus?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type({
                    accountProfits: type(
                      type({
                        time: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Mining date'),
                        type: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe(
                            '0:Mining Wallet,5:Mining Address,7:Pool Savings,8:Transferred,31:Income Transfer ,32:Hashrate Resale-Mining Wallet 33:Hashrate Resale-Pool Savings',
                          ),
                        hashTransfer: type('number.integer').describe('Transferred Hashrate'),
                        transferAmount: type('number').describe('Transferred Income'),
                        dayHashRate: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Daily Hashrate'),
                        profitAmount: type('number').describe('Earnings Amount'),
                        coinName: type('string').describe('Coin Type'),
                        status: type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('Status：0:Unpaid, 1:Paying  2：Paid'),
                      }),
                    ).array(),
                    totalNum: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('Total Rows'),
                    pageSize: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('Rows per page'),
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
      type({
        algo: 'string',
        userName: 'string',
        'coin?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type({
                    otherProfits: type(
                      type({
                        time: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Mining date'),
                        coinName: type('string').describe('Coin Name'),
                        type: type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe(
                          '1: Merged Mining, 2: Activity Bonus, 3:Rebate 4:Smart Pool 6:Income Transfer 7:Pool Savings',
                        ),
                        profitAmount: 'number',
                        status: type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('0:Unpaid, 1:Paying  2：Paid'),
                      }),
                    ).array(),
                    totalNum: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('Total Rows'),
                    pageSize: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('Rows per page'),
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
      type({
        algo: 'string',
        userName: 'string',
        'coin?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type({
                    configDetails: type(
                      type({
                        configId: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Mining ID'),
                        poolUsername: type('string').describe('Transfer out of subaccount'),
                        toPoolUsername: type('string').describe('Transfer into subaccount'),
                        algoName: type('string').describe('Transfer algorithm'),
                        hashRate: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Transferred Hashrate quantity'),
                        startDay: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Start date'),
                        endDay: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('End date'),
                        status: type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('0 Processing, 1：Cancelled, 2：Terminated '),
                      }),
                    ).array(),
                    totalNum: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    pageSize: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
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
      type({
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type({
                    profitTransferDetails: type(
                      type({
                        poolUsername: type('string').describe('Transfer out of sub-account'),
                        toPoolUsername: type('string').describe('Transfer into subaccount'),
                        algoName: type('string').describe('Transfer algorithm'),
                        hashRate: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Transferred Hashrate quantity'),
                        day: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('Transfer date'),
                        amount: type('number').describe('Transfer income'),
                        coinName: 'string',
                      }),
                    ).array(),
                    totalNum: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    pageSize: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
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
      type({
        configId: 'string',
        userName: 'string',
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Mining Account'),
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
      type({
        userName: 'string',
        algo: 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        toPoolUser: 'string',
        hashRate: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: 'boolean',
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
      type({
        configId: 'string',
        userName: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type({
                    fifteenMinHashRate: 'string',
                    dayHashRate: 'string',
                    validNum: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    invalidNum: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    profitToday: type({ BTC: 'string', BSV: 'string', BCH: 'string' }),
                    profitYesterday: type({ BTC: 'string', BSV: 'string', BCH: 'string' }),
                    userName: 'string',
                    unit: 'string',
                    algo: 'string',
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
      type({
        algo: 'string',
        userName: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
                  data: type(
                    type({
                      type: 'string',
                      userName: 'string',
                      list: type(
                        type({
                          time: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          hashrate: 'string',
                          reject: 'string',
                        }),
                      ).array(),
                    }),
                  ).array(),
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
      type({
        algo: 'string',
        userName: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  msg: 'string',
                  data: type({
                    accountProfits: type(
                      type({
                        time: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        coinName: 'string',
                        type: type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('0:Referral 1:Refund 2:Rebate'),
                        puid: type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('puid'),
                        subName: type('string').describe('Mining account'),
                        amount: 'number',
                      }),
                    ).array(),
                    totalNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    pageSize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        algo: 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      asset: 'string',
                      tranId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      amount: 'string',
                      type: 'string',
                      timestamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      status: type('string').describe(
                        'one of PENDING (pending to execution), CONFIRMED (successfully transfered), FAILED (execution failed, nothing happened to your account);',
                      ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        asset: 'string',
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  tranId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        asset: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({ data: type(type({ day: 'string', url: 'string' })).array() }),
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
      type({
        symbol: 'string',
        dataType: "'T_DEPTH' | 'S_DEPTH'",
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  clientAlgoId: 'string',
                  success: 'boolean',
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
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
      type({
        symbol: 'string',
        side: "'SELL' | 'BUY'",
        'positionSide?': "'BOTH' | 'LONG' | 'SHORT'",
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        urgency: "'LOW' | 'MEDIUM' | 'HIGH'",
        'clientAlgoId?': 'string',
        'reduceOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limitPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  clientAlgoId: 'string',
                  success: 'boolean',
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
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
      type({
        symbol: 'string',
        side: "'SELL' | 'BUY'",
        'positionSide?': "'BOTH' | 'LONG' | 'SHORT'",
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        duration: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'clientAlgoId?': 'string',
        'reduceOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limitPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  algoId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  success: 'boolean',
                  code: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  msg: 'string',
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
      type({
        algoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'orders?': type(
                    type({
                      algoId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      symbol: 'string',
                      side: 'string',
                      positionSide: 'string',
                      totalQty: 'string',
                      executedQty: 'string',
                      executedAmt: 'string',
                      avgPrice: 'string',
                      clientAlgoId: 'string',
                      bookTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      endTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      algoStatus: 'string',
                      algoType: 'string',
                      urgency: 'string',
                    }),
                  ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  orders: type(
                    type({
                      algoId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      symbol: 'string',
                      side: 'string',
                      positionSide: 'string',
                      totalQty: 'string',
                      executedQty: 'string',
                      executedAmt: 'string',
                      avgPrice: 'string',
                      clientAlgoId: 'string',
                      bookTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      endTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      algoStatus: 'string',
                      algoType: 'string',
                      urgency: 'string',
                    }),
                  ).array(),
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
      type({
        'symbol?': 'string',
        'side?': "'SELL' | 'BUY'",
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  executedQty: 'string',
                  executedAmt: 'string',
                  subOrders: type(
                    type({
                      algoId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderStatus: 'string',
                      'executedQty?': 'string',
                      executedAmt: 'string',
                      feeAmt: 'string',
                      feeAsset: 'string',
                      bookTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      avgPrice: 'string',
                      side: 'string',
                      symbol: 'string',
                      subId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      timeInForce: 'string',
                      origQty: 'string',
                    }),
                  ).array(),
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
      type({
        algoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  clientAlgoId: 'string',
                  success: 'boolean',
                  code: 'number.integer',
                  msg: 'string',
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
      type({
        symbol: 'string',
        side: "'SELL' | 'BUY'",
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        duration: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'clientAlgoId?': 'string',
        'limitPrice?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  algoId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  success: 'boolean',
                  code: 'number.integer',
                  msg: 'string',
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
      type({
        algoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  orders: type(
                    type({
                      algoId: 'number.integer',
                      symbol: 'string',
                      side: 'string',
                      totalQty: 'string',
                      executedQty: 'string',
                      executedAmt: 'string',
                      avgPrice: 'string',
                      clientAlgoId: 'string',
                      bookTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      endTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      algoStatus: 'string',
                      algoType: 'string',
                      urgency: 'string',
                    }),
                  ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  orders: type(
                    type({
                      algoId: 'number.integer',
                      symbol: 'string',
                      side: 'string',
                      totalQty: 'string',
                      executedQty: 'string',
                      executedAmt: 'string',
                      avgPrice: 'string',
                      clientAlgoId: 'string',
                      bookTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      endTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      algoStatus: 'string',
                      algoType: 'string',
                      urgency: 'string',
                    }),
                  ).array(),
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
      type({
        symbol: 'string',
        side: "'SELL' | 'BUY'",
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  executedQty: 'string',
                  executedAmt: 'string',
                  subOrders: type(
                    type({
                      algoId: 'number.integer',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderStatus: 'string',
                      executedQty: 'string',
                      executedAmt: 'string',
                      feeAmt: 'string',
                      feeAsset: 'string',
                      bookTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      avgPrice: 'string',
                      side: 'string',
                      symbol: 'string',
                      subId: 'number.integer',
                      timeInForce: 'string',
                      origQty: 'string',
                    }),
                  ).array(),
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
      type({
        algoId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  uniMMR: type('string').describe(
                    'Classic Portfolio margin account maintenance margin rate',
                  ),
                  accountEquity: type('string').describe('Account equity, unit is USD'),
                  actualEquity: type('string').describe('Actual equity, unit is USD'),
                  accountMaintMargin: type('string').describe(
                    'Classic Portfolio margin account maintenance margin, unit is USD',
                  ),
                  accountStatus: type('string').describe(
                    'Classic Portfolio margin account status:"NORMAL", "MARGIN_CALL", "SUPPLY_MARGIN", "REDUCE_ONLY", "ACTIVE_LIQUIDATION", "FORCE_LIQUIDATION", "BANKRUPTED"',
                  ),
                  accountType: type('string').describe('PM_1 for classic PM, PM_2 for PM'),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type(type({ asset: 'string', collateralRate: 'string' })).array()),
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
                type(
                  type({
                    asset: 'string',
                    collateralInfo: type(
                      type({ tierFloor: 'string', tierCap: 'string', collateralRate: 'string' }),
                    ).array(),
                  }),
                ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
            'application/json': { schema: resolver(type({ asset: 'string', amount: 'string' })) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  tranId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'from?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    interest: 'string',
                    interestAccruedTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    interestRate: 'string',
                    principal: 'string',
                  }),
                ).array(),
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
      type({
        asset: 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    assetIndexPrice: 'string',
                    time: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                ).array(),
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
    validator('query', type({ 'asset?': 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ msg: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  tranId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        transferSide: "'TO_UM' | 'FROM_UM'",
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ autoRepay: 'boolean' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ msg: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        autoRepay: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ msg: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(type({ 'asset?': 'string', 'collateralRate?': 'string' })).array(),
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
          content: { 'application/json': { schema: resolver(type({ msg: 'string' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        asset: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    tokenName: 'string',
                    description: 'string',
                    underlying: 'string',
                    tokenIssued: 'string',
                    basket: 'string',
                    currentBaskets: type(
                      type({ symbol: 'string', amount: 'string', notionalValue: 'string' }),
                    ).array(),
                    nav: 'string',
                    realLeverage: 'string',
                    fundingRate: 'string',
                    dailyManagementFee: 'string',
                    purchaseFeePct: 'string',
                    dailyPurchaseLimit: 'string',
                    redeemFeePct: 'string',
                    dailyRedeemLimit: 'string',
                    timestamp: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                ).array(),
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
    validator('query', type({ 'tokenName?': 'string' })),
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
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  status: type('string').describe(
                    'S, P, and F for "success", "pending", and "failure"',
                  ),
                  tokenName: 'string',
                  amount: type('string').describe('subscribed token amount'),
                  cost: type('string').describe('subscription cost in usdt'),
                  timestamp: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        tokenName: 'string',
        cost: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  tokenName: 'string',
                  amount: type('string').describe('Subscription amount'),
                  nav: type('string').describe('NAV price of subscription'),
                  fee: type('string').describe('Subscription fee in usdt'),
                  totalCharge: type('string').describe('Subscription cost in usdt'),
                  timestamp: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'tokenName?': 'string',
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  status: type('string').describe(
                    'S, P, and F for "success", "pending", and "failure"',
                  ),
                  tokenName: 'string',
                  redeemAmount: type('string').describe('Redemption token amount'),
                  amount: type('string').describe('Redemption value in usdt'),
                  timestamp: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        tokenName: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    id: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    tokenName: 'string',
                    amount: type('string').describe('Redemption amount'),
                    nav: type('string').describe('NAV of redemption'),
                    fee: type('string').describe('Reemption fee'),
                    netProceed: type('string').describe('Net redemption value in usdt'),
                    timestamp: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                ).array(),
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
      type({
        'tokenName?': 'string',
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    tokenName: 'string',
                    userDailyTotalPurchaseLimit: type('string').describe('USDT'),
                    userDailyTotalRedeemLimit: type('string').describe('USDT'),
                  }),
                ).array(),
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
      type({
        'tokenName?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type(
                    type({
                      orderNumber: 'string',
                      advNo: 'string',
                      tradeType: 'string',
                      asset: 'string',
                      fiat: 'string',
                      fiatSymbol: 'string',
                      amount: type('string').describe('Quantity (in Crypto)'),
                      totalPrice: 'string',
                      unitPrice: type('string').describe('Unit Price (in Fiat)'),
                      orderStatus: type('string').describe(
                        'PENDING, TRADING, BUYER_PAYED, DISTRIBUTING, COMPLETED, IN_APPEAL, CANCELLED, CANCELLED_BY_SYSTEM',
                      ),
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      commission: type('string').describe('Transaction Fee (in Crypto)'),
                      counterPartNickName: 'string',
                      advertisementRole: 'string',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  success: 'boolean',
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
      type({
        tradeType: "'BUY' | 'SELL'",
        'startTimestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTimestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rows?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      loanCoin: 'string',
                      totalDebt: 'string',
                      residualInterest: 'string',
                      collateralAccountId: 'string',
                      collateralCoin: 'string',
                      collateralValue: type('string').describe(
                        'locked collateral value shown in USD value',
                      ),
                      'totalCollateralValueAfterHaircut?': 'string',
                      'lockedCollateralValue?': 'string',
                      currentLTV: 'string',
                      expirationTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      loanDate: 'string',
                      loanRate: 'string',
                      loanTerm: 'string',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'collateralAccountId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  loanCoin: 'string',
                  repayAmount: 'string',
                  remainingPrincipal: 'string',
                  remainingInterest: 'string',
                  collateralCoin: 'string',
                  currentLTV: 'string',
                  repayStatus: type('string').describe('Repaid, Repaying, Failed'),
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      loanCoin: 'string',
                      repayAmount: 'string',
                      collateralCoin: 'string',
                      repayStatus: type('string').describe('Repaid, Repaying, Failed'),
                      repayTime: 'string',
                      orderId: 'string',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      collateralAccountId: 'string',
                      collateralCoin: 'string',
                      collateralValue: type('string').describe(
                        'locked collateral value shown in USD value',
                      ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'collateralAccountId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  loanAccountId: 'string',
                  requestId: 'string',
                  loanCoin: 'string',
                  isFlexibleRate: 'string',
                  loanAmount: 'string',
                  collateralAccountId: 'string',
                  collateralCoin: 'string',
                  'loanTerm?': 'string',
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
      type({
        loanAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': 'string',
        loanAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        collateralAccountId: 'string',
        collateralCoin: 'string',
        isFlexibleRate: "'TRUE' | 'FALSE'",
        'loanTerm?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer',
                  rows: type(
                    type({
                      loanCoin: 'string',
                      _flexibleDailyInterestRate: 'string',
                      _flexibleYearlyInterestRate: 'string',
                      _30dDailyInterestRate: 'string',
                      _30dYearlyInterestRate: 'string',
                      _60dDailyInterestRate: 'string',
                      _60dYearlyInterestRate: 'string',
                      minLimit: 'string',
                      maxLimit: 'string',
                      vipLevel: 'number.integer',
                    }),
                  ).array(),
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
      type({
        'loanCoin?': 'string',
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      collateralCoin: 'string',
                      _1stCollateralRatio: 'string',
                      _1stCollateralRange: 'string',
                      _2ndCollateralRatio: 'string',
                      _2ndCollateralRange: 'string',
                      _3rdCollateralRatio: 'string',
                      _3rdCollateralRange: 'string',
                      _4thCollateralRatio: 'string',
                      _4thCollateralRange: 'string',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'collateralCoin?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer',
                  rows: type(
                    type({
                      loanAccountId: 'string',
                      orderId: 'string',
                      requestId: 'string',
                      loanCoin: 'string',
                      loanAmount: 'string',
                      collateralAccountId: 'string',
                      collateralCoin: 'string',
                      loanTerm: 'number.integer',
                      status: 'number.integer',
                    }),
                  ).array(),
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
      type({
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    flexibleDailyInterestRate: 'string',
                    flexibleYearlyInterestRate: 'string',
                    time: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                ).array(),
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
      type({
        'loanCoin?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  loanAccountId: 'string',
                  loanCoin: 'string',
                  loanAmount: 'string',
                  collateralAccountId: 'string',
                  collateralCoin: 'string',
                  loanTerm: 'string',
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanTerm?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    asset: 'string',
                    type: 'string',
                    amount: 'string',
                    timestamp: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    tranId: 'string',
                  }),
                ).array(),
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
      type({
        'asset?': 'string',
        'type?':
          "'borrowIn' | 'collateralSpent' | 'repayAmount' | 'collateralReturn' | 'addCollateral' | 'removeCollateral' | 'collateralReturnAfterLiquidation'",
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  loanCoin: 'string',
                  loanAmount: 'string',
                  collateralCoin: 'string',
                  collateralAmount: 'string',
                  hourlyInterestRate: 'string',
                  orderId: 'string',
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
      type({
        loanCoin: 'string',
        'loanAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        collateralCoin: 'string',
        'collateralAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        loanTerm: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      loanCoin: 'string',
                      initialLoanAmount: 'string',
                      hourlyInterestRate: 'string',
                      loanTerm: 'string',
                      collateralCoin: 'string',
                      initialCollateralAmount: 'string',
                      borrowTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      status: 'string',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      loanCoin: 'string',
                      totalDebt: 'string',
                      residualInterest: 'string',
                      collateralCoin: 'string',
                      collateralAmount: 'string',
                      currentLTV: 'string',
                      expirationTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type(RepaymentInfoSchema).or(RepaymentInfo2Schema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        orderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'collateralReturn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      loanCoin: 'string',
                      repayAmount: 'string',
                      collateralCoin: 'string',
                      collateralUsed: 'string',
                      collateralReturn: 'string',
                      repayType: 'string',
                      repayStatus: type('string').describe(
                        "'repayType': '1' // 1 for 'repay with borrowed coin', 2 for 'repay with collateral' 'repayStatus': 'Repaid' // Repaid, Repaying, Failed",
                      ),
                      repayTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  loanCoin: 'string',
                  collateralCoin: 'string',
                  direction: 'string',
                  amount: 'string',
                  currentLTV: 'string',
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
      type({
        orderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        direction: "'ADDITIONAL' | 'REDUCED'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      loanCoin: 'string',
                      collateralCoin: 'string',
                      direction: 'string',
                      amount: 'string',
                      preLTV: 'string',
                      afterLTV: 'string',
                      adjustTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      loanCoin: 'string',
                      _7dHourlyInterestRate: 'string',
                      _7dDailyInterestRate: 'string',
                      _14dHourlyInterestRate: 'string',
                      _14dDailyInterestRate: 'string',
                      _30dHourlyInterestRate: 'string',
                      _30dDailyInterestRate: 'string',
                      _90dHourlyInterestRate: 'string',
                      _90dDailyInterestRate: 'string',
                      _180dHourlyInterestRate: 'string',
                      _180dDailyInterestRate: 'string',
                      minLimit: 'string',
                      maxLimit: 'string',
                      vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'loanCoin?': 'string',
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      collateralCoin: 'string',
                      initialLTV: 'string',
                      marginCallLTV: 'string',
                      liquidationLTV: 'string',
                      maxLimit: 'string',
                      vipLevel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'collateralCoin?': 'string',
        'vipLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  loanCoin: 'string',
                  collateralCoin: 'string',
                  repayAmount: 'string',
                  rate: type('string').describe('rate of collateral coin/loan coin'),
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
      type({
        loanCoin: 'string',
        collateralCoin: 'string',
        repayAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      orderId: 'string',
                      collateralCoin: 'string',
                      preMarginCall: 'string',
                      afterMarginCall: 'string',
                      customizeTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'orderId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'collateralCoin?': 'string',
        marginCall: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  loanCoin: 'string',
                  loanAmount: 'string',
                  'collateralCoin?': 'string',
                  collateralAmount: 'string',
                  status: 'string',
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
      type({
        'loanCoin?': 'string',
        'loanAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'collateralCoin?': 'string',
        'collateralAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  rows: type(
                    type({
                      loanCoin: 'string',
                      totalDebt: 'string',
                      collateralCoin: 'string',
                      collateralAmount: 'string',
                      currentLTV: 'string',
                    }),
                  ).array(),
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
      type({
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer',
                  rows: type(
                    type({
                      loanCoin: 'string',
                      initialLoanAmount: 'string',
                      collateralCoin: 'string',
                      initialCollateralAmount: 'string',
                      borrowTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      status: 'string',
                    }),
                  ).array(),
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
      type({
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  loanCoin: 'string',
                  collateralCoin: 'string',
                  remainingDebt: 'string',
                  remainingCollateral: 'string',
                  fullRepayment: 'boolean',
                  currentLTV: 'string',
                  repayStatus: type('string').describe('Repaid, Repaying, Failed'),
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
      type({
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        repayAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'collateralReturn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fullRepayment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      loanCoin: 'string',
                      repayAmount: 'string',
                      collateralCoin: 'string',
                      collateralReturn: 'string',
                      repayStatus: 'string',
                      repayTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  loanCoin: 'string',
                  collateralCoin: 'string',
                  direction: 'string',
                  adjustmentAmount: 'string',
                  currentLTV: 'string',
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
      type({
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        adjustmentAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        direction: "'ADDITIONAL' | 'REDUCED'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      loanCoin: 'string',
                      collateralCoin: 'string',
                      direction: 'string',
                      collateralAmount: 'string',
                      preLTV: 'string',
                      afterLTV: 'string',
                      adjustTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'loanCoin?': 'string',
        'collateralCoin?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      loanCoin: 'string',
                      flexibleInterestRate: 'string',
                      flexibleMinLimit: 'string',
                      flexibleMaxLimit: 'string',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'loanCoin?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      collateralCoin: 'string',
                      initialLTV: 'string',
                      marginCallLTV: 'string',
                      liquidationLTV: 'string',
                      maxLimit: 'string',
                    }),
                  ).array(),
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        'collateralCoin?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type(
                    type({
                      orderType: type('string').describe(
                        'Enum：PAY(C2B Merchant Acquiring Payment), PAY_REFUND(C2B Merchant Acquiring Payment,refund), C2C(C2C Transfer Payment),CRYPTO_BOX(Crypto box), CRYPTO_BOX_RF(Crypto Box, refund), C2C_HOLDING(Transfer to new Binance user), C2C_HOLDING_RF(Transfer to new Binance user,refund), PAYOUT(B2C Disbursement Payment)',
                      ),
                      transactionId: 'string',
                      transactionTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      amount: type('string').describe(
                        'order amount(up to 8 decimal places), positive is income, negative is expenditure',
                      ),
                      currency: 'string',
                      walletType: 'number.integer',
                      walletTypes: 'number.integer[]',
                      fundsDetail: type(type({ currency: 'string', amount: 'string' })).array(),
                      payerInfo: type({
                        name: 'string',
                        type: 'string',
                        binanceId: 'string',
                        accountId: 'string',
                      }),
                      receiverInfo: type({
                        name: 'string',
                        type: 'string',
                        email: 'string',
                        binanceId: 'string',
                        accountId: 'string',
                        countryCode: 'string',
                        phoneNumber: 'string',
                        mobileCode: 'string',
                        'extend?': type(
                          type({
                            institutionName: 'string',
                            cardNumber: 'string',
                            digitalWalletId: 'string',
                          }),
                        ).array(),
                      }),
                    }),
                  ).array(),
                  success: 'boolean',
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    fromAsset: 'string',
                    toAsset: 'string',
                    fromAssetMinAmount: 'string',
                    fromAssetMaxAmount: 'string',
                    toAssetMinAmount: 'string',
                    toAssetMaxAmount: 'string',
                  }),
                ).array(),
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
    validator('query', type({ 'fromAsset?': 'string', 'toAsset?': 'string' })),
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
                type(
                  type({
                    asset: 'string',
                    fraction: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  }),
                ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  quoteId: 'string',
                  ratio: 'string',
                  inverseRatio: 'string',
                  validTimestamp: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  toAmount: 'string',
                  fromAmount: 'string',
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
      type({
        fromAsset: 'string',
        toAsset: 'string',
        'fromAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'toAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'validTime?': 'string',
        'walletType?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  orderId: 'string',
                  createTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  orderStatus: 'string',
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
      type({
        quoteId: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  orderId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  orderStatus: 'string',
                  fromAsset: 'string',
                  fromAmount: 'string',
                  toAsset: 'string',
                  toAmount: 'string',
                  ratio: 'string',
                  inverseRatio: 'string',
                  createTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'orderId?': 'string',
        'quoteId?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  orderId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  status: 'string',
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
      type({
        baseAsset: 'string',
        quoteAsset: 'string',
        limitPrice: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'baseAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quoteAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        side: "'SELL' | 'BUY'",
        'walletType?': "'SPOT' | 'FUNDING' | 'SPOT_FUNDING'",
        'expiredType?': "'1_D' | '3_D' | '7_D' | '30_D'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  orderId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  status: 'string',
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
      type({
        orderId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  list: type(
                    type({
                      quoteId: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderStatus: 'string',
                      fromAsset: 'string',
                      fromAmount: 'string',
                      toAsset: 'string',
                      toAmount: 'string',
                      ratio: 'string',
                      inverseRatio: 'string',
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      expiredTimestamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  list: type(
                    type({
                      quoteId: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      orderStatus: 'string',
                      fromAsset: 'string',
                      fromAmount: 'string',
                      toAsset: 'string',
                      toAmount: 'string',
                      ratio: type('string').describe('price ratio'),
                      inverseRatio: type('string').describe('inverse price'),
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  startTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  endTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  limit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  moreData: 'boolean',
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
      type({
        startTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        endTime: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  status: 'string',
                  type: 'string',
                  code: 'string',
                  data: type({
                    page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    totalRecords: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    totalPageNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    data: type(
                      type({
                        asset: 'string',
                        type: type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('rebate type：1 is commission rebate，2 is referral kickback'),
                        amount: 'string',
                        updateTime: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      }),
                    ).array(),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  list: type(
                    type({
                      orderNo: type('string').describe(
                        '0: purchase order, 1: sell order, 2: royalty income, 3: primary market order, 4: mint fee',
                      ),
                      tokens: type(
                        type({ network: 'string', tokenId: 'string', contractAddress: 'string' }),
                      ).array(),
                      tradeTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      tradeAmount: 'string',
                      tradeCurrency: 'string',
                    }),
                  ).array(),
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
      type({
        orderType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  list: type(
                    type({
                      network: 'string',
                      txID: 'number.integer | null',
                      contractAdrress: 'string',
                      tokenId: 'string',
                      timestamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  list: type(
                    type({
                      network: 'string',
                      txID: 'string',
                      contractAdrress: 'string',
                      tokenId: 'string',
                      timestamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      fee: 'number',
                      feeAsset: 'string',
                    }),
                  ).array(),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  list: type(
                    type({ network: 'string', contractAddress: 'string', tokenId: 'string' }),
                  ).array(),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type({
                    referenceNo: 'string',
                    code: 'string',
                    expiredTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  success: 'boolean',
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
      type({
        token: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type({
                    token: 'string',
                    amount: 'string',
                    referenceNo: 'string',
                    identityNo: 'string',
                  }),
                  success: 'boolean',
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
      type({
        code: 'string',
        'externalUid?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type({ valid: 'boolean', token: 'string', amount: 'string' }),
                  success: 'boolean',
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
      type({
        referenceNo: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({ code: 'string', message: 'string', data: 'string', success: 'boolean' }),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type({
                    referenceNo: 'string',
                    code: 'string',
                    expiredTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  success: 'boolean',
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
      type({
        baseToken: 'string',
        faceToken: 'string',
        baseTokenAmount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type({
                    'coin?': 'string',
                    'fromMin?': 'string',
                    'fromMax?': 'string',
                    referenceNo: 'unknown',
                    code: 'unknown',
                  }),
                  success: 'boolean',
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
      type({
        baseToken: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  'targetAssets?': 'string',
                  'autoInvestAssetList?': type(
                    type({
                      targetAsset: 'string',
                      roiAndDimensionTypeList: type(
                        type({
                          simulateRoi: 'string',
                          dimensionValue: 'string',
                          dimensionUnit: 'string',
                        }),
                      ).array(),
                    }),
                  ).array(),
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
      type({
        'targetAsset?': 'string',
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type(type({ date: 'string', simulateRoi: 'string' })).array()),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        targetAsset: 'string',
        hisRoiType: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
              schema: resolver(type({ targetAssets: 'string[]', sourceAssets: 'string[]' })),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  feeRate: 'string',
                  sourceAssets: type(
                    type({
                      sourceAsset: 'string',
                      assetMinAmount: 'string',
                      assetMaxAmount: 'string',
                      scale: 'string',
                      flexibleAmount: 'string',
                    }),
                  ).array(),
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
      type({
        'targetAsset?': 'string',
        'indexId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        usageType: 'string',
        'flexibleAllowedToUse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  planId: 'number.integer',
                  nextExecutionDateTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        sourceType: "'MAIN_SITE' | 'TR'",
        'requestId?': 'string',
        planType: "'SINGLE' | 'PORTFOLIO' | 'INDEX'",
        'IndexId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        subscriptionAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        subscriptionCycle:
          "'H1' | 'H4' | 'H8' | 'H12' | 'WEEKLY' | 'DAILY' | 'MONTHLY' | 'BI_WEEKLY'",
        'subscriptionStartDay?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subscriptionStartWeekday?': "'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN'",
        subscriptionStartTime: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        sourceAsset: 'string',
        'flexibleAllowedToUse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        details: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'targetAsset?': 'string',
              'percentage?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            }),
          ).array(),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  planId: 'number.integer',
                  nextExecutionDateTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        planId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        subscriptionAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        subscriptionCycle:
          "'H1' | 'H4' | 'H8' | 'H12' | 'WEEKLY' | 'DAILY' | 'MONTHLY' | 'BI_WEEKLY'",
        'subscriptionStartDay?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subscriptionStartWeekday?': "'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN'",
        subscriptionStartTime: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        sourceAsset: 'string',
        'flexibleAllowedToUse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'details?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'targetAsset?': 'string',
              'percentage?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            }),
          ).array(),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  planId: 'number.integer',
                  nextExecutionDateTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  status: 'string',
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
      type({
        planId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        status: "'ONGOING' | 'PAUSED' | 'REMOVED'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  planValueInUSD: 'string',
                  planValueInBTC: 'string',
                  pnlInUSD: 'string',
                  roi: 'string',
                  plan: type(
                    type({
                      planId: 'number.integer',
                      planType: 'string',
                      editAllowed: 'string',
                      creationDateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      firstExecutionDateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      nextExecutionDateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      status: 'string',
                      lastUpdatedDateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      targetAsset: 'string',
                      totalTargetAmount: 'string',
                      sourceAsset: 'string',
                      totalInvestedInUSD: 'string',
                      subscriptionAmount: 'string',
                      subscriptionCycle: 'string',
                      subscriptionStartDay: 'string',
                      subscriptionStartWeekday: 'string',
                      subscriptionStartTime: 'string',
                      sourceWallet: 'string',
                      flexibleAllowedToUse: 'string',
                      planValueInUSD: 'string',
                      pnlInUSD: 'string',
                      roi: 'string',
                    }),
                  ).array(),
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
      type({
        planType: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  'planValueInUSD?': 'string',
                  'planValueInBTC?': 'string',
                  'pnlInUSD?': 'string',
                  'roi?': 'string',
                  'plan?': type(
                    type({
                      planId: 'number.integer',
                      planType: 'string',
                      editAllowed: 'string',
                      flexibleAllowedToUse: 'string',
                      creationDateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      firstExecutionDateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      nextExecutionDateTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      status: 'string',
                      targetAsset: 'string',
                      sourceAsset: 'string',
                      totalInvestedInUSD: 'string',
                      planValueInUSD: 'string',
                      pnlInUSD: 'string',
                      roi: 'string',
                      details: type(
                        type({
                          targetAsset: 'string',
                          averagePriceInUSD: 'string',
                          totalInvestedInUSD: 'string',
                          purchasedAmount: 'string',
                          purchasedAmountUnit: 'string',
                          pnlInUSD: 'string',
                          roi: 'string',
                          percentage: 'string',
                          assetStatus: 'string',
                          availableAmount: 'string',
                          availableAmountUnit: 'string',
                          redeemedAmout: 'string',
                          redeemedAmoutUnit: 'string',
                          assetValueInUSD: 'string',
                        }),
                      ).array(),
                    }),
                  ).array(),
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
      type({
        'planId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'requestId?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    id: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    targetAsset: 'string',
                    planType: 'string',
                    planName: 'string',
                    planId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    transactionDateTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    transactionStatus: 'string',
                    failedType: 'string',
                    sourceAsset: 'string',
                    sourceAssetAmount: 'string',
                    targetAssetAmount: 'string',
                    sourceWallet: 'string',
                    flexibleUsed: 'string',
                    transactionFee: 'string',
                    transactionFeeUnit: 'string',
                    executionPrice: 'string',
                    executionType: 'string',
                    subscriptionCycle: 'string',
                  }),
                ).array(),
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
      type({
        'planId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'targetAsset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'planType?': "'SINGLE' | 'PORTFOLIO' | 'INDEX' | 'ALL'",
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  indexId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  indexName: 'string',
                  status: 'string',
                  assetAllocation: type(
                    type({ targetAsset: 'string', allocation: 'string' }),
                  ).array(),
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
      type({
        indexId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  indexId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  totalInvestedInUSD: 'string',
                  currentInvestedInUSD: type('string').describe('current invest'),
                  pnlInUSD: type('string').describe(
                    'PNL of the plan in USD based on current amount',
                  ),
                  roi: type('string').describe('ROI of the plan based on current amount'),
                  assetAllocation: type(
                    type({
                      targetAsset: type('string').describe('for pie chart'),
                      allocation: 'string',
                    }),
                  ).array(),
                  details: type(
                    type({
                      targetAsset: 'string',
                      averagePriceInUSD: type('string').describe(
                        'average price of the asset in USD',
                      ),
                      totalInvestedInUSD: type('string').describe(
                        'total source asset invested for this target asset in equivilent of USD',
                      ),
                      currentInvestedInUSD: type('string').describe('current invest'),
                      purchasedAmount: type('string').describe('purchased amount of target asset'),
                      pnlInUSD: type('string').describe('PNL denominated in USD'),
                      roi: type('string').describe('ROI calculated in decimal'),
                      percentage: type('string').describe(
                        "asset allocation in the plan. If it's single plan, then it's 100",
                      ),
                      availableAmount: 'string',
                      redeemedAmount: 'string',
                      assetValueInUSD: 'string',
                    }),
                  ).array(),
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
      type({
        indexId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  transactionId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  waitSecond: 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
      type({
        sourceType: 'string',
        'requestId?': 'string',
        subscriptionAmount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        sourceAsset: 'string',
        'flexibleAllowedToUse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'planId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'indexId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'details?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'targetAsset?': 'string',
              'percentage?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            }),
          ).array(),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  transactionId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  status: 'string',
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
      type({
        transactionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'requestId?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  redemptionId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        indexId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'requestId?': 'string',
        redemptionPercentage: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    indexId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    indexName: 'string',
                    redemptionId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    status: 'string',
                    asset: 'string',
                    amount: 'string',
                    redemptionDateTime: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    transactionFee: 'string',
                    transactionFeeUnit: 'string',
                  }),
                ).array(),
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
      type({
        requestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'asset?': 'string',
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    indexId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    indexName: 'string',
                    rebalanceId: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    status: 'string',
                    rebalanceFee: 'string',
                    rebalanceFeeUnit: 'string',
                    transactionDetails: type(
                      type({
                        asset: 'string',
                        transactionDateTime: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        rebalanceDirection: 'string',
                        rebalanceAmount: 'string',
                      }),
                    ).array(),
                  }),
                ).array(),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  success: 'boolean',
                  wbethAmount: 'string',
                  conversionRatio: type('string').describe('ETH amount per 1 WBETH'),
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
      type({
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  success: 'boolean',
                  arrivalTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  ethAmount: 'string',
                  conversionRatio: 'string',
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
      type({
        'asset?': 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      asset: 'string',
                      amount: 'string',
                      status: type('string').describe('PENDING, SUCCESS, FAILED'),
                      distributeAmount: 'string',
                      conversionRatio: 'string',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      arrivalTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      asset: 'string',
                      amount: 'string',
                      status: type('string').describe('PENDING, SUCCESS, FAILED'),
                      distributeAsset: 'string',
                      distributeAmount: 'string',
                      conversionRatio: 'string',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      asset: 'string',
                      holding: type('string').describe('BETH holding balance'),
                      amount: type('string').describe('Distributed rewards'),
                      annualPercentageRate: type('string').describe('0.5 means 50% here'),
                      status: 'string',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  leftStakingPersonalQuota: type('string').describe(
                    'Show min(Daily available limit, total personal staking quota)',
                  ),
                  leftRedemptionPersonalQuota: type('string').describe(
                    'Show min(Daily personal redeem quota, total redemption limit)',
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      annualPercentageRate: type('string').describe('BETH APR'),
                      exchangeRate: type('string').describe('BETH value per 1 WBETH'),
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  holdingInETH: 'string',
                  holdings: type({ wbethAmount: 'string', bethAmount: 'string' }),
                  thirtyDaysProfitInETH: 'string',
                  profit: type({ amountFromWBETH: 'string', amountFromBETH: 'string' }),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({ success: 'boolean', wbethAmount: 'string', exchangeRate: 'string' }),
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
      type({
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      fromAsset: 'string',
                      fromAmount: 'string',
                      toAsset: 'string',
                      toAmount: 'string',
                      exchangeRate: type('string').describe('BETH amount per 1 WBETH'),
                      status: type('string').describe('PENDING, SUCCESS, FAILED'),
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      fromAsset: 'string',
                      fromAmount: 'string',
                      toAsset: 'string',
                      toAmount: 'string',
                      exchangeRate: type('string').describe('BETH amount per 1 WBETH'),
                      status: type('string').describe('PENDING, SUCCESS, FAILED'),
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  estRewardsInETH: 'string',
                  rows: type(
                    type({
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      amountInETH: type('string').describe(
                        'Estimated rewards accrued within WBETH',
                      ),
                      holding: type('string').describe('WBETH holding balance'),
                      holdingInETH: 'string',
                      annualPercentageRate: 'string',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type({
                    isLeadTrader: 'boolean',
                    time: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  success: 'boolean',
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  code: 'string',
                  message: 'string',
                  data: type({ symbol: 'string', baseAsset: 'string', quoteAsset: 'string' }),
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      asset: 'string',
                      latestAnnualPercentageRate: 'string',
                      tierAnnualPercentageRate: type({ '0-5BTC': 'number', '5-10BTC': 'number' }),
                      airDropPercentageRate: 'string',
                      canPurchase: 'boolean',
                      canRedeem: 'boolean',
                      isSoldOut: 'boolean',
                      hot: 'boolean',
                      minPurchaseAmount: 'string',
                      productId: 'string',
                      subscriptionStartTime: 'string',
                      status: 'string',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'asset?': 'string',
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      projectId: 'string',
                      detail: type({
                        asset: 'string',
                        rewardAsset: 'string',
                        duration: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        renewable: 'boolean',
                        isSoldOut: 'boolean',
                        apr: 'string',
                        status: 'string',
                        subscriptionStartTime: 'string',
                        extraRewardAsset: 'string',
                        extraRewardAPR: 'string',
                      }),
                      quota: type({ totalPersonalQuota: 'string', minimum: 'string' }),
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'asset?': 'string',
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  purchaseId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  success: 'boolean',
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
      type({
        productId: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'autoSubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sourceAccount?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  purchaseId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  positionId: 'string',
                  success: 'boolean',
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
      type({
        projectId: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'autoSubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sourceAccount?': 'string',
        'redeemTo?': "'SPOT' | 'FLEXIBLE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  redeemId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  success: 'boolean',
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
      type({
        productId: 'string',
        'redeemAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'destAccount?': 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  redeemId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  success: 'boolean',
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
      type({
        positionId: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      totalAmount: 'string',
                      tierAnnualPercentageRate: type({ '0-5BTC': 'number', '5-10BTC': 'number' }),
                      latestAnnualPercentageRate: 'string',
                      yesterdayAirdropPercentageRate: 'string',
                      asset: 'string',
                      airDropAsset: 'string',
                      canRedeem: 'boolean',
                      collateralAmount: 'string',
                      productId: 'string',
                      yesterdayRealTimeRewards: 'string',
                      cumulativeBonusRewards: 'string',
                      cumulativeRealTimeRewards: 'string',
                      cumulativeTotalRewards: 'string',
                      autoSubscribe: 'boolean',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'asset?': 'string',
        'productId?': 'string',
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      positionId: 'string',
                      parentPositionId: 'string',
                      projectId: 'string',
                      asset: 'string',
                      amount: 'string',
                      purchaseTime: 'string',
                      duration: 'string',
                      accrualDays: 'string',
                      rewardAsset: 'string',
                      APY: 'string',
                      rewardAmt: type('string').describe('Earned amount'),
                      extraRewardAsset: type('string').describe(
                        'Rewards assets of extra staking type',
                      ),
                      extraRewardAPR: type('string').describe('APR of extra staking type'),
                      estExtraRewardAmt: type('string').describe(
                        'Rewards of extra staking type, distribute when order expires',
                      ),
                      nextPay: type('string').describe('Next estimated rewards payment'),
                      nextPayDate: type('string').describe('Next rewards payment date'),
                      payPeriod: type('string').describe('Payment cycle'),
                      redeemAmountEarly: type('string').describe('Early redemption amount'),
                      rewardsEndDate: type('string').describe('Rewards accrual end date'),
                      deliverDate: type('string').describe('Redemption arrival time'),
                      redeemPeriod: type('string').describe('Redemption interval'),
                      redeemingAmt: type('string').describe('Amount under redemption'),
                      redeemTo: type('string').describe(
                        'Redeem to Flexible product or Spot wallet',
                      ),
                      partialAmtDeliverDate: type('string').describe(
                        'Arrival time of partial redemption amount of order',
                      ),
                      canRedeemEarly: type('boolean').describe(
                        'When it is true, early redemption can be operated',
                      ),
                      canFastRedemption: type('boolean').describe(
                        'When it is true, fast redemption can be operated',
                      ),
                      autoSubscribe: type('boolean').describe(
                        'When it is true, auto staking can be operated',
                      ),
                      type: type('string').describe('Order type is auto subscribe or normal'),
                      status: 'string',
                      canReStake: 'boolean',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'asset?': 'string',
        'positionId?': 'string',
        'projectId?': 'string',
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  totalAmountInBTC: 'string',
                  totalAmountInUSDT: 'string',
                  totalFlexibleAmountInBTC: 'string',
                  totalFlexibleAmountInUSDT: 'string',
                  totalLockedInBTC: 'string',
                  totalLockedInUSDT: 'string',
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      amount: 'string',
                      asset: 'string',
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      purchaseId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      productId: 'string',
                      type: type('string').describe(
                        'AUTO for auto subscribe, NORMAL for normal subscription, CONVERT for Locked to Flexible, LOAN for flexible loan collateral, AI for Auto Invest subscribe, TRANSFER for Locked Savings to Flexible',
                      ),
                      sourceAccount: type('string').describe('SPOT, FUNDING, SPOTANDFUNDING'),
                      amtFromSpot: type('string').describe(
                        'Display if sourceAccount is SPOTANDFUNDING ',
                      ),
                      amtFromFunding: type('string').describe(
                        'Display if sourceAccount is SPOTANDFUNDING',
                      ),
                      status: type('string').describe('PURCHASING/SUCCESS/FAILED'),
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'productId?': 'string',
        'purchaseId?': 'string',
        'asset?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      positionId: 'string',
                      purchaseId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      projectId: 'string',
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      asset: 'string',
                      amount: 'string',
                      lockPeriod: 'string',
                      type: type('string').describe(
                        'NORMAL for normal subscription, AUTO for auto-subscription order, ACTIVITY for activity order, TRIAL for trial fund order, RESTAKE for restake order',
                      ),
                      sourceAccount: type('string').describe('SPOT, FUNDING, SPOTANDFUNDING'),
                      amtFromSpot: type('string').describe(
                        'Display if sourceAccount is SPOTANDFUNDING ',
                      ),
                      amtFromFunding: type('string').describe(
                        'Display if sourceAccount is SPOTANDFUNDING',
                      ),
                      status: type('string').describe('PURCHASING/SUCCESS/FAILED'),
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'purchaseId?': 'string',
        'asset?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      amount: 'string',
                      asset: 'string',
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      projectId: 'string',
                      redeemId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      destAccount: type('string').describe('SPOT, FUNDING'),
                      status: 'string',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'productId?': 'string',
        'redeemId?': 'string',
        'asset?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
                type({
                  rows: type(
                    type({
                      positionId: 'string',
                      redeemId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      asset: 'string',
                      lockPeriod: 'string',
                      amount: 'string',
                      originalAmount: 'string',
                      type: type('string').describe(
                        'MATURE for redeem to Spot Wallet, NEW_TRANSFERRED for redeem to Flexible product, AHEAD for early redemption',
                      ),
                      deliverDate: 'string',
                      lossAmount: type('string').describe('Loss of profit on early redemption'),
                      isComplete: 'boolean',
                      rewardAsset: 'string',
                      rewardAmt: 'string',
                      extraRewardAsset: 'string',
                      estExtraRewardAmt: 'string',
                      status: 'string',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'positionId?': 'string',
        'redeemId?': 'string',
        'asset?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      asset: 'string',
                      rewards: 'string',
                      projectId: 'string',
                      type: 'string',
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'productId?': 'string',
        'asset?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: 'string',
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
                type({
                  rows: type(
                    type({
                      positionId: 'string',
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      asset: 'string',
                      lockPeriod: 'string',
                      amount: 'string',
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'positionId?': 'string',
        'asset?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        productId: 'string',
        autoSubscribe: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        positionId: 'string',
        autoSubscribe: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
            'application/json': { schema: resolver(type({ leftPersonalQuota: 'string' })) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        productId: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
            'application/json': { schema: resolver(type({ leftPersonalQuota: 'string' })) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        projectId: 'string',
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  totalAmount: 'string',
                  rewardAsset: 'string',
                  airDropAsset: 'string',
                  estDailyBonusRewards: 'string',
                  estDailyRealTimeRewards: 'string',
                  estDailyAirdropRewards: 'string',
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
      type({
        productId: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type(
                  type({
                    rewardAsset: 'string',
                    totalRewardAmt: 'string',
                    extraRewardAsset: 'string',
                    estTotalExtraRewardAmt: 'string',
                    nextPay: 'string',
                    nextPayDate: 'string',
                    valueDate: 'string',
                    rewardsEndDate: 'string',
                    deliverDate: 'string',
                    nextSubscriptionDate: 'string',
                  }),
                ).array(),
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
      type({
        projectId: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'autoSubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized Request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        positionId: 'string',
        'redeemTo?': "'SPOT' | 'FLEXIBLE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      productId: 'string',
                      asset: 'string',
                      annualPercentageRate: 'string',
                      time: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        productId: 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  rows: type(
                    type({
                      amount: 'string',
                      productId: 'string',
                      asset: 'string',
                      createTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      type: 'string',
                      productName: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                  ).array(),
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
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
      type({
        'productId?': 'string',
        'startTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'endTime?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  list: type(
                    type({
                      id: 'string',
                      investCoin: 'string',
                      exercisedCoin: 'string',
                      strikePrice: 'string',
                      duration: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                      settleDate: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      purchaseDecimal:
                        'number.integer >= -2147483648 & number.integer <= 2147483647',
                      purchaseEndTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      canPurchase: 'boolean',
                      apr: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      minAmount: 'string',
                      maxAmount: 'string',
                      createTimestamp: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      optionType: 'string',
                      isAutoCompoundEnable: 'boolean',
                      autoCompoundPlanList: 'string[]',
                    }),
                  ).array(),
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
      type({
        optionType: "'CALL' | 'PUT'",
        exercisedCoin: 'string',
        investCoin: 'string',
        'pageSize?': 'string',
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  positionId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  investCoin: 'string',
                  exercisedCoin: 'string',
                  subscriptionAmount: 'string',
                  duration: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  autoCompoundPlan: type('string').describe(
                    "STANDARD, ADVANCED, this field won't display when autocompound is set to None",
                  ),
                  strikePrice: 'string',
                  settleDate: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  purchaseStatus: 'string',
                  apr: 'string',
                  orderId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  purchaseTime: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'optionType"?': 'string',
                  optionType: 'unknown',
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
      type({
        id: 'string',
        orderId: 'string',
        depositAmount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        autoCompoundPlan: "'NONE' | 'STANDARD' | 'ADVANCE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  total: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  list: type(
                    type({
                      id: 'string',
                      investCoin: 'string',
                      exercisedCoin: 'string',
                      subscriptionAmount: 'string',
                      strikePrice: 'string',
                      duration: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                      settleDate: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      purchaseStatus: 'string',
                      apr: 'string',
                      orderId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      purchaseEndTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      optionType: 'string',
                      autoCompoundPlan: 'string',
                    }),
                  ).array(),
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
      type({
        'status?':
          "'PENDING' | 'PURCHASE_SUCCESS' | 'SETTLED' | 'PURCHASE_FAIL' | 'REFUNDING' | 'REFUND_SUCCESS' | 'SETTLING'",
        'pageSize?': 'string',
        'pageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  totalAmountInBTC: type('string').describe('Total BTC amounts in Dual Investment'),
                  totalAmountInUSDT: type('string').describe(
                    'Total USDT equivalents in BTC in Dual Investment',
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
      type({
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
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
                type({
                  positionId: 'string',
                  autoCompoundPlan: type('string').describe('NONE, STANDARD, ADVANCED'),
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
      type({
        positionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        autoCompoundPlan: "'NONE' | 'STANDARD' | 'ADVANCE'",
        'recvWindow?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        signature: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
