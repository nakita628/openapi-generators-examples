import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountSchema = v.pipe(
  v.object({
    makerCommission: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [15] }),
    ),
    takerCommission: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [15] }),
    ),
    buyerCommission: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
    sellerCommission: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
    commissionRates: v.object({
      maker: v.pipe(v.string(), v.metadata({ examples: ['0.00150000'] })),
      taker: v.pipe(v.string(), v.metadata({ examples: ['0.00150000'] })),
      buyer: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      seller: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    }),
    canTrade: v.boolean(),
    canWithdraw: v.boolean(),
    canDeposit: v.boolean(),
    brokered: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    requireSelfTradePrevention: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    preventSor: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    updateTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [123456789] }),
    ),
    accountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
    balances: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        free: v.pipe(v.string(), v.metadata({ examples: ['4723846.89208129'] })),
        locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      }),
    ),
    permissions: v.array(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
    uid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [354937868] }),
    ),
  }),
  v.metadata({ ref: 'account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const OrderSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    origClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['msXkySR3u5uYwpvRMFsi3u'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    orderListId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unless OCO, value will be -1'),
      v.metadata({ examples: [-1] }),
    ),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] })),
    transactTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
    price: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
    side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
    selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
  }),
  v.metadata({ ref: 'order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const OcoOrderSchema = v.pipe(
  v.object({
    orderListId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1929] }),
    ),
    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['ALL_DONE'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['ALL_DONE'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['C3wyj4WVEktd7u9aVBRXcN'] })),
    transactionTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1574040868128] }),
    ),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    orders: v.pipe(
      v.array(
        v.object({
          symbol: v.string(),
          orderId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          clientOrderId: v.string(),
        }),
      ),
      v.metadata({
        examples: [
          [
            { symbol: 'BNBBTC', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
            { symbol: 'BNBBTC', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
          ],
        ],
      }),
    ),
    orderReports: v.pipe(
      v.array(
        v.object({
          symbol: v.string(),
          origClientOrderId: v.string(),
          orderId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          orderListId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          clientOrderId: v.string(),
          price: v.string(),
          origQty: v.string(),
          executedQty: v.string(),
          cummulativeQuoteQty: v.string(),
          status: v.string(),
          timeInForce: v.string(),
          type: v.string(),
          side: v.string(),
          stopPrice: v.string(),
          selfTradePreventionMode: v.string(),
          transactTime: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
      v.metadata({
        examples: [
          [
            {
              symbol: 'BNBBTC',
              origClientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa',
              orderId: 2,
              orderListId: 0,
              clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
              price: '1.00000000',
              origQty: '10.00000000',
              executedQty: '0.00000000',
              cummulativeQuoteQty: '0.00000000',
              status: 'CANCELED',
              timeInForce: 'GTC',
              type: 'STOP_LOSS_LIMIT',
              side: 'SELL',
              stopPrice: '1.00000000',
              transactTime: 1688005070874,
            },
            {
              symbol: 'BNBBTC',
              origClientOrderId: 'TXOvglzXuaubXAaENpaRCB',
              orderId: 3,
              orderListId: 0,
              clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
              price: '3.00000000',
              origQty: '10.00000000',
              executedQty: '0.00000000',
              cummulativeQuoteQty: '0.00000000',
              status: 'CANCELED',
              timeInForce: 'GTC',
              type: 'LIMIT_MAKER',
              side: 'SELL',
              selfTradePreventionMode: 'NONE',
              transactTime: 1688005070874,
            },
          ],
        ],
      }),
    ),
  }),
  v.metadata({ ref: 'ocoOrder' }),
)

export type OcoOrder = v.InferOutput<typeof OcoOrderSchema>

export const MarginOcoOrderSchema = v.pipe(
  v.object({
    orderListId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['ALL_DONE'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['ALL_DONE'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['C3wyj4WVEktd7u9aVBRXcN'] })),
    transactionTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1574040868128] }),
    ),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    orders: v.array(
      v.pipe(
        v.object({
          symbol: v.string(),
          orderId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          clientOrderId: v.string(),
        }),
        v.metadata({
          examples: [
            [
              { symbol: 'BNBUSDT', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
              { symbol: 'BNBUSDT', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
            ],
          ],
        }),
      ),
    ),
    orderReports: v.array(
      v.pipe(
        v.object({
          symbol: v.string(),
          origClientOrderId: v.string(),
          orderId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          orderListId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          clientOrderId: v.string(),
          price: v.string(),
          origQty: v.string(),
          executedQty: v.string(),
          cummulativeQuoteQty: v.string(),
          status: v.string(),
          timeInForce: v.string(),
          type: v.string(),
          side: v.string(),
          stopPrice: v.string(),
        }),
        v.metadata({
          examples: [
            [
              {
                symbol: 'BNBUSDT',
                origClientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa',
                orderId: 2,
                orderListId: 0,
                clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
                price: '1.00000000',
                origQty: '10.00000000',
                executedQty: '0.00000000',
                cummulativeQuoteQty: '0.00000000',
                status: 'CANCELED',
                timeInForce: 'GTC',
                type: 'STOP_LOSS_LIMIT',
                side: 'SELL',
                stopPrice: '1.00000000',
              },
              {
                symbol: 'BNBUSDT',
                origClientOrderId: 'TXOvglzXuaubXAaENpaRCB',
                orderId: 3,
                orderListId: 0,
                clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
                price: '3.00000000',
                origQty: '10.00000000',
                executedQty: '0.00000000',
                cummulativeQuoteQty: '0.00000000',
                status: 'CANCELED',
                timeInForce: 'GTC',
                type: 'LIMIT_MAKER',
                side: 'SELL',
              },
            ],
          ],
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'marginOcoOrder' }),
)

export type MarginOcoOrder = v.InferOutput<typeof MarginOcoOrderSchema>

export const OrderDetailsSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
    orderListId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unless OCO, value will be -1'),
      v.metadata({ examples: [-1] }),
    ),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['myOrder1'] })),
    price: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['1.0'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.0'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['0.0'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['NEW'] })),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
    side: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
    stopPrice: v.pipe(v.string(), v.metadata({ examples: ['0.0'] })),
    icebergQty: v.pipe(v.string(), v.metadata({ examples: ['0.0'] })),
    time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1499827319559] }),
    ),
    updateTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1499827319559] }),
    ),
    isWorking: v.boolean(),
    workingTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1499827319559] }),
    ),
    origQuoteOrderQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
    preventedMatchId: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    ),
    preventedQuantity: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1.200000'] }))),
  }),
  v.metadata({ ref: 'orderDetails' }),
)

export type OrderDetails = v.InferOutput<typeof OrderDetailsSchema>

export const OrderResponseAckSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    orderListId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [-1] }),
    ),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] })),
    transactTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
  }),
  v.metadata({ ref: 'orderResponseAck' }),
)

export type OrderResponseAck = v.InferOutput<typeof OrderResponseAckSchema>

export const OrderResponseResultSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    orderListId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [-1] }),
    ),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] })),
    transactTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
    price: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['MARKET'] })),
    side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
    strategyId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    strategyType: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1000000] }),
      ),
    ),
    workingTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
    selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
  }),
  v.metadata({ ref: 'orderResponseResult' }),
)

export type OrderResponseResult = v.InferOutput<typeof OrderResponseResultSchema>

export const OrderResponseFullSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    orderListId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [-1] }),
    ),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] })),
    transactTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
    price: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['MARKET'] })),
    side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
    strategyId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    strategyType: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1000000] }),
      ),
    ),
    workingTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
    selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
    fills: v.array(
      v.object({
        price: v.pipe(v.string(), v.metadata({ examples: ['4000.00000000'] })),
        qty: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
        commission: v.pipe(v.string(), v.metadata({ examples: ['4.00000000'] })),
        commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      }),
    ),
  }),
  v.metadata({ ref: 'orderResponseFull' }),
)

export type OrderResponseFull = v.InferOutput<typeof OrderResponseFullSchema>

export const MarginOrderSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    origClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['msXkySR3u5uYwpvRMFsi3u'] })),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] })),
    price: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['8.00000000'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['8.00000000'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['CANCELED'] })),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
    side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
  }),
  v.metadata({ ref: 'marginOrder' }),
)

export type MarginOrder = v.InferOutput<typeof MarginOrderSchema>

export const MarginOrderDetailSchema = v.pipe(
  v.object({
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['ZwfQzuDIGpceVhKW5DvCmO'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    icebergQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    isWorking: v.boolean(),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [213205622] }),
    ),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['0.30000000'] })),
    price: v.pipe(v.string(), v.metadata({ examples: ['0.00493630'] })),
    side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['NEW'] })),
    stopPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    isIsolated: v.boolean(),
    time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1562133008725] }),
    ),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
    updateTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1562133008725] }),
    ),
    selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
  }),
  v.metadata({ ref: 'marginOrderDetail' }),
)

export type MarginOrderDetail = v.InferOutput<typeof MarginOrderDetailSchema>

export const CanceledMarginOrderDetailSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.boolean(),
    origClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['E6APeyTJvkMvLMYMqu1KQ4'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [11] }),
    ),
    orderListId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [-1] }),
    ),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['pXLV6Hz6mprAcVYpVMTGgx'] })),
    price: v.pipe(v.string(), v.metadata({ examples: ['0.089853'] })),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['0.178622'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000000'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['0.000000'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['CANCELED'] })),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
    side: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
  }),
  v.metadata({ ref: 'canceledMarginOrderDetail' }),
)

export type CanceledMarginOrderDetail = v.InferOutput<typeof CanceledMarginOrderDetailSchema>

export const MarginOrderResponseAckSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] })),
    isIsolated: v.boolean(),
    transactTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
  }),
  v.metadata({ ref: 'marginOrderResponseAck' }),
)

export type MarginOrderResponseAck = v.InferOutput<typeof MarginOrderResponseAckSchema>

export const MarginOrderResponseResultSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] })),
    transactTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
    price: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['MARKET'] })),
    isIsolated: v.boolean(),
    side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
  }),
  v.metadata({ ref: 'marginOrderResponseResult' }),
)

export type MarginOrderResponseResult = v.InferOutput<typeof MarginOrderResponseResultSchema>

export const MarginOrderResponseFullSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] })),
    transactTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
    price: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['MARKET'] })),
    side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
    marginBuyBorrowAmount: v.pipe(
      v.number(),
      v.description('will not return if no margin trade happens'),
      v.metadata({ examples: [5] }),
    ),
    marginBuyBorrowAsset: v.pipe(
      v.string(),
      v.description('will not return if no margin trade happens'),
      v.metadata({ examples: ['BTC'] }),
    ),
    isIsolated: v.boolean(),
    fills: v.array(
      v.object({
        price: v.pipe(v.string(), v.metadata({ examples: ['4000.00000000'] })),
        qty: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
        commission: v.pipe(v.string(), v.metadata({ examples: ['4.00000000'] })),
        commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      }),
    ),
  }),
  v.metadata({ ref: 'marginOrderResponseFull' }),
)

export type MarginOrderResponseFull = v.InferOutput<typeof MarginOrderResponseFullSchema>

export const MarginTradeSchema = v.pipe(
  v.object({
    commission: v.pipe(v.string(), v.metadata({ examples: ['0.00006000'] })),
    commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    isBestMatch: v.boolean(),
    isBuyer: v.boolean(),
    isMaker: v.boolean(),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [28] }),
    ),
    price: v.pipe(v.string(), v.metadata({ examples: ['0.02000000'] })),
    qty: v.pipe(v.string(), v.metadata({ examples: ['1.02000000'] })),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    isIsolated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1507725176595] }),
    ),
  }),
  v.metadata({ ref: 'marginTrade' }),
)

export type MarginTrade = v.InferOutput<typeof MarginTradeSchema>

export const MarginTransferDetailsSchema = v.pipe(
  v.object({
    rows: v.array(
      v.object({
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.10000000'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['CONFIRMED'] })),
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1566898617000] }),
        ),
        txId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [5240372201] }),
        ),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ROLL_IN'] }))),
        transFrom: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        transTo: v.pipe(v.string(), v.metadata({ examples: ['ISOLATED_MARGIN'] })),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'marginTransferDetails' }),
)

export type MarginTransferDetails = v.InferOutput<typeof MarginTransferDetailsSchema>

export const IsolatedMarginAccountInfoSchema = v.pipe(
  v.object({
    assets: v.array(
      v.object({
        baseAsset: v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          borrowEnabled: v.boolean(),
          borrowed: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          free: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          interest: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          netAsset: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          netAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          repayEnabled: v.boolean(),
          totalAsset: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        }),
        quoteAsset: v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          borrowEnabled: v.boolean(),
          borrowed: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          free: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          interest: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          netAsset: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          netAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          repayEnabled: v.boolean(),
          totalAsset: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        }),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        isolatedCreated: v.boolean(),
        enabled: v.pipe(v.boolean(), v.description('true-enabled, false-disabled')),
        marginLevel: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        marginLevelStatus: v.pipe(
          v.string(),
          v.description(
            '"EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"',
          ),
          v.metadata({ examples: ['EXCESSIVE'] }),
        ),
        marginRatio: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        indexPrice: v.pipe(v.string(), v.metadata({ examples: ['10000.00000000'] })),
        liquidatePrice: v.pipe(v.string(), v.metadata({ examples: ['1000.00000000'] })),
        liquidateRate: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
        tradeEnabled: v.boolean(),
      }),
    ),
    totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
  }),
  v.metadata({ ref: 'isolatedMarginAccountInfo' }),
)

export type IsolatedMarginAccountInfo = v.InferOutput<typeof IsolatedMarginAccountInfoSchema>

export const BookTickerSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    bidPrice: v.pipe(v.string(), v.metadata({ examples: ['16.36240000'] })),
    bidQty: v.pipe(v.string(), v.metadata({ examples: ['256.78000000'] })),
    askPrice: v.pipe(v.string(), v.metadata({ examples: ['16.36450000'] })),
    askQty: v.pipe(v.string(), v.metadata({ examples: ['12.56000000'] })),
  }),
  v.metadata({ ref: 'bookTicker' }),
)

export type BookTicker = v.InferOutput<typeof BookTickerSchema>

export const BookTickerListSchema = v.pipe(
  v.array(BookTickerSchema),
  v.metadata({ ref: 'bookTickerList' }),
)

export type BookTickerList = v.InferOutput<typeof BookTickerListSchema>

export const PriceTickerSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    price: v.pipe(v.string(), v.metadata({ examples: ['0.17160000'] })),
  }),
  v.metadata({ ref: 'priceTicker' }),
)

export type PriceTicker = v.InferOutput<typeof PriceTickerSchema>

export const PriceTickerListSchema = v.pipe(
  v.array(PriceTickerSchema),
  v.metadata({ ref: 'priceTickerList' }),
)

export type PriceTickerList = v.InferOutput<typeof PriceTickerListSchema>

export const RepaymentInfoSchema = v.pipe(
  v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    remainingPrincipal: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
    remainingInterest: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    remainingCollateral: v.pipe(v.string(), v.metadata({ examples: ['5.253'] })),
    currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.25'] })),
    repayStatus: v.pipe(v.string(), v.metadata({ examples: ['Repaying'] })),
  }),
  v.metadata({ ref: 'repaymentInfo' }),
)

export type RepaymentInfo = v.InferOutput<typeof RepaymentInfoSchema>

export const RepaymentInfo2Schema = v.pipe(
  v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    repayStatus: v.pipe(v.string(), v.metadata({ examples: ['Repaying'] })),
  }),
  v.metadata({ ref: 'repaymentInfo2' }),
)

export type RepaymentInfo2 = v.InferOutput<typeof RepaymentInfo2Schema>

export const TickerSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    priceChange: v.pipe(v.string(), v.metadata({ examples: ['0.17160000'] })),
    priceChangePercent: v.pipe(v.string(), v.metadata({ examples: ['1.060'] })),
    prevClosePrice: v.pipe(v.string(), v.metadata({ examples: ['16.35920000'] })),
    lastPrice: v.pipe(v.string(), v.metadata({ examples: ['27.84000000'] })),
    bidPrice: v.pipe(v.string(), v.metadata({ examples: ['16.34488284'] })),
    bidQty: v.pipe(v.string(), v.metadata({ examples: ['16.34488284'] })),
    askPrice: v.pipe(v.string(), v.metadata({ examples: ['16.35920000'] })),
    askQty: v.pipe(v.string(), v.metadata({ examples: ['25.06000000'] })),
    openPrice: v.pipe(v.string(), v.metadata({ examples: ['16.18760000'] })),
    highPrice: v.pipe(v.string(), v.metadata({ examples: ['16.55000000'] })),
    lowPrice: v.pipe(v.string(), v.metadata({ examples: ['16.16940000'] })),
    volume: v.pipe(v.string(), v.metadata({ examples: ['1678279.95000000'] })),
    quoteVolume: v.pipe(v.string(), v.metadata({ examples: ['27431289.14792300'] })),
    openTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1592808788637] }),
    ),
    closeTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1592895188637] }),
    ),
    firstId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [62683296] }),
    ),
    lastId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [62739253] }),
    ),
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [55958] }),
    ),
  }),
  v.metadata({ ref: 'ticker' }),
)

export type Ticker = v.InferOutput<typeof TickerSchema>

export const TickerListSchema = v.pipe(v.array(TickerSchema), v.metadata({ ref: 'tickerList' }))

export type TickerList = v.InferOutput<typeof TickerListSchema>

export const DayTickerSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    priceChange: v.pipe(
      v.string(),
      v.description('Absolute price change'),
      v.metadata({ examples: ['-83.13000000'] }),
    ),
    priceChangePercent: v.pipe(
      v.string(),
      v.description('Relative price change in percent'),
      v.metadata({ examples: ['-0.317'] }),
    ),
    weightedAvgPrice: v.pipe(
      v.string(),
      v.description('quoteVolume / volume'),
      v.metadata({ examples: ['26234.58803036'] }),
    ),
    openPrice: v.pipe(v.string(), v.metadata({ examples: ['26304.80000000'] })),
    highPrice: v.pipe(v.string(), v.metadata({ examples: ['26397.46000000'] })),
    lowPrice: v.pipe(v.string(), v.metadata({ examples: ['26088.34000000'] })),
    lastPrice: v.pipe(v.string(), v.metadata({ examples: ['26221.67000000'] })),
    volume: v.pipe(
      v.string(),
      v.description('Volume in base asset'),
      v.metadata({ examples: ['18495.35066000'] }),
    ),
    quoteVolume: v.pipe(
      v.string(),
      v.description('Volume in quote asset'),
      v.metadata({ examples: ['485217905.04210480'] }),
    ),
    openTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1695686400000] }),
    ),
    closeTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1695772799999] }),
    ),
    firstId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Trade ID of the first trade in the interval'),
      v.metadata({ examples: [3220151555] }),
    ),
    lastId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Trade ID of the last trade in the interval'),
      v.metadata({ examples: [3220849281] }),
    ),
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of trades in the interval'),
      v.metadata({ examples: [697727] }),
    ),
  }),
  v.metadata({ ref: 'dayTicker' }),
)

export type DayTicker = v.InferOutput<typeof DayTickerSchema>

export const DayTickerListSchema = v.pipe(
  v.array(DayTickerSchema),
  v.metadata({ ref: 'dayTickerList' }),
)

export type DayTickerList = v.InferOutput<typeof DayTickerListSchema>

export const MyTradeSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Trade id'),
      v.metadata({ examples: [28457] }),
    ),
    orderId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [100234] }),
    ),
    orderListId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [-1] }),
    ),
    price: v.pipe(v.string(), v.description('Price'), v.metadata({ examples: ['4.00000100'] })),
    qty: v.pipe(
      v.string(),
      v.description('Amount of base asset'),
      v.metadata({ examples: ['12.00000000'] }),
    ),
    quoteQty: v.pipe(
      v.string(),
      v.description('Amount of quote asset'),
      v.metadata({ examples: ['48.000012'] }),
    ),
    commission: v.pipe(v.string(), v.metadata({ examples: ['10.10000000'] })),
    commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Trade timestamp'),
      v.metadata({ examples: [1499865549590] }),
    ),
    isBuyer: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    isMaker: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    isBestMatch: v.boolean(),
  }),
  v.metadata({ ref: 'myTrade' }),
)

export type MyTrade = v.InferOutput<typeof MyTradeSchema>

export const TransactionSchema = v.pipe(
  v.object({
    tranId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('transaction id'),
      v.metadata({ examples: [345196462] }),
    ),
  }),
  v.metadata({ ref: 'transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TradeSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('trade id'),
      v.metadata({ examples: [345196462] }),
    ),
    price: v.pipe(v.string(), v.description('price'), v.metadata({ examples: ['9638.99000000'] })),
    qty: v.pipe(
      v.string(),
      v.description('amount of base asset'),
      v.metadata({ examples: ['0.02077200'] }),
    ),
    quoteQty: v.pipe(
      v.string(),
      v.description('amount of quote asset'),
      v.metadata({ examples: ['0.02077200'] }),
    ),
    time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Trade executed timestamp, as same as `T` in the stream'),
      v.metadata({ examples: [1592887772684] }),
    ),
    isBuyerMaker: v.boolean(),
    isBestMatch: v.boolean(),
  }),
  v.metadata({ ref: 'trade' }),
)

export type Trade = v.InferOutput<typeof TradeSchema>

export const AggTradeSchema = v.pipe(
  v.object({
    a: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Aggregate tradeId'),
      v.metadata({ examples: [26129] }),
    ),
    p: v.pipe(v.string(), v.description('Price'), v.metadata({ examples: ['0.01633102'] })),
    q: v.pipe(v.string(), v.description('Quantity'), v.metadata({ examples: ['4.70443515'] })),
    f: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('First tradeId'),
      v.metadata({ examples: [27781] }),
    ),
    l: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Last tradeId'),
      v.metadata({ examples: [27781] }),
    ),
    T: v.pipe(v.boolean(), v.description('Timestamp'), v.metadata({ examples: [1498793709153] })),
    m: v.pipe(v.boolean(), v.description('Was the buyer the maker?')),
    M: v.pipe(v.boolean(), v.description('Was the trade the best price match?')),
  }),
  v.metadata({ ref: 'aggTrade' }),
)

export type AggTrade = v.InferOutput<typeof AggTradeSchema>

export const BnbBurnStatusSchema = v.pipe(
  v.object({
    spotBNBBurn: v.boolean(),
    interestBNBBurn: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
  v.metadata({ ref: 'bnbBurnStatus' }),
)

export type BnbBurnStatus = v.InferOutput<typeof BnbBurnStatusSchema>

export const SnapshotSpotSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [200] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    snapshotVos: v.array(
      v.object({
        data: v.object({
          balances: v.array(
            v.object({
              asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
              free: v.pipe(v.string(), v.metadata({ examples: ['0.2'] })),
              locked: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
            }),
          ),
          totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.09905021'] })),
        }),
        type: v.pipe(v.string(), v.metadata({ examples: ['spot'] })),
        updateTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1576281599000] }),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'snapshotSpot' }),
)

export type SnapshotSpot = v.InferOutput<typeof SnapshotSpotSchema>

export const SnapshotMarginSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [200] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    snapshotVos: v.array(
      v.object({
        data: v.object({
          marginLevel: v.pipe(v.string(), v.metadata({ examples: ['2748.02909813'] })),
          totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00274803'] })),
          totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00000100'] })),
          totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00274750'] })),
          userAssets: v.array(
            v.object({
              asset: v.pipe(v.string(), v.metadata({ examples: ['XRP'] })),
              borrowed: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
              free: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
              interest: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
              locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
              netAsset: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
            }),
          ),
        }),
        type: v.pipe(v.string(), v.metadata({ examples: ['margin'] })),
        updateTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1576281599000] }),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'snapshotMargin' }),
)

export type SnapshotMargin = v.InferOutput<typeof SnapshotMarginSchema>

export const SnapshotFuturesSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [200] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    snapshotVos: v.array(
      v.object({
        data: v.object({
          assets: v.array(
            v.object({
              asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
              marginBalance: v.pipe(v.string(), v.metadata({ examples: ['118.99782335'] })),
              walletBalance: v.pipe(v.string(), v.metadata({ examples: ['120.23811389'] })),
            }),
          ),
          position: v.array(
            v.object({
              entryPrice: v.pipe(v.string(), v.metadata({ examples: ['7130.41000000'] })),
              markPrice: v.pipe(v.string(), v.metadata({ examples: ['7257.66239673'] })),
              positionAmt: v.pipe(v.string(), v.metadata({ examples: ['0.01000000'] })),
              symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
              unRealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['1.24029054'] })),
            }),
          ),
        }),
        type: v.pipe(v.string(), v.metadata({ examples: ['futures'] })),
        updateTime: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1576281599000] }),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'snapshotFutures' }),
)

export type SnapshotFutures = v.InferOutput<typeof SnapshotFuturesSchema>

export const SubAccountUSDTFuturesDetailsSchema = v.pipe(
  v.object({
    futureAccountResp: v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['abc@test.com'] })),
      assets: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          initialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          maintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          marginBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
          maxWithdrawAmount: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
          openOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          positionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          unrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          walletBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
        }),
      ),
      canDeposit: v.boolean(),
      canTrade: v.boolean(),
      canWithdraw: v.boolean(),
      feeTier: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [2] }),
      ),
      maxWithdrawAmount: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
      totalInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalMaintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalMarginBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
      totalOpenOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalPositionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalUnrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      totalWalletBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
      updateTime: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1576756674610] }),
      ),
    }),
  }),
  v.metadata({ ref: 'subAccountUSDTFuturesDetails' }),
)

export type SubAccountUSDTFuturesDetails = v.InferOutput<typeof SubAccountUSDTFuturesDetailsSchema>

export const SubAccountCOINFuturesDetailsSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['abc@test.com'] })),
    assets: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        initialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        maintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        marginBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
        maxWithdrawAmount: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
        openOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        positionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        unrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        walletBalance: v.pipe(v.string(), v.metadata({ examples: ['0.88308000'] })),
      }),
    ),
    canDeposit: v.boolean(),
    canTrade: v.boolean(),
    canWithdraw: v.boolean(),
    feeTier: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [2] }),
    ),
    updateTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1598959682001] }),
    ),
  }),
  v.metadata({ ref: 'subAccountCOINFuturesDetails' }),
)

export type SubAccountCOINFuturesDetails = v.InferOutput<typeof SubAccountCOINFuturesDetailsSchema>

export const SubAccountUSDTFuturesSummarySchema = v.pipe(
  v.object({
    futureAccountSummaryResp: v.object({
      totalInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.83137400'] })),
      totalMaintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.41568700'] })),
      totalMarginBalance: v.pipe(v.string(), v.metadata({ examples: ['23.03235621'] })),
      totalOpenOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
      totalPositionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.83137400'] })),
      totalUnrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.03219710'] })),
      totalWalletBalance: v.pipe(v.string(), v.metadata({ examples: ['22.15879444'] })),
      asset: v.pipe(
        v.string(),
        v.description('The sum of BUSD and USDT'),
        v.metadata({ examples: ['USD'] }),
      ),
      subAccountList: v.array(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
          totalInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
          totalMaintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          totalMarginBalance: v.pipe(v.string(), v.metadata({ examples: ['22.12659734'] })),
          totalOpenOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
          totalPositionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          totalUnrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          totalWalletBalance: v.pipe(v.string(), v.metadata({ examples: ['22.12659734'] })),
          asset: v.pipe(
            v.string(),
            v.description('The sum of BUSD and USDT'),
            v.metadata({ examples: ['USD'] }),
          ),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'subAccountUSDTFuturesSummary' }),
)

export type SubAccountUSDTFuturesSummary = v.InferOutput<typeof SubAccountUSDTFuturesSummarySchema>

export const SubAccountCOINFuturesSummarySchema = v.pipe(
  v.object({
    deliveryAccountSummaryResp: v.object({
      totalMarginBalanceOfBTC: v.pipe(v.string(), v.metadata({ examples: [25.03221121] })),
      totalUnrealizedProfitOfBTC: v.pipe(v.string(), v.metadata({ examples: [0.1223341] })),
      totalWalletBalanceOfBTC: v.pipe(v.string(), v.metadata({ examples: [22.15879444] })),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      subAccountList: v.array(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
          totalMarginBalance: v.pipe(v.string(), v.metadata({ examples: [22.12659734] })),
          totalUnrealizedProfit: v.pipe(v.string(), v.metadata({ examples: [0] })),
          totalWalletBalance: v.pipe(v.string(), v.metadata({ examples: [22.12659734] })),
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'subAccountCOINFuturesSummary' }),
)

export type SubAccountCOINFuturesSummary = v.InferOutput<typeof SubAccountCOINFuturesSummarySchema>

export const SubAccountUSDTFuturesPositionRiskSchema = v.pipe(
  v.object({
    futurePositionRiskVos: v.array(
      v.object({
        entryPrice: v.pipe(v.string(), v.metadata({ examples: ['9975.12000'] })),
        leverage: v.pipe(
          v.string(),
          v.description('current initial leverage'),
          v.metadata({ examples: ['50'] }),
        ),
        maxNotional: v.pipe(
          v.string(),
          v.description('notional value limit of current initial leverage'),
          v.metadata({ examples: ['1000000'] }),
        ),
        liquidationPrice: v.pipe(v.string(), v.metadata({ examples: ['7963.54'] })),
        markPrice: v.pipe(v.string(), v.metadata({ examples: ['9973.50770517'] })),
        positionAmount: v.pipe(v.string(), v.metadata({ examples: ['0.010'] })),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        unrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['-0.01612295'] })),
      }),
    ),
  }),
  v.metadata({ ref: 'subAccountUSDTFuturesPositionRisk' }),
)

export type SubAccountUSDTFuturesPositionRisk = v.InferOutput<
  typeof SubAccountUSDTFuturesPositionRiskSchema
>

export const SubAccountCOINFuturesPositionRiskSchema = v.pipe(
  v.object({
    deliveryPositionRiskVos: v.array(
      v.object({
        entryPrice: v.pipe(v.string(), v.metadata({ examples: ['9975.12000'] })),
        markPrice: v.pipe(v.string(), v.metadata({ examples: ['9973.50770517'] })),
        leverage: v.pipe(v.string(), v.metadata({ examples: ['20'] })),
        isolated: v.pipe(v.string(), v.metadata({ examples: [false] })),
        isolatedWallet: v.pipe(v.string(), v.metadata({ examples: ['9973.50770517'] })),
        isolatedMargin: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        isAutoAddMargin: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
        positionSide: v.pipe(v.string(), v.metadata({ examples: ['BOTH'] })),
        positionAmount: v.pipe(v.string(), v.metadata({ examples: ['1.230'] })),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSD_201225'] })),
        unrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['-0.01612295'] })),
      }),
    ),
  }),
  v.metadata({ ref: 'subAccountCOINFuturesPositionRisk' }),
)

export type SubAccountCOINFuturesPositionRisk = v.InferOutput<
  typeof SubAccountCOINFuturesPositionRiskSchema
>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error code'),
    ),
    msg: v.pipe(
      v.string(),
      v.description('Error message'),
      v.metadata({ examples: ['error message'] }),
    ),
  }),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const GetCrossMargingTransferHistoryTypeParamsSchema = resolver(
  v.picklist(['ROLL_IN', 'ROLL_OUT']),
)
export const SpotBNBBurnParamsSchema = resolver(
  v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
)
export const InterestBNBBurnParamsSchema = resolver(
  v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['false'] })),
)
export const DepositHistoryParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
)
export const WithdrawHistoryParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0, maximum: 6 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(0),
    v.maxValue(6),
  ),
)
export const QueryConvertTransferParamsSchema = resolver(v.picklist(['MAIN', 'CARD']))
export const QuerySubAccountListParamsSchema = resolver(v.picklist(['true', 'false']))
export const AssetParamsSchema = resolver(v.pipe(v.string(), v.metadata({ examples: ['BTC'] })))
export const AmountParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: ['1.01'] }),
  ),
)
export const CurrentParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const OptionalCoinParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
)
export const CoinParamsSchema = resolver(v.pipe(v.string(), v.metadata({ examples: ['BNB'] })))
export const SideParamsSchema = resolver(
  v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
)
export const OptionalSideParamsSchema = resolver(
  v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
)
export const PositionSideParamsSchema = resolver(
  v.pipe(v.picklist(['BOTH', 'LONG', 'SHORT']), v.metadata({ examples: ['BOTH'] })),
)
export const SizeParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    v.metadata({ examples: [100] }),
  ),
)
export const SymbolParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
)
export const OptionalSymbolParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
)
export const OptionalAssetParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
)
export const LimitParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    v.metadata({ examples: [5] }),
  ),
)
export const Limit50ParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    v.metadata({ examples: [50] }),
  ),
)
export const ListenKeyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.metadata({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] }),
  ),
)
export const FromIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
)
export const OrderIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const OrderListIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const OrigClientOrderIdParamsSchema = resolver(v.string())
export const ListClientOrderIdParamsSchema = resolver(v.string())
export const NewClientOrderIdParamsSchema = resolver(v.string())
export const StrategyIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const StrategyTypeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const NewOrderRespTypeParamsSchema = resolver(v.picklist(['ACK', 'RESULT', 'FULL']))
export const SelfTradePreventionModeParamsSchema = resolver(
  v.pipe(
    v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
    v.metadata({ examples: ['EXPIRE_TAKER'] }),
  ),
)
export const OcoNewOrderRespTypeParamsSchema = resolver(v.picklist(['ACK', 'RESULT', 'FULL']))
export const StartTimeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const EndTimeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const StartTimeReqParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const EndTimeReqParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const CollateralCoinReqParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
)
export const CollateralCoinParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
)
export const CollateralAmountParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    v.metadata({ examples: [50.5] }),
  ),
)
export const LoanCoinReqParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
)
export const LoanCoinParamsSchema = resolver(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })))
export const LoanAmountParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    v.metadata({ examples: [100.1] }),
  ),
)
export const PriceParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [218] }),
  ),
)
export const OptionalPriceParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [219] }),
  ),
)
export const QuantityParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const OptionalQuantityParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const RecvWindowParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [5000] }),
  ),
)
export const TimestampParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const TimeInForceParamsSchema = resolver(
  v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
)
export const TypeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const OrderTypeParamsSchema = resolver(
  v.pipe(
    v.picklist([
      'LIMIT',
      'MARKET',
      'STOP_LOSS',
      'STOP_LOSS_LIMIT',
      'TAKE_PROFIT',
      'TAKE_PROFIT_LIMIT',
      'LIMIT_MAKER',
    ]),
    v.metadata({ examples: ['LIMIT'] }),
  ),
)
export const UnivTransferTypeParamsSchema = resolver(
  v.pipe(
    v.picklist([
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
    ]),
    v.metadata({ examples: ['MAIN_C2C'] }),
  ),
)
export const SignatureParamsSchema = resolver(v.string())
export const StopPriceParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [221.01] }),
  ),
)
export const IsIsolatedMarginParamsSchema = resolver(v.picklist(['TRUE', 'FALSE']))
export const TransFromParamsSchema = resolver(
  v.pipe(v.picklist(['SPOT', 'ISOLATED_MARGIN']), v.metadata({ examples: ['SPOT'] })),
)
export const OptionalTransFromParamsSchema = resolver(
  v.pipe(v.picklist(['SPOT', 'ISOLATED_MARGIN']), v.metadata({ examples: ['SPOT'] })),
)
export const TransToParamsSchema = resolver(
  v.pipe(v.picklist(['SPOT', 'ISOLATED_MARGIN']), v.metadata({ examples: ['ISOLATED_MARGIN'] })),
)
export const OptionalTransToParamsSchema = resolver(
  v.pipe(v.picklist(['SPOT', 'ISOLATED_MARGIN']), v.metadata({ examples: ['ISOLATED_MARGIN'] })),
)
export const SymbolsParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] })),
)
export const ArraySymbolsParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
)
export const TickerTypeParamsSchema = resolver(
  v.pipe(v.picklist(['FULL', 'MINI']), v.metadata({ examples: ['FULL'] })),
)
export const PermissionsParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] })),
)
export const TransactionTypeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(0),
    v.maxValue(1),
  ),
)
export const BeginTimeParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [1626144956000] }),
  ),
)
export const PageParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const RowsParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    v.metadata({ examples: [300] }),
  ),
)
export const QuoteOrderQtyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const IcebergQtyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const FlexibleProductStatusParamsSchema = resolver(
  v.picklist(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']),
)
export const OptionalFlexibleProductStatusParamsSchema = resolver(
  v.picklist(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']),
)
export const OptionalFixedAndActivityProductStatusParamsSchema = resolver(
  v.picklist(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']),
)
export const FeaturedParamsSchema = resolver(v.picklist(['ALL', 'TRUE']))
export const FlexibleProductIdParamsSchema = resolver(v.string())
export const FixedAndActivityProjectIdParamsSchema = resolver(v.string())
export const FlexibleProductTypeParamsSchema = resolver(v.picklist(['FAST', 'NORMAL']))
export const FixedAndActivityProductTypeParamsSchema = resolver(
  v.picklist(['ACTIVITY', 'CUSTOMIZED_FIXED']),
)
export const SortByParamsSchema = resolver(
  v.picklist(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION']),
)
export const IsSortAscParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ProjectIdParamsSchema = resolver(v.string())
export const LotParamsSchema = resolver(v.string())
export const NeedBtcValuationParamsSchema = resolver(v.picklist(['true', 'false']))
export const LendingTypeParamsSchema = resolver(
  v.picklist(['DAILY', 'ACTIVITY', 'CUSTOMIZED_FIXED']),
)
export const OptionalPositionIdParamsSchema = resolver(v.string())
export const PositionIdParamsSchema = resolver(v.string())
export const PositionStatusParamsSchema = resolver(v.picklist(['HOLDING', 'REDEEMED']))
export const UserNameParamsSchema = resolver(v.string())
export const AlgoParamsSchema = resolver(v.string())
export const PageIndexParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
)
export const SortParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
)
export const SortColumnParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
)
export const WorkerStatusParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
)
export const StartDateParamsSchema = resolver(v.string())
export const EndDateParamsSchema = resolver(v.string())
export const PageSizeParamsSchema = resolver(v.string())
export const SmallPageSizeParamsSchema = resolver(v.string())
export const ConfigIdParamsSchema = resolver(v.string())
export const ToPoolUserParamsSchema = resolver(v.string())
export const HashRateParamsSchema = resolver(v.string())
export const WorkerNameParamsSchema = resolver(v.string())
export const BlvtTokenNameParamsSchema = resolver(v.string())
export const OptionalBlvtTokenNameParamsSchema = resolver(v.string())
export const PoolIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const OptionalPoolIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const QuoteAssetParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
)
export const BaseAssetParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
)
export const QuoteQtyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const SubAccountEmailParamsSchema = resolver(v.string())
export const OptionalSubAccountEmailParamsSchema = resolver(v.string())
export const OptionalSubAccountFromEmailParamsSchema = resolver(v.string())
export const OptionalSubAccountToEmailParamsSchema = resolver(v.string())
export const SubAccountFromEmailParamsSchema = resolver(v.string())
export const SubAccountToEmailParamsSchema = resolver(v.string())
export const FromSymbolParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
)
export const ToSymbolParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
)
export const IsolatedSymbolParamsSchema = resolver(v.string())
export const ArchivedParamsSchema = resolver(v.string())
export const SideEffectTypeParamsSchema = resolver(
  v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY']),
)
export const IntervalParamsSchema = resolver(
  v.pipe(
    v.picklist([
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
    ]),
    v.metadata({ examples: ['"1m"'] }),
  ),
)
export const CrossMarginAccountTransferTypeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(1),
    v.maxValue(2),
  ),
)
export const LimitClientOrderIdParamsSchema = resolver(v.string())
export const LimitStrategyIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const LimitStrategyTypeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const LimitIcebergQtyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const StopClientOrderIdParamsSchema = resolver(v.string())
export const StopStrategyIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const StopStrategyTypeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const OcoStopPriceParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [220] }),
  ),
)
export const StopLimitPriceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const StopIcebergQtyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const StopLimitTimeInForceParamsSchema = resolver(v.picklist(['GTC', 'FOK', 'IOC']))
export const SubAccountApiKeyParamsSchema = resolver(v.string())
export const IpRestrictParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ThirdPartyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ThirdPartyNameParamsSchema = resolver(v.string())
export const IpAddressParamsSchema = resolver(v.string())
export const OptionalIpAddressParamsSchema = resolver(v.string())
export const VipLevelParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const ClientTranIdParamsSchema = resolver(v.string())
export const OptionalTrailingDeltaParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const ProductIdParamsSchema = resolver(v.string())
export const OptionalIsIsolatedParamsSchema = resolver(v.string())
export const EmailParamsSchema = resolver(v.string())
export const PreventedMatchIdParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const CancelRestrictionsParamsSchema = resolver(
  v.pipe(v.picklist(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']), v.metadata({ examples: ['ONLY_NEW'] })),
)
export const NetworkParamsSchema = resolver(v.pipe(v.string(), v.metadata({ examples: ['BTC'] })))
export const TargetAssetParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
)
export const AutoRepayParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.metadata({ examples: [true] }),
  ),
)
export const AutoCompoundPlanParamsSchema = resolver(v.picklist(['NONE', 'STANDARD', 'ADVANCE']))
export const WorkingTypeParamsSchema = resolver(v.picklist(['LIMIT', 'LIMIT_MAKER']))
export const WorkingSideParamsSchema = resolver(v.picklist(['BUY', 'SELL']))
export const WorkingClientOrderIdParamsSchema = resolver(v.string())
export const WorkingPriceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const WorkingQuantityParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const WorkingIcebergQtyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const WorkingTimeInForceParamsSchema = resolver(v.picklist(['GTC', 'IOC', 'FOK']))
export const PendingTypeParamsSchema = resolver(
  v.picklist([
    'LIMIT',
    'MARKET',
    'STOP_LOSS',
    'STOP_LOSS_LIMIT',
    'TAKE_PROFIT',
    'TAKE_PROFIT_LIMIT',
    'LIMIT_MAKER',
  ]),
)
export const PendingSideParamsSchema = resolver(v.picklist(['BUY', 'SELL']))
export const PendingClientOrderIdParamsSchema = resolver(v.string())
export const PendingPriceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingStopPriceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingTrailingDeltaParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingQuantityParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingIcebergQtyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingTimeInForceParamsSchema = resolver(v.picklist(['GTC', 'IOC', 'FOK']))
export const PendingAboveTypeParamsSchema = resolver(
  v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
)
export const PendingAboveClientOrderIdParamsSchema = resolver(v.string())
export const PendingAbovePriceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingAboveStopPriceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingAboveTrailingDeltaParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingAboveIcebergQtyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingAboveTimeInForceParamsSchema = resolver(v.picklist(['GTC', 'IOC', 'FOK']))
export const PendingBelowTypeParamsSchema = resolver(
  v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
)
export const PendingBelowClientOrderIdParamsSchema = resolver(v.string())
export const PendingBelowPriceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingBelowStopPriceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingBelowTrailingDeltaParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingBelowIcebergQtyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const PendingBelowTimeInForceParamsSchema = resolver(v.picklist(['GTC', 'IOC', 'FOK']))

export const ApiKeyAuthSecurityScheme = {
  name: 'X-MBX-APIKEY',
  in: 'header',
  description: 'Binance Public API Key',
  type: 'apiKey',
}
